"use client";

import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { AnimatedProgressBar } from "@/components/ui/AnimatedProgressBar";
import { design } from "@/lib/design";

type UserSkillWithSkill = {
  id: string;
  skillId: string;
  level: number;
  trend: number;
  skill: { name: string };
};

type ProfileViewProps = {
  segment: string;
  direction: string;
  skills: UserSkillWithSkill[];
  streakCount: number;
};

export function ProfileView({
  segment,
  direction,
  skills,
  streakCount,
}: ProfileViewProps) {
  return (
    <div className="space-y-6">
      <SurfaceCard title="Daily goal" subtitle="Complete at least 1 task today to keep your streak">
        <p className="text-sm text-zinc-400">
          Your streak: <span className="font-semibold text-amber-400">{streakCount} day{streakCount !== 1 ? "s" : ""}</span>. Complete one task today to extend it.
        </p>
      </SurfaceCard>

      <SurfaceCard title="Segment & direction" subtitle="Your focus area">
        <p className={design.muted}>Segment: {segment}</p>
        <p className={"mt-1 " + design.muted}>Direction: {direction}</p>
      </SurfaceCard>

      <SurfaceCard title="Skills" subtitle="Level and trend">
        {skills.length === 0 ? (
          <p className={design.muted}>No skills yet</p>
        ) : (
          <div className="space-y-4">
            {skills.map((s) => (
              <div key={s.id}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-zinc-400">{s.skill.name}</span>
                  <span className="text-zinc-500">
                    {s.level}% ({s.trend >= 0 ? "+" : ""}{s.trend})
                  </span>
                </div>
                <AnimatedProgressBar value={s.level} />
              </div>
            ))}
          </div>
        )}
      </SurfaceCard>
    </div>
  );
}
