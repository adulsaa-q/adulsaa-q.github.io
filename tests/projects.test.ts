import { describe, expect, it } from "vitest";

import { projects } from "@/content/projects";
import { validateProjects } from "@/lib/content-validation";

describe("portfolio content", () => {
  it("contains the featured and current system case studies", () => {
    expect(projects.filter((project) => project.status === "FEATURED").length).toBeGreaterThanOrEqual(4);
    expect(projects.map((project) => project.slug)).toEqual(
      expect.arrayContaining([
        "helio-strap",
        "amatis",
        "ecommerce-sales-pipeline",
        "shopee-thailand-analytics",
        "finance-etl-pipeline",
        "timelimit",
        "ai-brand-tracker",
        "ai-command-center",
      ]),
    );
    expect(projects[0].slug).toBe("helio-strap");
    expect(projects.map((project) => project.slug)).not.toContain("power-bi-design-kb");
  });

  it("passes the evidence integrity validator", () => {
    expect(validateProjects(projects)).toEqual([]);
  });
});
