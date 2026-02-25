import type { UserSkill, Skill } from "@prisma/client";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProfileView } from "@/components/profile/ProfileView";
import { design } from "@/lib/design";

type UserSkillWithSkill = UserSkill & { skill: Skill };

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/profile");

  const profile = await db.userProfile.findUnique({
    where: { userId: session.user.id },
  });
  const skills = await db.userSkill.findMany({
    where: { userId: session.user.id },
    include: { skill: true },
    orderBy: { level: "desc" },
  });

  if (!profile) redirect("/onboarding");

  const completedTasks = await db.taskCompletion.count({
    where: { userId: session.user.id },
  });
  const xp = completedTasks * 10;
  const level = Math.floor(xp / 100) + 1;

  return (
    <div className={design.container}>
      <PageHeader
        title="Profile"
        subtitle={`${profile.segment} · ${profile.direction}`}
        rightSlot={
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm font-medium text-amber-400">
              🔥 {profile.streakCount ?? 0} day{(profile.streakCount ?? 0) !== 1 ? "s" : ""} streak
            </span>
            <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm font-medium text-zinc-300">
              Lv.{level}
            </span>
          </div>
        }
      />
      <ProfileView
        segment={profile.segment}
        direction={profile.direction}
        skills={skills as UserSkillWithSkill[]}
        streakCount={profile.streakCount ?? 0}
      />
    </div>
  );
}
