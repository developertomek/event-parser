import type { SportConfig } from "../types";
import { formatSetScore } from "./score-formatter";

export const SPORT_STRATEGIES: SportConfig = {
  soccer: {
    separator: " - ",
    formatter: (score) => score,
  },
  tennis: {
    separator: " vs ",
    formatter: (score) => formatSetScore(score),
  },
  volleyball: {
    separator: " - ",
    formatter: (score) => formatSetScore(score),
  },
  handball: {
    separator: " vs ",
    formatter: (score) => score,
  },
  basketball: {
    separator: " - ",
    formatter: (score) => score,
  },
};
