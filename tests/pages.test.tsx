import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import Home from "@/app/page";
import WorkPage from "@/app/work/page";
import ProjectPage, {
  generateMetadata,
  generateStaticParams,
} from "@/app/work/[slug]/page";
import { projects } from "@/content/projects";

describe("homepage", () => {
  it("curates selected entries while pointing to the complete work index", () => {
    const html = renderToStaticMarkup(<Home />);
    const ecommerce = projects.find((project) => project.slug === "ecommerce-sales-pipeline")!;
    const finance = projects.find((project) => project.slug === "finance-etl-pipeline")!;
    const helio = projects.find((project) => project.slug === "helio-strap")!;

    expect(html).toContain('id="main-content"');
    expect(html).toContain('tabindex="-1"');
    expect(html).toContain("I turn messy operational data into systems people can actually use.");
    expect(html.match(/data-project-entry=/g)).toHaveLength(3);
    expect(html).toContain('data-presentation="dashboard-plate"');
    expect(html).not.toContain('data-presentation="system-flow"');
    expect(html).not.toContain('data-presentation="offline-instrument"');
    expect(html).toContain('href="/work"');
    expect(html).toContain("Explore all work");
    expect(html).toContain("GitHub source");
    expect(html).toContain("Source is private");
    expect(html).toContain(ecommerce.repository);
    expect(html).toContain(finance.repository);
    expect(html).toContain("Power BI reporting");
    expect(html).toContain("What the system enables");
    expect(html).toContain(helio.name);
    expect(html).toContain(ecommerce.name);
    expect(html).toContain(finance.name);
  });

  it("makes identity, work and contact available in server-rendered HTML", () => {
    const html = renderToStaticMarkup(<Home />);
    expect(html).toContain("Adul Sa-a / Q");
    expect(html).toContain('href="#selected-work"');
    expect(html).toContain('id="selected-work"');
    expect(html).toContain('href="mailto:adulsaa.q@gmail.com"');
    expect(html).toContain('href="/services"');
    expect(html).not.toContain("15 / 15 PASS");
    expect(html).not.toContain("19 / 19 COMPILED");
  });

  it("keeps local artifacts and explicit simulated labels on the featured work", () => {
    const html = renderToStaticMarkup(<Home />);

    expect(html).toContain("/images/ecommerce-restyled/overview.png");
    expect(html).toContain("/images/helio-strap/overview.png");
    expect(html).not.toContain("/images/timelimit/timelimit-widget.png");
    expect((html.match(/data-scope-label="simulated"/g) ?? []).length).toBeGreaterThanOrEqual(1);
    expect(html).not.toContain("RECONSTRUCTED FROM IMPLEMENTATION");
    expect(html).not.toContain("300,000");
  });
});

describe("work routes", () => {
  it("renders a work index with a detail link for every content record", () => {
    const html = renderToStaticMarkup(<WorkPage />);

    projects.forEach((project) => {
      expect(html).toContain(project.name);
      expect(html).toContain(`/work/${project.slug}`);
      if (project.repository) {
        expect(html).toContain(project.repository);
      } else {
        expect(html).toContain("Source is private");
      }
      expect(html).toContain(project.summary);
      expect(html).toContain(project.evidence.some((item) => item.class === "SIMULATED") ? "DEMONSTRATION DATA" : project.status === "EXPERIMENTAL" ? "EXPERIMENTAL" : "PUBLIC IMPLEMENTATION");
    });
  });

  it("statically enumerates every content project slug", async () => {
    await expect(generateStaticParams()).resolves.toEqual(
      projects.map(({ slug }) => ({ slug })),
    );
  });

  it("renders a detailed evidence and limitations narrative", async () => {
    const project = projects.find((item) => item.slug === "ecommerce-sales-pipeline")!;
    const page = await ProjectPage({ params: Promise.resolve({ slug: project.slug }) });
    const html = renderToStaticMarkup(page);
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: project.slug }),
    });

    expect(html).toContain(project.name);
    expect(html).toContain("Evidence");
    expect(html).toContain("Limitations");
    expect(html).toContain("What it enables");
    expect(html).toContain(project.impact);
    expect(html).toContain(project.repository);
    expect(metadata.title).toBe(`${project.name} — Work`);
  });

  it("ends every case study with a forward path, not a dead end", async () => {
    const project = projects[0];
    const page = await ProjectPage({ params: Promise.resolve({ slug: project.slug }) });
    const html = renderToStaticMarkup(page);

    expect(html).toContain('href="/contact#work-enquiries"');
    expect(html).toContain('aria-label="More projects"');
    const siblingLinks = projects.filter((item) => item.slug !== project.slug);
    expect(
      siblingLinks.some((item) => html.includes(`/work/${item.slug}`)),
    ).toBe(true);
    expect(html).toContain('application/ld+json');
  });
});
