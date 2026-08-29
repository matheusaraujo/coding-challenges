export function parseInput(puzzleInput) {
  const w = parseInt(puzzleInput[0].split("=")[1], 10);
  const h = parseInt(puzzleInput[1].split("=")[1], 10);
  const ho = puzzleInput[2].split("=")[1].split("").map(Number).map((n) =>
    n === 1
  );
  const vo = puzzleInput[3].split("=")[1].split("").map(Number).map((n) =>
    n === 1
  );

  return { w, h, ho, vo };
}

export function isolated(x, y, ho, vo) {
  const hoTop = ho[y % ho.length];
  const hoBottom = ho[(y + 1) % ho.length];
  const voLeft = vo[x % vo.length];
  const voRight = vo[(x + 1) % vo.length];

  const top = (x + hoTop) % 2 === 0;
  const bottom = (x + hoBottom) % 2 === 0;
  const left = (y + voLeft) % 2 === 0;
  const right = (y + voRight) % 2 === 0;

  return top && bottom && left && right;
}
