import { solve } from "./helpers.js";

export function part1(puzzleInput) {
  return puzzleInput.reduce((acc, barcode) => {
    return acc + solve(barcode);
  }, 0);
}
