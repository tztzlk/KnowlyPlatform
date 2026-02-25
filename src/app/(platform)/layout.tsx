import { auth } from "@/auth";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { PlatformShell } from "@/components/layout/PlatformShell";

export default async function PlatformLayout({ children }: { children: ReactNode }) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/dashboard");

  return <PlatformShell>{children}</PlatformShell>;
}
