import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireUserId, unauthenticated } from "@/lib/auth/session";

export async function GET() {
  const userId = await requireUserId();
  if (!userId) return unauthenticated();

  const projects = await db.project.findMany({
    where: { userId },
    include: {
      submissions: { orderBy: { submittedAt: "desc" }, take: 1 },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ projects });
}
