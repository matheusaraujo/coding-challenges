import { corners, DIRS, graph, TRANSFORMS } from "./helpers.js";

export function part2(puzzleInput) {
  const g = graph(puzzleInput);
  const localPos = grid(g);

  const targets = [
    ["1", [47, 30]],
    ["2", [29, 59]],
    ["3", [56, 35]],
  ];

  for (const fn of TRANSFORMS) {
    const [x1, y1] = fn(localPos["1"]);
    const dx = targets[0][1][0] - x1;
    const dy = targets[0][1][1] - y1;

    const ok = targets.every(([id, [tx, ty]]) => {
      const [rx, ry] = fn(localPos[id]);
      return rx + dx === tx && ry + dy === ty;
    });

    if (ok) {
      const [x2, y2] = fn(localPos["2026"]);
      return `${x2 + dx},${y2 + dy}`;
    }
  }

  return null;
}

function grid(g) {
  const start = corners(g)[0] || Object.keys(g)[0];
  const coords = { [start]: [0, 0] };
  const occupied = new Set(["0,0"]);
  const queue = [start];

  for (let i = 0; i < queue.length; i++) {
    const curr = queue[i];
    const [x, y] = coords[curr];

    for (const nb of g[curr]) {
      if (coords[nb]) continue;

      for (const [dx, dy] of DIRS) {
        const nx = x + dx;
        const ny = y + dy;
        const key = `${nx},${ny}`;
        if (occupied.has(key)) continue;

        const matches = g[nb].every((other) => {
          if (!coords[other]) return true;
          const [ox, oy] = coords[other];
          return Math.abs(nx - ox) + Math.abs(ny - oy) === 1;
        });

        if (matches) {
          occupied.add(key);
          coords[nb] = [nx, ny];
          queue.push(nb);
          break;
        }
      }
    }
  }

  return coords;
}
