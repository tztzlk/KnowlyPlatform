"use client";

import { useState } from "react";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { design } from "@/lib/design";

type Project = {
  id: string;
  title: string;
  description: string;
  expectedOutput: string;
  status: string;
  score: number | null;
};

const STATUS_LABELS: Record<string, string> = {
  todo: "To do",
  in_progress: "In progress",
  submitted: "Submitted",
  reviewed: "Reviewed",
};

export function ProjectList({ projects }: { projects: Project[] }) {
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [link, setLink] = useState("");
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  async function submit(projectId: string) {
    const res = await fetch("/api/projects/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId, link, notes }),
    });
    setMessage(res.ok ? "Submitted" : "Failed");
  }

  return (
    <div className="space-y-6">
      <SurfaceCard title="Rewards" subtitle="Complete a project to earn big XP">
        <p className="text-sm text-muted-foreground">
          Completing a project grants <span className="font-semibold text-primary">+50 XP</span> and moves you closer to your outcome goal.
        </p>
      </SurfaceCard>

      <div className="space-y-4">
        {projects.map((project) => (
          <SurfaceCard
            key={project.id}
            title={project.title}
            subtitle={project.description}
            rightSlot={
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                  project.status === "reviewed"
                    ? "border-primary/50 bg-primary/10 text-primary"
                    : project.status === "submitted"
                      ? "border-amber-500/50 bg-amber-500/10 text-amber-400"
                      : "border-border bg-muted text-muted-foreground"
                }`}
              >
                {STATUS_LABELS[project.status] ?? project.status}
              </span>
            }
          >
            <p className="mb-2 text-xs text-muted-foreground">
              Expected output: {project.expectedOutput}
            </p>
            {project.score != null && (
              <p className="mb-3 text-xs text-muted-foreground">Score: {project.score}</p>
            )}
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                className={design.btnSecondary + " !py-1.5 !px-3 text-sm"}
                onClick={() => setActiveProject(project.id)}
              >
                Submit
              </button>
            </div>
            {activeProject === project.id ? (
              <div className="mt-4 space-y-2 border-t border-border pt-4">
                <input
                  className="w-full rounded-xl border border-border bg-muted px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none"
                  placeholder="GitHub / docs / drive link"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                />
                <textarea
                  className="w-full rounded-xl border border-border bg-muted px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none"
                  placeholder="Notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
                <button
                  type="button"
                  className={design.btnPrimary}
                  onClick={() => submit(project.id)}
                >
                  Send
                </button>
              </div>
            ) : null}
          </SurfaceCard>
        ))}
      </div>
      {message ? (
        <p className={`text-sm ${message === "Submitted" ? "text-emerald-400" : "text-red-400"}`}>
          {message}
        </p>
      ) : null}
    </div>
  );
}
