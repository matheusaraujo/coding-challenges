import re

AT_RE = re.compile(r"^([A-Z]+) is at (-?\d+),(-?\d+)$")
FROM_RE = re.compile(r"^([A-Z]+) is ([+-]?\d+),([+-]?\d+) from ([A-Z]+)$")
BETWEEN_RE = re.compile(r"^([A-Z]+) is between ([A-Z]+) and ([A-Z]+)$")


def _parse_line(line: str):
    if match := AT_RE.match(line):
        name, x_str, y_str = match.groups()
        coords = (int(x_str), int(y_str))
        return ("at", name, coords), {name: ("at", coords)}, {name}
    if match := FROM_RE.match(line):
        name, dx_str, dy_str, base = match.groups()
        delta = (int(dx_str), int(dy_str))
        return ("from", name, base, delta), {name: ("from", base, delta)}, {name, base}
    if match := BETWEEN_RE.match(line):
        name, first, second = match.groups()
        return (
            ("between", name, first, second),
            {name: ("between", first, second)},
            {name, first, second},
        )
    return None, {}, set()


def parse_input(puzzle_input: str | list[str] | tuple[str, ...]):
    nodes = {}
    instructions = []
    ids = set()

    if isinstance(puzzle_input, (list, tuple)):
        raw_lines = [str(line) for line in puzzle_input]
    else:
        raw_lines = str(puzzle_input).splitlines()

    for raw_line in raw_lines:
        line = raw_line.strip()
        if not line:
            continue
        inst, new_nodes, new_ids = _parse_line(line)
        if inst is not None:
            instructions.append(inst)
            nodes.update(new_nodes)
            ids.update(new_ids)

    return nodes, instructions, sorted(ids)


def format_coord(value) -> str:
    if hasattr(value, "is_integer") and callable(value.is_integer):
        return str(int(value)) if value.is_integer() else str(value)
    if getattr(value, "is_integer", False):
        return str(int(value))
    return str(value)
