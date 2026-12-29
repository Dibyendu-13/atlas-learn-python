"""Tests for the S03-L09 solution: the repaired program works for other values too."""

import subprocess
import sys
from pathlib import Path

import pytest

SOURCE = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")
BROKEN = [
    'tank = "Reef',
    "  fish = 48",
    'food_each = "0.5 g"',
    "total_food = fish * float(food_each)",
    'print("Food for " + tank + ": " + totl_food + " g")',
]
REPAIRS = [
    (0, 'tank = "Reef"', "SyntaxError", 1),
    (1, "fish = 48", "IndentationError", 2),
    (2, 'food_each = "0.5"', "ValueError", 4),
    (4, 'print("Food for " + tank + ": " + total_food + " g")', "NameError", 5),
    (4, 'print(f"Food for {tank}: {total_food} g")', "TypeError", 5),
]


def run(source):
    return subprocess.run(
        [sys.executable, "-X", "utf8", "-c", source],
        capture_output=True,
        text=True,
        encoding="utf-8",
    )


@pytest.mark.parametrize(
    ("fish", "food", "expected"),
    [("48", "0.5", "24.0"), ("0", "0.5", "0.0"), ("10", "1.25", "12.5")],
)
def test_repaired_program(fish, food, expected):
    source = SOURCE.replace("fish = 48", f"fish = {fish}").replace('"0.5"', f'"{food}"')
    result = run(source)
    assert result.returncode == 0, result.stderr
    assert result.stdout == f"Food for Reef: {expected} g\n"


def test_the_five_errors_appear_in_the_order_of_the_solution_table():
    lines = list(BROKEN)
    for position, repaired, error, reported in REPAIRS:
        result = run("\n".join(lines))
        assert result.stderr.splitlines()[-1].startswith(f"{error}:")
        assert f"line {reported}" in result.stderr
        lines[position] = repaired
    assert run("\n".join(lines)).stdout == "Food for Reef: 24.0 g\n"
