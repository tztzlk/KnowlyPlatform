import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUserId, unauthenticated, validationError } from "@/lib/auth/session";

const submitSchema = z.object({
  projectId: z.string(),
  link: z.string().url(),
  notes: z.string().max(500).optional(),
});

export async function POST(request: Request) {
  const userId = await requireUserId();
  if (!userId) return unauthenticated();

  const parsed = submitSchema.safeParse(await request.json());
  if (!parsed.success) return validationError(parsed.error.flatten());

  const project = await db.project.findUnique({ where: { id: parsed.data.projectId } });
  if (!project || project.userId !== userId) {
    return validationError({ projectId: ["Project not found"] });
  }

  const submission = await db.$transaction(async (tx) => {
    const created = await tx.projectSubmission.create({
      data: {
        projectId: parsed.data.projectId,
        userId,
        link: parsed.data.link,
        notes: parsed.data.notes ?? null,
      },
    });
    await tx.project.update({
      where: { id: parsed.data.projectId },
      data: { status: "reviewed", score: 75 },
    });
    return created;
  });

  return NextResponse.json({ submission });
}
