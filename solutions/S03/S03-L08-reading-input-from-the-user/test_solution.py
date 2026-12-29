"""Tests for the S03-L08 solution: the program is run with different answers."""

import subprocess
import sys
from pathlib import Path

import pytest

PROMPTS = "Wall width in meters? Wall height in meters? How many coats? "


def run(*answers):
    return subprocess.run(
        [sys.executable, "-X", "utf8", str(Path(__file__).with_name("solution.py"))],
        input="\n".join(answers) + "\n",
        capture_output=True,
        text=True,
        encoding="utf-8",
    )


@pytest.mark.parametrize(
    ("answers", "area", "liters"),
    [
        (("4.2", "2.5", "2"), "21.0", "2.10"),
        (("10", "3", "1"), "30.0", "3.00"),
        ((" 5 ", "2.4", "3"), "36.0", "3.60"),
        (("4", "2", "0"), "0.0", "0.00"),
    ],
)
def test_paint(answers, area, liters):
    result = run(*answers)
    assert result.returncode == 0, result.stderr
    expected = f"{PROMPTS}Area to paint: {area} square meters\nPaint needed: {liters} liters\n"
    assert result.stdout == expected


@pytest.mark.parametrize("answers", [("wide", "2", "1"), ("4,2", "2", "1"), ("4", "2", "1.5")])
def test_unsuitable_answers_stop_the_program(answers):
    result = run(*answers)
    assert result.returncode != 0
    assert "ValueError" in result.stderr
    assert "Paint needed" not in result.stdout
