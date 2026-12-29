"""Tests for the S02-L07 solution."""

import subprocess
import sys
from pathlib import Path

import pytest

HERE = Path(__file__).parent
SOLUTION = (HERE / "solution.py").read_text(encoding="utf-8")
STARTER = HERE.parents[2] / "exercises" / "S02" / HERE.name / "starter.py"


def run(code: str) -> subprocess.CompletedProcess:
    return subprocess.run(
        [sys.executable, "-X", "utf8", "-c", code], capture_output=True, text=True
    )


@pytest.mark.parametrize(("broken", "expected"), [(3, 67), (0, 70), (70, 0)])
def test_broken_pots_are_not_watered(broken, expected):
    result = run(SOLUTION.replace("broken_pots = 3", f"broken_pots = {broken}", 1))
    assert result.returncode == 0
    assert result.stdout.strip() == f"Pots to water: {expected}"


def test_starter_has_a_loud_mistake_and_then_a_quiet_one():
    code = STARTER.read_text(encoding="utf-8")
    loud = run(code)
    assert loud.returncode == 1
    assert "Did you mean: 'broken_pots'?" in loud.stderr
    quiet = run(code.replace("broken_pot ", "broken_pots "))
    assert quiet.returncode == 0
    assert quiet.stdout.strip() == "Pots to water: 70"
