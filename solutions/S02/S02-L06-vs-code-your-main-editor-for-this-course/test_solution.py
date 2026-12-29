"""Tests for the S02-L06 solution."""

import subprocess
import sys
from pathlib import Path

import pytest

HERE = Path(__file__).parent
SOLUTION = (HERE / "solution.py").read_text(encoding="utf-8")
STARTER = HERE.parents[2] / "exercises" / "S02" / HERE.name / "starter.py"


def bill(code: str, hours: int) -> str:
    changed = code.replace("hours = 4", f"hours = {hours}", 1)
    result = subprocess.run(
        [sys.executable, "-X", "utf8", "-c", changed], capture_output=True, text=True, check=True
    )
    return result.stdout.strip()


@pytest.mark.parametrize(("hours", "total"), [(0, 3), (1, 9), (4, 27), (10, 63)])
def test_helmet_is_charged_once(hours, total):
    assert bill(SOLUTION, hours) == f"Bicycle bill: {total}"


def test_starter_has_the_bug_that_the_exercise_describes():
    code = STARTER.read_text(encoding="utf-8")
    assert bill(code, 4) == "Bicycle bill: 36"
    assert bill(code, 1) == "Bicycle bill: 9"
