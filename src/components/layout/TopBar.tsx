import { signOut } from "@/auth";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme";

export function TopBar() {
  return (
    <header className="flex items-center justify-between border-b border-border bg-card px-6 py-4">
      <div>
        <p className="text-xs uppercase tracking-wide text-muted-foreground">AI Insight</p>
        <p className="text-sm text-foreground">
          Сегодня начни с самой короткой задачи для разгона темпа.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <Link href="/settings" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          Settings
        </Link>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/login" });
          }}
        >
          <button className="rounded-xl border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-muted" type="submit">
            Logout
          </button>
        </form>
      </div>
    </header>
  );
}
