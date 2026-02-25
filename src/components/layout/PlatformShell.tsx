import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

export function PlatformShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen flex-col md:flex-row">
        <Sidebar />
        <div className="flex min-h-screen flex-1 flex-col">
          <TopBar />
          <main className="flex-1 p-6">{children}</main>
          <footer className="border-t border-border px-6 py-3 text-sm text-muted-foreground">
            Consistency matters. Keep your streak alive.
          </footer>
        </div>
      </div>
    </div>
  );
}
