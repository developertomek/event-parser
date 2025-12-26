import { EventParser } from "./event-parser";

describe("EventParser", () => {
  const parser = new EventParser();

  it("should parse a valid list of matches", () => {
    const input = [
      {
        sport: "soccer",
        participant1: "Chelsea",
        participant2: "Arsenal",
        score: "2:1",
      },
      {
        sport: "tennis",
        participant1: "Maria Sharapova",
        participant2: "Serena Williams",
        score: "2:1,7:6,6:3,6:7",
      },
    ];

    const expectedMatches = [
      {
        name: "Chelsea - Arsenal",
        score: "2:1",
      },
      {
        name: "Maria Sharapova vs Serena Williams",
        score: "Main score: 2:1 (set1 7:6, set2 6:3, set3 6:7)",
      },
    ];

    const result = parser.parseMany(input);

    expect(result).toHaveLength(2);
    expect(result[0]).toEqual(expectedMatches[0]);
    expect(result[1]).toEqual(expectedMatches[1]);
  });

  it("should filter out invalid matches", () => {
    const input = [
      {
        sport: "soccer",
        participant1: "Chelsea",
        participant2: "Arsenal",
        score: "2:1",
      },
      {
        sport: "invalid_sport",
        participant1: "A",
        participant2: "B",
        score: "1:1",
      },
      {
        sport: "soccer",
        score: "2:1",
      },
    ];

    const expectedValidMatch = {
      name: "Chelsea - Arsenal",
      score: "2:1",
    };

    const result = parser.parseMany(input);

    expect(result).toHaveLength(1);
    expect(result[0]?.name).toBe(expectedValidMatch.name);
    expect(result[0]?.score).toBe(expectedValidMatch.score);
  });

  it("should handle empty array", () => {
    expect(parser.parseMany([])).toEqual([]);
  });

  it("should handle non-array input", () => {
    expect(parser.parseMany(null)).toEqual([]);
    expect(parser.parseMany(undefined)).toEqual([]);
    expect(parser.parseMany(1)).toEqual([]);
    expect(parser.parseMany("1")).toEqual([]);
    expect(parser.parseMany(true)).toEqual([]);
    expect(parser.parseMany({})).toEqual([]);
  });
});
