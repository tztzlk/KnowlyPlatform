export function LandingTestimonial() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <blockquote className="rounded-2xl border border-border bg-card p-8 md:p-12">
          <p className="text-xl leading-relaxed text-foreground md:text-2xl">
            «Раньше непонятно было, с чего начать и что делать каждый день.
            Knowly дал конкретный план и задачи — теперь вижу прогресс по
            навыкам и понимаю, как растут шансы на поступление.»
          </p>
          <footer className="mt-6 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-muted" />
            <div>
              <cite className="not-italic font-medium text-foreground">
                Алексей К.
              </cite>
              <p className="text-sm text-muted-foreground">Школьник, 11 класс</p>
            </div>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
