import { formatSetScore } from "./score-formatter";

describe("formatSetScore", () => {
  it("should format score with sets", () => {
    const score = "2:1,6:3,4:6,7:5";
    const expected = "Main score: 2:1 (set1 6:3, set2 4:6, set3 7:5)";
    const result = formatSetScore(score);

    expect(result).toBe(expected);
  });

  it("should return original score if only main score is present", () => {
    const score = "3:2";
    const result = formatSetScore(score);

    expect(result).toBe(score);
  });

  it("should format score with only one set", () => {
    const score = "1:0,6:4";
    const expected = "Main score: 1:0 (set1 6:4)";
    const result = formatSetScore(score);

    expect(result).toBe(expected);
  });

  it("should return original string if no valid parts", () => {
    const score = "invalid score";
    const result = formatSetScore(score);

    expect(result).toBe(score);
  });

  it("should handle double-digit scores", () => {
    const score = "10:8,11:9,7:11,12:10";
    const expected = "Main score: 10:8 (set1 11:9, set2 7:11, set3 12:10)";
    const result = formatSetScore(score);

    expect(result).toBe(expected);
  });
});
