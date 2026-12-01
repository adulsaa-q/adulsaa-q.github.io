export type ArchiveStatus = "UTILITY" | "EXPERIMENTAL";

export interface ArchiveRecord {
  name: string;
  status: ArchiveStatus;
  summary: string;
  limitation: string;
  repository: string;
  /** Public availability checked during the September 2026 audit. */
  sourceUnavailable?: boolean;
}

export const archiveRecords: ArchiveRecord[] = [
  {
    name: "housemark",
    status: "UTILITY",
    summary: "Deterministic frontend engineering standard and code craftsmanship rulebook.",
    limitation:
      "Technical floor standard; does not dictate company brand guidelines or visual art direction.",
    repository: "https://github.com/adulsaa-q/housemark",
  },
  {
    name: "AIE-Pulse-Meridian",
    status: "EXPERIMENTAL",
    summary: "Python pipeline combining Trends/RSS collection, signal detection and an HTML intelligence report.",
    limitation: "Experimental monitoring workflow; threshold-based signals and AI commentary are not validated forecasts or investment advice.",
    repository: "https://github.com/adulsaa-q/AIE-Pulse-Meridian",
  },
  {
    name: "claude-bi-flow",
    status: "UTILITY",
    summary: "A one-shot Claude Code setup for BI work: Power BI and data skills, team rules, and a project scaffold with hooks that keep secrets out of commits.",
    limitation: "A local installer and skill pack, not a hosted service or a claim of team-wide adoption.",
    repository: "https://github.com/adulsaa-q/claude-bi-flow",
  },
  {
    name: "Aether PEQ",
    status: "UTILITY",
    summary: "A studio parametric EQ, constant-power crossfeed, and loudness tools for YouTube Music, built as a Chrome extension with measured acoustic constraints.",
    limitation: "A personal audio instrument, not a data or BI system, and not a claim about commercial headphone performance.",
    repository: "https://github.com/adulsaa-q/aether-peq",
  },
  {
    name: "Lumen Analytics Studio",
    status: "EXPERIMENTAL",
    summary: "A personal twin-glass BI and executive analytics studio, shown only as a synthetic-data demo. It is not connected to any organisation.",
    limitation: "Source is private. The public description is architectural only; no live measures, company models, or real organisational data are shown.",
    repository: "",
    sourceUnavailable: true,
  },
];
