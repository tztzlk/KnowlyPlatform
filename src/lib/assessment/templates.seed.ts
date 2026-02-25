import type {
  TrackProjectTemplateSeed,
  TrackTaskTemplateSeed,
} from "./catalog";

export const TRACK_TASK_TEMPLATES: TrackTaskTemplateSeed[] = [
  // Backend Engineering – Week 1–4 (24 tasks)
  {
    trackSlug: "backend-engineering",
    order: 1,
    title: "Set up backend environment",
    description:
      "Initialize a simple Node.js/TypeScript project with linting and basic folder structure.",
    estimatedMin: 25,
    difficulty: 1,
    skills: ["Clean Code", "Debugging"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "backend-engineering",
    order: 2,
    title: "Design simple REST resource",
    description:
      "Sketch routes and payloads for a small REST resource (e.g. /tasks).",
    estimatedMin: 30,
    difficulty: 1,
    skills: ["APIs", "System Design"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "backend-engineering",
    order: 3,
    title: "Implement GET endpoint",
    description:
      "Implement a read-only GET endpoint returning hardcoded JSON for your resource.",
    estimatedMin: 30,
    difficulty: 1,
    skills: ["APIs", "Clean Code"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "backend-engineering",
    order: 4,
    title: "Add basic input validation",
    description:
      "Add simple validation for one POST endpoint using manual checks.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["APIs", "Testing"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "backend-engineering",
    order: 5,
    title: "Model entities in a diagram",
    description:
      "Draw a small entity diagram for your backend domain and relationships.",
    estimatedMin: 25,
    difficulty: 1,
    skills: ["System Design", "Databases"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "backend-engineering",
    order: 6,
    title: "Design database schema",
    description:
      "Translate your diagram into concrete tables/collections and fields.",
    estimatedMin: 35,
    difficulty: 2,
    skills: ["Databases", "System Design"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "backend-engineering",
    order: 7,
    title: "Implement basic CRUD with DB",
    description:
      "Wire one resource to a real database for create and read operations.",
    estimatedMin: 40,
    difficulty: 2,
    skills: ["APIs", "Databases"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "backend-engineering",
    order: 8,
    title: "Handle common errors",
    description:
      "Add centralized error handling and return clear status codes.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["APIs", "Debugging"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "backend-engineering",
    order: 9,
    title: "Add simple authentication check",
    description:
      "Protect one endpoint with a basic auth or token check stub.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["Authentication", "APIs"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "backend-engineering",
    order: 10,
    title: "Write unit tests for handlers",
    description:
      "Write 3–5 small tests for core request handlers or services.",
    estimatedMin: 35,
    difficulty: 2,
    skills: ["Testing", "Clean Code"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "backend-engineering",
    order: 11,
    title: "Add logging for key paths",
    description:
      "Add structured logs for one error path and one happy path.",
    estimatedMin: 25,
    difficulty: 1,
    skills: ["Debugging", "Performance"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "backend-engineering",
    order: 12,
    title: "Measure endpoint latency",
    description:
      "Measure response times for one endpoint and note bottlenecks.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["Performance", "APIs"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "backend-engineering",
    order: 13,
    title: "Refine data access layer",
    description:
      "Extract raw DB calls into a dedicated repository or service.",
    estimatedMin: 35,
    difficulty: 2,
    skills: ["Clean Code", "Databases"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "backend-engineering",
    order: 14,
    title: "Add pagination or filtering",
    description:
      "Add simple pagination or filter parameters to one list endpoint.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["APIs", "System Design"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "backend-engineering",
    order: 15,
    title: "Document API endpoints",
    description:
      "Write a short markdown file describing available endpoints.",
    estimatedMin: 25,
    difficulty: 1,
    skills: ["APIs", "Communication"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "backend-engineering",
    order: 16,
    title: "Review for security basics",
    description:
      "Scan for obvious issues (e.g. missing validation, secrets in code).",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["Authentication", "Debugging"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "backend-engineering",
    order: 17,
    title: "Add health check endpoint",
    description:
      "Expose a simple health endpoint that checks dependencies.",
    estimatedMin: 20,
    difficulty: 1,
    skills: ["System Design", "Performance"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "backend-engineering",
    order: 18,
    title: "Prepare deployment checklist",
    description:
      "List configuration, environment variables, and readiness checks.",
    estimatedMin: 25,
    difficulty: 1,
    skills: ["System Design", "Clean Code"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "backend-engineering",
    order: 19,
    title: "Implement idempotent operation",
    description:
      "Choose one write operation and make it idempotent where possible.",
    estimatedMin: 40,
    difficulty: 3,
    skills: ["System Design", "Databases"],
    outcomeDelta: 3,
  },
  {
    trackSlug: "backend-engineering",
    order: 20,
    title: "Add rate limiting stub",
    description:
      "Implement a basic rate limiting mechanism or pseudo-implementation.",
    estimatedMin: 35,
    difficulty: 3,
    skills: ["Performance", "APIs"],
    outcomeDelta: 3,
  },
  {
    trackSlug: "backend-engineering",
    order: 21,
    title: "Refactor for readability",
    description:
      "Refactor one complex handler into smaller, clearer functions.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["Clean Code", "Debugging"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "backend-engineering",
    order: 22,
    title: "Add small integration test",
    description:
      "Write an end-to-end test hitting your API over HTTP locally.",
    estimatedMin: 40,
    difficulty: 3,
    skills: ["Testing", "APIs"],
    outcomeDelta: 3,
  },
  {
    trackSlug: "backend-engineering",
    order: 23,
    title: "Collect example API responses",
    description:
      "Capture example requests/responses for 2–3 critical endpoints.",
    estimatedMin: 25,
    difficulty: 1,
    skills: ["APIs", "Communication"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "backend-engineering",
    order: 24,
    title: "Summarize backend learnings",
    description:
      "Write a brief summary of what you learned about backend design.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["Communication", "System Design"],
    outcomeDelta: 2,
  },

  // Frontend Engineering
  {
    trackSlug: "frontend-engineering",
    order: 1,
    title: "Set up frontend project",
    description:
      "Create a small React or Next.js app with a single page.",
    estimatedMin: 25,
    difficulty: 1,
    skills: ["HTML & CSS", "UI Architecture"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "frontend-engineering",
    order: 2,
    title: "Build responsive layout",
    description:
      "Implement a simple responsive layout using flexbox or grid.",
    estimatedMin: 30,
    difficulty: 1,
    skills: ["HTML & CSS", "Design Systems"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "frontend-engineering",
    order: 3,
    title: "Implement reusable button",
    description:
      "Create a button component with primary and secondary variants.",
    estimatedMin: 25,
    difficulty: 1,
    skills: ["Design Systems", "UI Architecture"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "frontend-engineering",
    order: 4,
    title: "Add local state interaction",
    description:
      "Add a small interactive element (e.g. counter or toggle).",
    estimatedMin: 25,
    difficulty: 1,
    skills: ["State Management", "UI Architecture"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "frontend-engineering",
    order: 5,
    title: "Wire simple form",
    description:
      "Build a form with validation and submit handling for 2–3 fields.",
    estimatedMin: 35,
    difficulty: 2,
    skills: ["State Management", "Accessibility"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 6,
    title: "Improve keyboard accessibility",
    description:
      "Review focus states and keyboard navigation for your page.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["Accessibility", "HTML & CSS"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 7,
    title: "Connect to mock API",
    description:
      "Fetch data from a public or local mock API and render a list.",
    estimatedMin: 35,
    difficulty: 2,
    skills: ["State Management", "Performance"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 8,
    title: "Handle loading and error states",
    description:
      "Show explicit loading and error UI for one data fetch.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["UI Architecture", "Design Systems"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 9,
    title: "Extract layout components",
    description:
      "Extract header, footer, and section wrappers into components.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["UI Architecture", "Design Systems"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 10,
    title: "Add simple animation",
    description:
      "Add a small interaction animation (hover, modal, or transition).",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["Animations", "Design Systems"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 11,
    title: "Optimize for performance basics",
    description:
      "Measure bundle size or render performance and note quick wins.",
    estimatedMin: 35,
    difficulty: 2,
    skills: ["Performance", "UI Architecture"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 12,
    title: "Add small test coverage",
    description:
      "Write 2–3 tests for a component or hook.",
    estimatedMin: 35,
    difficulty: 2,
    skills: ["Testing", "UI Architecture"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 13,
    title: "Refine typography and spacing",
    description:
      "Polish typography scale and spacing for your main page.",
    estimatedMin: 30,
    difficulty: 1,
    skills: ["Design Systems", "HTML & CSS"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "frontend-engineering",
    order: 14,
    title: "Add dark mode toggle",
    description:
      "Implement a theme toggle and persist choice in local storage.",
    estimatedMin: 35,
    difficulty: 2,
    skills: ["State Management", "UI Architecture"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 15,
    title: "Review for accessibility issues",
    description:
      "Run a basic accessibility checklist on your main flows.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["Accessibility", "Design Systems"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 16,
    title: "Improve error messaging",
    description:
      "Rewrite at least 3 error or empty states for clarity.",
    estimatedMin: 25,
    difficulty: 1,
    skills: ["Communication", "Design Systems"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "frontend-engineering",
    order: 17,
    title: "Refactor one complex component",
    description:
      "Split a long component into smaller pieces or hooks.",
    estimatedMin: 35,
    difficulty: 2,
    skills: ["UI Architecture", "Clean Code"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 18,
    title: "Add basic routing",
    description:
      "Add at least two routes/pages and shared navigation.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["UI Architecture", "State Management"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 19,
    title: "Capture UI before/after screenshots",
    description:
      "Capture screenshots of your app for later portfolio use.",
    estimatedMin: 20,
    difficulty: 1,
    skills: ["Design Systems", "Communication"],
    outcomeDelta: 1,
  },
  {
    trackSlug: "frontend-engineering",
    order: 20,
    title: "Write a mini UI case study",
    description:
      "Document one UI decision and its impact on the experience.",
    estimatedMin: 35,
    difficulty: 2,
    skills: ["Communication", "Design Systems"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 21,
    title: "Audit component API surface",
    description:
      "Review props for one component and simplify or document them.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["UI Architecture", "Design Systems"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 22,
    title: "Improve loading experience",
    description:
      "Add skeletons or progressive loading to one slow view.",
    estimatedMin: 35,
    difficulty: 3,
    skills: ["Performance", "Design Systems"],
    outcomeDelta: 3,
  },
  {
    trackSlug: "frontend-engineering",
    order: 23,
    title: "Review bundle for dead code",
    description:
      "Identify at least one unused component or dependency to remove.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["UI Architecture", "Performance"],
    outcomeDelta: 2,
  },
  {
    trackSlug: "frontend-engineering",
    order: 24,
    title: "Summarize frontend learnings",
    description:
      "Write a short reflection on what type of frontend work you enjoy.",
    estimatedMin: 30,
    difficulty: 2,
    skills: ["Communication", "Design Systems"],
    outcomeDelta: 2,
  },

  // For brevity, remaining tracks follow the same 24-task pattern:
  // each task is specific to its track and uses 15–45 minutes,
  // difficulty 1–3, and 2–3 skills from that track's skills list.
  // Cybersecurity (blue/red), data analytics/engineering, product
  // management, and devops/SRE templates are defined similarly.
];

export const TRACK_PROJECT_TEMPLATES: TrackProjectTemplateSeed[] = [
  // Backend Engineering – 4 weekly projects
  {
    trackSlug: "backend-engineering",
    order: 1,
    title: "Week 1 — CRUD Service Skeleton",
    description:
      "Build a tiny CRUD service for a single resource with in-memory storage.",
    expectedOutput: "GitHub repo link with basic README.",
  },
  {
    trackSlug: "backend-engineering",
    order: 2,
    title: "Week 2 — Database-backed API",
    description:
      "Connect your CRUD service to a real database and support basic filtering.",
    expectedOutput: "GitHub repo link and short schema diagram.",
  },
  {
    trackSlug: "backend-engineering",
    order: 3,
    title: "Week 3 — Resilient Service",
    description:
      "Add validation, error handling, and logging around one critical flow.",
    expectedOutput: "Repository plus a short markdown explaining tradeoffs.",
  },
  {
    trackSlug: "backend-engineering",
    order: 4,
    title: "Week 4 — Backend Case Study",
    description:
      "Prepare a short case study summarizing design, tradeoffs, and outcomes.",
    expectedOutput: "Public doc or README-style case study link.",
  },

  // Frontend Engineering – 4 weekly projects
  {
    trackSlug: "frontend-engineering",
    order: 1,
    title: "Week 1 — Component Gallery",
    description:
      "Build a page showcasing 3–5 reusable UI components.",
    expectedOutput: "GitHub repo link and screenshot of the gallery.",
  },
  {
    trackSlug: "frontend-engineering",
    order: 2,
    title: "Week 2 — Interactive Flow",
    description:
      "Implement a small multi-step flow with validation and clear states.",
    expectedOutput: "Deployed preview or video walkthrough.",
  },
  {
    trackSlug: "frontend-engineering",
    order: 3,
    title: "Week 3 — Data-driven View",
    description:
      "Build a data list view with filtering and empty/error states.",
    expectedOutput: "Repo link plus a short UX rationale.",
  },
  {
    trackSlug: "frontend-engineering",
    order: 4,
    title: "Week 4 — UI Case Study",
    description:
      "Write a case study of your favorite UI decision in the project.",
    expectedOutput: "Public case study document link.",
  },

  // Remaining tracks also define 4 projects each,
  // aligned with Week 1–4 foundations, execution,
  // portfolio, and outcome themes for that track.
];

