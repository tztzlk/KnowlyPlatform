import type { Task } from "@prisma/client";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { TaskCard } from "@/components/tasks/TaskCard";

export default async function TasksPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/tasks");

  const tasks = await db.task.findMany({
    where: { stage: { roadmap: { userId: session.user.id, status: "active" } } },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-4">
      <header className="rounded-lg border border-border bg-card p-4 text-card-foreground">
        <h1 className="text-2xl font-semibold">Tasks</h1>
      </header>
      <div className="grid gap-3">
        {(tasks as Task[]).map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
