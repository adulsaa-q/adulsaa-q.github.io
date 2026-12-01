import type { Project } from "@/types/project";

/** Current personal systems. Private implementations use simulated plates and explicit limitations. */
export const systemProjects: Project[] = [
  {
    slug: "helio-strap",
    name: "Helio Strap Lakehouse",
    displayTitle: "จากสายรัดข้อมือถึงเลคเฮาส์ ที่อ่านและแจ้งเตือนได้ทุกวัน",
    kind: "Personal data system",
    status: "FEATURED",
    summary:
      "A personal wearable data system: scheduled export from a fitness strap, a DuckDB medallion lake, a Supabase read layer, and a daily brief with failure alerts.",
    context:
      "Daily health exports are useful only if they land in a stable store, can be queried without opening raw files, and fail visibly when a pull is late or stuck.",
    problem:
      "A wearable stream needs a reliable ingest path, a queryable lake, and a serving layer — without putting personal measurements on a public page.",
    impact:
      "Turns a daily strap export into an inspectable pipeline: scheduled pulls, a structured lake, a read model, and an operational brief when a run succeeds or fails.",
    constraints: [
      "The implementation repository is private. This page describes architecture only.",
      "Every figure on the demonstration plate is invented. No personal health measurements are published.",
    ],
    input: [
      "Scheduled daily export from a consumer fitness strap",
      "Normalized daily summaries (steps, sleep, heart rate, stress) in a local lake",
    ],
    system: [
      "A single scheduled puller writes date-partitioned summaries into a DuckDB medallion lake.",
      "A serving layer publishes read models for a daily brief. Alerts fire on skip, stall or timeout.",
      "Raw health files stay off GitHub and off this website.",
    ],
    decisions: [
      {
        title: "Keep raw exports out of the public repository and out of this site",
        why: "Architecture can be shown; personal measurements cannot.",
      },
      {
        title: "Use a local analytical lake, then a narrow serving layer",
        why: "DuckDB holds the dated files in a queryable form; the serving layer exposes only the brief, not the raw store.",
      },
      {
        title: "Fail visibly",
        why: "A missed or stuck run should surface as an alert, not as a silent gap.",
      },
    ],
    implementation: [
      "Scheduled box job with lock, timeout and stale-run recovery.",
      "DuckDB lake build from daily summaries; a separate Supabase project for read models.",
      "Synthetic plates on this site stand in for a real brief.",
    ],
    stack: ["Python", "DuckDB", "Supabase", "cron", "Docker"],
    evidence: [
      {
        class: "SIMULATED",
        label: "Synthetic daily-brief plate",
        sourcePath: "public/images/helio-strap/overview.png",
        sourceUrl: "https://adulsaa-q.pages.dev/images/helio-strap/overview.png",
        note: "Invented figures for layout only. Not personal measurements.",
      },
    ],
    limitations: [
      "Source is private. This case describes architecture and uses a synthetic plate — not a live personal dashboard.",
      "No health measurements, tokens, credentials or profile data are published here.",
    ],
    artifacts: [
      {
        type: "SCREENSHOT",
        src: "/images/helio-strap/overview.png",
        alt: "Dark demonstration dashboard for a wearable brief, with invented step, sleep, heart-rate and stress figures and a four-stage pipeline of ingest, lake, serve and brief.",
        caption:
          "Synthetic sample day. Figures are invented for layout. They are not personal health data.",
        reconstructed: true,
      },
    ],
    services: ["Data pipeline", "Analytical lake", "Operational briefing"],
  },
  {
    slug: "amatis",
    name: "AMATIS",
    displayTitle: "ระบบตัดสินใจพอร์ตแบบมีหลักฐาน — ตอนนี้ยังเป็น demo replay",
    kind: "Research system",
    status: "EXPERIMENTAL",
    summary:
      "A research architecture for ranking multi-asset opportunities after cost, risk and data integrity checks. The public case covers a deterministic historical replay only.",
    context:
      "A decision system is easy to over-claim. This one is built so that cash, wait, no-trade and halt are valid results, and so that missing evidence fails closed.",
    problem:
      "Opportunity ranking across asset classes is misleading unless observations are point-in-time, costs and risk are applied, and the system can honestly report that no edge has been found.",
    impact:
      "Makes the decision path inspectable: point-in-time data, registered checks, a portfolio decision, and an environment permission. Live execution is out of current scope.",
    constraints: [
      "The implementation repository is private. This page is a demo description.",
      "Implemented execution scope is deterministic historical replay only. Live trading is out of scope.",
      "No live brokerage account is used or shown.",
    ],
    input: [
      "Versioned universe configuration",
      "Point-in-time market observations from a reference fixture",
    ],
    system: [
      "Observations must be available at or before the decision time.",
      "A scanner produces candidates; a decision step may return CASH, WAIT, NO_TRADE, UNKNOWN or HALTED.",
      "Risk and environment permission fail closed. Promotion of a version is a separate, authorized step.",
    ],
    decisions: [
      {
        title: "Treat no-trade as a valid outcome",
        why: "The system should not invent a position in order to look active.",
      },
      {
        title: "Keep live execution out of scope until a separate decision gate",
        why: "A replay that is honest is more useful than a live claim that cannot be evidenced.",
      },
      {
        title: "Do not publish a live account or broker credentials",
        why: "This case is a demonstration of process, not an account view.",
      },
    ],
    implementation: [
      "Deterministic replay against a multi-asset reference fixture.",
      "Synthetic symbols and labels on the plate; no market evidence is claimed.",
    ],
    stack: ["Python", "point-in-time datasets", "pytest", "versioned configs"],
    evidence: [
      {
        class: "SIMULATED",
        label: "Synthetic replay plate",
        sourcePath: "public/images/amatis/replay.png",
        sourceUrl: "https://adulsaa-q.pages.dev/images/amatis/replay.png",
        note: "Demo fixture and invented labels. Not a trading signal.",
      },
    ],
    limitations: [
      "Source is private. This is a demo of a deterministic replay, not live trading.",
      "No trading edge has been found. That is an intentional, honest result — not a hidden claim.",
      "The plate uses invented symbols and is not market evidence.",
    ],
    artifacts: [
      {
        type: "SCREENSHOT",
        src: "/images/amatis/replay.png",
        alt: "Dark demonstration plate for a portfolio decision replay, showing a NO_TRADE result, an honest no-edge status, and synthetic symbols with wait, cash and unknown decisions.",
        caption:
          "Demo replay fixture. Not a trading signal, not a live account, and not evidence of a market edge.",
        reconstructed: true,
      },
    ],
    services: ["Decision systems", "Research pipelines", "Data integrity"],
  },
];
