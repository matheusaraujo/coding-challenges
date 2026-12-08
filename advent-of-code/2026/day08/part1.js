import { parseInput } from "./helpers.js";

export function part1(puzzleInput) {
  const { seed, passwordStart, passwordLength } = parseInput(puzzleInput);
  const start = parseInt(passwordStart);
  const length = parseInt(passwordLength);

  let pass = seed;
  let n = 1;

  while (pass.length < start + length) {
    pass = step(pass, n);
    n++;
  }

  return pass.substring(start - 1, start + length - 1);
}

function step(s, n) {
  return s + s.substring(n - 1, n + n - 1).split("").reverse().join("");
}
