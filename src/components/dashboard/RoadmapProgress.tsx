import Link from "next/link";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { AnimatedProgressBar } from "@/components/ui/AnimatedProgressBar";
import { design } from "@/lib/design";

type StageItem = { title: string; order: number; totalTasks: number; doneTasks: number };

export function RoadmapProgress({
  progress,
  doneTasks,
  totalTasks,
  stages,
}: {
  progress: number;
  doneTasks: number;
  totalTasks: number;
  stages: StageItem[];
}) {
  return (
    <SurfaceCard
      title="Roadmap Progress"
      subtitle={`${doneTasks} of ${totalTasks} tasks`}
      rightSlot={
        <Link
          href="/roadmap"
          className={`text-sm ${design.btnSecondary} inline-block !py-1.5 !px-3`}
        >
          View Roadmap
        </Link>
      }
    >
      <div className="space-y-4">
        <AnimatedProgressBar value={progress} showLabel />
        {stages.length > 0 && (
          <ul className="space-y-3">
            {stages.map((s) => {
              const pct = s.totalTasks > 0 ? (s.doneTasks / s.totalTasks) * 100 : 0;
              return (
                <li key={s.order} className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs text-zinc-500">
                    <span>{s.title}</span>
                    <span>{s.doneTasks}/{s.totalTasks}</span>
                  </div>
                  <AnimatedProgressBar value={pct} />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </SurfaceCard>
  );
}
