import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { findNote, notes } from "@/content/notes";
import { createPageMetadata } from "@/lib/metadata";

type NotePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = findNote(slug);

  if (!note) {
    return {};
  }

  return createPageMetadata({
    title: note.title,
    description: note.description,
    path: `/notes/${note.slug}`,
    type: "article",
    image: `/og/notes-${note.slug}.png`,
  });
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Bangkok",
  }).format(new Date(`${value}T00:00:00+07:00`));
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = findNote(slug);

  if (!note) {
    notFound();
  }

  return (
    <main id="main-content" tabIndex={-1} className="page-shell note-page">
      <article className="note-article">
        <header className="page-intro">
          <div>
            <p className="eyebrow">
              {note.sourceLabel} / {formatDate(note.publishedAt)}
            </p>
            <h1>{note.title}</h1>
          </div>
          <p className="page-intro__note" lang="th">
            {note.titleTh}
          </p>
        </header>

        <p className="note-article__lead">{note.englishLead}</p>

        <div className="note-article__body" lang="th">
          {note.bodyTh.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <p className="note-article__source">
          First published on{" "}
          <a href={note.sourceUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          . This page keeps the published wording, with a short English lead for
          readers who land here first.
        </p>
      </article>

      <div className="project-cta__forward">
        <Link className="text-link" href="/notes">
          All notes
        </Link>
        <Link className="text-link text-link--muted" href="/method">
          Read the working method
        </Link>
      </div>
    </main>
  );
}
