type OutcomeInput = {
  segment: "school" | "student";
  completionRate: number;
  averageSkill: number;
  consistency: number;
  projectsScore?: number;
};

export function computeOutcomeProbability(input: OutcomeInput) {
  if (input.segment === "school") {
    const probability =
      input.completionRate * 0.4 + input.averageSkill * 0.35 + input.consistency * 0.25;
    return Math.round(Math.min(100, probability));
  }

  const projects = input.projectsScore ?? 0;
  const probability =
    input.completionRate * 0.35 + input.averageSkill * 0.35 + input.consistency * 0.15 + projects * 0.15;
  return Math.round(Math.min(100, probability));
}
