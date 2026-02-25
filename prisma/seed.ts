import { PrismaClient } from "@prisma/client";
import { SKILLS_CATALOG } from "../src/domain/catalog/skills";
import { ROADMAP_TEMPLATES } from "../src/domain/templates/roadmaps";

const prisma = new PrismaClient();

async function main() {
  for (const skill of SKILLS_CATALOG) {
    const exists = await prisma.skill.findFirst({
      where: {
        name: skill.name,
        segment: skill.segment,
      },
    });
    if (!exists) {
      await prisma.skill.create({
        data: {
          name: skill.name,
          segment: skill.segment,
        },
      });
    }
  }

  // Keep templates bundled in code for deterministic roadmap generation in onboarding.
  void ROADMAP_TEMPLATES;
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
