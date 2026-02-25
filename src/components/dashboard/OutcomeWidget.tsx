"use client";

import { useState, useEffect, useRef } from "react";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { CountUpNumber } from "@/components/ui/CountUpNumber";

type OutcomeWidgetProps = {
  value: number;
  label: string;
  /** When true, briefly apply glow highlight (e.g. after task completion) */
  highlight?: boolean;
};

export function OutcomeWidget({ value, label, highlight: highlightProp }: OutcomeWidgetProps) {
  const [highlight, setHighlight] = useState(false);
  const prevValue = useRef(value);

  useEffect(() => {
    if (highlightProp || (prevValue.current !== value && value > prevValue.current)) {
      setHighlight(true);
      prevValue.current = value;
      const t = setTimeout(() => setHighlight(false), 600);
      return () => clearTimeout(t);
    }
    prevValue.current = value;
  }, [value, highlightProp]);

  return (
    <SurfaceCard
      title={label}
      subtitle="Updated after completing tasks"
      className={highlight ? "animate-glow-pulse" : ""}
    >
      <p className="text-3xl font-bold text-white md:text-4xl">
        <CountUpNumber value={value} duration={800} suffix="%" />
      </p>
    </SurfaceCard>
  );
}
