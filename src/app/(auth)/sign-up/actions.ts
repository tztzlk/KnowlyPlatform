"use server";

import { db } from "@/lib/db";
import { hashPassword } from "@/lib/auth/password";
import { signUpSchema } from "@/lib/validation/auth";

export type SignUpState = {
  error?: string;
};

export async function signUpAction(
  _prevState: SignUpState,
  formData: FormData,
): Promise<SignUpState> {
  const raw = {
    email: String(formData.get("email") ?? "").toLowerCase(),
    password: String(formData.get("password") ?? ""),
    name: String(formData.get("name") ?? ""),
  };
  const parsed = signUpSchema.safeParse(raw);
  if (!parsed.success) return { error: "Invalid input." };

  const existing = await db.user.findUnique({ where: { email: parsed.data.email } });
  if (existing) return { error: "User already exists." };

  const passwordHash = await hashPassword(parsed.data.password);
  await db.user.create({
    data: {
      email: parsed.data.email,
      name: parsed.data.name || null,
      passwordHash,
    },
  });

  return { error: "Account created. Please login to continue." };
}
