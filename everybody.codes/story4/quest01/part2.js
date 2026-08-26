export function part2(puzzleInput) {
  return puzzleInput.reduce((acc, curr) => {
    return acc + solve(curr.split(",").map((s) => parseInt(s.trim(), 10)));
  }, 0);
}

function solve(input) {
  const visited = {};
  let current = 0;

  for (const step of input) {
    visited[current] = true;

    if (current - step > 0 && !visited[current - step]) {
      current -= step;
    } else {
      let next = current + step;
      while (visited[next]) {
        next++;
      }
      current = next;
    }
  }

  return current;
}
