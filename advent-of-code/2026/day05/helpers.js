export function solve(buttons, stop) {
  const v = {};

  const dfs = (display, depth) => {
    if (stop(display, depth, v)) return;
    v[display] = true;
    for (const button of buttons) {
      dfs(press(display, button), depth + 1);
    }
  };

  dfs("0", 0);

  return Object.keys(v).reduce((a, k) => a + Number(k), 0);
}

export function press(display, button) {
  if (button === "[bksp]") {
    if (display.length === 1) return "0";
    return display.slice(0, -1);
  }

  if (button === "[oct]") {
    return parseInt(display, 10).toString(8);
  }

  let match;

  // [A]
  if ((match = button.match(/^\[(\d+)\]$/))) {
    const a = match[1];
    return display === "0" ? a : display + a;
  }

  // [*A]
  if ((match = button.match(/^\[\*(\d+)\]$/))) {
    const a = parseInt(match[1], 10);
    const val = parseInt(display, 10);
    return String(val * a);
  }

  // [/A]
  if ((match = button.match(/^\[\/(\d+)\]$/))) {
    const a = parseInt(match[1], 10);
    const val = parseInt(display, 10);
    return String(Math.floor(val / a));
  }

  // [A->B]
  if ((match = button.match(/^\[(\d+)->(\d+)\]$/))) {
    const [, a, b] = match;
    const replaced = display.split(a).join(b);
    const normalized = replaced.replace(/^0+(?=\d)/, "");
    return normalized === "" ? "0" : normalized;
  }

  return display;
}
