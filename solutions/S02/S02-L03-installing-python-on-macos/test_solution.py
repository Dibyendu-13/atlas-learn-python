"""Tests for the S02-L03 solution."""

import runpy
import sys
from pathlib import Path

SOLUTION = str(Path(__file__).with_name("solution.py"))


def card(capsys) -> list[str]:
    runpy.run_path(SOLUTION)
    return capsys.readouterr().out.splitlines()


def test_card_on_a_supported_version(capsys, monkeypatch):
    monkeypatch.setattr(sys, "version_info", (3, 15, 3, "final", 0))
    lines = card(capsys)
    assert lines[0] == "MY SETUP CARD"
    assert lines[1].endswith(": python3")
    assert lines[2] == "New enough for this course: True"


def test_card_accepts_the_oldest_supported_version(capsys, monkeypatch):
    monkeypatch.setattr(sys, "version_info", (3, 14, 0, "final", 0))
    assert card(capsys)[2].endswith("True")


def test_card_rejects_an_older_version(capsys, monkeypatch):
    monkeypatch.setattr(sys, "version_info", (3, 9, 6, "final", 0))
    assert card(capsys)[2].endswith("False")


def test_version_trap(capsys):
    lines = card(capsys)
    assert lines[3].endswith("False")
    assert lines[4].endswith("True")
