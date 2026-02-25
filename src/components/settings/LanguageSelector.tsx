"use client";

import { useState } from "react";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { design } from "@/lib/design";

export function LanguageSelector() {
  const [language, setLanguage] = useState("ru");

  return (
    <SurfaceCard title="Language" subtitle="Interface language">
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
      >
        <option value="ru" className="bg-background text-foreground">RU</option>
        <option value="en" className="bg-background text-foreground">EN</option>
        <option value="kz" className="bg-background text-foreground">KZ</option>
      </select>
    </SurfaceCard>
  );
}
