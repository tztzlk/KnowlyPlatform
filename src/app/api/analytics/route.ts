import type { OutcomeSnapshot, TaskCompletion, UserSkill } from "@prisma/client";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireUserId, unauthenticated } from "@/lib/auth/session";
import {
  normalizeTimeline,
  toWeeklyCompletionRate,
} from "@/domain/services/analyticsService";

export async function GET() {
  const userId = await requireUserId();
  if (!userId) return unauthenticated();

  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  const [outcomes, skillsRaw, completions, profile] = await Promise.all([
    db.outcomeSnapshot.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 12,
    }),
    db.userSkill.findMany({
      where: { userId },
      include: { skill: true },
      orderBy: { level: "desc" },
      take: 15,
    }),
    db.taskCompletion.findMany({
      where: { userId },
      orderBy: { completedAt: "asc" },
      take: 60,
    }),
    db.userProfile.findUnique({
      where: { userId },
      include: { selectedTrack: true },
    }),
  ]);

  const trackSkillNames =
    profile?.selectedTrack?.skillsJson != null &&
    Array.isArray(profile?.selectedTrack?.skillsJson)
      ? (profile.selectedTrack.skillsJson as string[])
      : null;
  const skills = trackSkillNames
    ? (skillsRaw as (UserSkill & { skill: { name: string } })[]).filter((s) =>
        trackSkillNames.includes(s.skill.name)
      ).slice(0, 10)
    : (skillsRaw as (UserSkill & { skill: { name: string } })[]).slice(0, 10);

  const completionsThisWeek = (completions as TaskCompletion[]).filter(
    (c) => c.completedAt >= weekAgo
  ).length;

  const avgSkill =
    (skills as UserSkill[]).length > 0
      ? Math.round(
          (skills as UserSkill[]).reduce(
            (sum: number, item: UserSkill) => sum + item.level,
            0
          ) / (skills as UserSkill[]).length
        )
      : 0;
  const completionRate = toWeeklyCompletionRate(
    (completions as TaskCompletion[]).length,
    Math.max((completions as TaskCompletion[]).length, 14)
  );

  const outcomeHistory = normalizeTimeline(
    [...outcomes].reverse().map((item: OutcomeSnapshot) => ({
      date: item.createdAt.toISOString().slice(0, 10),
      value: item.probability,
    }))
  );

  const points = outcomeHistory.map((item, idx) => ({
    date: item.date,
    skill: Math.min(100, avgSkill + idx),
    completion: completionRate,
    consistency: Math.min(100, 35 + idx * 4),
    outcome: item.value,
  }));

  const topSkills = (skills as (UserSkill & { skill: { name: string } })[])
    .slice(0, 3)
    .map((s) => ({ name: s.skill.name, level: s.level }));

  const probabilityHistory = (outcomes as OutcomeSnapshot[])
    .slice(0, 5)
    .map((o) => ({
      date: o.createdAt.toISOString().slice(0, 10),
      probability: o.probability,
    }));

  const trackName = (profile as { selectedTrack?: { name: string } | null } | null)?.selectedTrack?.name ?? null;

  return NextResponse.json({
    points,
    meta: {
      avgSkill,
      completionRate,
      consistency: points.at(-1)?.consistency ?? 0,
      latestOutcome: points.at(-1)?.outcome ?? 0,
    },
    stats: {
      tasksCompletedThisWeek: completionsThisWeek,
      streakCount: profile?.streakCount ?? 0,
      topSkills,
      probabilityHistory,
      trackName,
    },
  });
}
