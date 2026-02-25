import type { OutcomeSnapshot, Skill, Task, UserSkill } from "@prisma/client";
import { db } from "@/lib/db";
import { getDailyData } from "@/lib/daily";
import type { DailyStageInfo } from "@/lib/daily";

export type DashboardStage = {
  title: string;
  order: number;
  totalTasks: number;
  doneTasks: number;
  isUnlocked: boolean;
};

export type DashboardData = {
  skills: (UserSkill & { skill: Skill })[];
  outcomeProbability: number;
  tasks: Task[];
  roadmapProgress: number;
  roadmapTotalTasks: number;
  roadmapDoneTasks: number;
  stages: DashboardStage[];
  streakCount: number;
  allDone: boolean;
  trackName: string | null;
};

export async function getDashboardData(userId: string): Promise<DashboardData> {
  const [profile, outcome, daily] = await Promise.all([
    db.userProfile.findUnique({
      where: { userId },
      include: { selectedTrack: true },
    }),
    db.outcomeSnapshot.findFirst({
      where: { userId },
      orderBy: { createdAt: "desc" },
    }),
    getDailyData(userId),
  ]);

  const trackName = profile?.selectedTrack?.name ?? null;
  const trackSkillNames =
    profile?.selectedTrack?.skillsJson != null &&
    Array.isArray(profile.selectedTrack.skillsJson)
      ? (profile.selectedTrack.skillsJson as string[])
      : null;

  const skillsRaw = await db.userSkill.findMany({
    where: { userId },
    include: { skill: true },
    orderBy: { level: "desc" },
    take: trackSkillNames ? trackSkillNames.length + 5 : 10,
  });

  const skills = trackSkillNames
    ? (skillsRaw as (UserSkill & { skill: Skill })[]).filter((s) =>
        trackSkillNames.includes(s.skill.name)
      ).slice(0, 5)
    : (skillsRaw as (UserSkill & { skill: Skill })[]).slice(0, 5);

  const totalTasks = daily.stages.reduce((s, st) => s + st.totalCount, 0);
  const doneTasks = daily.stages.reduce((s, st) => s + st.doneCount, 0);

  const stages: DashboardStage[] = daily.stages.map((s: DailyStageInfo) => ({
    title: s.title,
    order: s.order,
    totalTasks: s.totalCount,
    doneTasks: s.doneCount,
    isUnlocked: s.isUnlocked,
  }));

  return {
    skills,
    outcomeProbability: (outcome as OutcomeSnapshot | null)?.probability ?? 0,
    tasks: daily.todayTasks as Task[],
    roadmapProgress: totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0,
    roadmapTotalTasks: totalTasks,
    roadmapDoneTasks: doneTasks,
    stages,
    streakCount: daily.streakCount,
    allDone: daily.allDone,
    trackName,
  };
}
