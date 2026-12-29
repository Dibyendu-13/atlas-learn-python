"""Tests for the S02-L05 solution: follow the hunt and compare the words."""

import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).parent
EXERCISE = HERE.parents[2] / "exercises" / "S02" / HERE.name
ROUTE = ["", "harbor", "market", "market/spice-stall"]


def run(file: str, folder: Path) -> subprocess.CompletedProcess:
    return subprocess.run(
        [sys.executable, "-X", "utf8", file], cwd=folder, capture_output=True, text=True
    )


def test_solution_has_the_words_in_the_order_of_the_route():
    words = []
    for number, step in enumerate(ROUTE, 1):
        first_line = run("clue.py", EXERCISE / "hunt" / step).stdout.splitlines()[0]
        label, word = first_line.split(": ")
        assert label == f"Word {number}"
        words.append(word)
    assert run("solution.py", HERE).stdout.strip() == " ".join(words)


def test_starter_leads_to_the_hunt():
    assert "folder called hunt" in run("starter.py", EXERCISE).stdout


def test_paths_in_the_stretch():
    harbor = EXERCISE / "hunt" / "harbor"
    stall = EXERCISE / "hunt" / "market" / "spice-stall"
    assert (stall / "../../harbor").resolve() == harbor.resolve()
    assert "Word 3" in run("../market/clue.py", harbor).stdout
    failed = run("harbor/clue.py", harbor)
    assert failed.returncode == 2
    assert "No such file or directory" in failed.stderr
