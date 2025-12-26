export const formatSetScore = (score: string): string => {
  const parts = score.match(/([0-9]+:[0-9]+)/g);

  if (!parts || parts.length < 2) return score;

  const [main, ...sets] = parts;
  const setDetails = sets.map((s, i) => `set${i + 1} ${s}`).join(", ");

  return `Main score: ${main} (${setDetails})`;
};
