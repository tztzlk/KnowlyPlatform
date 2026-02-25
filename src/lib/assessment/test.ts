import {
  STRENGTH_THEMES,
  type StrengthTheme,
  type WorkStyleAxis,
  WORK_STYLE_AXES,
  type TrackSlug,
} from "./catalog";

export type Likert = 1 | 2 | 3 | 4 | 5;

export type StrengthQuestion = {
  id: string;
  prompt: string;
  theme: StrengthTheme;
};

export type WorkStyleQuestion = {
  id: string;
  prompt: string;
  axis: WorkStyleAxis;
  /** +1 means higher score leans toward first pole in axis name; -1 means opposite pole. */
  direction: 1 | -1;
};

export type InterestOption = {
  id: string;
  label: string;
  trackSlug: TrackSlug;
};

export type InterestQuestion = {
  id: string;
  prompt: string;
  options: InterestOption[];
};

export const STRENGTH_QUESTIONS: StrengthQuestion[] = [
  {
    id: "s1",
    prompt:
      "I naturally look for patterns and structure in messy information.",
    theme: "Analytical",
  },
  {
    id: "s2",
    prompt:
      "I enjoy breaking down complex problems into small, logical steps.",
    theme: "Analytical",
  },
  {
    id: "s3",
    prompt:
      "I like turning ideas into concrete systems or tools that others can use.",
    theme: "Builder",
  },
  {
    id: "s4",
    prompt:
      "I often start side projects or experiments to learn by building.",
    theme: "Builder",
  },
  {
    id: "s5",
    prompt:
      "I feel satisfied when I finish tasks and close loops, even if they’re not glamorous.",
    theme: "Executor",
  },
  {
    id: "s6",
    prompt:
      "When I commit to something, I reliably follow through on the work.",
    theme: "Executor",
  },
  {
    id: "s7",
    prompt:
      "I often think a few steps ahead and consider long-term consequences.",
    theme: "Strategist",
  },
  {
    id: "s8",
    prompt:
      "I like comparing different paths and choosing the one that best fits the goal.",
    theme: "Strategist",
  },
  {
    id: "s9",
    prompt:
      "I can usually explain technical or complex topics in a way others understand.",
    theme: "Communicator",
  },
  {
    id: "s10",
    prompt:
      "I enjoy giving feedback, writing docs, or presenting findings to others.",
    theme: "Communicator",
  },
  {
    id: "s11",
    prompt:
      "I’m curious about new tools, fields, or ideas and like exploring them on my own.",
    theme: "Explorer",
  },
  {
    id: "s12",
    prompt:
      "I’m comfortable trying things that might not work just to see what happens.",
    theme: "Explorer",
  },
  {
    id: "s13",
    prompt:
      "I’m good at keeping systems stable and spotting when something might break.",
    theme: "Stabilizer",
  },
  {
    id: "s14",
    prompt:
      "I like creating routines or checklists that reduce surprises over time.",
    theme: "Stabilizer",
  },
  {
    id: "s15",
    prompt:
      "I notice small inconsistencies or mistakes that other people often miss.",
    theme: "DetailOriented",
  },
  {
    id: "s16",
    prompt:
      "I’m comfortable reviewing my work carefully, even when it’s a bit tedious.",
    theme: "DetailOriented",
  },
  {
    id: "s17",
    prompt:
      "I like understanding how different pieces of a system connect end to end.",
    theme: "Analytical",
  },
  {
    id: "s18",
    prompt:
      "I get energy from seeing real users or teammates benefit from my work.",
    theme: "Communicator",
  },
];

export const WORK_STYLE_QUESTIONS: WorkStyleQuestion[] = [
  {
    id: "w1",
    prompt:
      "I prefer roles where I work directly with people rather than mostly with systems.",
    axis: "peopleVsSystems",
    direction: 1,
  },
  {
    id: "w2",
    prompt:
      "Given the choice, I’d rather architect or improve systems than spend most of my time in meetings.",
    axis: "peopleVsSystems",
    direction: -1,
  },
  {
    id: "w3",
    prompt:
      "I enjoy working with abstract ideas even if they don’t map to a concrete example immediately.",
    axis: "abstractVsConcrete",
    direction: 1,
  },
  {
    id: "w4",
    prompt:
      "I prefer concrete, hands-on tasks with clear inputs and outputs.",
    axis: "abstractVsConcrete",
    direction: -1,
  },
  {
    id: "w5",
    prompt:
      "I’m comfortable taking calculated risks if the potential upside is meaningful.",
    axis: "riskVsStability",
    direction: 1,
  },
  {
    id: "w6",
    prompt:
      "I prefer predictable, low-risk work even if it’s a bit less exciting.",
    axis: "riskVsStability",
    direction: -1,
  },
  {
    id: "w7",
    prompt:
      "I like moving quickly, even if I need to revisit decisions later.",
    axis: "speedVsDepth",
    direction: 1,
  },
  {
    id: "w8",
    prompt:
      "I prefer digging deep into fewer topics rather than touching many topics lightly.",
    axis: "speedVsDepth",
    direction: -1,
  },
  {
    id: "w9",
    prompt:
      "I’m happiest when I have a lot of freedom in how I work day to day.",
    axis: "autonomyVsStructure",
    direction: 1,
  },
  {
    id: "w10",
    prompt:
      "I like having clear structure, expectations, and check-ins from others.",
    axis: "autonomyVsStructure",
    direction: -1,
  },
];

export const INTEREST_QUESTIONS: InterestQuestion[] = [
  {
    id: "i1",
    prompt:
      "Which type of work sounds more energizing for you right now?",
    options: [
      {
        id: "i1-backend",
        label: "Designing APIs and backend services",
        trackSlug: "backend-engineering",
      },
      {
        id: "i1-frontend",
        label: "Building user interfaces and interactions",
        trackSlug: "frontend-engineering",
      },
      {
        id: "i1-data",
        label: "Working with data and insights",
        trackSlug: "data-analytics",
      },
    ],
  },
  {
    id: "i2",
    prompt: "What kind of responsibility feels most interesting?",
    options: [
      {
        id: "i2-blue",
        label: "Keeping systems secure and monitored",
        trackSlug: "cybersecurity-blue-team",
      },
      {
        id: "i2-red",
        label: "Trying to break systems to find weaknesses",
        trackSlug: "cybersecurity-red-team",
      },
      {
        id: "i2-devops",
        label: "Keeping services reliable in production",
        trackSlug: "devops-sre",
      },
    ],
  },
  {
    id: "i3",
    prompt: "Which day sounds closer to your ideal?",
    options: [
      {
        id: "i3-pm",
        label:
          "Talking to users, aligning stakeholders, and clarifying direction",
        trackSlug: "product-management",
      },
      {
        id: "i3-data-eng",
        label: "Building data pipelines and infrastructure for others",
        trackSlug: "data-engineering",
      },
      {
        id: "i3-backend",
        label: "Designing and coding backend services",
        trackSlug: "backend-engineering",
      },
    ],
  },
  {
    id: "i4",
    prompt:
      "If you had to pick one track to learn for the next month, which feels most appealing?",
    options: [
      {
        id: "i4-frontend",
        label: "Frontend engineering",
        trackSlug: "frontend-engineering",
      },
      {
        id: "i4-data",
        label: "Data analytics or data engineering",
        trackSlug: "data-analytics",
      },
      {
        id: "i4-cyber",
        label: "Cybersecurity (blue or red team)",
        trackSlug: "cybersecurity-blue-team",
      },
    ],
  },
];

export type StrengthAnswers = Record<string, Likert>;
export type WorkStyleAnswers = Record<string, Likert>;
export type InterestAnswers = Record<string, string>; // questionId -> optionId

export type StrengthScores = Record<StrengthTheme, number>;
export type WorkStyleScores = Record<WorkStyleAxis, number>;
export type InterestSignals = Record<TrackSlug, number>;

export function computeStrengthScores(
  answers: StrengthAnswers,
): { scores: StrengthScores; topThemes: StrengthTheme[] } {
  const themeSums: Record<StrengthTheme, number> = Object.fromEntries(
    STRENGTH_THEMES.map((t) => [t, 0]),
  ) as StrengthScores;
  const themeCounts: Record<StrengthTheme, number> = Object.fromEntries(
    STRENGTH_THEMES.map((t) => [t, 0]),
  ) as Record<StrengthTheme, number>;

  for (const q of STRENGTH_QUESTIONS) {
    const raw = answers[q.id];
    if (!raw) continue;
    themeSums[q.theme] += raw;
    themeCounts[q.theme] += 1;
  }

  const scores: StrengthScores = { ...themeSums };

  for (const theme of STRENGTH_THEMES) {
    const count = themeCounts[theme] || 1;
    const min = 1 * count;
    const max = 5 * count;
    const sum = themeSums[theme];
    const normalized =
      max === min ? 0 : Math.max(0, Math.min(1, (sum - min) / (max - min)));
    scores[theme] = Math.round(normalized * 100);
  }

  const topThemes = [...STRENGTH_THEMES]
    .sort((a, b) => scores[b] - scores[a])
    .slice(0, 5);

  return { scores, topThemes };
}

export function computeWorkStyleScores(
  answers: WorkStyleAnswers,
): WorkStyleScores {
  const axisTotals: Record<WorkStyleAxis, number> = Object.fromEntries(
    WORK_STYLE_AXES.map((a) => [a, 0]),
  ) as Record<WorkStyleAxis, number>;
  const axisCounts: Record<WorkStyleAxis, number> = Object.fromEntries(
    WORK_STYLE_AXES.map((a) => [a, 0]),
  ) as Record<WorkStyleAxis, number>;

  function likertToCentered(v: Likert): number {
    // 1..5 -> -2..+2
    return v - 3;
  }

  for (const q of WORK_STYLE_QUESTIONS) {
    const raw = answers[q.id];
    if (!raw) continue;
    const centered = likertToCentered(raw) * q.direction;
    axisTotals[q.axis] += centered;
    axisCounts[q.axis] += 1;
  }

  const scores: WorkStyleScores = { ...axisTotals };

  for (const axis of WORK_STYLE_AXES) {
    const total = axisTotals[axis];
    const count = axisCounts[axis] || 1;
    const avg = total / count; // range roughly -2..+2
    const normalized = Math.max(-1, Math.min(1, avg / 2)); // scale to -1..1
    scores[axis] = Math.round(normalized * 100); // -100..+100
  }

  return scores;
}

export function computeInterestSignals(
  answers: InterestAnswers,
): InterestSignals {
  const signals: InterestSignals = {
    "backend-engineering": 0,
    "frontend-engineering": 0,
    "cybersecurity-blue-team": 0,
    "cybersecurity-red-team": 0,
    "data-analytics": 0,
    "data-engineering": 0,
    "product-management": 0,
    "devops-sre": 0,
  };

  const optionById = new Map<string, InterestOption>();
  for (const q of INTEREST_QUESTIONS) {
    for (const opt of q.options) {
      optionById.set(opt.id, opt);
    }
  }

  for (const [questionId, optionId] of Object.entries(answers)) {
    if (!questionId || !optionId) continue;
    const opt = optionById.get(optionId);
    if (!opt) continue;
    signals[opt.trackSlug] += 1;
  }

  return signals;
}

