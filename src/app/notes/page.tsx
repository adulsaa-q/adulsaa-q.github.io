import type { Metadata } from "next";
import Link from "next/link";

import { notes } from "@/content/notes";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Notes",
  description:
    "Short published notes on data systems and working method, starting with already-published LinkedIn posts.",
  path: "/notes",
  image: "/og/notes.png",
});

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Bangkok",
  }).format(new Date(`${value}T00:00:00+07:00`));
}

export default function NotesPage() {
  return (
    <main id="main-content" tabIndex={-1} className="page-shell">
      <header className="page-intro">
        <div>
          <p className="eyebrow">Writing / Published notes</p>
          <h1>Notes</h1>
        </div>
        <p className="page-intro__note">
          Short pieces already published on LinkedIn, kept here so the method
          can be read without leaving the site. New drafts stay off this page
          until they have been published.
        </p>
      </header>

      <section className="notes-list" aria-label="Published notes">
        {notes.map((note) => (
          <article className="notes-card chrome-glass" key={note.slug}>
            <p className="notes-card__meta">
              <time dateTime={note.publishedAt}>{formatDate(note.publishedAt)}</time>
              <span aria-hidden="true">·</span>
              <span>{note.sourceLabel}</span>
            </p>
            <h2>
              <Link href={`/notes/${note.slug}`}>{note.title}</Link>
            </h2>
            <p lang="th" className="notes-card__title-th">
              {note.titleTh}
            </p>
            <p>{note.description}</p>
            <Link className="text-link" href={`/notes/${note.slug}`}>
              Read the note
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
