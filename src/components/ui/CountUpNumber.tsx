"use client";

import { useEffect, useRef, useState } from "react";

type CountUpNumberProps = {
  value: number;
  duration?: number;
  suffix?: string;
  className?: string;
};

export function CountUpNumber({
  value,
  duration = 800,
  suffix = "",
  className = "",
}: CountUpNumberProps) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  useEffect(() => {
    const from = prevRef.current;
    if (from === value) return;

    let cancelled = false;
    startRef.current = performance.now();

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startRef.current;
      const t = Math.min(elapsed / duration, 1);
      const easeOut = 1 - (1 - t) * (1 - t);
      const current = Math.round(from + (value - from) * easeOut);
      setDisplay(current);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        prevRef.current = value;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [value, duration]);

  useEffect(() => {
    prevRef.current = value;
    setDisplay(value);
  }, []);

  return (
    <span className={className}>
      {display}
      {suffix}
    </span>
  );
}
