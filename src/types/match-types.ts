import type { Match } from "./match-schema";

export interface ParsedMatch {
  name: string;
  score: string;
}

export type Sport = Match["sport"];

export type SportConfig = Record<
  Sport,
  {
    separator: " - " | " vs ";
    formatter: (score: string) => string;
  }
>;
