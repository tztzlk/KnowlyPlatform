import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireUserId, unauthenticated } from "@/lib/auth/session";

export async function GET() {
  const userId = await requireUserId();
  if (!userId) return unauthenticated();

  const roadmap = await db.roadmap.findFirst({
    where: { userId, status: "active" },
    include: {
      stages: {
        orderBy: { order: "asc" },
        include: {
          tasks: {
            orderBy: [{ status: "asc" }, { difficulty: "desc" }],
          },
        },
      },
    },
  });

  return NextResponse.json({ roadmap });
}
