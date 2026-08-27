import { parseInput } from "./helpers.js";

export function part3(puzzleInput) {
  const { start, beacons } = parseInput(puzzleInput);

  const sky = {};

  const fireFlies = (x, y) => {
    if (sky[`${x - 1},${y}`] === undefined) sky[`${x - 1},${y}`] = "F";
    if (sky[`${x},${y - 1}`] === undefined) sky[`${x},${y - 1}`] = "F";
    if (sky[`${x + 1},${y}`] === undefined) sky[`${x + 1},${y}`] = "F";
    if (sky[`${x},${y + 1}`] === undefined) sky[`${x},${y + 1}`] = "F";
  };

  sky[`${start.x},${start.y}`] = "X";

  let positions = [{ ...start }];

  while (positions.length > 0) {
    const newPositions = [];
    for (const curr of positions) {
      for (const move of ["A", "B", "C"]) {
        const next = {
          x: Math.floor((curr.x + beacons[move].x) / 2),
          y: Math.floor((curr.y + beacons[move].y) / 2),
        };
        if (sky[`${next.x},${next.y}`] === undefined) {
          sky[`${next.x},${next.y}`] = "X";
          newPositions.push(next);
        }
      }
    }
    positions = newPositions;
  }

  for (const key of Object.keys(sky)) {
    if (sky[key] === "X") {
      const [x, y] = key.split(",").map(Number);
      fireFlies(x, y);
    }
  }

  return Object.keys(sky).filter((key) => sky[key] === "F").length;
}
