import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { ProjectList } from "@/components/projects/ProjectList";
import { PageHeader } from "@/components/ui/PageHeader";
import { design } from "@/lib/design";

export default async function ProjectsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/projects");

  const [projects, profile] = await Promise.all([
    db.project.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "asc" },
    }),
    db.userProfile.findUnique({
      where: { userId: session.user.id },
      include: { selectedTrack: true },
    }),
  ]);

  const trackName = profile?.selectedTrack?.name ?? null;
  const subtitle = trackName
    ? `Weekly projects for ${trackName}`
    : "Convert tasks into portfolio outcomes.";

  return (
    <div className={design.container}>
      <PageHeader
        title="Projects"
        subtitle={subtitle}
        rightSlot={
          typeof profile?.streakCount === "number" ? (
            <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm font-medium text-amber-400">
              🔥 {profile.streakCount} day{profile.streakCount !== 1 ? "s" : ""} streak
            </span>
          ) : undefined
        }
      />
      <ProjectList projects={projects} />
    </div>
  );
}
