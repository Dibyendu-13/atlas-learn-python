"""Tests for the S03 debugging assessment. They run solution.py from this folder."""

import subprocess
import sys
from pathlib import Path

import pytest

PROMPTS = "Customer: Number of plants: Price per plant: "


def run(*answers):
    return subprocess.run(
        [sys.executable, "-X", "utf8", str(Path(__file__).with_name("solution.py"))],
        input="\n".join(answers) + "\n",
        capture_output=True,
        text=True,
        encoding="utf-8",
    )


@pytest.mark.parametrize(
    ("answers", "subtotal", "discount", "total"),
    [
        (("Noor", "3", "12.50"), "37.50", "3.75", "38.25"),
        (("Tomas", "1", "20"), "20.00", "2.00", "22.50"),
        (("Yuki", "0", "8"), "0.00", "0.00", "4.50"),
        (("José Núñez", "200", "9.99"), "1998.00", "199.80", "1802.70"),
    ],
)
def test_receipt(answers, subtotal, discount, total):
    result = run(*answers)
    assert result.returncode == 0, result.stderr
    assert result.stdout.startswith(PROMPTS)
    assert result.stdout.removeprefix(PROMPTS).splitlines() == [
        "",
        f"Receipt for {answers[0]}",
        f"Subtotal: {subtotal}",
        f"Discount: {discount}",
        "Delivery: 4.50",
        f"Total: {total}",
    ]


@pytest.mark.parametrize("answers", [("Noor", "three", "12.50"), ("Noor", "3", "12,50")])
def test_unusable_answers_print_no_receipt(answers):
    result = run(*answers)
    assert result.returncode != 0
    assert "ValueError" in result.stderr
    assert "Receipt" not in result.stdout
