"""Tests for the S03 coding assessment. They run solution.py from this folder."""

import subprocess
import sys
from pathlib import Path

import pytest

PROMPTS = (
    "Destination: Travelers: Nights: Ticket per person: Room per night: Food per person per day: "
)


def run(*answers):
    return subprocess.run(
        [sys.executable, "-X", "utf8", str(Path(__file__).with_name("solution.py"))],
        input="\n".join(answers) + "\n",
        capture_output=True,
        text=True,
        encoding="utf-8",
    )


@pytest.mark.parametrize(
    ("answers", "days", "amounts"),
    [
        (
            ("Lisbon", "3", "4", "125.50", "96", "32.50"),
            5,
            ("376.50", "384.00", "487.50", "1,248.00", "416.00"),
        ),
        (("Kyoto", "1", "0", "40", "80", "25"), 1, ("40.00", "0.00", "25.00", "65.00", "65.00")),
        (
            ("Cusco", "7", "2", "10", "50", "10"),
            3,
            ("70.00", "100.00", "210.00", "380.00", "54.29"),
        ),
        (
            ("São Paulo", "12", "14", "980.25", "1500", "45"),
            15,
            ("11,763.00", "21,000.00", "8,100.00", "40,863.00", "3,405.25"),
        ),
    ],
)
def test_summary(answers, days, amounts):
    result = run(*answers)
    assert result.returncode == 0, result.stderr
    assert result.stdout.startswith(PROMPTS)
    tickets, room, food, total, per_person = amounts
    assert result.stdout.removeprefix(PROMPTS).splitlines() == [
        "",
        f"Trip to {answers[0]}",
        f"Travelers: {answers[1]}",
        f"Days: {days}",
        f"Tickets: {tickets}",
        f"Room: {room}",
        f"Food: {food}",
        f"Total: {total}",
        f"Per person: {per_person}",
    ]


def test_travelers_are_counted_in_whole_numbers():
    result = run("Lisbon", "2.5", "4", "100", "90", "30")
    assert result.returncode != 0
    assert "ValueError" in result.stderr
