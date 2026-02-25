"use client";

type AnimatedProgressBarProps = {
  value: number;
  max?: number;
  showLabel?: boolean;
  glowOnChange?: boolean;
  className?: string;
  barClassName?: string;
};

export function AnimatedProgressBar({
  value,
  max = 100,
  showLabel = false,
  glowOnChange = false,
  className = "",
  barClassName = "",
}: AnimatedProgressBarProps) {
  const pct = Math.min(100, Math.max(0, max > 0 ? (value / max) * 100 : 0));

  return (
    <div className={className}>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full bg-emerald-500 transition-[width] duration-[600ms] ease-out ${barClassName} ${glowOnChange ? "animate-glow-pulse" : ""}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <p className="mt-1 text-xs text-zinc-500">
          {Math.round(pct)}%
        </p>
      )}
    </div>
  );
}
