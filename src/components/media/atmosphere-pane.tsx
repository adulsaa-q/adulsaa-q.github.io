type Tone = "teal" | "gold" | "violet";
type Kind = "area" | "bars" | "flow";

const PRESETS: Record<string, { tone: Tone; kind: Kind }> = {
  "helio-strap": { tone: "teal", kind: "area" },
  "ecommerce-sales-pipeline": { tone: "gold", kind: "bars" },
  "finance-etl-pipeline": { tone: "violet", kind: "flow" },
  amatis: { tone: "violet", kind: "flow" },
  "shopee-thailand-analytics": { tone: "gold", kind: "area" },
  timelimit: { tone: "teal", kind: "bars" },
  "schema-map": { tone: "violet", kind: "flow" },
  "ai-brand-tracker": { tone: "gold", kind: "area" },
  "ai-command-center": { tone: "teal", kind: "flow" },
  "schema-compass": { tone: "teal", kind: "flow" },
};

export function atmosphereFor(slug: string): { tone: Tone; kind: Kind } {
  return PRESETS[slug] ?? { tone: "teal", kind: "area" };
}

function Grid() {
  return (
    <g className="atmosphere-chart__grid" stroke="currentColor">
      <path d="M0 42 H520 M0 84 H520 M0 126 H520" />
      <path d="M104 0 V168 M208 0 V168 M312 0 V168 M416 0 V168" />
    </g>
  );
}

function AreaChart() {
  return (
    <>
      <Grid />
      <path
        className="atmosphere-chart__area"
        d="M0,124 C70,122 90,96 150,98 C210,100 230,68 310,64 C390,60 410,40 520,32 L520,168 L0,168 Z"
      />
      <path
        className="atmosphere-chart__stroke"
        d="M0,124 C70,122 90,96 150,98 C210,100 230,68 310,64 C390,60 410,40 520,32"
      />
    </>
  );
}

function BarChart() {
  const bars = [
    [48, 96],
    [108, 78],
    [168, 110],
    [228, 64],
    [288, 88],
    [348, 52],
    [408, 72],
    [468, 44],
  ] as const;
  return (
    <>
      <Grid />
      {bars.map(([x, top]) => (
        <rect
          key={x}
          className="atmosphere-chart__bar"
          x={x}
          y={top}
          width="28"
          height={148 - top}
          rx="4"
        />
      ))}
    </>
  );
}

function FlowChart() {
  return (
    <>
      <Grid />
      <g className="atmosphere-chart__stroke" fill="none">
        <circle cx="70" cy="84" r="14" />
        <path d="M84,84 H170" />
        <rect x="170" y="62" width="88" height="44" rx="10" />
        <path d="M258,84 H348" />
        <rect x="348" y="62" width="112" height="44" rx="10" />
      </g>
    </>
  );
}

const CHART = {
  area: AreaChart,
  bars: BarChart,
  flow: FlowChart,
};

export function AtmosphereChart({
  tone,
  kind,
  className,
}: {
  tone: Tone;
  kind: Kind;
  className?: string;
}) {
  const Chart = CHART[kind];
  return (
    <svg
      className={`atmosphere-chart atmosphere-chart--${tone}${className ? ` ${className}` : ""}`}
      viewBox="0 0 520 168"
      width="520"
      height="168"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <Chart />
    </svg>
  );
}
