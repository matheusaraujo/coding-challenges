import { parseInput } from "./helpers.js";

export function part2(puzzleInput) {
  const { start, moves, beacons } = parseInput(puzzleInput);

  const sky = {};
  const curr = { ...start };

  const fireFlies = (x, y) => {
    if (sky[`${x - 1},${y}`] === undefined) sky[`${x - 1},${y}`] = "F";
    if (sky[`${x},${y - 1}`] === undefined) sky[`${x},${y - 1}`] = "F";
    if (sky[`${x + 1},${y}`] === undefined) sky[`${x + 1},${y}`] = "F";
    if (sky[`${x},${y + 1}`] === undefined) sky[`${x},${y + 1}`] = "F";
  };

  sky[`${curr.x},${curr.y}`] = "X";
  fireFlies(curr.x, curr.y);

  for (const move of moves) {
    curr.x = Math.floor((curr.x + beacons[move].x) / 2);
    curr.y = Math.floor((curr.y + beacons[move].y) / 2);
    sky[`${curr.x},${curr.y}`] = "X";
    fireFlies(curr.x, curr.y);
  }
  return Object.keys(sky).filter((key) => sky[key] === "F").length;
}
