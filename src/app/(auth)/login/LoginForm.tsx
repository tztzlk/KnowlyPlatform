"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "./actions";

const initialState: LoginState = {};

export function LoginForm({ next }: { next?: string }) {
  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="next" value={next ?? "/dashboard"} />
      <div>
        <label className="mb-1 block text-sm text-muted-foreground">Email</label>
        <input
          className="w-full rounded-md border border-border bg-card px-3 py-2 text-foreground"
          name="email"
          type="text"
          autoComplete="username"
          required
        />
      </div>
      <div>
        <label className="mb-1 block text-sm text-muted-foreground">Password</label>
        <input
          className="w-full rounded-md border border-border bg-card px-3 py-2 text-foreground"
          name="password"
          type="password"
          required
        />
      </div>
      {state.error ? <p className="text-sm text-red-500">{state.error}</p> : null}
      <button
        className="w-full rounded-md bg-primary px-4 py-2 text-primary-foreground hover:opacity-90 disabled:opacity-60"
        type="submit"
        disabled={isPending}
      >
        {isPending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
