"use client";

import { useMemo, useState } from "react";
import { TaskCard } from "@/components/tasks/TaskCard";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { AnimatedProgressBar } from "@/components/ui/AnimatedProgressBar";
import { design } from "@/lib/design";

type Task = {
  id: string;
  title: string;
  description: string;
  estimatedMinutes: number;
  difficulty: number;
  status: "todo" | "in_progress" | "done";
};

type Stage = {
  id: string;
  title: string;
  order: number;
  isUnlocked: boolean;
  tasks: Task[];
};

type Props = {
  direction: string;
  trackName?: string | null;
  stages: Stage[];
  streakCount?: number;
};

const UNLOCK_THRESHOLD_PCT = 70;

export function RoadmapTabs({ direction, trackName, stages, streakCount }: Props) {
  const [tab, setTab] = useState<"stages" | "tasks">("stages");
  const [filter, setFilter] = useState<"today" | "week" | "all" | "completed">("all");
  const [expandedStageId, setExpandedStageId] = useState<string | null>(null);

  const unlockedStages = useMemo(() => stages.filter((s) => s.isUnlocked), [stages]);
  const allTasks = useMemo(() => unlockedStages.flatMap((s) => s.tasks), [unlockedStages]);
  const filtered = useMemo(() => {
    if (filter === "completed") return allTasks.filter((t) => t.status === "done");
    if (filter === "today") return allTasks.slice(0, 5);
    if (filter === "week") return allTasks.slice(0, 12);
    return allTasks;
  }, [allTasks, filter]);

  return (
    <div className={design.container}>
      <div className="relative -mx-4 -mt-2 mb-6 h-16 overflow-hidden md:-mx-6 md:-mt-4">
        <div className="pointer-events-none absolute -top-8 right-0 h-32 w-48 rounded-full bg-emerald-500/20 blur-[80px]" aria-hidden />
      </div>

      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className={design.heading + " text-xl"}>{direction}</h1>
          <p className={design.muted}>
            {trackName ? `Track: ${trackName} — ` : ""}Track your stages and tasks.
          </p>
        </div>
        {typeof streakCount === "number" && (
          <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm font-medium text-amber-400">
            🔥 {streakCount} day{streakCount !== 1 ? "s" : ""} streak
          </span>
        )}
      </header>

      <div className="mb-4 flex gap-2">
        <button
          className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${tab === "stages" ? "bg-emerald-500 text-white" : "border border-white/20 text-zinc-400 hover:border-white/40 hover:text-white"}`}
          onClick={() => setTab("stages")}
          type="button"
        >
          Stages
        </button>
        <button
          className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${tab === "tasks" ? "bg-emerald-500 text-white" : "border border-white/20 text-zinc-400 hover:border-white/40 hover:text-white"}`}
          onClick={() => setTab("tasks")}
          type="button"
        >
          Tasks
        </button>
      </div>

      {tab === "stages" ? (
        <div className="space-y-4">
          {stages.map((stage, idx) => {
            const done = stage.tasks.filter((t) => t.status === "done").length;
            const total = stage.tasks.length;
            const progress = total ? Math.round((done / total) * 100) : 0;
            const prevStage = stages[idx - 1];
            const prevDone = prevStage ? prevStage.tasks.filter((t) => t.status === "done").length : 0;
            const prevTotal = prevStage ? prevStage.tasks.length : 0;
            const prevPct = prevTotal ? Math.round((prevDone / prevTotal) * 100) : 0;
            const isLocked = !stage.isUnlocked;
            const showTasks = stage.isUnlocked && expandedStageId === stage.id;

            return (
              <SurfaceCard key={stage.id} className="overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h2 className={design.heading}>{stage.title}</h2>
                    {stage.isUnlocked ? (
                      <span className="rounded-full border border-emerald-500/50 bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-400">
                        Unlocked
                      </span>
                    ) : (
                      <span className="rounded-full border border-white/20 bg-white/5 px-2 py-0.5 text-xs font-medium text-zinc-500">
                        Locked
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-zinc-400">{progress}%</span>
                </div>
                <div className="mt-2">
                  <AnimatedProgressBar value={progress} />
                </div>
                <p className="mt-2 text-xs text-zinc-500">
                  {done}/{total} tasks done
                </p>
                {isLocked && (
                  <p className="mt-2 text-sm text-amber-400/90">
                    Complete {UNLOCK_THRESHOLD_PCT}% of previous stage to unlock.
                  </p>
                )}
                {stage.isUnlocked && (
                  <button
                    type="button"
                    className={`mt-3 ${design.btnSecondary} !py-1.5 !px-3 text-xs`}
                    onClick={() => setExpandedStageId(showTasks ? null : stage.id)}
                  >
                    {showTasks ? "Hide tasks" : "Show tasks"}
                  </button>
                )}
                {showTasks && (
                  <ul className="mt-4 space-y-3 border-t border-white/10 pt-4">
                    {stage.tasks.map((task) => (
                      <li key={task.id}>
                        <TaskCard task={task} />
                      </li>
                    ))}
                  </ul>
                )}
              </SurfaceCard>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              ["today", "Today"],
              ["week", "This week"],
              ["all", "All"],
              ["completed", "Completed"],
            ].map(([id, label]) => (
              <button
                key={id}
                className={`rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors ${filter === id ? "bg-emerald-500 text-white" : "border border-white/20 text-zinc-400 hover:border-white/40 hover:text-white"}`}
                onClick={() => setFilter(id as "today" | "week" | "all" | "completed")}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
          {filtered.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}
