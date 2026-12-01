"use client";

import { useId, useMemo, useState } from "react";

import {
  categories,
  type Category,
  type Region,
  regions,
  summarize,
} from "@/content/signal-desk";

const baht = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "THB",
  maximumFractionDigits: 0,
});

const compact = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

const percent = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 1,
});

function formatWeek(value: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Bangkok",
  }).format(new Date(`${value}T00:00:00+07:00`));
}

export function SignalDeskBoard() {
  const regionId = useId();
  const categoryId = useId();
  const [region, setRegion] = useState<Region>("All regions");
  const [category, setCategory] = useState<Category>("All categories");
  const totals = useMemo(() => summarize(region, category), [region, category]);

  const maxRevenue = Math.max(...totals.series.map((point) => point.revenue), 1);
  const chartWidth = 720;
  const chartHeight = 220;
  const padX = 16;
  const padY = 20;
  const innerWidth = chartWidth - padX * 2;
  const innerHeight = chartHeight - padY * 2;
  const step = totals.series.length > 1 ? innerWidth / (totals.series.length - 1) : innerWidth;

  const points = totals.series.map((point, index) => {
    const x = padX + index * step;
    const y = padY + innerHeight - (point.revenue / maxRevenue) * innerHeight;
    return { ...point, x, y };
  });

  const line = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
  const area = `${line} L ${points.at(-1)?.x ?? padX} ${padY + innerHeight} L ${padX} ${padY + innerHeight} Z`;

  return (
    <section className="signal-desk" aria-labelledby="signal-desk-title">
      <div className="signal-desk__toolbar chrome-glass">
        <h2 id="signal-desk-title" className="signal-desk__title">
          Eight-week merchandising pulse
        </h2>
        <p className="signal-desk__disclaimer">100% synthetic demonstration data.</p>
        <form className="signal-desk__filters" onSubmit={(event) => event.preventDefault()}>
          <div className="signal-desk__field">
            <label htmlFor={regionId}>Region</label>
            <select
              id={regionId}
              value={region}
              onChange={(event) => setRegion(event.target.value as Region)}
            >
              {regions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div className="signal-desk__field">
            <label htmlFor={categoryId}>Category</label>
            <select
              id={categoryId}
              value={category}
              onChange={(event) => setCategory(event.target.value as Category)}
            >
              {categories.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </form>
      </div>

      <div className="signal-desk__live" aria-live="polite" aria-atomic="true">
        Showing {region}, {category}. Revenue {baht.format(totals.revenue)} from{" "}
        {compact.format(totals.orders)} orders.
      </div>

      <ul className="signal-desk__kpis">
        <li className="signal-desk__kpi chrome-glass">
          <p>Revenue</p>
          <p className="signal-desk__value">{baht.format(totals.revenue)}</p>
        </li>
        <li className="signal-desk__kpi chrome-glass">
          <p>Orders</p>
          <p className="signal-desk__value">{compact.format(totals.orders)}</p>
        </li>
        <li className="signal-desk__kpi chrome-glass">
          <p>Conversion</p>
          <p className="signal-desk__value">{percent.format(totals.conversion)}</p>
        </li>
        <li className="signal-desk__kpi chrome-glass">
          <p>Average order</p>
          <p className="signal-desk__value">{baht.format(totals.averageOrder)}</p>
        </li>
      </ul>

      <figure className="signal-desk__chart chrome-glass">
        <figcaption>Weekly revenue for the selected filters</figcaption>
        <svg
          role="img"
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          aria-label={`Weekly revenue chart from ${formatWeek(points[0].week)} to ${formatWeek(points.at(-1)!.week)}. Peak week is ${formatWeek(
            points.reduce((best, point) => (point.revenue > best.revenue ? point : best)).week,
          )}.`}
        >
          <title>Weekly revenue</title>
          <path className="signal-desk__area" d={area} />
          <path className="signal-desk__line" d={line} fill="none" />
          {points.map((point) => (
            <g key={point.week}>
              <circle className="signal-desk__dot" cx={point.x} cy={point.y} r="4" />
              <text className="signal-desk__tick" x={point.x} y={chartHeight - 2} textAnchor="middle">
                {formatWeek(point.week)}
              </text>
            </g>
          ))}
        </svg>
      </figure>

      <div className="signal-desk__table-wrap chrome-glass">
        <table className="signal-desk__table">
          <caption>
            {category === "All categories" ? "Revenue by category" : "Revenue by region"} for the
            selected filters
          </caption>
          <thead>
            <tr>
              <th scope="col">{category === "All categories" ? "Category" : "Region"}</th>
              <th scope="col">Revenue</th>
              <th scope="col">Orders</th>
            </tr>
          </thead>
          <tbody>
            {totals.breakdown.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{baht.format(row.revenue)}</td>
                <td>{compact.format(row.orders)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
