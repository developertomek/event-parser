import { SPORT_STRATEGIES } from "./sport-formatter";
import { formatSetScore } from "./score-formatter";

vi.mock("./score-formatter");

describe("SPORT_STRATEGIES", () => {
  it("should have correct configuration for soccer", () => {
    const strategy = SPORT_STRATEGIES.soccer;
    const score = "2:1";

    const formattedScore = strategy.formatter(score);

    expect(strategy.separator).toBe(" - ");
    expect(formattedScore).toBe(score);
  });

  it("should have correct configuration for tennis", () => {
    const strategy = SPORT_STRATEGIES.tennis;
    const score = "2:1,7:6,6:3,6:7";
    const mockedResult = "Mocked Result";

    vi.mocked(formatSetScore).mockReturnValue(mockedResult);

    const formattedScore = strategy.formatter(score);

    expect(strategy.separator).toBe(" vs ");
    expect(formattedScore).toBe(mockedResult);
    expect(formatSetScore).toHaveBeenCalledWith(score);
  });

  it("should have correct configuration for volleyball", () => {
    const strategy = SPORT_STRATEGIES.volleyball;
    const score = "3:2,25:20,22:25,25:23,20:25,15:13";
    const mockedResult = "Mocked Volleyball Result";

    vi.mocked(formatSetScore).mockReturnValue(mockedResult);

    const formattedScore = strategy.formatter(score);

    expect(strategy.separator).toBe(" - ");
    expect(formattedScore).toBe(mockedResult);
    expect(formatSetScore).toHaveBeenCalledWith(score);
  });

  it("should have correct configuration for handball", () => {
    const strategy = SPORT_STRATEGIES.handball;
    const score = "30:28";
    const formattedScore = strategy.formatter(score);

    expect(strategy.separator).toBe(" vs ");
    expect(formattedScore).toBe(score);
  });

  it("should have correct configuration for basketball", () => {
    const strategy = SPORT_STRATEGIES.basketball;
    const score = "9:7,2:1,5:3,9:9";

    const formattedScore = strategy.formatter(score);

    expect(strategy.separator).toBe(" - ");
    expect(formattedScore).toBe(score);
  });
});
