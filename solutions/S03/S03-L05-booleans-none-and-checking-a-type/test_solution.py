"""Tests for the S03-L05 solution: every fact has the right value and the right type."""

import runpy
from pathlib import Path

import pytest

SOLUTION = Path(__file__).with_name("solution.py")

EXPECTED = """\
Ines Duarte <class 'str'>
0 <class 'int'>
38.5 <class 'float'>
False <class 'bool'>
 <class 'str'>
None <class 'NoneType'>
Kofi <class 'str'>
"""


def test_output(capsys):
    runpy.run_path(str(SOLUTION))
    assert capsys.readouterr().out == EXPECTED


@pytest.mark.parametrize(
    ("name", "value"),
    [
        ("name", "Ines Duarte"),
        ("hikes_completed", 0),
        ("boot_size", 38.5),
        ("has_paid", False),
        ("medical_notes", ""),
        ("guide", "Kofi"),
    ],
)
def test_value_and_type(name, value):
    actual = runpy.run_path(str(SOLUTION))[name]
    assert actual == value
    assert type(actual) is type(value)  # 0 == False, so the type must be compared too
