import { isolated, parseInput } from "./helpers.js";

function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}
function lcm(a, b) {
  return a / gcd(a, b) * b;
}

function buildWalls(w, h, ho, vo) {
  const hStitch = [];
  for (let y = 0; y <= h; y++) {
    const offset = ho[y % ho.length] ? 1 : 0;
    const row = new Uint8Array(w);
    for (let x = offset; x < w; x += 2) row[x] = 1;
    hStitch.push(row);
  }
  const vStitch = [];
  for (let x = 0; x <= w; x++) {
    const offset = vo[x % vo.length] ? 1 : 0;
    const col = new Uint8Array(h);
    for (let y = offset; y < h; y += 2) col[y] = 1;
    vStitch.push(col);
  }
  const wallH = (x, y) => vStitch[x + 1][y];
  const wallV = (x, y) => hStitch[y + 1][x];
  return { wallH, wallV };
}

// function isolated(x, y, ho, vo) {
//   const hoTop = ho[y % ho.length] ? 1 : 0;
//   const hoBottom = ho[(y + 1) % ho.length] ? 1 : 0;
//   const voLeft = vo[x % vo.length] ? 1 : 0;
//   const voRight = vo[(x + 1) % vo.length] ? 1 : 0;
//   const top = (x + hoTop) % 2 === 0;
//   const bottom = (x + hoBottom) % 2 === 0;
//   const left = (y + voLeft) % 2 === 0;
//   const right = (y + voRight) % 2 === 0;
//   return top && bottom && left && right;
// }

// Small finite-grid region 2-coloring — only ever run on a tiny 3x3-period patch.
function colorRegionsTrue(w, h, wallH, wallV) {
  const regionId = new Int32Array(w * h).fill(-1);
  const idx = (x, y) => x * h + y;
  let numRegions = 0;
  const stack = [];
  for (let sx = 0; sx < w; sx++) {
    for (let sy = 0; sy < h; sy++) {
      if (regionId[idx(sx, sy)] !== -1) continue;
      const id = numRegions++;
      stack.length = 0;
      stack.push(sx, sy);
      regionId[idx(sx, sy)] = id;
      while (stack.length) {
        const cy = stack.pop();
        const cx = stack.pop();
        if (cx + 1 < w && !wallH(cx, cy) && regionId[idx(cx + 1, cy)] === -1) {
          regionId[idx(cx + 1, cy)] = id;
          stack.push(cx + 1, cy);
        }
        if (
          cx - 1 >= 0 && !wallH(cx - 1, cy) && regionId[idx(cx - 1, cy)] === -1
        ) {
          regionId[idx(cx - 1, cy)] = id;
          stack.push(cx - 1, cy);
        }
        if (cy + 1 < h && !wallV(cx, cy) && regionId[idx(cx, cy + 1)] === -1) {
          regionId[idx(cx, cy + 1)] = id;
          stack.push(cx, cy + 1);
        }
        if (
          cy - 1 >= 0 && !wallV(cx, cy - 1) && regionId[idx(cx, cy - 1)] === -1
        ) {
          regionId[idx(cx, cy - 1)] = id;
          stack.push(cx, cy - 1);
        }
      }
    }
  }
  const adjSet = Array.from({ length: numRegions }, () => new Set());
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      if (x + 1 < w && wallH(x, y)) {
        const r1 = regionId[idx(x, y)], r2 = regionId[idx(x + 1, y)];
        if (r1 !== r2) {
          adjSet[r1].add(r2);
          adjSet[r2].add(r1);
        }
      }
      if (y + 1 < h && wallV(x, y)) {
        const r1 = regionId[idx(x, y)], r2 = regionId[idx(x, y + 1)];
        if (r1 !== r2) {
          adjSet[r1].add(r2);
          adjSet[r2].add(r1);
        }
      }
    }
  }
  const regionColor = new Int8Array(numRegions).fill(-1);
  for (let r = 0; r < numRegions; r++) {
    if (regionColor[r] !== -1) continue;
    regionColor[r] = 0;
    const q = [r];
    while (q.length) {
      const cur = q.pop();
      for (const nb of adjSet[cur]) {
        if (regionColor[nb] === -1) {
          regionColor[nb] = 1 - regionColor[cur];
          q.push(nb);
        }
      }
    }
  }
  return (x, y) => regionColor[regionId[idx(x, y)]];
}

export function part3(puzzleInput) {
  // const w = parseInt(puzzleInput[0].split('=')[1], 10);
  // const h = parseInt(puzzleInput[1].split('=')[1], 10);
  // const ho = puzzleInput[2].split('=')[1].split('').map(Number).map(n => n === 1);
  // const vo = puzzleInput[3].split('=')[1].split('').map(Number).map(n => n === 1);

  const { w, h, ho, vo } = parseInput(puzzleInput);

  const Lh = ho.length, Lv = vo.length;
  const Ph = lcm(Lh, 2); // y-period of the whole pattern
  const Pv = lcm(Lv, 2); // x-period of the whole pattern

  // Simulate a small 3x3-period patch (NOT the whole w x h grid) to read off
  // one canonical period's isolated-tile colors, plus detect whether crossing
  // a period boundary flips the color (this varies by offset sequence).
  const simW = Math.min(w, 3 * Pv);
  const simH = Math.min(h, 3 * Ph);
  const { wallH, wallV } = buildWalls(simW, simH, ho, vo);
  const colorAt = colorRegionsTrue(simW, simH, wallH, wallV);

  const ox = simW >= 3 * Pv ? Pv : 0;
  const oy = simH >= 3 * Ph ? Ph : 0;

  let flipX = 0, flipY = 0;
  if (ox + Pv < simW) {
    for (let ry = 0; ry < Ph && oy + ry < simH; ry++) {
      flipX = colorAt(ox, oy + ry) === colorAt(ox + Pv, oy + ry) ? 0 : 1;
      break;
    }
  }
  if (oy + Ph < simH) {
    for (let rx = 0; rx < Pv && ox + rx < simW; rx++) {
      flipY = colorAt(ox + rx, oy) === colorAt(ox + rx, oy + Ph) ? 0 : 1;
      break;
    }
  }

  const colorTable = new Int8Array(Pv * Ph).fill(-1);
  for (let rx = 0; rx < Pv; rx++) {
    const sx = ox + rx;
    if (sx >= simW) continue;
    for (let ry = 0; ry < Ph; ry++) {
      const sy = oy + ry;
      if (sy >= simH) continue;
      if (isolated(sx, sy, ho, vo)) colorTable[rx * Ph + ry] = colorAt(sx, sy);
    }
  }

  const countX = (rx) => rx < w ? Math.floor((w - rx - 1) / Pv) + 1 : 0;
  const countY = (ry) => ry < h ? Math.floor((h - ry - 1) / Ph) + 1 : 0;

  let groupA = 0n, groupB = 0n;
  for (let rx = 0; rx < Pv; rx++) {
    const cx = countX(rx);
    if (cx === 0) continue;
    const nx0 = BigInt(Math.ceil(cx / 2)), nx1 = BigInt(Math.floor(cx / 2));
    for (let ry = 0; ry < Ph; ry++) {
      const base = colorTable[rx * Ph + ry];
      if (base === -1) continue;
      const cy = countY(ry);
      if (cy === 0) continue;
      const ny0 = BigInt(Math.ceil(cy / 2)), ny1 = BigInt(Math.floor(cy / 2));

      for (
        const [nX, pX, nY, pY] of [[nx0, 0, ny0, 0], [nx0, 0, ny1, 1], [
          nx1,
          1,
          ny0,
          0,
        ], [nx1, 1, ny1, 1]]
      ) {
        const mult = nX * nY;
        if (mult === 0n) continue;
        const color = base ^ (flipX && pX ? 1 : 0) ^ (flipY && pY ? 1 : 0);
        if (color === 0) groupA += mult;
        else groupB += mult;
      }
    }
  }

  return (groupA > groupB ? groupA : groupB).toString();
}
