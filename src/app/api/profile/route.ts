import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireUserId, unauthenticated, validationError } from "@/lib/auth/session";
import { z } from "zod";

const updateProfileSchema = z.object({
  direction: z.string().min(2),
  interests: z.array(z.string()).optional(),
});

export async function GET() {
  const userId = await requireUserId();
  if (!userId) return unauthenticated();

  const [profile, skills, outcome] = await Promise.all([
    db.userProfile.findUnique({ where: { userId } }),
    db.userSkill.findMany({
      where: { userId },
      include: { skill: true },
      orderBy: { level: "desc" },
    }),
    db.outcomeSnapshot.findFirst({
      where: { userId },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return NextResponse.json({ profile, skills, latestOutcome: outcome });
}

export async function POST(request: Request) {
  const userId = await requireUserId();
  if (!userId) return unauthenticated();

  const parsed = updateProfileSchema.safeParse(await request.json());
  if (!parsed.success) return validationError(parsed.error.flatten());

  const updated = await db.userProfile.update({
    where: { userId },
    data: {
      direction: parsed.data.direction,
      interestsJson: parsed.data.interests ?? [],
    },
  });

  return NextResponse.json({ profile: updated });
}
