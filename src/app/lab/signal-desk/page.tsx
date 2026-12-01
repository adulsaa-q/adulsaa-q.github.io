import type { Metadata } from "next";
import Link from "next/link";

import { SignalDeskBoard } from "@/components/lab/signal-desk-board";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Signal Desk",
  description:
    "An interactive, fully synthetic merchandising pulse desk: filter by region and category, then read KPI cards and an eight-week revenue chart.",
  path: "/lab/signal-desk",
  image: "/og/lab-signal-desk.png",
});

export default function SignalDeskPage() {
  return (
    <main id="main-content" tabIndex={-1} className="page-shell">
      <header className="page-intro">
        <div>
          <p className="eyebrow">Lab / Interactive demonstration</p>
          <h1>Signal Desk</h1>
        </div>
        <p className="page-intro__note">
          A small merchandising pulse desk you can filter in the browser. Every
          figure is invented demonstration data — not a client account, and not
          a live feed.
        </p>
      </header>

      <SignalDeskBoard />

      <div className="project-cta__forward">
        <Link className="text-link" href="/lab">
          Back to the lab
        </Link>
        <Link className="text-link text-link--muted" href="/work">
          Explore selected systems
        </Link>
      </div>
    </main>
  );
}
