export function buildDistance(pattern = "roygbv") {
  const distance = {};

  for (const a of pattern) {
    for (const b of pattern) {
      if (!distance[a]) distance[a] = {};
      distance[a][b] = pattern.indexOf(b) - pattern.indexOf(a);
      if (distance[a][b] <= 0) distance[a][b] += pattern.length;
    }
  }

  return distance;
}

export function calculateDistance(
  program,
  start = "r",
  distance = buildDistance(),
) {
  const fullProgram = start + program;
  let total = 0;

  for (let i = 1; i < fullProgram.length; i++) {
    total += distance[fullProgram[i - 1]][fullProgram[i]];
  }

  return total;
}
