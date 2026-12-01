import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "og");
const tmpDir = join(root, ".preview", "og-cards");

const fonts = {
  serifItalic: join(root, "node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff2"),
  sans: join(root, "node_modules/@fontsource/outfit/files/outfit-latin-400-normal.woff2"),
  sansMedium: join(root, "node_modules/@fontsource/outfit/files/outfit-latin-500-normal.woff2"),
};

const cards = [
  {
    file: "q-portfolio.png",
    kicker: "Portfolio",
    title: "Clearer data.\nUseful systems.",
    footnote: "Data, BI & Automation",
  },
  {
    file: "notes.png",
    kicker: "Notes",
    title: "Published notes\non working method.",
    footnote: "From already-published LinkedIn posts",
  },
  {
    file: "notes-etl-refactor-parity.png",
    kicker: "Note  /  17 Nov 2026",
    title: "Refactor the pipeline,\nkeep every row the same.",
    footnote: "A published note on ETL parity",
  },
  {
    file: "lab-signal-desk.png",
    kicker: "Lab  /  Interactive demo",
    title: "Signal Desk",
    footnote: "Synthetic merchandising pulse",
  },
  { file: "work-helio-strap.png", kicker: "Work", title: "Helio Strap\nLakehouse", footnote: "A selected system" },
  { file: "work-finance-etl-pipeline.png", kicker: "Work", title: "Personal Finance\nPipeline", footnote: "A selected system" },
  { file: "work-amatis.png", kicker: "Work", title: "AMATIS", footnote: "A selected system" },
  { file: "work-schema-compass.png", kicker: "Work", title: "Schema Compass", footnote: "A selected system" },
  { file: "work-ecommerce-sales-pipeline.png", kicker: "Work", title: "Multi-Channel\nE-commerce Pipeline", footnote: "A selected system" },
  { file: "work-shopee-thailand-analytics.png", kicker: "Work", title: "Shopee Thailand\nAnalytics", footnote: "A selected system" },
  { file: "work-timelimit.png", kicker: "Work", title: "TIMELIMIT", footnote: "A selected system" },
  { file: "work-schema-map.png", kicker: "Work", title: "PostgreSQL Schema\nKnowledge Graph", footnote: "A selected system" },
  { file: "work-ai-brand-tracker.png", kicker: "Work", title: "Thailand AI Market\nIntelligence", footnote: "A selected system" },
  { file: "work-ai-command-center.png", kicker: "Work", title: "AI Command Center", footnote: "A selected system" },
];

function toFileUrl(path) {
  return `file://${path}`;
}

function htmlFor(card) {
  const titleHtml = card.title
    .split("\n")
    .map((line) => `<span>${line}</span>`)
    .join("<br>");
  const longTitle = card.title.replace("\n", " ").length > 36;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <style>
    @font-face {
      font-family: "Cormorant Garamond";
      src: url("${toFileUrl(fonts.serifItalic)}") format("woff2");
      font-style: italic;
      font-weight: 400;
    }
    @font-face {
      font-family: "Outfit";
      src: url("${toFileUrl(fonts.sans)}") format("woff2");
      font-style: normal;
      font-weight: 400;
    }
    @font-face {
      font-family: "Outfit";
      src: url("${toFileUrl(fonts.sansMedium)}") format("woff2");
      font-style: normal;
      font-weight: 500;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 1200px; height: 630px; overflow: hidden; background: #0b0b10; }
    body {
      font-family: "Outfit", sans-serif;
      color: #f3eadc;
      position: relative;
    }
    .aurora {
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 70% 80% at 8% 12%, rgba(196, 160, 82, 0.28), transparent 58%),
        radial-gradient(ellipse 50% 70% at 92% 18%, rgba(120, 92, 196, 0.22), transparent 55%),
        radial-gradient(ellipse 55% 50% at 70% 92%, rgba(72, 168, 164, 0.16), transparent 60%),
        #0b0b10;
    }
    .grain {
      position: absolute; inset: 0;
      opacity: 0.16;
      background-image: url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="0.55"/></svg>')} ");
      mix-blend-mode: overlay;
    }
    .frame {
      position: absolute;
      inset: 28px;
      border: 1px solid rgba(243, 234, 220, 0.12);
      border-radius: 28px;
      background: linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.02));
      box-shadow: 0 24px 80px rgba(0,0,0,0.35);
      padding: 52px 60px 46px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .kicker {
      font-size: 22px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: rgba(243, 234, 220, 0.62);
      font-weight: 500;
    }
    h1 {
      font-family: "Cormorant Garamond", serif;
      font-style: italic;
      font-weight: 400;
      font-size: ${longTitle ? "86px" : "102px"};
      line-height: 0.95;
      letter-spacing: -0.03em;
      color: #f3eadc;
    }
    h1 span:last-child { color: #e2c275; }
    .base {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 24px;
      font-size: 22px;
      color: rgba(243, 234, 220, 0.68);
    }
    .mark { color: #e2c275; letter-spacing: 0.08em; text-transform: uppercase; font-size: 18px; }
  </style>
</head>
<body>
  <div class="aurora"></div>
  <div class="grain"></div>
  <div class="frame">
    <p class="kicker">${card.kicker}</p>
    <h1>${titleHtml}</h1>
    <div class="base">
      <span>${card.footnote}</span>
      <span class="mark">Adul Sa-a / Q</span>
    </div>
  </div>
</body>
</html>`;
}

mkdirSync(tmpDir, { recursive: true });
mkdirSync(outDir, { recursive: true });

const chrome = process.env.CHROME_PATH || "google-chrome";

for (const card of cards) {
  const htmlPath = join(tmpDir, card.file.replace(/\.png$/, ".html"));
  const pngPath = join(outDir, card.file);
  writeFileSync(htmlPath, htmlFor(card));
  const result = spawnSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1200,630",
      `--screenshot=${pngPath}`,
      "--virtual-time-budget=4000",
      `file://${htmlPath}`,
    ],
    { encoding: "utf8" },
  );
  if (result.status !== 0) {
    console.error(result.stdout);
    console.error(result.stderr);
    throw new Error(`Chrome failed for ${card.file}`);
  }

  const buffer = readFileSync(pngPath);
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  if (width !== 1200 || height !== 630) {
    throw new Error(`${card.file} is ${width}x${height}, expected 1200x630`);
  }
  console.log(`wrote ${card.file} (${width}x${height})`);
}
