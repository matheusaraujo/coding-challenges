export function part1(puzzleInput) {
  return puzzleInput.reduce((acc, curr) => {
    return acc + solve(curr.split(",").map((s) => parseInt(s.trim(), 10)));
  }, 0);
}

function solve(input) {
  const visited = {};
  let current = 0;
  for (const step of input) {
    visited[current] = true;
    const next = current - step;
    if (next < 0 || visited[next] === true) {
      current += step;
    } else {
      current -= step;
    }
  }
  return current;
}
