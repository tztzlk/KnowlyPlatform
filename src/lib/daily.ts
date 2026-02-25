import type { Task } from "@prisma/client";
import { db } from "@/lib/db";

/** Server timezone: use UTC for deterministic daily boundary. */
const TZ = "UTC";

export function getTodayDateKey(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: TZ });
}

export function toDateKey(d: Date): string {
  return d.toLocaleDateString("en-CA", { timeZone: TZ });
}

/** Yesterday in the same TZ (for streak). */
export function getYesterdayDateKey(): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toLocaleDateString("en-CA", { timeZone: TZ });
}

export type DailyStageInfo = {
  id: string;
  title: string;
  order: number;
  isUnlocked: boolean;
  doneCount: number;
  totalCount: number;
};

export type DailyData = {
  todayTasks: Task[];
  streakCount: number;
  stages: DailyStageInfo[];
  allDone: boolean;
};

/**
 * Returns today's tasks (max 3 from unlocked stages, status != done),
 * streak, and unlocked stages. Lazily refreshes daily task set when date changes.
 */
export async function getDailyData(userId: string): Promise<DailyData> {
  const profile = await db.userProfile.findUnique({
    where: { userId },
  });
  const streakCount = profile?.streakCount ?? 0;

  const roadmapWhere: { userId: string; status: "active"; trackId?: string } = {
    userId,
    status: "active",
  };
  if (profile?.selectedTrackId) {
    roadmapWhere.trackId = profile.selectedTrackId;
  }
  const roadmap = await db.roadmap.findFirst({
    where: roadmapWhere,
    include: {
      stages: {
        orderBy: { order: "asc" },
        include: { tasks: true },
      },
    },
  });

  if (roadmap?.stages.length && roadmap.stages.every((s) => !s.isUnlocked)) {
    await db.roadmapStage.update({
      where: { id: roadmap.stages[0].id },
      data: { isUnlocked: true },
    });
    roadmap.stages[0].isUnlocked = true;
  }

  const stages: DailyStageInfo[] =
    roadmap?.stages.map((s) => ({
      id: s.id,
      title: s.title,
      order: s.order,
      isUnlocked: s.isUnlocked,
      doneCount: s.tasks.filter((t) => t.status === "done").length,
      totalCount: s.tasks.length,
    })) ?? [];

  const todayKey = getTodayDateKey();
  const lastDailyDate = profile?.dailyTasksDate
    ? toDateKey(profile.dailyTasksDate)
    : null;

  let todayTaskIds: string[] = [];
  if (Array.isArray(profile?.todayTaskIds)) {
    todayTaskIds = profile.todayTaskIds as string[];
  }

  if (lastDailyDate !== todayKey && roadmap) {
    const unlockedStages = roadmap.stages
      .filter((s) => s.isUnlocked)
      .sort((a, b) => a.order - b.order);

    const candidateTasks: Task[] = [];
    for (const stage of unlockedStages) {
      const notDone = stage.tasks.filter(
        (t) => t.status !== "done" && t.createdFromTemplateId != null
      );
      candidateTasks.push(...notDone);
    }
    candidateTasks.sort(
      (a, b) =>
        unlockedStages.findIndex((s) => s.id === a.stageId) -
          unlockedStages.findIndex((s) => s.id === b.stageId) ||
        (a.createdAt.getTime() - b.createdAt.getTime())
    );

    todayTaskIds = candidateTasks
      .slice(0, 3)
      .map((t) => t.id);

    await db.userProfile.update({
      where: { userId },
      data: {
        dailyTasksDate: new Date(),
        todayTaskIds,
      },
    });
  }

  let todayTasks: Task[] = [];
  const allTasks = roadmap?.stages.flatMap((s) => s.tasks) ?? [];

  if (todayTaskIds.length > 0 && roadmap) {
    const byId = new Map(allTasks.map((t) => [t.id, t]));
    todayTasks = todayTaskIds
      .map((id) => byId.get(id))
      .filter(
        (t): t is Task =>
          t != null &&
          t.status !== "done" &&
          t.createdFromTemplateId != null
      );
  }

  const hasTodoTasks = allTasks.some((t) => t.status !== "done");

  if (roadmap && hasTodoTasks && todayTasks.length === 0) {
    const selectionStages = roadmap.stages
      .filter((s) => s.isUnlocked)
      .sort((a, b) => a.order - b.order);

    const fallbackCandidates: Task[] = [];
    for (const stage of selectionStages) {
      const notDone = stage.tasks
        .filter(
          (t) => t.status !== "done" && t.createdFromTemplateId != null
        )
        .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
      fallbackCandidates.push(...notDone);
      if (fallbackCandidates.length >= 3) break;
    }

    todayTasks = fallbackCandidates.slice(0, 3);

    if (todayTasks.length > 0) {
      const fallbackIds = todayTasks.map((t) => t.id);
      await db.userProfile.update({
        where: { userId },
        data: {
          todayTaskIds: fallbackIds,
          dailyTasksDate: new Date(),
        },
      });
    }
  }

  return {
    todayTasks,
    streakCount,
    stages,
    allDone: todayTasks.length === 0 && allTasks.length > 0,
  };
}
