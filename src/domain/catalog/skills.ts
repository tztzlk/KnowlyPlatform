export type Segment = "school" | "student";

export type SkillSeed = {
  name: string;
  segment: Segment | null;
};

export const SKILLS_CATALOG: SkillSeed[] = [
  { name: "Structured thinking", segment: null },
  { name: "Communication", segment: null },
  { name: "Time management", segment: null },
  { name: "Problem solving", segment: null },
  { name: "Research", segment: null },
  { name: "Math fundamentals", segment: "school" },
  { name: "Academic writing", segment: "school" },
  { name: "Exam strategy", segment: "school" },
  { name: "Portfolio building", segment: "school" },
  { name: "STEM basics", segment: "school" },
  { name: "JavaScript", segment: "student" },
  { name: "SQL", segment: "student" },
  { name: "Algorithms", segment: "student" },
  { name: "Debugging", segment: "student" },
  { name: "System design basics", segment: "student" },
];
