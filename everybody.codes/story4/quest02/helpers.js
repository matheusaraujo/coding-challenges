export function parseInput(puzzleInput) {
  let start = {};
  let moves = [];
  const beacons = {};

  for (const line of puzzleInput) {
    const startMatch = /^START=\[(\d+),(\d+)\]$/.exec(line);
    if (startMatch) {
      start = {
        x: parseInt(startMatch[1], 10),
        y: parseInt(startMatch[2], 10),
      };
      continue;
    }

    const beaconMatch = /^([A-Z])=\[(\d+),(\d+)\]$/.exec(line);
    if (beaconMatch) {
      beacons[beaconMatch[1]] = {
        x: parseInt(beaconMatch[2], 10),
        y: parseInt(beaconMatch[3], 10),
      };
      continue;
    }

    const movesMatch = /^MOVES=(.+)$/.exec(line);
    if (movesMatch) {
      moves = movesMatch[1].split("");
    }
  }

  return { start, moves, beacons };
}
