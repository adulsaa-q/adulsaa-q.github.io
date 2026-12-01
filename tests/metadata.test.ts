import { describe, expect, it } from "vitest";

import { metadata } from "@/app/layout";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { notes } from "@/content/notes";
import { projects } from "@/content/projects";
import { canonicalUrl } from "@/lib/site-url";

describe("root metadata", () => {
  it("describes the bilingual data, BI and automation portfolio", () => {
    expect(metadata).toMatchObject({
      title: {
        default: "Adul Sa-a / Q — Data, BI & Automation",
        template: "%s — Q",
      },
    });
    expect(metadata.description).toContain("operational data");
    expect(metadata.description).toContain("ข้อมูล");
  });

  it("includes the Google Search Console verification token on the root document", () => {
    expect(metadata.verification).toMatchObject({
      google: "tAWV98Kg6wgZ5kUEf0v0guG6SLJmE-z9x_MbLRkKaas",
    });
  });

  it("defines a canonical root and a local neutral social image", () => {
    expect(metadata.alternates).toMatchObject({
      canonical: "https://adulsaa-q.pages.dev/",
    });
    expect(metadata.openGraph).toMatchObject({
      url: "https://adulsaa-q.pages.dev/",
      images: [
        expect.objectContaining({
          url: "https://adulsaa-q.pages.dev/og/q-portfolio.png",
          width: 1200,
          height: 630,
        }),
      ],
    });
  });
});

describe("canonical URL strategy", () => {
  it("supports root and optional project-page static exports", () => {
    expect(canonicalUrl("/about", { siteUrl: "https://example.com" })).toBe(
      "https://example.com/about/",
    );
    expect(
      canonicalUrl("/about", {
        siteUrl: "https://example.com",
        basePath: "/q-portfolio/",
      }),
    ).toBe("https://example.com/q-portfolio/about/");
  });

  it("lists all stable and project routes in the sitemap", () => {
    const urls = sitemap().map(({ url }) => url);

    for (const route of ["/", "/work", "/notes", "/lab/signal-desk", "/services", "/archive", "/about", "/contact"]) {
      expect(urls).toContain(canonicalUrl(route));
    }
    projects.forEach(({ slug }) => {
      expect(urls).toContain(canonicalUrl(`/work/${slug}`));
    });
    notes.forEach(({ slug }) => {
      expect(urls).toContain(canonicalUrl(`/notes/${slug}`));
    });
  });

  it("allows crawling and points robots to the canonical sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: canonicalUrl("/sitemap.xml"),
    });
  });
});


describe("per-page Open Graph images", () => {
  it("points the homepage card at the committed 1200x630 social image", () => {
    expect(metadata.openGraph).toMatchObject({
      images: [
        expect.objectContaining({
          url: "https://adulsaa-q.pages.dev/og/q-portfolio.png",
          width: 1200,
          height: 630,
        }),
      ],
    });
  });
});
