import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { RoadmapTabs } from "@/components/roadmap/RoadmapTabs";
import { design } from "@/lib/design";

export default async function RoadmapPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/roadmap");

  const profile = await db.userProfile.findUnique({
    where: { userId: session.user.id },
    include: { selectedTrack: true },
  });

  const roadmapWhere: { userId: string; status: "active"; trackId?: string } = {
    userId: session.user.id,
    status: "active",
  };
  if (profile?.selectedTrackId) {
    roadmapWhere.trackId = profile.selectedTrackId;
  }

  const [roadmap] = await Promise.all([
    db.roadmap.findFirst({
      where: roadmapWhere,
      include: {
        track: true,
        stages: {
          orderBy: { order: "asc" },
          include: { tasks: { orderBy: { updatedAt: "desc" } } },
        },
      },
    }),
  ]);

  if (!roadmap) {
    return (
      <div className={design.container}>
        <div className={design.card + " p-6"}>
          <h1 className={design.heading}>No roadmap yet</h1>
          <p className={"mt-2 " + design.muted}>
            {profile?.segment === "student" && !profile?.selectedTrackId
              ? "Take the Direction Test to get a track-based roadmap."
              : "Complete onboarding to generate your roadmap."}
          </p>
          {profile?.segment === "student" && !profile?.selectedTrackId && (
            <Link
              href="/onboarding"
              className="mt-4 inline-block rounded-xl bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-400"
            >
              Take the Direction Test
            </Link>
          )}
        </div>
      </div>
    );
  }

  const stagesWithTrackTasks = roadmap.stages.map((stage) => ({
    ...stage,
    tasks: stage.tasks.filter((t) => t.createdFromTemplateId != null),
  }));

  return (
    <RoadmapTabs
      direction={roadmap.direction}
      trackName={roadmap.track?.name ?? null}
      stages={stagesWithTrackTasks}
      streakCount={profile?.streakCount ?? 0}
    />
  );
}
