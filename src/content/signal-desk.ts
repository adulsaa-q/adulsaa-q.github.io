export const regions = ["All regions", "North", "Central", "South", "East"] as const;
export const categories = ["All categories", "Apparel", "Grocery", "Home", "Electronics"] as const;

export type Region = (typeof regions)[number];
export type Category = (typeof categories)[number];

export type WeeklyPoint = {
  week: string;
  region: Exclude<Region, "All regions">;
  category: Exclude<Category, "All categories">;
  revenue: number;
  orders: number;
  sessions: number;
};

const regionFactors: Record<Exclude<Region, "All regions">, number> = {
  North: 0.82,
  Central: 1.24,
  South: 0.91,
  East: 0.76,
};

const categoryFactors: Record<Exclude<Category, "All categories">, number> = {
  Apparel: 1.05,
  Grocery: 1.18,
  Home: 0.84,
  Electronics: 1.32,
};

const weeks = [
  "2026-09-07",
  "2026-09-14",
  "2026-09-21",
  "2026-09-28",
  "2026-10-05",
  "2026-10-12",
  "2026-10-19",
  "2026-10-26",
];

function hash(value: string): number {
  return [...value].reduce((sum, char) => (sum * 33 + char.charCodeAt(0)) % 997, 7);
}

export const weeklyPoints: WeeklyPoint[] = weeks.flatMap((week, weekIndex) =>
  (Object.keys(regionFactors) as Array<Exclude<Region, "All regions">>).flatMap((region) =>
    (Object.keys(categoryFactors) as Array<Exclude<Category, "All categories">>).map((category) => {
      const mix = hash(`${week}-${region}-${category}`);
      const trend = 1 + weekIndex * 0.018;
      const season = 1 + Math.sin(weekIndex / 2.2) * 0.08;
      const revenue = Math.round(
        184000 * regionFactors[region] * categoryFactors[category] * trend * season * (0.92 + (mix % 17) / 100),
      );
      const orders = Math.round(revenue / (620 + (mix % 90)));
      const sessions = Math.round(orders * (18 + (mix % 9)) + 400);

      return { week, region, category, revenue, orders, sessions };
    }),
  ),
);

export type DeskTotals = {
  revenue: number;
  orders: number;
  conversion: number;
  averageOrder: number;
  series: { week: string; revenue: number }[];
  breakdown: { label: string; revenue: number; orders: number }[];
};

export function summarize(region: Region, category: Category): DeskTotals {
  const rows = weeklyPoints.filter(
    (row) =>
      (region === "All regions" || row.region === region) &&
      (category === "All categories" || row.category === category),
  );

  const revenue = rows.reduce((sum, row) => sum + row.revenue, 0);
  const orders = rows.reduce((sum, row) => sum + row.orders, 0);
  const sessions = rows.reduce((sum, row) => sum + row.sessions, 0);

  const series = weeks.map((week) => ({
    week,
    revenue: rows.filter((row) => row.week === week).reduce((sum, row) => sum + row.revenue, 0),
  }));

  const groupKey = category === "All categories" ? "category" : "region";
  const labels =
    groupKey === "category"
      ? (Object.keys(categoryFactors) as Array<Exclude<Category, "All categories">>)
      : (Object.keys(regionFactors) as Array<Exclude<Region, "All regions">>);

  const breakdown = labels
    .map((label) => {
      const group = rows.filter((row) => row[groupKey] === label);
      return {
        label,
        revenue: group.reduce((sum, row) => sum + row.revenue, 0),
        orders: group.reduce((sum, row) => sum + row.orders, 0),
      };
    })
    .sort((a, b) => b.revenue - a.revenue);

  return {
    revenue,
    orders,
    conversion: sessions === 0 ? 0 : orders / sessions,
    averageOrder: orders === 0 ? 0 : revenue / orders,
    series,
    breakdown,
  };
}
