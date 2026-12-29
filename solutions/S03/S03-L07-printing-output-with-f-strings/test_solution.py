"""Tests for the S03-L07 solution: the bill is printed for different readings."""

import subprocess
import sys
from pathlib import Path

SOURCE = Path(__file__).with_name("solution.py").read_text(encoding="utf-8")


def bill(**changes):
    lines = SOURCE.splitlines()
    for name, value in changes.items():
        positions = [i for i, line in enumerate(lines) if line.startswith(f"{name} = ")]
        assert len(positions) == 1, f"expected one line that sets {name}"
        lines[positions[0]] = f"{name} = {value!r}"
    result = subprocess.run(
        [sys.executable, "-X", "utf8", "-c", "\n".join(lines)],
        capture_output=True,
        text=True,
        encoding="utf-8",
    )
    assert result.returncode == 0, result.stderr
    return result.stdout.splitlines()


def test_the_bill_in_the_exercise():
    assert bill() == [
        "Electricity bill for Amara Osei",
        "Used: 1,238 kWh at 0.2874 per kWh",
        "Energy: 355.80",
        "Standing charge: 9.50",
        "Total: 365.30",
        "Average per day: 12.18",
    ]


def test_every_line_follows_the_values():
    lines = bill(customer="Jonas", current_reading=17212, price_per_kwh=0.5, days=31)
    assert lines == [
        "Electricity bill for Jonas",
        "Used: 100 kWh at 0.5 per kWh",
        "Energy: 50.00",
        "Standing charge: 9.50",
        "Total: 59.50",
        "Average per day: 1.92",
    ]


def test_nothing_used_still_costs_the_standing_charge():
    lines = bill(current_reading=17112)
    assert lines[2] == "Energy: 0.00"
    assert lines[4] == "Total: 9.50"


def test_amounts_are_not_rounded_before_they_are_added():
    lines = bill(current_reading=17113, price_per_kwh=1.254, standing_charge=2.254)
    assert lines[2:5] == ["Energy: 1.25", "Standing charge: 2.25", "Total: 3.51"]
