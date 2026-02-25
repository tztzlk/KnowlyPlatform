"use client";

import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { AnimatedProgressBar } from "@/components/ui/AnimatedProgressBar";

type SkillItem = {
  id: string;
  skillId: string;
  level: number;
  trend: number;
  skill: { name: string };
};

type SkillSnapshotProps = {
  skills: SkillItem[];
  /** Skill IDs to briefly highlight (e.g. after task completion) */
  highlightedSkillIds?: string[];
};

export function SkillSnapshot({
  skills,
  highlightedSkillIds = [],
}: SkillSnapshotProps) {
  return (
    <SurfaceCard title="Skill Snapshot" subtitle="Top skills">
      {skills.length === 0 ? (
        <p className="text-sm text-zinc-400">
          Complete onboarding to see your top skills here.
        </p>
      ) : (
        <ul className="space-y-4">
          {skills.map((item) => {
            const trend = item.trend > 0 ? "↑" : item.trend < 0 ? "↓" : "→";
            const isHighlighted = highlightedSkillIds.includes(item.skillId);
            return (
              <li
                key={item.id}
                className={`rounded-lg p-2 transition-all ${isHighlighted ? "animate-glow-pulse bg-emerald-500/10" : ""}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-white">
                    {item.skill.name}
                  </span>
                  <span className="text-xs text-zinc-500 tabular-nums">
                    {item.level}% {trend}
                  </span>
                </div>
                <AnimatedProgressBar
                  value={item.level}
                  glowOnChange={isHighlighted}
                  className="mt-1.5"
                />
              </li>
            );
          })}
        </ul>
      )}
    </SurfaceCard>
  );
}
