import { isolated, parseInput } from "./helpers.js";

export function part1(puzzleInput) {
  const { w, h, ho, vo } = parseInput(puzzleInput);
  let result = 0;
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      if (isolated(x, y, ho, vo)) {
        result++;
      }
    }
  }
  return result;
}
