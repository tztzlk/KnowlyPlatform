import { describe, expect, it } from "vitest";
import { computeConsistency, computeSkillDelta } from "./progressService";

describe("computeSkillDelta", () => {
  it("increases low skills more aggressively", () => {
    const deltaLow = computeSkillDelta({ currentLevel: 20, difficulty: 4 });
    const deltaHigh = computeSkillDelta({ currentLevel: 90, difficulty: 4 });
    expect(deltaLow).toBeGreaterThan(deltaHigh);
  });

  it("never returns less than one", () => {
    const delta = computeSkillDelta({ currentLevel: 100, difficulty: 1 });
    expect(delta).toBeGreaterThanOrEqual(1);
  });
});

describe("computeConsistency", () => {
  it("caps consistency at 100", () => {
    expect(computeConsistency(40)).toBe(100);
  });
});
