import { corners, graph } from "./helpers.js";

export function part1(puzzleInput) {
  const g = graph(puzzleInput);
  const c = corners(g);

  const n = Math.sqrt(Object.keys(g).length);
  const md = 2 * (n - 1);
  const t = md / 2;

  const sets = c.map((corner) => halfDistance(corner, g, t));

  for (const candidate of sets[0]) {
    if (sets.slice(1).every((s) => s.has(candidate))) {
      return candidate;
    }
  }

  return null;
}

export function halfDistance(n, g, targetDist) {
  const dist = new Map();
  const matches = new Set();

  dist.set(n, 0);

  const queue = [n];
  let head = 0;

  while (head < queue.length) {
    const curr = queue[head++];
    const nextDist = dist.get(curr) + 1;
    if (nextDist > targetDist) break;

    for (const neighbor of g[curr] || []) {
      if (!dist.has(neighbor)) {
        dist.set(neighbor, nextDist);
        if (nextDist === targetDist) matches.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return matches;
}
