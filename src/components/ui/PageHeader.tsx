import type { ReactNode } from "react";
import { design } from "@/lib/design";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
};

export function PageHeader({ title, subtitle, rightSlot }: PageHeaderProps) {
  return (
    <>
      <div className="relative -mx-4 -mt-2 mb-6 h-16 overflow-hidden md:-mx-6 md:-mt-4">
        <div className="pointer-events-none absolute -top-8 right-0 h-32 w-48 rounded-full bg-primary/20 blur-[80px]" aria-hidden />
      </div>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className={design.heading + " text-xl"}>{title}</h1>
          {subtitle && <p className={"mt-0.5 " + design.muted}>{subtitle}</p>}
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </header>
    </>
  );
}
