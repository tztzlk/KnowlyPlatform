"use client";

import { useActionState } from "react";
import { signUpAction, type SignUpState } from "./actions";

const initialState: SignUpState = {};

export function SignUpForm() {
  const [state, formAction, isPending] = useActionState(signUpAction, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm text-muted-foreground">Name</label>
        <input className="w-full rounded-md border border-border bg-card px-3 py-2 text-foreground" name="name" type="text" />
      </div>
      <div>
        <label className="mb-1 block text-sm text-muted-foreground">Email</label>
        <input
          className="w-full rounded-md border border-border bg-card px-3 py-2 text-foreground"
          name="email"
          type="email"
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
      {state.error ? (
        <p className="text-sm text-muted-foreground">{state.error}</p>
      ) : null}
      <button
        className="w-full rounded-md bg-primary px-4 py-2 text-primary-foreground hover:opacity-90 disabled:opacity-60"
        type="submit"
        disabled={isPending}
      >
        {isPending ? "Creating..." : "Create account"}
      </button>
    </form>
  );
}
