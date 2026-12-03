export function part1(m) {
  const X = m.length;
  const Y = m[0].length;

  let count = 0;

  for (let x = 0; x < X; x++) {
    for (let y = 0; y < Y; y++) {
      if (m[x][y] === "#") {
        for (let s = 1; s < X; s++) {
          if (x + s < X && y + s < Y) {
            if (
              m[x + s][y] === "#" && m[x][y + s] === "#" &&
              m[x + s][y + s] === "#"
            ) {
              count++;
            }
          }
        }
      }
    }
  }

  return count;
}
