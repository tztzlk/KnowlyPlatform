"use client";

import { useState } from "react";

const faqs: { question: string; answer: string }[] = [
  {
    question: "Сколько времени занимает анализ навыков?",
    answer:
      "Первичный анализ — около 10–15 минут. После регистрации вы проходите короткие блоки вопросов; система строит профиль и выдаёт demo roadmap.",
  },
  {
    question: "Чем Knowly отличается от обычных тестов?",
    answer:
      "Мы не просто даём срез «здесь и сейчас». Профиль обновляется по мере выполнения задач и проектов, а roadmap ведёт к измеримой цели: поступление или стажировка.",
  },
  {
    question: "Можно ли использовать Knowly бесплатно?",
    answer:
      "Да. Бесплатный тариф включает базовый анализ и demo roadmap. Полный доступ к проектам и аналитике — в тарифе Pro.",
  },
  {
    question: "Подходит ли платформа школам?",
    answer:
      "Да. Тариф Schools — для образовательных центров и школ: индивидуальные траектории учеников, отчёты для педагогов, подготовка к поступлению как управляемый процесс.",
  },
  {
    question: "Как считается вероятность поступления или стажировки?",
    answer:
      "Метрика строится на основе прогресса по навыкам, выполненных проектов и соответствия выбранной траектории. Цифра обновляется по мере работы в платформе.",
  },
  {
    question: "Можно ли сменить цель (вуз / стажировка) потом?",
    answer:
      "Да. В настройках профиля можно переключить траекторию; roadmap и рекомендации пересчитаются под новую цель.",
  },
];

export function LandingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Частые вопросы
        </h2>
        <p className="mt-3 text-center text-muted-foreground">
          Ответы на популярные вопросы о платформе
        </p>
        <ul className="mt-12 space-y-4">
          {faqs.map((faq, i) => (
            <li
              key={i}
              className="rounded-xl border border-border bg-card text-card-foreground"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted/50"
                aria-expanded={openIndex === i}
              >
                <span>{faq.question}</span>
                <span
                  className={`shrink-0 text-muted-foreground transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  aria-hidden
                >
                  ▼
                </span>
              </button>
              {openIndex === i && (
                <div className="border-t border-border px-5 py-4 text-sm text-muted-foreground">
                  {faq.answer}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
