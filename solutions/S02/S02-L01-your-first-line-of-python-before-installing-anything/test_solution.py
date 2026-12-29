"""Tests for the S02-L01 solution."""

import subprocess
import sys
from pathlib import Path

FOLDER = Path(__file__).parent


def lines_from(code: str) -> list[str]:
    result = subprocess.run(
        [sys.executable, "-X", "utf8", "-c", code], capture_output=True, text=True, check=True
    )
    return result.stdout.splitlines()


SOLUTION = (FOLDER / "solution.py").read_text(encoding="utf-8")


def test_board_matches_the_exercise():
    assert lines_from(SOLUTION) == [
        "COACH TO LAKESIDE",
        "Minutes until departure: 23",
        "Seats left: 13",
        "Have a good trip",
    ]


def test_python_calculates_the_waiting_time():
    assert lines_from(SOLUTION.replace("27", "10"))[1] == "Minutes until departure: 40"


def test_python_calculates_the_seats():
    assert lines_from(SOLUTION.replace("39", "52"))[2] == "Seats left: 0"
