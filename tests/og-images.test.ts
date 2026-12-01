import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { notes } from "@/content/notes";
import { projects } from "@/content/projects";
import { createPageMetadata } from "@/lib/metadata";

function pngSize(relativePath: string) {
  const buffer = readFileSync(join(process.cwd(), "public", relativePath.replace(/^\//, "")));
  expect(buffer.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

const cards = [
  "/og/q-portfolio.png",
  "/og/notes.png",
  "/og/lab-signal-desk.png",
  ...projects.map(({ slug }) => `/og/work-${slug}.png`),
  ...notes.map(({ slug }) => `/og/notes-${slug}.png`),
];

describe("committed Open Graph images", () => {
  it("ships a 1200x630 Lumen card for the homepage, notes, lab demo, and every work page", () => {
    const unique = new Set(cards);
    expect(unique.size).toBe(cards.length);

    for (const path of cards) {
      expect(pngSize(path)).toEqual({ width: 1200, height: 630 });
    }
  });

  it("assigns a distinct image path to each work page", () => {
    for (const project of projects) {
      const metadata = createPageMetadata({
        title: project.name,
        description: project.summary,
        path: `/work/${project.slug}`,
        image: `/og/work-${project.slug}.png`,
      });
      const image = Array.isArray(metadata.openGraph?.images)
        ? metadata.openGraph.images[0]
        : metadata.openGraph?.images;
      expect(image).toMatchObject({
        url: `https://adulsaa-q.pages.dev/og/work-${project.slug}.png`,
        width: 1200,
        height: 630,
      });
    }
  });
});
