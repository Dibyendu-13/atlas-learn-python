"""Tests for the S03-L06 solution: the program is run with different starting values."""

import subprocess
import sys
from pathlib import Path

import pytest

SOURCE = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")


def run_with(parcels, parcel_kg, van_kg):
    source = SOURCE
    for old, new in [("14", parcels), ("2.9", parcel_kg), ("1480", van_kg)]:
        assert source.count(f'_text = "{old}"') == 1
        source = source.replace(f'_text = "{old}"', f'_text = "{new}"')
    return subprocess.run(
        [sys.executable, "-X", "utf8", "-c", source],
        capture_output=True,
        text=True,
        encoding="utf-8",
    )


@pytest.mark.parametrize(
    ("values", "expected"),
    [
        (("14", "2.9", "1480"), ["1520.6", "1520", "1521"]),
        (("2", "0.25", "1000"), ["1000.5", "1000", "1000"]),
        (("0", "2.9", "1480.75"), ["1480.75", "1480", "1481"]),
        ((" 3 ", "10", "900"), ["930.0", "930", "930"]),
    ],
)
def test_weights(values, expected):
    result = run_with(*values)
    assert result.returncode == 0, result.stderr
    labels = ["Loaded weight in kg: ", "Full kilograms: ", "Nearest kilogram: "]
    lines = [label + value for label, value in zip(labels, expected, strict=True)]
    assert result.stdout.splitlines() == lines


def test_a_fraction_of_a_parcel_is_refused():
    result = run_with("14.7", "2.9", "1480")
    assert result.returncode != 0
    assert "ValueError" in result.stderr
