"use client";

import { useState, useCallback, useEffect } from "react";
import { design } from "@/lib/design";
import { ProfileXPCard } from "@/components/dashboard/ProfileXPCard";
import { OutcomeWidget } from "@/components/dashboard/OutcomeWidget";
import { RoadmapProgress } from "@/components/dashboard/RoadmapProgress";
import { TodayTasks } from "@/components/dashboard/TodayTasks";
import { SkillSnapshot } from "@/components/dashboard/SkillSnapshot";
import { AiInsight } from "@/components/dashboard/AiInsight";
import type { DashboardStage } from "@/lib/queries/dashboard";
import type { Task } from "@prisma/client";
import type { TaskCompletionResult } from "@/components/dashboard/TodayTasks";

type UserSkillWithSkill = {
  id: string;
  skillId: string;
  level: number;
  trend: number;
  skill: { name: string };
};

export type DashboardClientProps = {
  userName: string | null;
  segment: "school" | "student";
  outcomeLabel: string;
  trackName: string | null;
  initialData: {
    skills: UserSkillWithSkill[];
    outcomeProbability: number;
    tasks: Task[];
    roadmapProgress: number;
    roadmapDoneTasks: number;
    roadmapTotalTasks: number;
    stages: DashboardStage[];
    streakCount: number;
    allDone?: boolean;
  };
};

const HIGHLIGHT_DURATION_MS = 2500;

export function DashboardClient({
  userName,
  segment,
  outcomeLabel,
  trackName,
  initialData,
}: DashboardClientProps) {
  const [outcomeProbability, setOutcomeProbability] = useState(
    initialData.outcomeProbability
  );
  const [completedTasks, setCompletedTasks] = useState(
    initialData.roadmapDoneTasks
  );
  const [streakCount, setStreakCount] = useState(initialData.streakCount);
  const [skills, setSkills] = useState(initialData.skills);
  const [highlightedSkillIds, setHighlightedSkillIds] = useState<string[]>([]);
  const [outcomeHighlight, setOutcomeHighlight] = useState(false);

  const handleOutcomeUpdate = useCallback((result: TaskCompletionResult) => {
    setOutcomeProbability(result.newOutcomeProbability);
    setOutcomeHighlight(true);
    setCompletedTasks((prev) => prev + 1);
    if (typeof result.streakCount === "number") setStreakCount(result.streakCount);
    if (result.updatedSkills.length > 0) {
      setSkills((prev) =>
        prev.map((s) => {
          const updated = result.updatedSkills.find(
            (u) => u.skillId === s.skillId
          );
          if (!updated) return s;
          return { ...s, level: updated.level, trend: updated.trend };
        })
      );
      setHighlightedSkillIds(
        result.updatedSkills.map((u) => u.skillId)
      );
    }
  }, []);

  useEffect(() => {
    if (!outcomeHighlight) return;
    const t = setTimeout(() => setOutcomeHighlight(false), 600);
    return () => clearTimeout(t);
  }, [outcomeHighlight]);

  useEffect(() => {
    if (highlightedSkillIds.length === 0) return;
    const t = setTimeout(() => setHighlightedSkillIds([]), HIGHLIGHT_DURATION_MS);
    return () => clearTimeout(t);
  }, [highlightedSkillIds]);

  const roadmapDoneTasks = completedTasks;
  const roadmapTotalTasks = initialData.roadmapTotalTasks;
  const roadmapProgress =
    roadmapTotalTasks > 0
      ? Math.round((roadmapDoneTasks / roadmapTotalTasks) * 100)
      : 0;

  return (
    <div className={design.container}>
      {/* Subtle header band with glow */}
      <div className="relative -mx-4 -mt-2 mb-6 h-24 overflow-hidden md:-mx-6 md:-mt-4">
        <div
          className="pointer-events-none absolute -top-12 right-0 h-48 w-64 rounded-full bg-emerald-500/20 blur-[100px]"
          aria-hidden
        />
      </div>

      {trackName && (
        <p className="mb-4 text-sm font-medium text-emerald-400">
          Track: {trackName}
        </p>
      )}

      <div className="space-y-6">
        {/* Top row: 3 cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ProfileXPCard
            userName={userName}
            segment={segment}
            completedTasks={completedTasks}
            streak={streakCount}
          />
          <OutcomeWidget
            value={outcomeProbability}
            label={outcomeLabel}
            highlight={outcomeHighlight}
          />
          <div className="sm:col-span-2 lg:col-span-1">
            <RoadmapProgress
              progress={roadmapProgress}
              doneTasks={roadmapDoneTasks}
              totalTasks={roadmapTotalTasks}
              stages={initialData.stages}
            />
          </div>
        </div>

        {/* Second row: Today Tasks + Skill Snapshot */}
        <div className="grid gap-6 lg:grid-cols-2">
          <TodayTasks
            tasks={initialData.tasks}
            onOutcomeUpdate={handleOutcomeUpdate}
          />
          <SkillSnapshot
            skills={skills}
            highlightedSkillIds={highlightedSkillIds}
          />
        </div>

        <AiInsight />
      </div>
    </div>
  );
}
