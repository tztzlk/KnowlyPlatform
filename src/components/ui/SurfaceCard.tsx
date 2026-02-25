import type { ReactNode } from "react";
import { design } from "@/lib/design";

type SurfaceCardProps = {
  title?: string;
  subtitle?: string;
  rightSlot?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function SurfaceCard({
  title,
  subtitle,
  rightSlot,
  children,
  className = "",
}: SurfaceCardProps) {
  return (
    <section
      className={`${design.card} ${design.cardHover} p-5 ${className}`}
    >
      {(title || rightSlot) && (
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            {title && <h2 className={design.heading}>{title}</h2>}
            {subtitle && <p className={`mt-0.5 ${design.muted}`}>{subtitle}</p>}
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      )}
      {children}
    </section>
  );
}
