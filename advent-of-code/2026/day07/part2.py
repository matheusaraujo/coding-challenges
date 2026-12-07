import sympy
from helpers import format_coord, parse_input


def _set_at(row: int, inst: tuple, id_to_idx: dict[str, int], m_x, m_y) -> None:
    _, name, (coord_x, coord_y) = inst
    idx = id_to_idx[name]
    m_x[row, idx], m_x[row, -1] = 1, coord_x
    m_y[row, idx], m_y[row, -1] = 1, coord_y


def _set_from(row: int, inst: tuple, id_to_idx: dict[str, int], m_x, m_y) -> None:
    _, name, base, (delta_x, delta_y) = inst
    i_name, i_base = id_to_idx[name], id_to_idx[base]
    m_x[row, i_name], m_x[row, i_base], m_x[row, -1] = 1, -1, delta_x
    m_y[row, i_name], m_y[row, i_base], m_y[row, -1] = 1, -1, delta_y


def _set_between(row: int, inst: tuple, id_to_idx: dict[str, int], m_x, m_y) -> None:
    _, mid, first, second = inst
    i_mid = id_to_idx[mid]
    i_first, i_second = id_to_idx[first], id_to_idx[second]
    m_x[row, i_mid], m_x[row, i_first], m_x[row, i_second] = 2, -1, -1
    m_y[row, i_mid], m_y[row, i_first], m_y[row, i_second] = 2, -1, -1


def _apply_instruction(
    row: int, inst: tuple, id_to_idx: dict[str, int], m_x, m_y
) -> None:
    kind = inst[0]
    if kind == "at":
        _set_at(row, inst, id_to_idx, m_x, m_y)
    elif kind == "from":
        _set_from(row, inst, id_to_idx, m_x, m_y)
    elif kind == "between":
        _set_between(row, inst, id_to_idx, m_x, m_y)


def _build_matrices(instructions, id_to_idx: dict[str, int]):
    num_rows = len(instructions)
    num_cols = len(id_to_idx) + 1
    m_x = sympy.zeros(num_rows, num_cols)
    m_y = sympy.zeros(num_rows, num_cols)

    for row, inst in enumerate(instructions):
        _apply_instruction(row, inst, id_to_idx, m_x, m_y)

    return m_x, m_y


def solve_linear_system(instructions, ids: list[str], target_id: str) -> str:
    id_to_idx = {name: idx for idx, name in enumerate(ids)}
    m_x, m_y = _build_matrices(instructions, id_to_idx)

    rref_x, pivots_x = m_x.rref()
    rref_y, pivots_y = m_y.rref()

    target_col = id_to_idx[target_id]
    val_x = rref_x[pivots_x.index(target_col), -1]
    val_y = rref_y[pivots_y.index(target_col), -1]
    return f"{format_coord(val_x)},{format_coord(val_y)}"


def part2(puzzle_input: str | list[str] | tuple[str, ...]) -> str:
    _, instructions, ids = parse_input(puzzle_input)
    return solve_linear_system(instructions, ids, "X")
