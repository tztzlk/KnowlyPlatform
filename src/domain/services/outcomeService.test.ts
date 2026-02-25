import { describe, expect, it } from "vitest";
import { computeOutcomeProbability } from "./outcomeService";

describe("computeOutcomeProbability", () => {
  it("computes school probability", () => {
    const result = computeOutcomeProbability({
      segment: "school",
      completionRate: 50,
      averageSkill: 60,
      consistency: 70,
    });
    expect(result).toBeGreaterThan(0);
    expect(result).toBeLessThanOrEqual(100);
  });

  it("computes student probability with projects", () => {
    const withoutProjects = computeOutcomeProbability({
      segment: "student",
      completionRate: 50,
      averageSkill: 50,
      consistency: 50,
      projectsScore: 0,
    });
    const withProjects = computeOutcomeProbability({
      segment: "student",
      completionRate: 50,
      averageSkill: 50,
      consistency: 50,
      projectsScore: 100,
    });
    expect(withProjects).toBeGreaterThan(withoutProjects);
  });
});
