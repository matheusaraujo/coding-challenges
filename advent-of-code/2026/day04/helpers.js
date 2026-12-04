export function solve(barcode) {
  const n = barcode.length;

  for (let k = 1; k <= n; k++) {
    let conflict = false;

    for (let slot = 0; slot < k && !conflict; slot++) {
      let color = null;

      for (let i = slot; i < n && !conflict; i += k) {
        const ch = barcode[i];

        if (ch === "?") continue;
        else if (color === null) color = ch;
        else if (color !== ch) conflict = true;
      }
    }

    if (!conflict) return k;
  }

  return n;
}
