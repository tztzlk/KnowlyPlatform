"use client";

import { useTheme } from "@/components/theme/ThemeProvider";

type ThemeOption = "light" | "dark" | "system";

const LABELS: Record<ThemeOption, string> = {
  light: "Светлая",
  dark: "Тёмная",
  system: "Система",
};

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className="inline-flex rounded-lg border border-border bg-muted/50 p-0.5"
      role="group"
      aria-label="Тема"
    >
      {(["light", "dark", "system"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setTheme(option)}
          className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
            theme === option
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
          aria-pressed={theme === option}
          aria-label={LABELS[option]}
        >
          {LABELS[option]}
        </button>
      ))}
    </div>
  );
}
