import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { onboardingFinishSchema } from "@/lib/validation/onboardingFinish";
import type { Segment } from "@prisma/client";

type TaskSeed = {
  title: string;
  description: string;
  estimatedMinutes: number;
  difficulty: number;
};

function getStarterTasks(segment: Segment): TaskSeed[] {
  if (segment === "school") {
    return [
      { title: "Math fundamentals check", description: "Complete 10 algebra problems to baseline your level.", estimatedMinutes: 25, difficulty: 2 },
      { title: "University shortlist draft", description: "List 3 target universities and one reason per choice.", estimatedMinutes: 20, difficulty: 1 },
      { title: "Personal statement outline", description: "Draft a one-page outline of your strengths and goals.", estimatedMinutes: 35, difficulty: 2 },
      { title: "Subject deep-dive", description: "Summarize one key topic in your chosen direction.", estimatedMinutes: 40, difficulty: 3 },
      { title: "Practice test sprint", description: "Do one timed section (e.g. 30 min) and note weak spots.", estimatedMinutes: 30, difficulty: 2 },
      { title: "Admission checklist", description: "List deadlines and required documents for your targets.", estimatedMinutes: 15, difficulty: 1 },
    ];
  }
  return [
    { title: "Portfolio README", description: "Create a short README describing one past project.", estimatedMinutes: 20, difficulty: 1 },
    { title: "Skill self-assessment", description: "Rate your top 3 skills and one area to improve.", estimatedMinutes: 15, difficulty: 1 },
    { title: "Mini project spec", description: "Define one small project you can finish in a week.", estimatedMinutes: 30, difficulty: 2 },
    { title: "Code or case study", description: "Build one small component or write one case summary.", estimatedMinutes: 45, difficulty: 3 },
    { title: "Resume bullet draft", description: "Write 2 outcome-oriented bullets for your direction.", estimatedMinutes: 25, difficulty: 2 },
    { title: "Interview prep list", description: "List 5 common questions and draft short answers.", estimatedMinutes: 35, difficulty: 2 },
  ];
}

function getStarterProject(segment: Segment): { title: string; description: string; expectedOutput: string } {
  if (segment === "school") {
    return {
      title: "Admission package",
      description: "Prepare a minimal admission package: shortlist, one draft essay outline, and checklist.",
      expectedOutput: "Document or link to your draft materials.",
    };
  }
  return {
    title: "Portfolio starter",
    description: "One showcase project or case study tied to your direction.",
    expectedOutput: "GitHub link or public doc with explanation.",
  };
}

export async function POST(request: Request) {
  const session = await auth();
  const rawId = session?.user?.id;
  const email = session?.user?.email ?? undefined;
  if (!rawId && !email) {
    return NextResponse.json({ ok: false, error: "UNAUTHENTICATED" }, { status: 401 });
  }

  const json = await request.json();
  const parsed = onboardingFinishSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "VALIDATION_ERROR", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { segment, direction, skills, interests } = parsed.data;
  const segmentEnum = segment as Segment;
  const tasksSeed = getStarterTasks(segmentEnum);
  const projectSeed = getStarterProject(segmentEnum);

  let createdRoadmapId: string | null = null;
  let createdTaskCount = 0;

  try {
    await db.$transaction(async (tx) => {
      let user = rawId ? await tx.user.findUnique({ where: { id: rawId } }) : null;
      if (!user && email) user = await tx.user.findUnique({ where: { email } });
      if (!user && email) user = await tx.user.create({ data: { email, role: "user" } });
      if (!user) throw new Error("No user record for session");

      const userId = user.id;
      if (process.env.NODE_ENV === "development") {
        // eslint-disable-next-line no-console
        console.debug("[onboarding/finish] rawId=%s email=%s userId=%s", rawId, email, userId);
      }

      await tx.userProfile.upsert({
        where: { userId },
        create: {
          userId,
          segment: segmentEnum,
          direction,
          interestsJson: interests ?? [],
        },
        update: {
          segment: segmentEnum,
          direction,
          interestsJson: interests ?? [],
        },
      });

      for (const { name, level } of skills) {
        const skill = await tx.skill.upsert({
          where: { name_segment: { name, segment: segmentEnum } },
          create: { name, segment: segmentEnum },
          update: {},
        });
        await tx.userSkill.upsert({
          where: { userId_skillId: { userId: userId, skillId: skill.id } },
          create: {
            userId: userId,
            skillId: skill.id,
            level: level * 20,
            trend: 0,
          },
          update: { level: level * 20, trend: 0 },
        });
      }

      await tx.roadmap.updateMany({
        where: { userId: userId, status: "active" },
        data: { status: "archived" },
      });

      const roadmap = await tx.roadmap.create({
        data: {
          userId: userId,
          direction,
          status: "active",
        },
      });
      createdRoadmapId = roadmap.id;

      const stageTitles = ["Foundations", "Execution", "Outcome"];
      const tasksPerStage = [3, 2, 1];
      let taskIndex = 0;
      for (let order = 1; order <= 3; order++) {
        const stage = await tx.roadmapStage.create({
          data: {
            roadmapId: roadmap.id,
            title: stageTitles[order - 1],
            order,
            isUnlocked: order === 1,
          },
        });
        const count = tasksPerStage[order - 1];
        for (let i = 0; i < count && taskIndex < tasksSeed.length; i++) {
          const t = tasksSeed[taskIndex++];
          await tx.task.create({
            data: {
              stageId: stage.id,
              title: t.title,
              description: t.description,
              estimatedMinutes: t.estimatedMinutes,
              difficulty: t.difficulty,
            },
          });
          createdTaskCount += 1;
        }
      }

      if (createdTaskCount < 6) {
        throw new Error(`Expected at least 6 tasks, got ${createdTaskCount}`);
      }

      await tx.project.create({
        data: {
          userId: userId,
          title: projectSeed.title,
          description: projectSeed.description,
          expectedOutput: projectSeed.expectedOutput,
          status: "todo",
        },
      });

      const probability = segment === "school" ? 35 : 30;
      await tx.outcomeSnapshot.create({
        data: {
          userId: userId,
          segment: segmentEnum,
          probability,
          reasonJson: { note: "baseline - will update with completions" },
        },
      });
    });

    if (process.env.NODE_ENV === "development") {
      // eslint-disable-next-line no-console
      console.debug(
        "[onboarding/finish] seeded roadmap=%s tasks=%d",
        createdRoadmapId ?? "n/a",
        createdTaskCount,
      );
    }

    return NextResponse.json({
      ok: true,
      createdRoadmapId,
      createdTaskCount,
    });
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      // eslint-disable-next-line no-console
      console.error("[onboarding/finish] error", error);
    }
    return NextResponse.json(
      {
        ok: false,
        error: "INTERNAL_ERROR",
      },
      { status: 500 },
    );
  }
}
