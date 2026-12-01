import { describe, expect, it } from "vitest";

import { publishPowerBiDesignKb } from "@/content/flags";
import { pendingProjects } from "@/content/pending-projects";
import { projects } from "@/content/projects";

describe("publication flags", () => {
  it("keeps the Power BI Design KB prepared but out of navigation until approved", () => {
    expect(publishPowerBiDesignKb).toBe(false);
    expect(pendingProjects.map((project) => project.slug)).toContain("power-bi-design-kb");
    expect(projects.map((project) => project.slug)).not.toContain("power-bi-design-kb");
  });
});
