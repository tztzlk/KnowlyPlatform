import { z } from "zod";

export const assessmentFinishSchema = z.object({
  strengthScores: z.record(z.string(), z.number().min(0).max(100)),
  workStyleScores: z.record(z.string(), z.number().min(0).max(100)),
  interestSignals: z.record(z.string(), z.number().min(0).max(1)),
  topThemes: z.array(z.string()).min(1).max(5),
  recommendedTracks: z
    .array(z.object({ trackId: z.string(), fitScore: z.number() }))
    .optional(),
  chosenTrackId: z.string().min(1),
  directionNote: z.string().nullable().optional(),
});

export type AssessmentFinishInput = z.infer<typeof assessmentFinishSchema>;
