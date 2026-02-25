import type { Segment } from "@/domain/catalog/skills";

export type RoadmapTaskTemplate = {
  title: string;
  description: string;
  estimatedMinutes: number;
  difficulty: number;
};

export type RoadmapStageTemplate = {
  title: string;
  tasks: RoadmapTaskTemplate[];
};

type TemplateMap = Record<Segment, Record<string, RoadmapStageTemplate[]>>;

export const ROADMAP_TEMPLATES: TemplateMap = {
  school: {
    STEM: [
      {
        title: "Foundations",
        tasks: [
          {
            title: "Math sprint",
            description: "Solve 10 focused algebra problems.",
            estimatedMinutes: 30,
            difficulty: 2,
          },
          {
            title: "Physics recap",
            description: "Summarize one mechanics topic in notes.",
            estimatedMinutes: 25,
            difficulty: 2,
          },
        ],
      },
      {
        title: "Applications",
        tasks: [
          {
            title: "University shortlist",
            description: "Draft 3 target universities and reasons.",
            estimatedMinutes: 35,
            difficulty: 3,
          },
        ],
      },
    ],
    IT: [
      {
        title: "Foundations",
        tasks: [
          {
            title: "Logic training",
            description: "Complete a 20-minute logic problem set.",
            estimatedMinutes: 20,
            difficulty: 2,
          },
        ],
      },
    ],
  },
  student: {
    Frontend: [
      {
        title: "Core skills",
        tasks: [
          {
            title: "Build responsive component",
            description: "Create one responsive card layout.",
            estimatedMinutes: 40,
            difficulty: 3,
          },
          {
            title: "React state drill",
            description: "Implement form validation with local state.",
            estimatedMinutes: 35,
            difficulty: 3,
          },
        ],
      },
      {
        title: "Portfolio",
        tasks: [
          {
            title: "Case-study draft",
            description: "Write one project case-study structure.",
            estimatedMinutes: 30,
            difficulty: 2,
          },
        ],
      },
    ],
    Data: [
      {
        title: "Core skills",
        tasks: [
          {
            title: "SQL warmup",
            description: "Solve 10 SQL queries on joins.",
            estimatedMinutes: 40,
            difficulty: 3,
          },
        ],
      },
    ],
    Cyber: [
      {
        title: "Core skills",
        tasks: [
          {
            title: "Threat model basics",
            description: "Create a simple STRIDE-based checklist.",
            estimatedMinutes: 45,
            difficulty: 3,
          },
        ],
      },
    ],
  },
};

export function getRoadmapTemplate(segment: Segment, direction: string) {
  const segmentTemplates = ROADMAP_TEMPLATES[segment];
  return segmentTemplates[direction] ?? Object.values(segmentTemplates)[0];
}
