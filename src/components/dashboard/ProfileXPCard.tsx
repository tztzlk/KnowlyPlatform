"use client";

import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { AnimatedProgressBar } from "@/components/ui/AnimatedProgressBar";

const XP_PER_LEVEL = 100;

function levelFromXP(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

function xpProgressInLevel(xp: number): number {
  return xp % XP_PER_LEVEL;
}

type ProfileXPCardProps = {
  userName: string | null;
  segment: "school" | "student";
  completedTasks: number;
  streak?: number;
};

export function ProfileXPCard({
  userName,
  segment,
  completedTasks,
  streak = 1,
}: ProfileXPCardProps) {
  const xp = completedTasks * 10;
  const level = levelFromXP(xp);
  const xpInLevel = xpProgressInLevel(xp);
  const segmentLabel = segment === "school" ? "School" : "Student";

  return (
    <SurfaceCard
      title={userName ?? "Profile"}
      subtitle={segmentLabel}
      rightSlot={
        <span className="rounded-full border border-white/20 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-zinc-300">
          Lv.{level}
        </span>
      }
    >
      <div className="space-y-4">
        <div>
          <div className="mb-1 flex justify-between text-xs text-zinc-500">
            <span>XP</span>
            <span>{xpInLevel}/{XP_PER_LEVEL}</span>
          </div>
          <AnimatedProgressBar value={xpInLevel} max={XP_PER_LEVEL} />
        </div>
        <div className="flex items-center gap-2 text-sm text-zinc-400">
          <span>Streak</span>
          <span className="font-medium text-amber-400">{streak} day{streak !== 1 ? "s" : ""}</span>
        </div>
      </div>
    </SurfaceCard>
  );
}
