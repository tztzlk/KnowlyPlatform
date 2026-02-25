import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { STRENGTH_THEMES, WORK_STYLE_AXES } from "@/lib/assessment/catalog";
import { db } from "@/lib/db";
import { assessmentFinishSchema } from "@/lib/validation/assessmentFinish";
import type { Segment } from "@prisma/client";

const STUDENT_SEGMENT: Segment = "student";

const DEFAULT_SKILL_LEVEL = 20;
const BOOSTED_SKILL_LEVEL = 45;

const STRENGTH_SKILL_MAP: Record<string, string[]> = {
  Analytical: ["System Design", "SQL", "Data Modeling", "Business Metrics"],
  Builder: ["APIs", "Design Systems", "ETL Pipelines", "Automation Scripting"],
  Executor: [
    "Testing",
    "Monitoring & Alerting",
    "Incident Response",
    "Reliability Patterns",
  ],
  Strategist: [
    "Roadmapping",
    "Experiment Design",
    "Threat Modeling",
    "System Design",
  ],
  Communicator: [
    "Storytelling with Data",
    "Stakeholder Communication",
    "User Research",
  ],
  Explorer: [
    "Offensive Security",
    "Reconnaissance",
    "Experimentation",
    "Automation Scripting",
  ],
  Stabilizer: [
    "Security Policies",
    "Logging & Visibility",
    "Monitoring & Alerting",
    "Secure Configuration",
  ],
  DetailOriented: [
    "Vulnerability Management",
    "Accessibility",
    "Testing",
    "Detail-Oriented Implementation",
  ],
};

const NOT_ENOUGH_TEMPLATES = "NOT_ENOUGH_TEMPLATES";
const NO_USER_RECORD = "NO_USER_RECORD";

export async function POST(request: Request) {
  const session = await auth();
  const rawId = session?.user?.id;
  const email = session?.user?.email ?? undefined;
  if (!rawId && !email) {
    return NextResponse.json(
      { ok: false, message: "Not authenticated" },
      { status: 401 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON body" },
      { status: 400 },
    );
  }
  const parsed = assessmentFinishSchema.safeParse(json);
  if (!parsed.success) {
    const issues =
      (parsed.error as { issues?: unknown[] })?.issues ??
      (parsed.error as { errors?: unknown[] })?.errors ??
      [];
    const msg =
      Array.isArray(issues) && issues.length
        ? (issues as { message?: string }[])
            .map((e) => e?.message ?? "Invalid field")
            .join("; ")
        : "Invalid request body";

    if (process.env.NODE_ENV === "development") {
      // eslint-disable-next-line no-console
      console.error("assessment/finish invalid body", { body: json, issues });
    }

    return NextResponse.json({ ok: false, message: msg }, { status: 400 });
  }

  const { strengthScores, topThemes, workStyleScores, interestSignals, chosenTrackId } =
    parsed.data;

  const track = await db.track.findUnique({
    where: { slug: chosenTrackId },
  });
  if (!track) {
    return NextResponse.json(
      { ok: false, message: "Track not found" },
      { status: 404 },
    );
  }

  const allowedThemes = new Set(STRENGTH_THEMES);
  const invalidStrength = Object.keys(strengthScores).filter(
    (k) => !allowedThemes.has(k as (typeof STRENGTH_THEMES)[number]),
  );
  if (invalidStrength.length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: `Invalid strength theme keys: ${invalidStrength.join(", ")}`,
      },
      { status: 400 },
    );
  }

  const invalidTopThemes = topThemes.filter(
    (t) => !allowedThemes.has(t as (typeof STRENGTH_THEMES)[number]),
  );
  if (invalidTopThemes.length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: `Invalid topThemes: ${invalidTopThemes.join(", ")}`,
      },
      { status: 400 },
    );
  }

  const allowedAxes = new Set(WORK_STYLE_AXES);
  const invalidWorkStyle = Object.keys(workStyleScores).filter(
    (k) => !allowedAxes.has(k as (typeof WORK_STYLE_AXES)[number]),
  );
  if (invalidWorkStyle.length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: `Invalid work style keys: ${invalidWorkStyle.join(", ")}`,
      },
      { status: 400 },
    );
  }

  const trackSlugs = await db.track.findMany({
    select: { slug: true },
  });
  const allowedSlugs = new Set(trackSlugs.map((t) => t.slug));
  const invalidInterest = Object.keys(interestSignals).filter(
    (k) => !allowedSlugs.has(k),
  );
  if (invalidInterest.length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: `Invalid interest signal keys (unknown track slugs): ${invalidInterest.join(", ")}`,
      },
      { status: 400 },
    );
  }

  try {
    let createdRoadmapId: string | null = null;
    let createdTaskCount = 0;
    let createdProjectCount = 0;
    let idempotentRoadmapId: string | null = null;

    await db.$transaction(async (tx) => {
      let user = rawId ? await tx.user.findUnique({ where: { id: rawId } }) : null;
      if (!user && email) user = await tx.user.findUnique({ where: { email } });
      if (!user && email) user = await tx.user.create({ data: { email, role: "user" } });
      if (!user) {
        const err = new Error(NO_USER_RECORD);
        (err as Error & { code: string }).code = NO_USER_RECORD;
        throw err;
      }

      const userId = user.id;

      const existingActive = await tx.roadmap.findFirst({
        where: { userId, trackId: track.id, status: "active" },
      });
      if (existingActive) {
        idempotentRoadmapId = existingActive.id;
        return;
      }

      await tx.userProfile.upsert({
        where: { userId },
        create: {
          userId,
          segment: STUDENT_SEGMENT,
          direction: track.name,
          strengthsJson: { topThemes, strengthScores },
          workStyleJson: workStyleScores,
          interestsJson: interestSignals,
          selectedTrackId: track.id,
        },
        update: {
          segment: STUDENT_SEGMENT,
          direction: track.name,
          strengthsJson: { topThemes, strengthScores },
          workStyleJson: workStyleScores,
          interestsJson: interestSignals,
          selectedTrackId: track.id,
        },
      });

      const trackSkills: string[] = Array.isArray(track.skillsJson)
        ? (track.skillsJson as string[])
        : [];

      for (const skillName of trackSkills) {
        const skill = await tx.skill.upsert({
          where: { name_segment: { name: skillName, segment: STUDENT_SEGMENT } },
          create: { name: skillName, segment: STUDENT_SEGMENT },
          update: {},
        });

        let level = DEFAULT_SKILL_LEVEL;
        for (const theme of topThemes) {
          const mapped = STRENGTH_SKILL_MAP[theme] ?? [];
          if (mapped.includes(skillName)) {
            level = BOOSTED_SKILL_LEVEL;
            break;
          }
        }

        await tx.userSkill.upsert({
          where: { userId_skillId: { userId, skillId: skill.id } },
          create: {
            userId,
            skillId: skill.id,
            level,
            trend: 0,
          },
          update: { level, trend: 0 },
        });
      }

      await tx.roadmap.updateMany({
        where: { userId, status: "active" },
        data: { status: "archived" },
      });

      const roadmap = await tx.roadmap.create({
        data: {
          userId,
          direction: track.name,
          status: "active",
          trackId: track.id,
        },
      });
      createdRoadmapId = roadmap.id;

      const stageTitles = [
        "Week 1 — Foundations",
        "Week 2 — Execution",
        "Week 3 — Portfolio",
        "Week 4 — Outcome",
      ];
      const stages = await Promise.all(
        stageTitles.map((title, index) =>
          tx.roadmapStage.create({
            data: {
              roadmapId: roadmap.id,
              title,
              order: index + 1,
              isUnlocked: index === 0,
            },
          }),
        ),
      );

      const templates = await tx.trackTaskTemplate.findMany({
        where: { trackId: track.id },
        orderBy: { order: "asc" },
      });
      if (templates.length === 0) {
        const err = new Error(NOT_ENOUGH_TEMPLATES);
        (err as Error & { code: string }).code = NOT_ENOUGH_TEMPLATES;
        throw err;
      }

      for (let index = 0; index < templates.length; index += 1) {
        const template = templates[index];
        const stageIndex = Math.min(
          Math.floor(index / Math.max(1, Math.ceil(templates.length / 4))),
          stages.length - 1,
        );
        const stage = stages[stageIndex];
        await tx.task.create({
          data: {
            stageId: stage.id,
            title: template.title,
            description: template.description,
            estimatedMinutes: template.estimatedMin,
            difficulty: template.difficulty,
            skillsJson: template.skillsJson as Parameters<typeof tx.task.create>[0]["data"]["skillsJson"],
            createdFromTemplateId: template.id,
          },
        });
        createdTaskCount += 1;
      }

      const projectTemplates = await tx.trackProjectTemplate.findMany({
        where: { trackId: track.id },
        orderBy: { order: "asc" },
      });

      for (const tmpl of projectTemplates) {
        await tx.project.create({
          data: {
            userId,
            title: tmpl.title,
            description: tmpl.description,
            expectedOutput: tmpl.expectedOutput,
            status: "todo",
          },
        });
        createdProjectCount += 1;
      }

      await tx.outcomeSnapshot.create({
        data: {
          userId,
          segment: STUDENT_SEGMENT,
          probability: 30,
          reasonJson: {
            source: "assessment-baseline",
            chosenTrackId: track.id,
            topThemes,
          },
        },
      });
    });

    if (idempotentRoadmapId) {
      return NextResponse.json({
        ok: true,
        chosenTrackId,
        seeded: {
          roadmapId: idempotentRoadmapId,
          tasks: 0,
          projects: 0,
        },
        idempotent: true,
      });
    }

    return NextResponse.json({
      ok: true,
      chosenTrackId,
      seeded: {
        roadmapId: createdRoadmapId,
        tasks: createdTaskCount,
        projects: createdProjectCount,
      },
    });
  } catch (error) {
    const err = error as Error & { code?: string };
    if (process.env.NODE_ENV === "development") {
      // eslint-disable-next-line no-console
      console.error("[assessment/finish] error", err);
    }

    if (err.code === NOT_ENOUGH_TEMPLATES || err.message === NOT_ENOUGH_TEMPLATES) {
      return NextResponse.json(
        { ok: false, message: "Not enough templates for track" },
        { status: 422 },
      );
    }
    if (err.code === NO_USER_RECORD || err.message === NO_USER_RECORD) {
      return NextResponse.json(
        { ok: false, message: "No user record for session" },
        { status: 500 },
      );
    }

    const prismaCode = (error as { code?: string })?.code;
    if (prismaCode === "P2003") {
      return NextResponse.json(
        {
          ok: false,
          message: "User or related record not found (foreign key)",
          ...(process.env.NODE_ENV === "development" && { details: String(err.message), code: prismaCode }),
        },
        { status: 500 },
      );
    }
    if (prismaCode === "P2002") {
      return NextResponse.json(
        {
          ok: false,
          message: "Duplicate record; request may have been retried",
          ...(process.env.NODE_ENV === "development" && { details: String(err.message), code: prismaCode }),
        },
        { status: 500 },
      );
    }

    const devDetails =
      process.env.NODE_ENV === "development"
        ? { details: String(err.message), code: prismaCode ?? undefined }
        : undefined;
    return NextResponse.json(
      {
        ok: false,
        message: "Failed to save assessment and roadmap",
        ...devDetails,
      },
      { status: 500 },
    );
  }
}

