// Optional browser QA dependencies can live outside this repository.
// Q_AUDIT_TOOLS=/tmp/q-audit/node_modules node scripts/audit-site.mjs URL OUTPUT
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const require = createRequire(import.meta.url);
const lookup = { paths: [process.env.Q_AUDIT_TOOLS || process.cwd()] };
const engines = require(require.resolve("playwright", lookup));
const engine = process.env.Q_AUDIT_BROWSER || "chromium";
if (!["chromium", "firefox", "webkit"].includes(engine)) throw new Error(`Unknown browser: ${engine}`);
const axePath = require.resolve("axe-core/axe.min.js", lookup);
const base = process.argv[2] || "http://localhost:4173";
const output = process.argv[3] || "/tmp/q-portfolio-audit";
await mkdir(output, { recursive: true });
const browser = await engines[engine].launch({
  headless: true,
  ...(engine === "chromium" && process.env.Q_AUDIT_CHROME ? { executablePath: process.env.Q_AUDIT_CHROME } : {}),
});
const page = await browser.newPage();
const sitemap = await (await fetch(new URL("/sitemap.xml", base))).text();
const routes = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname))];
if (!routes.length) throw new Error("No routes discovered in sitemap");

const widths = [320, 360, 375, 390, 430, 768, 834, 1024, 1280, 1440, 1728, 1920];
const results = [];
const errors = [];
const failed = [];
const consoleMessages = [];
page.on("pageerror", error => errors.push(error.message));
page.on("console", message => {
  if (["warning", "error"].includes(message.type())) consoleMessages.push({ type: message.type(), text: message.text(), location: message.location() });
});
page.on("requestfailed", request => {
  const error = request.failure()?.errorText || "Unknown network error";
  // Navigation may cancel speculative route prefetches; those are not failed assets.
  if (!/ERR_ABORTED|NS_BINDING_ABORTED|cancelled/i.test(error)) failed.push({ url: request.url(), error });
});
page.on("response", response => {
  if (response.status() >= 400) failed.push({ url: response.url(), status: response.status() });
});
try {
  // Bind origin so localStorage is available before the first audited route.
  await page.goto(new URL("/", base).href, { waitUntil: "domcontentloaded" });
  for (const theme of ["light", "dark"]) {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    await page.evaluate((themeName) => {
      try { localStorage.setItem("q-theme", themeName); } catch {}
      document.documentElement.dataset.theme = themeName;
    }, theme);
    for (const route of routes) {
      await page.setViewportSize({ width: 1440, height: 900 });
      const response = await page.goto(new URL(route, base).href, { waitUntil: "networkidle" });
      await page.evaluate((themeName) => {
        try { localStorage.setItem("q-theme", themeName); } catch {}
        document.documentElement.dataset.theme = themeName;
        void document.documentElement.offsetHeight;
      }, theme);
      await page.addScriptTag({ path: axePath });
      const violations = await page.evaluate(async () => {
        const result = await window.axe.run(document, {
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] },
        });
        return result.violations.map(item => ({ id: item.id, impact: item.impact, targets: item.nodes.map(node => node.target) }));
      });
      const responsive = [];
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        responsive.push({ width, overflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth) });
      }
      results.push({ route, theme, status: response.status(), violations, responsive });
      if (route === "/") {
        for (const [label, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844], ["landscape", 844, 390]]) {
          await page.setViewportSize({ width, height });
          await page.screenshot({ path: path.join(output, `${theme}-${label}.png`) });
        }
      }
    }
  }
  await writeFile(path.join(output, "browser.json"), JSON.stringify({ base, engine, browser: browser.version(), results, errors, failed, consoleMessages }, null, 2));
  process.exitCode = errors.length || failed.length || consoleMessages.some(message => message.type === "error") || results.some(result => result.violations.length || result.responsive.some(size => size.overflow)) ? 1 : 0;
  console.log(`${results.length} route/theme combinations checked; results: ${output}`);
} finally {
  await browser.close();
}
