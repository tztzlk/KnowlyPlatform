import Link from "next/link";

export function LandingCTA() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-12">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/15 blur-[80px]"
            aria-hidden
          />
          <div className="relative text-center">
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">
              Начни сегодня — получи понятный план действий за 5 минут
            </h2>
            <p className="mt-3 text-muted-foreground">
              Регистрация бесплатна. Анализ навыков и demo roadmap — сразу после
              онбординга.
            </p>
            <Link
              href="/sign-up"
              className="mt-8 inline-block rounded-xl bg-primary px-8 py-3 text-base font-medium text-primary-foreground transition-colors hover:opacity-90"
            >
              Начать анализ навыков
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
