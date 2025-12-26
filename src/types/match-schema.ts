import { z } from "zod";

const BaseMatch = z.object({
  participant1: z.string(),
  participant2: z.string(),
});

const StringScoreMatch = BaseMatch.extend({
  sport: z.enum(["soccer", "tennis", "volleyball", "handball"]),
  score: z.string(),
});

const ArrayScoreMatch = BaseMatch.extend({
  sport: z.literal("basketball"),
  score: z.array(z.array(z.string())).transform((arr) => arr.flat().join(",")),
});

export const MatchSchema = z.discriminatedUnion("sport", [
  StringScoreMatch,
  ArrayScoreMatch,
]);

export type Match = z.infer<typeof MatchSchema>;
