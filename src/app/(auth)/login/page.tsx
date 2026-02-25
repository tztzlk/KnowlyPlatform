import Link from "next/link";
import { LoginForm } from "./LoginForm";

type SearchParams = Promise<{ next?: string }>;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const next = params.next ?? "/dashboard";

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-lg border border-border bg-card p-6">
        <h1 className="mb-2 text-2xl font-semibold text-foreground">Login</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Continue your trajectory.
        </p>
        <LoginForm next={next} />
        <p className="mt-4 text-sm text-muted-foreground">
          No account?{" "}
          <Link href="/sign-up" className="text-foreground underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
