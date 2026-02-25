function MockFrame({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg transition-all hover:border-border/80 hover:translate-y-0.5">
      <div className="flex items-center gap-2 border-b border-border bg-muted px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-red-500/80" />
        <span className="h-2 w-2 rounded-full bg-amber-500/80" />
        <span className="h-2 w-2 rounded-full bg-primary/80" />
        <span className="ml-2 text-xs text-muted-foreground">{title}</span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export function LandingPlatformPreview() {
  return (
    <section id="platform" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-2 text-center text-3xl font-bold text-foreground">
          Платформа в действии
        </h2>
        <p className="mb-12 text-center text-muted-foreground">
          Dashboard, Roadmap, Проекты и Аналитика — всё в одном месте
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <MockFrame title="Dashboard">
            <div className="space-y-3">
              <div className="h-3 w-3/4 rounded bg-muted" />
              <div className="flex gap-2">
                <div className="h-16 flex-1 rounded-lg bg-muted" />
                <div className="h-16 flex-1 rounded-lg bg-muted" />
              </div>
              <div className="h-20 rounded-lg border border-border bg-card" />
              <ul className="space-y-1 text-xs text-muted-foreground">
                <li>• Задача 1</li>
                <li>• Задача 2</li>
              </ul>
            </div>
          </MockFrame>
          <MockFrame title="Roadmap">
            <div className="space-y-3">
              <div className="h-2 w-full rounded-full bg-muted">
                <div className="h-full w-1/3 rounded-full bg-primary" />
              </div>
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-lg border border-border bg-card px-2 py-1.5"
                  >
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    <span className="h-2 flex-1 rounded bg-muted" />
                  </div>
                ))}
              </div>
            </div>
          </MockFrame>
          <MockFrame title="Projects">
            <div className="space-y-3">
              <div className="h-4 rounded bg-muted" />
              <div className="space-y-2">
                {["Проект A", "Проект B"].map((label) => (
                  <div
                    key={label}
                    className="rounded-lg border border-border px-3 py-2 text-xs text-muted-foreground"
                  >
                    {label}
                  </div>
                ))}
              </div>
              <div className="h-8 rounded-lg bg-muted text-center text-xs text-muted-foreground">
                + Новый
              </div>
            </div>
          </MockFrame>
          <MockFrame title="Analytics">
            <div className="space-y-3">
              <div className="h-2 w-full rounded-full bg-muted" />
              <div className="flex h-16 items-end justify-around rounded-lg bg-card px-1 pb-1">
                {[40, 65, 45, 80, 55].map((h, i) => (
                  <div
                    key={i}
                    className="w-4 rounded-t bg-primary/80"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">Прогресс по неделям</p>
            </div>
          </MockFrame>
        </div>
      </div>
    </section>
  );
}
