export const STRENGTH_THEMES = [
  "Analytical",
  "Builder",
  "Executor",
  "Strategist",
  "Communicator",
  "Explorer",
  "Stabilizer",
  "DetailOriented",
] as const;

export type StrengthTheme = (typeof STRENGTH_THEMES)[number];

export const WORK_STYLE_AXES = [
  "peopleVsSystems",
  "abstractVsConcrete",
  "riskVsStability",
  "speedVsDepth",
  "autonomyVsStructure",
] as const;

export type WorkStyleAxis = (typeof WORK_STYLE_AXES)[number];

export type TrackSlug =
  | "backend-engineering"
  | "frontend-engineering"
  | "cybersecurity-blue-team"
  | "cybersecurity-red-team"
  | "data-analytics"
  | "data-engineering"
  | "product-management"
  | "devops-sre";

export type TrackStrengthWeights = Record<StrengthTheme, number>;

export type TrackDefinition = {
  slug: TrackSlug;
  name: string;
  summary: string;
  segment: "student";
  weights: TrackStrengthWeights;
  skills: string[];
};

export type TrackTaskTemplateSeed = {
  trackSlug: TrackSlug;
  title: string;
  description: string;
  estimatedMin: number;
  difficulty: 1 | 2 | 3;
  skills: string[];
  outcomeDelta: 1 | 2 | 3;
  order: number;
};

export type TrackProjectTemplateSeed = {
  trackSlug: TrackSlug;
  title: string;
  description: string;
  expectedOutput: string;
  order: number;
};

