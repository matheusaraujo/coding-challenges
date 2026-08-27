import { parseInput } from "./helpers.js";

export function part1(puzzleInput) {
  const { start, moves, beacons } = parseInput(puzzleInput);

  const sky = {};
  const curr = { ...start };

  sky[`${curr.x},${curr.y}`] = true;

  for (const move of moves) {
    curr.x = Math.floor((curr.x + beacons[move].x) / 2);
    curr.y = Math.floor((curr.y + beacons[move].y) / 2);
    sky[`${curr.x},${curr.y}`] = true;
  }
  return Object.keys(sky).length;
}
