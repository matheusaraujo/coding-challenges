import { solve } from "./helpers.js";

export function part2(puzzleInput) {
  return solve(
    puzzleInput[0].split(" "),
    (display, _, v) => display.length > 4 || v[display] === true,
  );
}
