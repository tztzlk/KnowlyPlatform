import Link from "next/link";

export function LandingHero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-primary/20 blur-[120px]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
              Knowly — траектория навыков: roadmap, задачи, проекты и аналитика
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Не просто тест. Мы строим профиль навыков и ведём к измеримому
              результату: поступление или стажировка.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/sign-up"
                className="rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:opacity-90"
              >
                Начать анализ навыков
              </Link>
              <Link
                href="#platform"
                className="rounded-xl border border-border px-6 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
              >
                Посмотреть платформу
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-xl transition-all hover:border-border/80 hover:translate-y-0.5 md:p-8">
              <div className="space-y-6">
                <div>
                  <p className="mb-3 text-sm font-medium text-muted-foreground">
                    Профиль навыков
                  </p>
                  {[
                    { name: "Структурированное мышление", value: 72 },
                    { name: "Коммуникация", value: 58 },
                    { name: "Тайм-менеджмент", value: 85 },
                    { name: "Решение задач", value: 64 },
                    { name: "Исследования", value: 41 },
                  ].map((s) => (
                    <div key={s.name} className="mb-2">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{s.name}</span>
                        <span>{s.value}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${s.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-4">
                  <p className="mb-2 text-sm font-medium text-muted-foreground">
                    Roadmap · прогресс
                  </p>
                  <div className="h-2 rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: "35%" }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">35% завершено</p>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="mb-2 text-sm font-medium text-muted-foreground">
                    Задачи на сегодня
                  </p>
                  <ul className="space-y-1 text-sm text-foreground">
                    <li>• Мини-проект: эссе</li>
                    <li>• Тренировка по математике</li>
                    <li>• Чтение 30 мин</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-primary/30 bg-primary/10 px-4 py-3">
                  <p className="text-xs text-primary">
                    Вероятность поступления ↑
                  </p>
                  <p className="text-lg font-semibold text-foreground">~68%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
