export function solve(input, s = [0, 3]) {
  const c = new Map();

  for (const id of input) {
    c.set(id, (c.get(id) ?? 0) + 1);
  }

  return [...c.entries()]
    .sort(([, a], [, b]) => b - a)
    .slice(...s)
    .map(([id]) => Number(id))
    .reduce((p, id) => p * id, 1);
}
