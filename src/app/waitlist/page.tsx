"use client";

import Link from "next/link";

export default function WaitlistPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="text-3xl font-bold">Заявка для школ</h1>
        <p className="mt-4 text-muted-foreground">
          Оставьте контакты — мы свяжемся с вами для обсуждения условий для
          образовательных центров.
        </p>
        <div className="mt-8 max-w-md rounded-2xl border border-border bg-card p-6 text-card-foreground">
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <input
              type="text"
              placeholder="Название организации"
              className="w-full rounded-lg border border-border bg-muted px-4 py-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none"
              disabled
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-lg border border-border bg-muted px-4 py-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none"
              disabled
            />
            <button
              type="submit"
              disabled
              className="w-full rounded-lg bg-muted py-3 text-muted-foreground"
            >
              Отправить (скоро)
            </button>
          </form>
        </div>
        <Link
          href="/"
          className="mt-8 inline-block text-primary transition-colors hover:opacity-90"
        >
          ← На главную
        </Link>
      </div>
    </div>
  );
}
