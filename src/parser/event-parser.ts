import { SPORT_STRATEGIES } from "../formatters";
import { MatchSchema, type ParsedMatch } from "../types";

export class EventParser {
  constructor(private readonly config = SPORT_STRATEGIES) {}

  private parse(match: unknown): ParsedMatch | null {
    const result = MatchSchema.safeParse(match);

    if (!result.success) {
      return null;
    }

    const validMatch = result.data;
    const sportConfig = this.config[validMatch.sport];

    if (!sportConfig) {
      return null;
    }

    const score = sportConfig.formatter(validMatch.score);
    const name = `${validMatch.participant1}${sportConfig.separator}${validMatch.participant2}`;

    return {
      name,
      score,
    };
  }

  parseMany(matches: unknown): ParsedMatch[] {
    if (!Array.isArray(matches)) {
      return [];
    }

    return matches.map((m) => this.parse(m)).filter((m) => m != null);
  }
}
