import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function requireUserId() {
  const session = await auth();
  return session?.user?.id ?? null;
}

export function unauthenticated() {
  return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
}

export function validationError(details: unknown) {
  return NextResponse.json(
    { error: "VALIDATION_ERROR", details },
    { status: 400 },
  );
}

export function forbidden() {
  return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
}
