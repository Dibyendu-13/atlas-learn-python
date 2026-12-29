"""Tests for the S03-L02 solution: the swap must work for any two people."""

import subprocess
import sys
from pathlib import Path

import pytest

SOURCE = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")


def swap(left: str, right: str) -> str:
    assert SOURCE.count('"Bruno"') == 1 and SOURCE.count('"Hana"') == 1
    code = SOURCE.replace('"Bruno"', repr(left)).replace('"Hana"', repr(right))
    result = subprocess.run(
        [sys.executable, "-X", "utf8", "-c", code],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return result.stdout


@pytest.mark.parametrize(
    ("left", "right"),
    [("Bruno", "Hana"), ("Zoë", "Li Wei"), ("Sam", "Sam"), ("", "Hana")],
)
def test_swaps_any_two_people(left, right):
    assert swap(left, right) == f"{right} {left}\n"
