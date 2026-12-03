export function part2(m) {
  const X = m.length;
  const Y = m[0].length;
  const pts = [];

  for (let x = 0; x < X; x++) {
    for (let y = 0; y < Y; y++) {
      if (m[x][y] === "#") pts.push([x, y]);
    }
  }

  let count = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    for (let j = 0; j < pts.length; j++) {
      if (i === j) continue;
      const [x2, y2] = pts[j];
      const dx = x2 - x1, dy = y2 - y1;
      const x3 = x2 - dy, y3 = y2 + dx;
      const x4 = x1 - dy, y4 = y1 + dx;

      if (
        x3 >= 0 && x3 < X && y3 >= 0 && y3 < Y && x4 >= 0 && x4 < X &&
        y4 >= 0 && y4 < Y
      ) {
        if (m[x3][y3] === "#" && m[x4][y4] === "#") count++;
      }
    }
  }

  return count / 4;
}
