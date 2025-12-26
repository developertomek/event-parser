import { MatchSchema } from "./match-schema";

describe("MatchSchema", () => {
  it("should validate and transform basketball score", () => {
    const input = {
      sport: "basketball",
      participant1: "Team A",
      participant2: "Team B",
      score: [
        ["9:7", "2:1"],
        ["5:3", "9:9"],
      ],
    };

    const result = MatchSchema.safeParse(input);

    if (!result.success) {
      throw new Error("Validation failed");
    }

    expect(result.data.score).toBe("9:7,2:1,5:3,9:9");
  });

  it("should validate soccer match", () => {
    const input = {
      sport: "soccer",
      participant1: "Team A",
      participant2: "Team B",
      score: "2:1",
    };

    const result = MatchSchema.safeParse(input);

    if (!result.success) {
      throw new Error("Validation failed");
    }

    expect(result.data.score).toBe("2:1");
  });

  it("should fail for invalid sport", () => {
    const input = {
      sport: "badminton",
      participant1: "Team A",
      participant2: "Team B",
      score: "2:1",
    };

    const result = MatchSchema.safeParse(input);

    expect(result.success).toBe(false);
  });

  it("should fail if basketball score is a string", () => {
    const input = {
      sport: "basketball",
      participant1: "Team A",
      participant2: "Team B",
      score: "9:7,2:1,5:3,9:9",
    };

    const result = MatchSchema.safeParse(input);

    expect(result.success).toBe(false);
  });
});
