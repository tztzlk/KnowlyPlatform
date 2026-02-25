import Link from "next/link";

const bullets = [
  "Индивидуальные траектории учеников в одном месте",
  "Прогресс в цифрах: навыки, задачи, outcome-метрики",
  "Отчёты для кураторов и педагогов",
  "Подготовка к поступлению как управляемый процесс",
];

export function LandingForSchools() {
  return (
    <section id="schools" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-2 text-center text-3xl font-bold text-foreground">
          Для школ и образовательных центров
        </h2>
        <p className="mb-12 text-center text-muted-foreground">
          Единая платформа для траекторий, отчётов и подготовки к поступлению
        </p>
        <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
          <ul className="grid gap-4 sm:grid-cols-2">
            {bullets.map((b) => (
              <li key={b} className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span className="text-foreground">{b}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Link
              href="/waitlist"
              className="inline-block rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:opacity-90"
            >
              Оставить заявку для школы
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
