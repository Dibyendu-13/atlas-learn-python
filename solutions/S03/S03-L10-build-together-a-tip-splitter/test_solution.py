"""Tests for the S03-L10 solution: the program is run with different answers."""

import subprocess
import sys
from decimal import Decimal
from pathlib import Path

import pytest

PROMPTS = "Bill total: Tip in percent: Number of people: "


def run(*answers):
    return subprocess.run(
        [sys.executable, "-X", "utf8", str(Path(__file__).with_name("solution.py"))],
        input="\n".join(answers) + "\n",
        capture_output=True,
        text=True,
        encoding="utf-8",
    )


@pytest.mark.parametrize(
    ("answers", "tip", "total", "share", "last"),
    [
        (("84.60", "15", "4"), "12.69", "97.29", "24.32", "24.33"),
        (("50", "10", "2"), "5.00", "55.00", "27.50", "27.50"),
        (("100", "0", "3"), "0.00", "100.00", "33.33", "33.34"),
        (("20", "0", "3"), "0.00", "20.00", "6.67", "6.66"),
        (("80", "12.5", "1"), "10.00", "90.00", "90.00", "90.00"),
    ],
)
def test_split(answers, tip, total, share, last):
    result = run(*answers)
    assert result.returncode == 0, result.stderr
    assert result.stdout == (
        f"{PROMPTS}\nTip: {tip}\nTotal: {total}\nEach person: {share}\nLast person: {last}\n"
    )


@pytest.mark.parametrize("people", range(1, 13))
def test_the_group_collects_exactly_the_total(people):
    lines = run("123.45", "18", str(people)).stdout.splitlines()[2:]
    total, share, last = (Decimal(line.split(": ")[1]) for line in lines)
    assert share * (people - 1) + last == total


@pytest.mark.parametrize(
    ("answers", "error"),
    [
        (("84,60", "15", "4"), "ValueError"),
        (("84.60", "15", "four"), "ValueError"),
        (("84.60", "15", "0"), "ZeroDivisionError"),
    ],
)
def test_unusable_answers_still_stop_the_program(answers, error):
    result = run(*answers)
    assert result.returncode != 0
    assert error in result.stderr
