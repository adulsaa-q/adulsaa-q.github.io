# Changelog

All notable changes to the **Q Personal Technology Portfolio** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased] - 2026-12-01

### Changed
- The Google Search Console property for `https://adulsaa-q.pages.dev/` has been added; sitemap submission waits on owner verification in Search Console.
- Footer copy no longer claims "no trackers", because cookieless Web Analytics is now on the canonical host.
- Primary navigation includes Notes.
- Native Safari QA opens the case-study zoom dialog from the e-commerce case, because the homepage no longer has a zoomable plate.
- A warm ivory light theme is available beside Lumen Quiet dark: deep-ink serif, muted bronze italics, pastel aurora, and light glass chrome. Dark remains the default; a saved choice or prefers-color-scheme is respected.
- Schema Compass is added as a Work case (public source). Lab also lists claude-bi-flow, Aether PEQ, and a private Lumen Analytics Studio demo described without organisational data.
- Visual system is now Lumen Quiet: near-black ground, aurora glow, gold italic serif, and sparse work rows. The light-theme toggle is removed; this look is dark-only.
- Twin-glass chrome is mixed in: the nav bar and menu overlay use a 16px blurred glass that refracts the aurora; content, tables and charts sit on near-opaque plates with no blur, a solid fallback, and a contrast-more path that drops the blur.
- Homepage hero is typographic rather than a dashboard plate. Selected work and the Work index use short copy and a single synthetic chart on an atmospheric pane; the long narrative stays on the case pages.
- E-commerce reporting plates were restyled as demonstration artifacts. Original committed artifacts remain as evidence.
- Personal finance case study now describes the current pipeline architecture and replaces the Lab "unavailable" listing. No amounts are shown.
- Dependency patches: Next.js 16.4.6, React 19.3.1, eslint-config-next 16.4.6, sharp 0.35.6. Display type uses Cormorant Garamond and Outfit, with IBM Plex Sans Thai kept for Thai copy.

### Added
- Cookieless Cloudflare Web Analytics is enabled on the canonical Pages host via the project's built-in edge inject. The static export does not ship a second beacon.
- The Google Search Console HTML-tag verification is published in the homepage document so the URL-prefix property can be verified.
- Signal Desk filter fields and the live summary wrap on narrow viewports; native Safari QA now prints the failing route when a scan does not pass.
- Per-page Open Graph images (1200×630) in the Lumen Quiet / twin-glass style for the homepage, every work page, Notes, and Signal Desk.
- A Notes section at `/notes` begins with the already-published 17 Nov 2026 LinkedIn post on proving an ETL refactor by row-level parity.
- Signal Desk (`/lab/signal-desk`) is an interactive merchandising pulse desk with filters, KPI cards, and a chart, built on fully synthetic data.
- Case studies for the Helio Strap lakehouse (synthetic metrics only) and AMATIS (demo replay only).
- A sanitized Power BI Design KB case is prepared in the repository but is flagged off and kept out of navigation pending publication approval.

### Fixed
- Accessible names for the wordmark, footer mark, and Zoom controls now include the visible label text.

## [2.0.0] - 2026-09-06

### Major Redesign: The Observable System
Execution of the comprehensive autonomous redesign based on `PRECISION × ENGINEERING × EDITORIAL × EVIDENCE × QUIET CONFIDENCE`.

#### Added
- **Design Substrate:** Standardized mathematical OKLCH semantic token system in `globals.css` with zero raw hex literals and 19.4:1 AAA contrast ratio.
- **Navigation Pillars:** Consolidated top-level navigation into 4 unambiguous pillars: `WORK`, `METHOD`, `LAB`, `CONTACT`.
- **Method Page (`/method`):** Unified architectural philosophy, 3 bounded capability offers, and 4-stage delivery lifecycle (`Discover`, `Define`, `Build`, `Verify & Handover`).
- **Systems Laboratory (`/lab`):** Rebranded and upgraded experimental prototypes repository (`schema-map`, `kbank-finance-pipeline`, `housemark`).
- **Interactive BI Artifact Carousel (`ArtifactCarousel`):**
  - WAI-ARIA APG Tabs with roving keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
  - Native HTML5 `<dialog>` modal deep-zoom inspection with focus trapping and `Escape` key restoration.
  - Accessible slide counter with `aria-live="polite"` status region.
- **Interactive Dimensional Schema Explorer (`StarSchemaViewer`):**
  - Interactive dimensional model blueprint for `ecommerce-sales-pipeline` and `shopee-thailand-analytics`.
  - Fact vs Dimension entity classification, primary/foreign key inspection, and field registers.
- **Editorial Project Register:** Refactored `/work` from card containers into an authoritative register with monospace indexing, scope classification badges, verified technology tags, and register statistics strip.
- **Responsive Touch Optimizations:** Enforced minimum 44×44px hit targets across mobile viewports.
- **Documentation Deliverables:**
  - `docs/redesign/00-baseline.md`
  - `docs/redesign/01-foundation.md`
  - `docs/redesign/02-information-architecture.md`
  - `docs/redesign/03-homepage.md`
  - `docs/redesign/04-work-case-studies.md`
  - `docs/redesign/05-interactions.md`
  - `docs/redesign/06-method-and-lab.md`
  - `docs/redesign/07-responsive-accessibility.md`
  - `docs/redesign/08-performance-seo.md`
  - `docs/redesign/09-final-qa.md`
  - `docs/redesign/10-production-readiness.md`
  - `DECISIONS.md`
  - `MASTER_CHECKLIST.md`

#### Changed
- **Homepage Hero:** Calm curiosity-first hero with Interactive Proof Token revealing dimensional depth on demand.
- **Site-Wide De-Cardification:** Replaced arbitrary rounded card boxes with 1px hairline blueprint rules (`var(--line-primary)`).
- **Case Study Anatomy:** Refactored case study layout to follow the 11-stage verifiable evidence anatomy.
- **Backward Compatibility:** Preserved legacy routes `/services`, `/about`, and `/archive` with 100% test coverage.

#### Security & Quality
- 83/83 Vitest automated tests passing across 15 test files.
- 0 ESLint errors or warnings.
- 0 TypeScript compiler errors (`tsc --noEmit`).
- 18/18 static SSG pages generated with Next.js Turbopack export.
- 0 broken internal links verified via `scripts/check-links.mjs`.
