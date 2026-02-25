import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { design } from "@/lib/design";

export function AiInsight() {
  return (
    <SurfaceCard title="AI Insight">
      <p className="text-sm text-zinc-400">
        Сегодня лучше закрыть короткую задачу с высоким impact, чтобы удержать
        consistency.
      </p>
      <button
        className={`mt-3 ${design.btnSecondary} !py-1.5 !px-3`}
        type="button"
      >
        Explain
      </button>
    </SurfaceCard>
  );
}
