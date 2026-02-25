/**
 * Shared design tokens — theme-aware via CSS variables (light/dark).
 * Use these Tailwind classes for consistency across landing and platform.
 */
export const design = {
  /** Page background */
  pageBg: "bg-background",
  /** Card: glass-style panel */
  card: "rounded-2xl border border-border bg-card shadow-sm",
  /** Card with hover */
  cardHover: "transition-all hover:border-border/80",
  /** Primary button (solid) */
  btnPrimary:
    "rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90",
  /** Secondary button (outline) */
  btnSecondary:
    "rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted",
  /** Heading */
  heading: "text-lg font-semibold text-foreground",
  /** Subtitle / label */
  muted: "text-sm text-muted-foreground",
  /** Container padding */
  container: "px-4 py-6 md:px-6",
  /** Accent glow (for header band) */
  accentGlow: "bg-primary/20 blur-[120px]",
} as const;
