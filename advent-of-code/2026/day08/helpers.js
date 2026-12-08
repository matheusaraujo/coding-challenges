export function parseInput(puzzleInput) {
  const seed = puzzleInput[0].split(": ")[1];
  const passwordStart = puzzleInput[1].split(": ")[1];
  const passwordLength = puzzleInput[2].split(": ")[1];
  return { seed, passwordStart, passwordLength };
}
