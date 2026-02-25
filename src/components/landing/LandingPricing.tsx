import Link from "next/link";

const plans = [
  {
    name: "Free",
    description: "Базовый анализ + demo roadmap",
    price: "0 ₽",
    cta: "Начать бесплатно",
    href: "/sign-up",
    highlight: false,
  },
  {
    name: "Pro",
    description: "Полный roadmap + проекты + аналитика",
    price: "по подписке",
    cta: "Выбрать Pro",
    href: "/sign-up",
    highlight: true,
  },
  {
    name: "Schools",
    description: "Для школ и образовательных центров",
    price: "по запросу",
    cta: "Связаться",
    href: "#contact",
    highlight: false,
  },
];

export function LandingPricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-2 text-center text-3xl font-bold text-foreground">
          Тарифы
        </h2>
        <p className="mb-12 text-center text-muted-foreground">
          Начни бесплатно. Pro — для полного доступа. Schools — под ваши задачи.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-6 transition-all hover:translate-y-0.5 ${
                plan.highlight
                  ? "border-primary/40 bg-primary/5 ring-1 ring-primary/20"
                  : "border-border bg-card hover:border-border/80"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-primary/30 bg-primary px-3 py-0.5 text-xs font-medium text-primary-foreground">
                  Рекомендуем
                </span>
              )}
              <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
              <p className="mt-2 text-muted-foreground">{plan.description}</p>
              <p className="mt-4 text-2xl font-bold text-foreground">{plan.price}</p>
              <Link
                href={plan.href}
                className={`mt-6 block w-full rounded-lg py-2.5 text-center text-sm font-medium transition-colors ${
                  plan.highlight
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "border border-border text-foreground hover:bg-muted"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
