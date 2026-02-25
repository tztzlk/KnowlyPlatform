import { z } from "zod";

export const onboardingSchema = z.object({
  segment: z.enum(["school", "student"]),
  direction: z.string().min(2),
  interests: z.array(z.string()).default([]),
  strengthsAnswers: z.array(z.object({ q: z.string(), a: z.string() })).min(1),
  skillRatings: z
    .array(
      z.object({
        skillId: z.string(),
        level: z.number().min(1).max(5),
      }),
    )
    .min(5, "Rate at least 5 skills"),
});
