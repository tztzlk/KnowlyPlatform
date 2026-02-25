import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";

export async function GET() {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  const session = await auth();
  const userId = session?.user?.id ?? null;
  const email = session?.user?.email ?? null;

  if (!userId) {
    return NextResponse.json({
      ok: true,
      userId: null,
      email,
      profileCount: 0,
      roadmapCount: 0,
      taskTodoCount: 0,
      taskDoneCount: 0,
    });
  }

  const [profileCount, roadmapCount, taskTodoCount, taskDoneCount] = await Promise.all([
    db.userProfile.count({ where: { userId } }),
    db.roadmap.count({ where: { userId } }),
    db.task.count({
      where: {
        stage: {
          roadmap: { userId },
        },
        status: "todo",
      },
    }),
    db.task.count({
      where: {
        stage: {
          roadmap: { userId },
        },
        status: "done",
      },
    }),
  ]);

  return NextResponse.json({
    ok: true,
    userId,
    email,
    profileCount,
    roadmapCount,
    taskTodoCount,
    taskDoneCount,
  });
}

