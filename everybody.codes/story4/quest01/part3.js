export function part3(puzzleInput) {
  return puzzleInput.reduce((acc, curr) => {
    return acc + solve(curr.split(",").map((s) => parseInt(s.trim(), 10)));
  }, 0);
}

function solve(input) {
  const visited = {};
  const arcs = [];
  let current = 0;
  let arcIndex = 0;

  for (let i = 0; i < input.length; i++) {
    const step = input[i];
    visited[current] = true;

    let next = -1;
    const target = current - step;

    // 1. Try backward jump
    if (target > 0 && !visited[target]) {
      const isAbove = arcIndex % 2 === 1;
      if (!crossesAny(current, target, isAbove, arcs)) {
        next = target;
      }
    }

    // 2. Try forward jump if backward didn't work
    if (next === -1) {
      const isAbove = arcIndex % 2 === 1;
      let len = step;
      while (len <= step + 5000) {
        const fwd = current + len;
        if (!visited[fwd] && !crossesAny(current, fwd, isAbove, arcs)) {
          next = fwd;
          break;
        }
        len++;
      }
    }

    // 3. Increment arc index only when a jump actually happens
    if (next !== -1) {
      const isAbove = arcIndex % 2 === 1;
      arcs.push({
        min: Math.min(current, next),
        max: Math.max(current, next),
        above: isAbove,
      });
      current = next;
      arcIndex++;
    }
  }

  return current;
}

function crossesAny(from, to, isAbove, arcs) {
  const min1 = Math.min(from, to);
  const max1 = Math.max(from, to);

  for (const arc of arcs) {
    if (arc.above !== isAbove) continue;

    const min2 = arc.min;
    const max2 = arc.max;

    const c1 = min1 > min2 && min1 < max2;
    const c2 = max1 > min2 && max1 < max2;

    if (c1 !== c2) {
      return true;
    }
  }
  return false;
}
