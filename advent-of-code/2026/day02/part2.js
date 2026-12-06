import { buildDistance, calculateDistance } from "./helpers.js";

export function part2(puzzleInput) {
  const distance = buildDistance();
  const sorted = [...puzzleInput[0]]
    .sort((a, b) => distance["r"][b] - distance["r"][a])
    .join("");

  return calculateDistance(sorted, "r", distance);
}
