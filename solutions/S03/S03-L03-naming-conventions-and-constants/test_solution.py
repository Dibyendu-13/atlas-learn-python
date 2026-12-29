"""Tests for the S03-L03 solution: same output, better names, one line to edit per rule."""

import re
import subprocess
import sys
from pathlib import Path

import pytest

FOLDER = Path(__file__).parent
SOURCE = (FOLDER / "solution.py").read_text(encoding="utf-8")


def run(code: str) -> list[str]:
    result = subprocess.run(
        [sys.executable, "-X", "utf8", "-c", code],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return result.stdout.splitlines()


@pytest.mark.parametrize(
    ("old", "new", "expected"),
    [
        ("", "", ["159", "318"]),
        ("ROLLS_PER_BOX = 12", "ROLLS_PER_BOX = 10", ["131", "262"]),
        ("PRICE_PER_ROLL = 2", "PRICE_PER_ROLL = 3", ["159", "477"]),
        ("boxes_filled = 14", "boxes_filled = 1", ["3", "6"]),
    ],
)
def test_one_edit_changes_every_use(old, new, expected):
    assert not old or SOURCE.count(old) == 1
    assert run(SOURCE.replace(old, new) if old else SOURCE) == expected


def test_names_follow_pep_8():
    names = re.findall(r"^(\w+) = ", SOURCE, re.MULTILINE)
    assert len(names) == 6
    assert all(re.fullmatch(r"[a-z]+(_[a-z]+)+|[A-Z]+(_[A-Z]+)+", name) for name in names)


def test_no_bare_numbers_in_calculations():
    for line in SOURCE.splitlines():
        if not re.fullmatch(r"\w+ = \d+", line):
            assert not re.search(r"\d", line), line
