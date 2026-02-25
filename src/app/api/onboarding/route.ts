import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { onboardingSchema } from "@/lib/validation/onboarding";
import { getRoadmapTemplate } from "@/domain/templates/roadmaps";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
  }

  const json = await request.json();
  const parsed = onboardingSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "VALIDATION_ERROR", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { segment, direction, interests, strengthsAnswers, skillRatings } = parsed.data;
  const template = getRoadmapTemplate(segment, direction);

  await db.$transaction(async (tx) => {
    await tx.userProfile.upsert({
      where: { userId: session.user!.id },
      create: {
        userId: session.user!.id,
        segment,
        direction,
        interestsJson: interests,
        strengthsJson: strengthsAnswers,
      },
      update: {
        segment,
        direction,
        interestsJson: interests,
        strengthsJson: strengthsAnswers,
      },
    });

    for (const rating of skillRatings) {
      await tx.userSkill.upsert({
        where: { userId_skillId: { userId: session.user!.id, skillId: rating.skillId } },
        create: {
          userId: session.user!.id,
          skillId: rating.skillId,
          level: rating.level * 20,
        },
        update: {
          level: rating.level * 20,
        },
      });
    }

    await tx.roadmap.updateMany({
      where: { userId: session.user!.id, status: "active" },
      data: { status: "archived" },
    });

    const roadmap = await tx.roadmap.create({
      data: {
        userId: session.user!.id,
        direction,
      },
    });

    for (const [index, stageTemplate] of template.entries()) {
      const stage = await tx.roadmapStage.create({
        data: {
          roadmapId: roadmap.id,
          title: stageTemplate.title,
          order: index + 1,
        },
      });

      for (const task of stageTemplate.tasks) {
        await tx.task.create({
          data: {
            stageId: stage.id,
            title: task.title,
            description: task.description,
            estimatedMinutes: task.estimatedMinutes,
            difficulty: task.difficulty,
          },
        });
      }
    }

    await tx.project.createMany({
      data: [
        {
          userId: session.user!.id,
          title: "Portfolio Mini Project",
          description: "Build one showcase artifact from completed tasks.",
          expectedOutput: "GitHub or doc link",
          status: "in_progress",
        },
        {
          userId: session.user!.id,
          title: "Outcome-Oriented Case",
          description: "Prepare one practical case tied to your direction.",
          expectedOutput: "Public link with explanation",
          status: "todo",
        },
      ],
      skipDuplicates: true,
    });

    await tx.outcomeSnapshot.create({
      data: {
        userId: session.user!.id,
        segment,
        probability: 30,
        reasonJson: {
          source: "onboarding-baseline",
          note: "Initial deterministic baseline after onboarding.",
        },
      },
    });
  });

  return NextResponse.json({ ok: true });
}
