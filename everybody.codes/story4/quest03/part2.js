import { isolated, parseInput } from "./helpers.js";

// Same stitch-placement rule as isolated(): offset is now a boolean (true = 1, false = 0)
function buildWalls(w, h, ho, vo) {
  // hStitch[y][x] = true -> horizontal stitch on line y, covering column x
  const hStitch = [];
  for (let y = 0; y <= h; y++) {
    const offset = ho[y % ho.length] ? 1 : 0;
    const row = new Array(w).fill(false);
    for (let x = offset; x < w; x += 2) row[x] = true;
    hStitch.push(row);
  }

  // vStitch[x][y] = true -> vertical stitch on line x, covering row y
  const vStitch = [];
  for (let x = 0; x <= w; x++) {
    const offset = vo[x % vo.length] ? 1 : 0;
    const col = new Array(h).fill(false);
    for (let y = offset; y < h; y += 2) col[y] = true;
    vStitch.push(col);
  }

  const wallH = (x, y) => vStitch[x + 1][y]; // wall between (x,y) and (x+1,y)
  const wallV = (x, y) => hStitch[y + 1][x]; // wall between (x,y) and (x,y+1)

  return { wallH, wallV };
}

function colorRegions(w, h, wallH, wallV) {
  const regionId = Array.from({ length: w }, () => new Array(h).fill(-1));
  let numRegions = 0;

  for (let sx = 0; sx < w; sx++) {
    for (let sy = 0; sy < h; sy++) {
      if (regionId[sx][sy] !== -1) continue;
      const id = numRegions++;
      const queue = [[sx, sy]];
      regionId[sx][sy] = id;
      while (queue.length) {
        const [cx, cy] = queue.shift();
        const candidates = [
          [cx + 1, cy, cx + 1 < w && wallH(cx, cy)],
          [cx - 1, cy, cx - 1 >= 0 && wallH(cx - 1, cy)],
          [cx, cy + 1, cy + 1 < h && wallV(cx, cy)],
          [cx, cy - 1, cy - 1 >= 0 && wallV(cx, cy - 1)],
        ];
        for (const [nx, ny, wall] of candidates) {
          if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
          if (wall) continue;
          if (regionId[nx][ny] === -1) {
            regionId[nx][ny] = id;
            queue.push([nx, ny]);
          }
        }
      }
    }
  }

  const adj = Array.from({ length: numRegions }, () => new Set());
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      if (x + 1 < w && wallH(x, y)) {
        const r1 = regionId[x][y], r2 = regionId[x + 1][y];
        if (r1 !== r2) {
          adj[r1].add(r2);
          adj[r2].add(r1);
        }
      }
      if (y + 1 < h && wallV(x, y)) {
        const r1 = regionId[x][y], r2 = regionId[x][y + 1];
        if (r1 !== r2) {
          adj[r1].add(r2);
          adj[r2].add(r1);
        }
      }
    }
  }

  const regionColor = new Array(numRegions).fill(-1);
  for (let r = 0; r < numRegions; r++) {
    if (regionColor[r] !== -1) continue;
    regionColor[r] = 0;
    const q = [r];
    while (q.length) {
      const cur = q.shift();
      for (const nb of adj[cur]) {
        if (regionColor[nb] === -1) {
          regionColor[nb] = 1 - regionColor[cur];
          q.push(nb);
        }
      }
    }
  }

  return { regionId, regionColor };
}

export function part2(puzzleInput) {
  const { w, h, ho, vo } = parseInput(puzzleInput);

  const { wallH, wallV } = buildWalls(w, h, ho, vo);
  const { regionId, regionColor } = colorRegions(w, h, wallH, wallV);

  let groupA = 0;
  let groupB = 0;

  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      if (isolated(x, y, ho, vo)) {
        const region = regionId[x][y];
        if (regionColor[region] === 0) {
          groupA++;
        } else {
          groupB++;
        }
      }
    }
  }

  return Math.max(groupA, groupB);
}
