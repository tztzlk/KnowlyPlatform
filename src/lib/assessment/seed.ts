import { PrismaClient } from "@prisma/client";
import { TRACKS } from "./tracks.seed";
import {
  TRACK_PROJECT_TEMPLATES,
  TRACK_TASK_TEMPLATES,
} from "./templates.seed";

const prisma = new PrismaClient();

async function main() {
  if (process.env.NODE_ENV === "production") {
    // Safety guard: avoid seeding track templates in production by accident.
    // Run this script only in development.
    // eslint-disable-next-line no-console
    console.error(
      "[assessment/seed] Refusing to run in production environment.",
    );
    process.exit(1);
  }

  const trackIdBySlug = new Map<string, string>();

  for (const track of TRACKS) {
    const dbTrack = await prisma.track.upsert({
      where: { slug: track.slug },
      create: {
        slug: track.slug,
        name: track.name,
        summary: track.summary,
        segment: "student",
        weightsJson: track.weights,
        skillsJson: track.skills,
      },
      update: {
        name: track.name,
        summary: track.summary,
        segment: "student",
        weightsJson: track.weights,
        skillsJson: track.skills,
      },
    });
    trackIdBySlug.set(track.slug, dbTrack.id);
  }

  for (const track of TRACKS) {
    const trackId = trackIdBySlug.get(track.slug);
    if (!trackId) continue;

    // Clear previous templates for deterministic seeding.
    await prisma.trackTaskTemplate.deleteMany({
      where: { trackId },
    });
    await prisma.trackProjectTemplate.deleteMany({
      where: { trackId },
    });

    const taskSeeds = TRACK_TASK_TEMPLATES.filter(
      (t) => t.trackSlug === track.slug,
    );
    if (taskSeeds.length > 0) {
      await prisma.trackTaskTemplate.createMany({
        data: taskSeeds.map((t) => ({
          trackId,
          title: t.title,
          description: t.description,
          estimatedMin: t.estimatedMin,
          difficulty: t.difficulty,
          skillsJson: t.skills,
          outcomeDelta: t.outcomeDelta,
          order: t.order,
        })),
      });
    }

    const projectSeeds = TRACK_PROJECT_TEMPLATES.filter(
      (p) => p.trackSlug === track.slug,
    );
    if (projectSeeds.length > 0) {
      await prisma.trackProjectTemplate.createMany({
        data: projectSeeds.map((p) => ({
          trackId,
          title: p.title,
          description: p.description,
          expectedOutput: p.expectedOutput,
          order: p.order,
        })),
      });
    }
  }
}

main()
  .then(async () => {
    // eslint-disable-next-line no-console
    console.log("[assessment/seed] Track and template seeding complete.");
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    // eslint-disable-next-line no-console
    console.error("[assessment/seed] Error during seeding", error);
    await prisma.$disconnect();
    process.exit(1);
  });

