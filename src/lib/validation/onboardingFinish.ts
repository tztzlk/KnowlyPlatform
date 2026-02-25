import { z } from "zod";

export const onboardingFinishSchema = z.object({
  segment: z.enum(["school", "student"]),
  direction: z.string().min(2, "Direction is required"),
  skills: z
    .array(
      z.object({
        name: z.string().min(1),
        level: z.number().min(1).max(5),
      }),
    )
    .min(8, "Rate at least 8 skills")
    .max(12),
  interests: z.array(z.string()).optional().default([]),
});

export type OnboardingFinishInput = z.infer<typeof onboardingFinishSchema>;
