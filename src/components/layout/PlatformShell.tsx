"use client";

import type { ReactNode } from "react";

interface PlatformShellProps {
  children: ReactNode;
  /** When true, renders sidebar + top bar (dashboard). When false, only main area (landing). */
  withChrome?: boolean;
}

export function PlatformShell({ children, withChrome = false }: PlatformShellProps) {
  if (!withChrome) {
    return <div className="min-h-screen">{children}</div>;
  }

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900" aria-label="Sidebar">
        {/* Sidebar nav populated in T-006 */}
        <div className="p-4 text-sm text-zinc-500 dark:text-zinc-400">Navigation</div>
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="h-14 shrink-0 border-b border-zinc-200 dark:border-zinc-800" aria-label="Top bar">
          {/* TopBar in T-006 */}
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
