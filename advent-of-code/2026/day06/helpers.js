export function graph(puzzleInput) {
  const g = {};
  for (const line of puzzleInput) {
    const [a, rest] = line.split("-");

    const bb = rest.split(",");
    for (const b of bb) {
      if (!g[a]) g[a] = [];
      if (!g[b]) g[b] = [];
      g[a].push(b);
      g[b].push(a);
    }
  }
  return g;
}

export function corners(g) {
  const c = [];
  for (const [k, v] of Object.entries(g)) {
    if (v.length === 2) c.push(k);
  }
  return c;
}

export const TRANSFORMS = [
  ([x, y]) => [x, y],
  ([x, y]) => [-y, x],
  ([x, y]) => [-x, -y],
  ([x, y]) => [y, -x],
  ([x, y]) => [-x, y],
  ([x, y]) => [x, -y],
  ([x, y]) => [y, x],
  ([x, y]) => [-y, -x],
];

export const DIRS = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];
