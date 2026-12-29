"""Tests for the S03-L01 solution: run the notice with different numbers of visitors."""

import subprocess
import sys
from pathlib import Path

import pytest

SOURCE = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")

QUIET = ["Riverside Museum", "Open until 17:00", "Thank you for visiting"]
BUSY = QUIET[:2] + ["The gallery is full", "Please wait at the desk"] + QUIET[2:]


def notice(visitors: int) -> list[str]:
    assert SOURCE.count("visitors = 80\n") == 1
    code = SOURCE.replace("visitors = 80\n", f"visitors = {visitors}\n")
    result = subprocess.run(
        [sys.executable, "-X", "utf8", "-c", code],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return result.stdout.splitlines()


@pytest.mark.parametrize(
    ("visitors", "expected"),
    [(80, QUIET), (0, QUIET), (100, QUIET), (101, BUSY), (130, BUSY)],
)
def test_notice(visitors, expected):
    assert notice(visitors) == expected


def test_has_a_comment():
    assert any(line.startswith("# ") for line in SOURCE.splitlines())
