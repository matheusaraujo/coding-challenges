const PRINT_TIMES = {
  "|": 2,
  "-": 3,
  F: 5,
  "7": 7,
  L: 11,
  J: 13,
};

const DIRS = [
  [-1, 0, "U", "D"],
  [1, 0, "D", "U"],
  [0, -1, "L", "R"],
  [0, 1, "R", "L"],
];

const SHAPE_CONNECTIONS = {
  "|": new Set(["U", "D"]),
  "-": new Set(["L", "R"]),
  F: new Set(["D", "R"]),
  "7": new Set(["D", "L"]),
  L: new Set(["U", "R"]),
  J: new Set(["U", "L"]),
};

const ALL_SHAPES = Object.keys(SHAPE_CONNECTIONS);

function getPossibleShapes(grid, rows, cols, r, c) {
  const constraints = {};

  for (const [dr, dc, dir, oppDir] of DIRS) {
    const nr = r + dr;
    const nc = c + dc;

    if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) {
      constraints[dir] = false;
      continue;
    }

    const neighbor = grid[nr][nc];
    if (neighbor === ".") {
      constraints[dir] = null;
    } else if (neighbor === "#") {
      constraints[dir] = false;
    } else {
      constraints[dir] = SHAPE_CONNECTIONS[neighbor].has(oppDir);
    }
  }

  return ALL_SHAPES.filter((shape) => {
    const conns = SHAPE_CONNECTIONS[shape];
    for (const [dir, req] of Object.entries(constraints)) {
      if (req === true && !conns.has(dir)) return false;
      if (req === false && conns.has(dir)) return false;
    }
    return true;
  });
}

export function part1(puzzleInput) {
  const lines = puzzleInput;

  const rows = lines.length;
  const cols = lines[0].length;
  const grid = lines.map((line) => line.split(""));

  const queue = [];
  const inQueue = new Set();

  const enqueue = (r, c) => {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (grid[r][c] !== ".") return;
    const key = `${r},${c}`;
    if (!inQueue.has(key)) {
      inQueue.add(key);
      queue.push([r, c]);
    }
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === ".") {
        enqueue(r, c);
      }
    }
  }

  let head = 0;
  while (head < queue.length) {
    const [r, c] = queue[head++];
    inQueue.delete(`${r},${c}`);

    if (grid[r][c] !== ".") continue;

    const candidates = getPossibleShapes(grid, rows, cols, r, c);
    if (candidates.length === 1) {
      grid[r][c] = candidates[0];

      for (const [dr, dc] of DIRS) {
        enqueue(r + dr, c + dc);
      }
    }
  }

  let totalPrintTime = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tile = grid[r][c];
      const baseTime = PRINT_TIMES[tile];
      if (baseTime !== undefined) {
        const positionFactor = 1 + r + 1000 * c;
        totalPrintTime += baseTime * positionFactor;
      }
    }
  }

  return totalPrintTime;
}
