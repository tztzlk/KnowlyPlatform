"use client";

import { useEffect, useState } from "react";

type TaskCompleteToastProps = {
  show: boolean;
  xpGain?: number;
  onDone?: () => void;
};

const TOAST_DURATION_MS = 1500;

export function TaskCompleteToast({
  show,
  xpGain = 10,
  onDone,
}: TaskCompleteToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!show) {
      setVisible(false);
      return;
    }
    setVisible(true);
    const t = setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, TOAST_DURATION_MS);
    return () => clearTimeout(t);
  }, [show, onDone]);

  if (!visible) return null;

  return (
    <div
      className="animate-xp-pop inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-3 py-2 text-sm font-medium text-emerald-400"
      role="status"
      aria-live="polite"
    >
      <span className="text-white">Task completed</span>
      <span className="tabular-nums">+{xpGain} XP</span>
    </div>
  );
}
