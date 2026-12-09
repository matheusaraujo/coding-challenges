// based on https://www.reddit.com/r/adventofcode/comments/1yghwul/comment/19tv9a4ejaow4/

const DIRS = [
  { name: "R", dr: 0, dc: 1, opp: "L" },
  { name: "L", dr: 0, dc: -1, opp: "R" },
  { name: "D", dr: 1, dc: 0, opp: "U" },
  { name: "U", dr: -1, dc: 0, opp: "D" },
];

const DIR_BY_NAME = Object.fromEntries(DIRS.map((d) => [d.name, d]));
const ALL_DIRS = ["R", "L", "D", "U"];

const TILE_DIRS = {
  "#": [],
  ".": ALL_DIRS,
  "|": ["D", "U"],
  "-": ["R", "L"],
  F: ["R", "D"],
  "7": ["L", "D"],
  L: ["R", "U"],
  J: ["L", "U"],
};

const SHAPE_COSTS = [
  { dirs: new Set(["D", "U"]), cost: 2 }, // |
  { dirs: new Set(["R", "L"]), cost: 3 }, // -
  { dirs: new Set(["R", "D"]), cost: 5 }, // F
  { dirs: new Set(["L", "D"]), cost: 7 }, // 7
  { dirs: new Set(["R", "U"]), cost: 11 }, // L
  { dirs: new Set(["L", "U"]), cost: 13 }, // J
];

function setsEqual(a, b) {
  if (a.size !== b.size) return false;
  for (const val of a) {
    if (!b.has(val)) return false;
  }
  return true;
}

function findChainEnd(grid, startR, startC, prevR, prevC) {
  let fr = startR;
  let fc = startC;
  let br = prevR;
  let bc = prevC;

  while (grid[fr][fc].size === 2) {
    for (const dir of grid[fr][fc]) {
      const { dr, dc } = DIR_BY_NAME[dir];
      const nr = fr + dr;
      const nc = fc + dc;
      if (nr !== br || nc !== bc) {
        br = fr;
        bc = fc;
        fr = nr;
        fc = nc;
        break;
      }
    }
  }

  return [fr, fc];
}

export function part2(puzzleInput) {
  const lines = puzzleInput;

  const rows = lines.length;
  const cols = lines[0].length;

  const grid = lines.map((line) =>
    line.split("").map((ch) => new Set(TILE_DIRS[ch]))
  );

  const getCell = (r, c) => {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return null;
    return grid[r][c];
  };

  let changed = true;
  while (changed) {
    changed = false;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ds = grid[r][c];
        if (ds.size <= 2) continue;

        let nextDirs = new Set();
        for (const dName of ds) {
          const { dr, dc, opp } = DIR_BY_NAME[dName];
          const neighbor = getCell(r + dr, c + dc);
          if (neighbor && neighbor.has(opp)) {
            nextDirs.add(dName);
          }
        }

        const lockedNeighbors = new Set();
        for (const dName of nextDirs) {
          const { dr, dc } = DIR_BY_NAME[dName];
          const neighbor = getCell(r + dr, c + dc);
          if (neighbor && neighbor.size === 2) {
            lockedNeighbors.add(dName);
          }
        }

        if (lockedNeighbors.size === 2) {
          nextDirs = lockedNeighbors;
        } else if (lockedNeighbors.size === 1 && nextDirs.size > 2) {
          const [startDir] = lockedNeighbors;
          const { dr, dc } = DIR_BY_NAME[startDir];
          const [endR, endC] = findChainEnd(grid, r + dr, c + dc, r, c);

          for (const dName of nextDirs) {
            const { dr: ddr, dc: ddc } = DIR_BY_NAME[dName];
            if (r + ddr === endR && c + ddc === endC) {
              nextDirs.delete(dName);
              break;
            }
          }
        }

        if (!setsEqual(ds, nextDirs)) {
          grid[r][c] = nextDirs;
          changed = true;
        }
      }
    }
  }

  let totalPrintTime = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ds = grid[r][c];
      if (ds.size !== 2) continue;

      for (const { dirs, cost } of SHAPE_COSTS) {
        if (setsEqual(ds, dirs)) {
          totalPrintTime += cost * (1 + 1000 * c + r);
          break;
        }
      }
    }
  }

  return totalPrintTime;
}
