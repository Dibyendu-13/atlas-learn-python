"""Tests for the S03-L04 solution: run the rain report with several sets of readings."""

import subprocess
import sys
from pathlib import Path

import pytest

SOURCE = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")


def report(north: float, lake: float, gate: float) -> list[str]:
    code = SOURCE
    for name, value in (("north_mm", north), ("lake_mm", lake), ("gate_mm", gate)):
        assert code.count(f"{name} = 0.44\n") == 1
        code = code.replace(f"{name} = 0.44\n", f"{name} = {value}\n")
    result = subprocess.run(
        [sys.executable, "-X", "utf8", "-c", code],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    lines = result.stdout.splitlines()
    assert lines[:2] == ["Gauges: 3", "Park area: 1250000"]
    return [line.split(": ")[1] for line in lines[2:]]


@pytest.mark.parametrize(
    ("readings", "expected"),
    [
        ((0.44, 0.44, 0.44), ["1.32", "1.3", "0.4", "1.2000000000000002"]),
        ((0.1, 0.1, 0.1), ["0.30000000000000004", "0.3", "0.1", "0.30000000000000004"]),
        ((0.5, 0.25, 0.25), ["1.0", "1.0", "0.3", "0.8999999999999999"]),
        ((0.0, 0.0, 0.0), ["0.0", "0.0", "0.0", "0.0"]),
    ],
)
def test_report(readings, expected):
    assert report(*readings) == expected
