import { parseInput } from "./helpers.js";

export function part2(puzzleInput) {
  const { seed, passwordStart, passwordLength } = parseInput(puzzleInput);
  const start = BigInt(passwordStart) + 100000000000000n;
  const length = Number(passwordLength);
  const n0 = BigInt(seed.length);

  function findStep(pos) {
    let lo = 1n;
    let hi = 1n;
    while (n0 + (hi * (hi + 1n)) / 2n < pos) {
      lo = hi + 1n;
      hi *= 2n;
    }
    while (lo < hi) {
      const mid = (lo + hi) / 2n;
      if (n0 + (mid * (mid + 1n)) / 2n >= pos) {
        hi = mid;
      } else {
        lo = mid + 1n;
      }
    }
    return lo;
  }

  function charAt(pos) {
    let curr = pos;
    while (curr > n0) {
      const step = findStep(curr);
      const prevLen = n0 + ((step - 1n) * step) / 2n;
      const offset = curr - prevLen;
      curr = 2n * step - offset;
    }
    return seed[Number(curr) - 1];
  }

  let result = "";
  for (let i = 0n; i < BigInt(length); i++) {
    result += charAt(start + i);
  }
  return result;
}
