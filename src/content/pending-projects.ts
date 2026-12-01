import type { Project } from "@/types/project";

/**
 * Prepared case studies that stay out of navigation until a publication flag is turned on.
 * See publishPowerBiDesignKb in flags.ts.
 */
export const pendingProjects: Project[] = [
  {
    slug: "power-bi-design-kb",
    name: "Power BI Design KB",
    displayTitle: "คลังหลักการและธีม สำหรับหน้ารายงานที่ไม่มีหน้าตาซ้ำกัน",
    kind: "Design system",
    status: "EXPERIMENTAL",
    summary:
      "An English knowledge base of Power BI design principles, chart-to-data guidance, page patterns, and a theme JSON library, so report pages can be restyled with a shared visual language.",
    context:
      "Default report themes make capable models look generic. A written system of principles and themes gives both a human designer and an AI assistant the same constraints.",
    problem:
      "A reporting practice needs more than one visual register — and those styles should be documented, reusable, and honest about sample data.",
    impact:
      "Provides a reusable style library and writing rules that can restyle demonstration plates without implying client work or real results.",
    constraints: [
      "Publication of this case on the public site is pending approval.",
      "Sample plates use invented figures only. This is not a client deliverable.",
    ],
    input: ["Design principles", "Page patterns", "Theme tokens and starter JSON"],
    system: [
      "A theme gallery (dark instrument, minimal white, finance green, executive gold, and others) with contrast constraints.",
      "Guidance for choosing a chart for a data type, and for laying out an overview page.",
    ],
    decisions: [
      {
        title: "Keep the knowledge base in English for AI use, with human-facing captions on plates",
        why: "The same source should be usable by an assistant and by a visitor reading a case study.",
      },
      {
        title: "Restyle demonstration plates without replacing original evidence",
        why: "A new visual register is not a new business result. Original committed artifacts remain available.",
      },
    ],
    implementation: [
      "Theme JSON, principle notes, and sanitized preview plates in this portfolio repository.",
    ],
    stack: ["Power BI themes", "OKLCH tokens", "page patterns"],
    evidence: [
      {
        class: "SIMULATED",
        label: "Sanitized theme-gallery plate",
        sourcePath: "public/images/power-bi-design-kb/gallery.png",
        sourceUrl: "https://adulsaa-q.pages.dev/images/power-bi-design-kb/gallery.png",
        note: "Preview only. Publication in navigation is flagged off until approved.",
      },
    ],
    limitations: [
      "This case is prepared but not listed in navigation or the sitemap until publication is approved.",
      "No client work and no real business figures are shown.",
    ],
    artifacts: [
      {
        type: "SCREENSHOT",
        src: "/images/power-bi-design-kb/gallery.png",
        alt: "Preview of four Power BI theme registers: dark mode, minimal white, finance green and dark gold executive, with a note that publication is pending approval.",
        caption: "Sanitized preview of the style library. Sample only; pending approval to publish.",
        reconstructed: true,
      },
    ],
    services: ["Power BI reporting", "Design systems"],
  },
];
