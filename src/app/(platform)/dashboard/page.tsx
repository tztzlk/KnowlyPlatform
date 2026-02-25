import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getDashboardData } from "@/lib/queries/dashboard";
import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { db } from "@/lib/db";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/dashboard");

  const profile = await db.userProfile.findUnique({
    where: { userId: session.user.id },
    include: { selectedTrack: true },
  });
  if (!profile) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
          <h1 className="text-2xl font-semibold text-foreground">Welcome to Knowly</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Start skill analysis to get your personalized roadmap and tasks.
          </p>
          <Link
            href="/onboarding"
            className="mt-6 inline-block rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:opacity-90"
          >
            Start skill analysis
          </Link>
        </div>
      </div>
    );
  }

  if (profile.segment === "student" && !profile.selectedTrackId) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
          <h1 className="text-2xl font-semibold text-foreground">Choose your direction</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Take the Direction Test to get track recommendations and a roadmap tailored to your strengths.
          </p>
          <Link
            href="/onboarding"
            className="mt-6 inline-block rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:opacity-90"
          >
            Take the Direction Test
          </Link>
        </div>
      </div>
    );
  }

  const data = await getDashboardData(session.user.id);
  const outcomeLabel =
    profile.segment === "school"
      ? "Admission Probability"
      : data.trackName
        ? `Internship / Job probability (for ${data.trackName})`
        : "Internship Probability";

  return (
    <DashboardClient
      userName={session.user.name ?? null}
      segment={profile.segment}
      outcomeLabel={outcomeLabel}
      trackName={data.trackName}
      initialData={{
        skills: data.skills,
        outcomeProbability: data.outcomeProbability,
        tasks: data.tasks,
        roadmapProgress: data.roadmapProgress,
        roadmapDoneTasks: data.roadmapDoneTasks,
        roadmapTotalTasks: data.roadmapTotalTasks,
        stages: data.stages,
        streakCount: data.streakCount,
        allDone: data.allDone,
      }}
    />
  );
}
