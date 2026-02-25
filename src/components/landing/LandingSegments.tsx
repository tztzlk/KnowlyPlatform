"use client";

import { useState } from "react";
import Link from "next/link";

const schoolBullets = [
  "Поступление в вуз — чёткий фокус и план подготовки",
  "План по неделям: задачи и мини-проекты без воды",
  "Рост шансов поступления в цифрах",
];

const studentBullets = [
  "Выбор роли (направления) и roadmap под стажировку",
  "Реальные проекты в портфолио",
  "Рост вероятности стажировки в цифрах",
];

export function LandingSegments() {
  const [active, setActive] = useState<"school" | "student">("school");

  return (
    <section id="students" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-2 text-center text-3xl font-bold text-foreground">
          Кому подходит Knowly
        </h2>
        <p className="mb-12 text-center text-muted-foreground">
          Школьникам — к поступлению. Студентам — к стажировке.
        </p>

        <div className="flex justify-center gap-2 rounded-xl border border-border bg-card p-1 md:mx-auto md:max-w-md">
          <button
            type="button"
            onClick={() => setActive("school")}
            className={`flex-1 rounded-lg py-2.5 text-sm font-medium transition-colors ${
              active === "school"
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Школьникам
          </button>
          <button
            type="button"
            onClick={() => setActive("student")}
            className={`flex-1 rounded-lg py-2.5 text-sm font-medium transition-colors ${
              active === "student"
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Студентам
          </button>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div
            id="schoolchild"
            className={`rounded-2xl border p-6 transition-all ${
              active === "school"
                ? "border-border bg-card"
                : "border-border/60 bg-card/50 opacity-80"
            }`}
          >
            <h3 className="text-xl font-semibold text-foreground">
              Школьникам (10–11 класс)
            </h3>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              {schoolBullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-primary">•</span>
                  {b}
                </li>
              ))}
            </ul>
            <span className="mt-4 inline-block rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-primary">
              Вероятность поступления ↑
            </span>
            <div className="mt-6">
              <Link
                href="/sign-up"
                className="inline-block rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Начать
              </Link>
            </div>
          </div>

          <div
            className={`rounded-2xl border p-6 transition-all ${
              active === "student"
                ? "border-border bg-card"
                : "border-border/60 bg-card/50 opacity-80"
            }`}
          >
            <h3 className="text-xl font-semibold text-foreground">Студентам</h3>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              {studentBullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-primary">•</span>
                  {b}
                </li>
              ))}
            </ul>
            <span className="mt-4 inline-block rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-primary">
              Вероятность стажировки ↑
            </span>
            <div className="mt-6">
              <Link
                href="/sign-up"
                className="inline-block rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Начать
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
