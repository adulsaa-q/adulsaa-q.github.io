// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import SignalDeskPage, { metadata } from "@/app/lab/signal-desk/page";
import { summarize } from "@/content/signal-desk";

afterEach(cleanup);

const compact = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

describe("Signal Desk", () => {
  it("renders the default all-regions view with synthetic data, filters, and a chart", () => {
    const html = render(<SignalDeskPage />).container.innerHTML;
    const totals = summarize("All regions", "All categories");

    expect(html).toContain('id="main-content"');
    expect(html).toContain("100% synthetic demonstration data");
    expect(html).toContain("Weekly revenue");
    expect(screen.getByLabelText("Region")).toHaveProperty("value", "All regions");
    expect(screen.getByLabelText("Category")).toHaveProperty("value", "All categories");
    expect(html).toContain(compact.format(totals.orders));
    expect(metadata.title).toBe("Signal Desk");
    expect(metadata.openGraph).toMatchObject({
      images: [expect.objectContaining({ url: "https://adulsaa-q.pages.dev/og/lab-signal-desk.png" })],
    });
  });

  it("updates the live summary when a region is selected", async () => {
    const user = userEvent.setup();
    render(<SignalDeskPage />);

    await user.selectOptions(screen.getByLabelText("Region"), "North");

    const totals = summarize("North", "All categories");
    const live = screen.getByText(/Showing North, All categories/);
    expect(live).toBeTruthy();
    expect(live.textContent).toContain(compact.format(totals.orders));
  });
});
