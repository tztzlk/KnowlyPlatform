import Link from "next/link";
import { SignUpForm } from "./SignUpForm";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-lg border border-border bg-card p-6">
        <h1 className="mb-2 text-2xl font-semibold text-foreground">Sign up</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Build your roadmap to real outcomes.
        </p>
        <SignUpForm />
        <p className="mt-4 text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="text-foreground underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
