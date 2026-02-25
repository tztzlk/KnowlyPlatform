"use client";

import { useState } from "react";
import { design } from "@/lib/design";

const XP_GAIN = 10;
const XP_CHIP_DURATION_MS = 1500;

type TaskCardProps = {
  task: {
    id: string;
    title: string;
    description: string;
    estimatedMinutes: number;
    difficulty: number;
    status: string;
  };
  onCompleted?: (result: {
    taskId: string;
    newOutcomeProbability: number;
    updatedSkills: { skillId: string; level: number; trend: number }[];
    streakCount?: number;
  }) => void;
};

function DifficultyDots({ value }: { value: number }) {
  const level = Math.min(5, Math.max(1, value));
  return (
    <span className="flex gap-0.5" aria-label={`Difficulty ${level} of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 rounded-full ${i <= level ? "bg-primary" : "bg-muted-foreground/30"}`}
        />
      ))}
    </span>
  );
}

export function TaskCard({ task, onCompleted }: TaskCardProps) {
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [completed, setCompleted] = useState(task.status === "done");
  const [showXpChip, setShowXpChip] = useState(false);

  async function complete() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/tasks/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ taskId: task.id, ...(note.trim() ? { note: note.trim() } : {}) }),
    });
    setLoading(false);
    if (!res.ok) {
      setError("Failed to complete task.");
      return;
    }
    const data = await res.json();
    setCompleted(true);
    setShowXpChip(true);
    setTimeout(() => setShowXpChip(false), XP_CHIP_DURATION_MS);
    onCompleted?.({
      taskId: task.id,
      newOutcomeProbability: data.newOutcomeProbability ?? 0,
      updatedSkills: data.updatedSkills ?? [],
      streakCount: data.streakCount,
    });
  }

  return (
    <article
      className={`rounded-xl border border-border bg-card p-4 text-card-foreground transition-all ${completed ? "animate-task-done opacity-80" : ""}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-foreground">{task.title}</h3>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
              {task.estimatedMinutes} min
            </span>
            <DifficultyDots value={task.difficulty} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          {showXpChip && (
            <span className="animate-xp-pop rounded-md bg-primary/20 px-2 py-0.5 text-xs font-medium text-primary">
              +{XP_GAIN} XP
            </span>
          )}
          <button
            onClick={complete}
            disabled={loading || completed}
            className={`min-w-[6rem] rounded-xl px-3 py-2 text-sm font-medium transition-all disabled:opacity-60 ${completed ? "border border-primary/50 bg-primary/10 text-primary" : design.btnPrimary}`}
            type="button"
          >
            {loading ? "Saving..." : completed ? "Done ✓" : "Complete"}
          </button>
        </div>
      </div>
      {task.description && (
        <p className="mt-2 text-sm text-muted-foreground">{task.description}</p>
      )}
      {!completed && (
        <div className="mt-3">
          <label className="mb-1 block text-xs text-muted-foreground">Note (optional)</label>
          <input
            className="w-full rounded-lg border border-border bg-muted px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={220}
            placeholder="Add a note..."
          />
        </div>
      )}
      {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
    </article>
  );
}
