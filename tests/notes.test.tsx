import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import NotesPage, { metadata } from "@/app/notes/page";
import NotePage, { generateStaticParams } from "@/app/notes/[slug]/page";
import { notes } from "@/content/notes";

describe("notes section", () => {
  it("lists only confirmed published notes", () => {
    const html = renderToStaticMarkup(<NotesPage />);

    expect(html).toContain('id="main-content"');
    expect(html.match(/<h1[\s>]/g) ?? []).toHaveLength(1);
    expect(metadata.title).toBe("Notes");
    expect(metadata.openGraph).toMatchObject({
      images: [expect.objectContaining({ url: "https://adulsaa-q.pages.dev/og/notes.png" })],
    });

    for (const note of notes) {
      expect(html).toContain(note.title);
      expect(html).toContain(`href="/notes/${note.slug}"`);
    }

    expect(html.toLowerCase()).not.toContain("hec");
    expect(html.toLowerCase()).not.toContain("tgl");
    expect(html).not.toContain("employer");
  });

  it("renders the published ETL refactor note in Thai, with an English lead", async () => {
    const note = notes[0];
    const html = renderToStaticMarkup(
      await NotePage({ params: Promise.resolve({ slug: note.slug }) }),
    );

    expect(html).toContain(note.title);
    expect(html).toContain(note.titleTh);
    expect(html).toContain(note.englishLead);
    expect(html).toContain(note.bodyTh[0]);
    expect(html).toContain("https://www.linkedin.com/in/adulsaa");
    expect(generateStaticParams()).toEqual([{ slug: note.slug }]);
  });
});
