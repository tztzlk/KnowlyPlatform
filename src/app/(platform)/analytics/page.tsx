import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { PageHeader } from "@/components/ui/PageHeader";
import { AnalyticsStats } from "@/components/analytics/AnalyticsStats";
import { design } from "@/lib/design";

export default async function AnalyticsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/analytics");

  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  const [completions, profile, skillsRaw, outcomes] = await Promise.all([
    db.taskCompletion.findMany({
      where: { userId: session.user.id, completedAt: { gte: weekAgo } },
    }),
    db.userProfile.findUnique({
      where: { userId: session.user.id },
      include: { selectedTrack: true },
    }),
    db.userSkill.findMany({
      where: { userId: session.user.id },
      include: { skill: true },
      orderBy: { level: "desc" },
      take: 10,
    }),
    db.outcomeSnapshot.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  const trackSkillNames =
    profile?.selectedTrack?.skillsJson != null &&
    Array.isArray(profile?.selectedTrack?.skillsJson)
      ? (profile.selectedTrack.skillsJson as string[])
      : null;
  const skills = trackSkillNames
    ? skillsRaw.filter((s) => trackSkillNames.includes(s.skill.name)).slice(0, 5)
    : skillsRaw.slice(0, 5);

  const trackName = profile?.selectedTrack?.name ?? null;
  const stats = {
    tasksCompletedThisWeek: completions.length,
    streakCount: profile?.streakCount ?? 0,
    topSkills: skills.map((s) => ({ name: s.skill.name, level: s.level })),
    probabilityHistory: outcomes.map((o) => ({
      date: o.createdAt.toISOString().slice(0, 10),
      probability: o.probability,
    })),
    trackName,
  };

  const subtitle = trackName
    ? `Track-specific skill growth and probability for ${trackName}`
    : "See how you grow over time.";

  return (
    <div className={design.container}>
      <PageHeader
        title="Analytics"
        subtitle={subtitle}
        rightSlot={
          typeof stats.streakCount === "number" ? (
            <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm font-medium text-amber-400">
              🔥 {stats.streakCount} day{stats.streakCount !== 1 ? "s" : ""} streak
            </span>
          ) : undefined
        }
      />
      <AnalyticsStats stats={stats} />
    </div>
  );
}
