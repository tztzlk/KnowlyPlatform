"use client";

import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { AnimatedProgressBar } from "@/components/ui/AnimatedProgressBar";
import { design } from "@/lib/design";

type Stats = {
  tasksCompletedThisWeek: number;
  streakCount: number;
  topSkills: { name: string; level: number }[];
  probabilityHistory: { date: string; probability: number }[];
};

export function AnalyticsStats({ stats }: { stats: Stats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <SurfaceCard title="Tasks this week" subtitle="Completed in the last 7 days">
        <p className="text-2xl font-bold text-white">{stats.tasksCompletedThisWeek}</p>
      </SurfaceCard>

      <SurfaceCard title="Streak" subtitle="Consecutive days with at least 1 task">
        <p className="text-2xl font-bold text-amber-400">
          🔥 {stats.streakCount} day{stats.streakCount !== 1 ? "s" : ""}
        </p>
      </SurfaceCard>

      <SurfaceCard title="Skill growth" subtitle="Top 3 skills by level">
        <div className="space-y-3">
          {stats.topSkills.length === 0 ? (
            <p className={design.muted}>No skills yet</p>
          ) : (
            stats.topSkills.map((s) => (
              <div key={s.name}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-zinc-400">{s.name}</span>
                  <span className="text-zinc-500">{s.level}%</span>
                </div>
                <AnimatedProgressBar value={s.level} />
              </div>
            ))
          )}
        </div>
      </SurfaceCard>

      <SurfaceCard
        className="sm:col-span-2 lg:col-span-3"
        title="Probability history"
        subtitle="Last 5 outcome snapshots"
      >
        {stats.probabilityHistory.length === 0 ? (
          <p className={design.muted}>No history yet</p>
        ) : (
          <ul className="space-y-2">
            {stats.probabilityHistory.map((item) => (
              <li
                key={item.date}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm"
              >
                <span className="text-zinc-400">{item.date}</span>
                <span className="font-medium text-emerald-400">{item.probability}%</span>
              </li>
            ))}
          </ul>
        )}
      </SurfaceCard>
    </div>
  );
}
