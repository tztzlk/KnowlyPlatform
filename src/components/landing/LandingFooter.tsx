"use client";

import Link from "next/link";
import { useState } from "react";

const currentYear = new Date().getFullYear();

const productLinks = [
  { href: "#platform", label: "Платформа" },
  { href: "#features", label: "Возможности" },
  { href: "#pricing", label: "Тарифы" },
  { href: "#faq", label: "FAQ" },
];

const companyLinks = [
  { href: "/waitlist", label: "Для школ" },
  { href: "#contact", label: "Контакты" },
];

const legalLinks = [
  { href: "#", label: "Политика конфиденциальности" },
  { href: "#", label: "Cookies" },
  { href: "#", label: "Условия использования" },
];

export function LandingFooter() {
  const [newsletterEmail, setNewsletterEmail] = useState("");

  return (
    <footer id="contact" className="scroll-mt-24 border-t border-border bg-background py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="text-lg font-semibold text-foreground">
              Knowly
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              Траектория навыков: roadmap, проекты и аналитика для поступления и
              стажировки.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              © {currentYear} Knowly. Все права защищены.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Продукт</h3>
            <ul className="mt-4 space-y-3">
              {productLinks.map(({ href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Компания</h3>
            <ul className="mt-4 space-y-3">
              {companyLinks.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Подписка</h3>
            <p className="mt-4 text-sm text-muted-foreground">
              Обновления и новости на почту.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-3 flex gap-2"
            >
              <input
                type="email"
                placeholder="your@email.com"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none"
                aria-label="Email для рассылки"
              />
              <button
                type="submit"
                disabled
                className="rounded-lg bg-muted px-3 py-2 text-sm font-medium text-muted-foreground"
              >
                OK
              </button>
            </form>
            <p className="mt-2 text-xs text-muted-foreground">
              Рассылка пока не подключена.
            </p>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          <nav className="flex flex-wrap gap-6">
            {legalLinks.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
