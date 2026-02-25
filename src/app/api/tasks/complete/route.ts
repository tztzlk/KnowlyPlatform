import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import {
  requireUserId,
  unauthenticated,
  validationError,
  forbidden,
} from "@/lib/auth/session";
import {
  getTodayDateKey,
  getYesterdayDateKey,
  toDateKey,
} from "@/lib/daily";

const completeSchema = z.object({
  taskId: z.string(),
  note: z.string().max(220).optional(),
});

export async function POST(request: Request) {
  const userId = await requireUserId();
  if (!userId) return unauthenticated();

  const parsed = completeSchema.safeParse(await request.json());
  if (!parsed.success) return validationError(parsed.error.flatten());

  const { taskId, note } = parsed.data;

  const [task, profile] = await Promise.all([
    db.task.findUnique({
      where: { id: taskId },
      include: { stage: { include: { roadmap: true } } },
    }),
    db.userProfile.findUnique({
      where: { userId },
      select: { selectedTrackId: true },
    }),
  ]);

  if (!task || task.stage.roadmap.userId !== userId) {
    return forbidden();
  }
  if (task.createdFromTemplateId == null) {
    return NextResponse.json(
      { error: "Task has no template source; only track-sourced tasks can be completed." },
      { status: 403 }
    );
  }
  if (profile?.selectedTrackId && task.stage.roadmap.trackId !== profile.selectedTrackId) {
    return NextResponse.json(
      { error: "Task is not part of your selected track roadmap." },
      { status: 403 }
    );
  }

  const existingCompletion = await db.taskCompletion.findFirst({
    where: { taskId, userId },
  });
  if (existingCompletion) {
    const [latestOutcome, profile] = await Promise.all([
      db.outcomeSnapshot.findFirst({
        where: { userId },
        orderBy: { createdAt: "desc" },
      }),
      db.userProfile.findUnique({ where: { userId } }),
    ]);
    return NextResponse.json({
      ok: true,
      taskId,
      newOutcomeProbability: latestOutcome?.probability ?? 0,
      updatedSkills: [],
      streakCount: profile?.streakCount ?? 0,
    });
  }

  const result = await db.$transaction(async (tx) => {
    await tx.taskCompletion.create({
      data: { taskId, userId, note: note ?? null },
    });
    await tx.task.update({
      where: { id: taskId },
      data: { status: "done" },
    });

    const userSkills = await tx.userSkill.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
      take: 3,
    });

    const updatedSkills: { skillId: string; level: number; trend: number }[] = [];
    for (const us of userSkills) {
      const level = Math.min(100, us.level + 3);
      const trend = us.trend + 1;
      await tx.userSkill.update({
        where: { id: us.id },
        data: { level, trend },
      });
      updatedSkills.push({ skillId: us.skillId, level, trend });
    }

    const profile = await tx.userProfile.findUnique({
      where: { userId },
    });
    if (!profile) throw new Error("Profile missing");

    const latest = await tx.outcomeSnapshot.findFirst({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
    const baseline = profile.segment === "school" ? 35 : 30;
    const prevProb = latest?.probability ?? baseline;
    const newProb = Math.min(95, prevProb + 2);

    await tx.outcomeSnapshot.create({
      data: {
        userId,
        segment: profile.segment,
        probability: newProb,
        reasonJson: {
          taskId,
          updatedSkillIds: userSkills.map((s) => s.id),
        },
      },
    });

    const todayKey = getTodayDateKey();
    const yesterdayKey = getYesterdayDateKey();
    const lastStreakDate = profile.streakLastDate
      ? toDateKey(profile.streakLastDate)
      : null;
    let newStreak = profile.streakCount;
    if (lastStreakDate === todayKey) {
      // already counted today
    } else if (lastStreakDate === yesterdayKey) {
      newStreak = profile.streakCount + 1;
    } else {
      newStreak = 1;
    }
    await tx.userProfile.update({
      where: { userId },
      data: { streakCount: newStreak, streakLastDate: new Date() },
    });

    const stageId = task.stageId;
    const stage = await tx.roadmapStage.findUnique({
      where: { id: stageId },
      include: { tasks: true },
    });
    if (stage) {
      const doneCount = stage.tasks.filter((t) => t.status === "done").length;
      const totalCount = stage.tasks.length;
      const ratio = totalCount > 0 ? doneCount / totalCount : 0;
      if (ratio >= 0.7) {
        const nextStage = await tx.roadmapStage.findFirst({
          where: { roadmapId: stage.roadmapId, order: stage.order + 1 },
        });
        if (nextStage) {
          await tx.roadmapStage.update({
            where: { id: nextStage.id },
            data: { isUnlocked: true },
          });
        }
      }
    }

    return { newOutcomeProbability: newProb, updatedSkills, streakCount: newStreak };
  });

  return NextResponse.json({
    ok: true,
    taskId,
    newOutcomeProbability: result.newOutcomeProbability,
    updatedSkills: result.updatedSkills,
    streakCount: result.streakCount,
  });
}
