from helpers import format_coord, parse_input


def _resolve_from(
    rule: tuple,
    nodes: dict,
    memo: dict[str, tuple[float, float]],
    visiting: set[str],
) -> tuple[float, float]:
    _, base, (delta_x, delta_y) = rule
    base_pos = _resolve_location(base, nodes, memo, visiting)
    return (base_pos[0] + delta_x, base_pos[1] + delta_y)


def _resolve_between(
    rule: tuple,
    nodes: dict,
    memo: dict[str, tuple[float, float]],
    visiting: set[str],
) -> tuple[float, float]:
    _, first, second = rule
    first_pos = _resolve_location(first, nodes, memo, visiting)
    second_pos = _resolve_location(second, nodes, memo, visiting)
    return ((first_pos[0] + second_pos[0]) / 2.0, (first_pos[1] + second_pos[1]) / 2.0)


def _resolve_location(
    target: str,
    nodes: dict,
    memo: dict[str, tuple[float, float]],
    visiting: set[str],
) -> tuple[float, float]:
    if target in memo:
        return memo[target]
    if target in visiting:
        raise ValueError(f"Cycle detected while resolving '{target}'")
    if target not in nodes:
        raise KeyError(f"Unknown location: '{target}'")

    visiting.add(target)
    rule = nodes[target]
    kind = rule[0]

    if kind == "at":
        position = (float(rule[1][0]), float(rule[1][1]))
    elif kind == "from":
        position = _resolve_from(rule, nodes, memo, visiting)
    elif kind == "between":
        position = _resolve_between(rule, nodes, memo, visiting)
    else:
        raise ValueError(f"Unsupported rule '{kind}' for '{target}'")

    visiting.remove(target)
    memo[target] = position
    return position


def part1(puzzle_input: str | list[str] | tuple[str, ...]) -> str:
    nodes, _, _ = parse_input(puzzle_input)
    resolved = _resolve_location("SHOVEL", nodes, {}, set())
    return f"{format_coord(resolved[0])},{format_coord(resolved[1])}"
