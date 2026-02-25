"use client";

import Link from "next/link";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { TaskCard } from "@/components/tasks/TaskCard";
import { TaskCompleteToast } from "@/components/ui/TaskCompleteToast";
import { design } from "@/lib/design";
import { useState } from "react";

type Task = {
  id: string;
  title: string;
  description: string;
  estimatedMinutes: number;
  difficulty: number;
  status: string;
};

export type TaskCompletionResult = {
  taskId: string;
  newOutcomeProbability: number;
  updatedSkills: { skillId: string; level: number; trend: number }[];
  streakCount?: number;
};

type TodayTasksProps = {
  tasks: Task[];
  onOutcomeUpdate?: (result: TaskCompletionResult) => void;
};

export function TodayTasks({ tasks: initialTasks, onOutcomeUpdate }: TodayTasksProps) {
  const [tasks, setTasks] = useState(initialTasks);
  const [toastShow, setToastShow] = useState(false);

  function handleCompleted(result: TaskCompletionResult) {
    setTasks((prev) => prev.filter((t) => t.id !== result.taskId));
    setToastShow(true);
    onOutcomeUpdate?.(result);
  }

  return (
    <SurfaceCard
      title="Today's Tasks"
      subtitle={tasks.length === 0 ? "All clear" : `${tasks.length} pending`}
    >
      {toastShow && (
        <div className="mb-3">
          <TaskCompleteToast
            show={toastShow}
            xpGain={10}
            onDone={() => setToastShow(false)}
          />
        </div>
      )}
      {tasks.length === 0 ? (
        <>
          <p className="text-sm text-zinc-400">
            No pending tasks. Great job staying on track.
          </p>
          <Link
            href="/roadmap"
            className={`mt-4 inline-block ${design.btnSecondary}`}
          >
            View roadmap
          </Link>
        </>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskCard task={task} onCompleted={handleCompleted} />
            </li>
          ))}
        </ul>
      )}
    </SurfaceCard>
  );
}
