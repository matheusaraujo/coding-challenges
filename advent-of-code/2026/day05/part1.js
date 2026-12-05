import { solve } from "./helpers.js";

export function part1(puzzleInput) {
  return solve(puzzleInput[0].split(" "), (_, depth) => depth > 3);
}
