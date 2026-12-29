"""Tests for the S02-L08 solution: replay cells in different orders."""

import contextlib
import io
from pathlib import Path

HERE = Path(__file__).parent
SOLUTION = (HERE / "solution.py").read_text(encoding="utf-8")
STARTER = HERE.parents[2] / "exercises" / "S02" / HERE.name / "starter.py"


def replay(cells: list[str]) -> tuple[str, dict]:
    """Run cells one after another in a shared memory, as a kernel does."""
    memory: dict = {}
    shown = io.StringIO()
    with contextlib.redirect_stdout(shown):
        for cell in cells:
            exec(cell, memory)
    return shown.getvalue().strip(), memory


def test_solution_from_top_to_bottom():
    shown, memory = replay([SOLUTION])
    assert shown == "Price: 80"
    assert memory["with_delivery"] == 85


def test_solution_survives_running_every_line_twice():
    lines = [line for line in SOLUTION.splitlines() if "=" in line or "print" in line]
    shown, memory = replay([line for line in lines for _ in range(2)])
    assert set(shown.splitlines()) == {"Price: 80"}
    assert memory["with_delivery"] == 85


def test_lamp_shop_answers():
    price, delivery, double, show = (
        line for line in STARTER.read_text(encoding="utf-8").splitlines() if "price" in line
    )
    shown, memory = replay([price, double, show, delivery])
    assert (shown, memory["price"]) == ("Price: 80", 85)
    assert replay([price, delivery, double, show])[0] == "Price: 90"


def test_stretch_answer():
    order = "kilograms = kilograms - 3"
    shown, _ = replay(["kilograms = 10", *[order] * 6, 'print("Kilograms left:", kilograms)'])
    assert shown == "Kilograms left: -8"
