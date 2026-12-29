import copy
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))

import bootcamp  # noqa: E402
import render  # noqa: E402
import visuals  # noqa: E402


@pytest.fixture
def course():
    return copy.deepcopy(bootcamp.load_course())


@pytest.fixture
def workspace(tmp_path):
    target = tmp_path / "templates" / "lecture"
    target.mkdir(parents=True)
    for source in (ROOT / "templates" / "lecture").iterdir():
        (target / source.name).write_text(source.read_text(encoding="utf-8"), encoding="utf-8")
    return tmp_path


def test_real_curriculum_is_valid(course):
    assert bootcamp.validate_course(course) == []


def test_prerequisite_taught_later_is_reported(course):
    course.lectures[0]["requires"] = ["S81-L01"]
    assert any("S01-L01 requires S81-L01" in p for p in bootcamp.validate_course(course))


def test_missing_brief_topic_is_reported(course):
    course.sections[0]["covers"] = []
    assert "brief topic 1.1 is not covered" in bootcamp.validate_course(course)


def test_overlong_lecture_is_reported(course):
    course.lectures[0]["minutes"] = 21
    assert any("S01-L01 is 21 minutes" in p for p in bootcamp.validate_course(course))


def test_scaffold_never_overwrites_and_is_not_yet_complete(course, workspace):
    lecture = bootcamp.find_lecture(course, "S03-L01")
    assert len(bootcamp.scaffold(course, lecture, workspace)) == 11
    assert bootcamp.scaffold(course, lecture, workspace) == []
    assert any("TODO" in p for p in bootcamp.check_lecture(lecture, workspace))


def test_lesson_code_is_run_and_compared():
    good = "```python\nprint(2 + 2)\n```\n```output\n4\n```\n"
    assert bootcamp.check_code_blocks(good, "x.md") == []
    assert "really prints" in bootcamp.check_code_blocks(good.replace("4\n", "5\n"), "x.md")[0]
    session = "```pycon\n>>> 1 + 1\n3\n```\n"
    assert "interactive example is wrong" in bootcamp.check_code_blocks(session, "x.md")[0]


def test_trace_records_each_line_and_the_error():
    steps = visuals.record_trace("a = 1\nprint(a)\na / 0\n", [])
    assert [step["line"] for step in steps] == [1, 2, 3, 0]
    assert steps[-1]["note"].startswith("ZeroDivisionError")
    assert steps[2]["output"] == "1\n"


def test_quiz_must_have_one_correct_option_and_varied_positions(tmp_path):
    path = tmp_path / "quiz.yaml"
    option = "{text: a, why: b}, {text: c, why: d}, {text: e, correct: true, why: f}"
    path.write_text("questions:\n" + f"  - {{prompt: q, options: [{option}]}}\n" * 3, "utf-8")
    assert bootcamp.check_quiz(path) == [
        "quiz.yaml always has the correct answer in the same position"
    ]


def test_finished_section_passes(course):
    section = bootcamp.find_section(course, "S01")
    bootcamp.render_section(course, section)
    assert bootcamp.check_section(section) == []


def test_links_between_lessons_lead_to_site_pages():
    source, site = ROOT / "modules" / "S02" / "S02-L02-x.md", ROOT / "site" / "S02"
    link = '<a href="S02-L03-y.md">'
    assert render.rebase_links(link, source, site) == '<a href="S02-L03.html">'
    outside = '<a href="https://python.org/">'
    assert render.rebase_links(outside, source, site) == outside


def test_wrong_program_output_is_reported(course):
    lecture = bootcamp.find_lecture(course, "S01-L02")
    files = bootcamp.lecture_files(lecture)
    lesson = files["notes.md"].read_text(encoding="utf-8").replace("\n36\n", "\n37\n", 1)
    assert bootcamp.check_code_blocks(lesson, "notes.md")


def test_quiz_explanations_stay_hidden_until_answered():
    quiz = {"questions": [{"prompt": "q", "options": [{"text": "a", "why": "secret"}]}]}
    assert '<span class="why" hidden>' in render.quiz_html(quiz, "x")
    assert "[hidden] { display: none !important; }" in render.SITE_CSS


def test_memory_diagram_rejects_values_that_would_overflow():
    state = {"names": {"a": "x"}, "objects": {"x": ["str", "y" * 27]}}
    with pytest.raises(ValueError, match="over 26 characters"):
        visuals.memory({"title": "t", "alt": "a", "states": [state]})
