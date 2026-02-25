"use client";

import { useState } from "react";

export function LandingContact() {
  const [email, setEmail] = useState("");

  return (
    <section id="contact" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-2xl border border-border bg-card p-8 md:p-12">
          <h2 className="text-center text-2xl font-bold text-foreground">
            Вопросы? Напишите нам
          </h2>
          <p className="mt-2 text-center text-muted-foreground">
            Напишите нам — ответим быстро.
          </p>
          <div className="mx-auto mt-8 max-w-md">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-4"
            >
              <input
                type="text"
                placeholder="Имя"
                className="rounded-lg border border-border bg-card px-4 py-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50"
                disabled
                aria-label="Имя"
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-lg border border-border bg-card px-4 py-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50"
                disabled
                aria-label="Email"
              />
              <textarea
                placeholder="Сообщение"
                rows={3}
                className="rounded-lg border border-border bg-card px-4 py-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50"
                disabled
                aria-label="Сообщение"
              />
              <button
                type="submit"
                disabled
                className="rounded-lg bg-muted py-3 text-sm font-medium text-muted-foreground"
              >
                Отправить (скоро)
              </button>
            </form>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Пока форма не активна. Используйте waitlist для заявок.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
