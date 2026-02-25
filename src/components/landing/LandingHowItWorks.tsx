const steps = [
  {
    step: "01",
    title: "Тест и профиль",
    description:
      "Проходите короткий анализ навыков. Система строит ваш профиль и определяет сильные стороны и зоны роста.",
  },
  {
    step: "02",
    title: "Выбор траектории",
    description:
      "Выберите цель: поступление в вуз или стажировка. Получите персонализированный roadmap под выбранный трек.",
  },
  {
    step: "03",
    title: "Задачи и проекты",
    description:
      "Ежедневные задачи и мини-проекты ведут к измеримому результату: рост навыков и вероятности достижения цели.",
  },
];

export function LandingHowItWorks() {
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Как это работает
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-muted-foreground">
          Три шага от анализа до результата
        </p>
        <div className="mt-16 grid gap-8 md:grid-cols-3 md:gap-10">
          {steps.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-border bg-card p-6 text-card-foreground transition-all hover:border-border/80 md:p-8"
            >
              <span
                className="inline-block text-3xl font-bold tabular-nums text-primary/80"
                aria-hidden
              >
                {item.step}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
