import copy
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))

import bootcamp  # noqa: E402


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
    assert len(bootcamp.scaffold(course, lecture, workspace)) == 10
    assert bootcamp.scaffold(course, lecture, workspace) == []
    assert any("TODO" in p for p in bootcamp.check_lecture(lecture, workspace))


def finish(lecture, root):
    """Fill a scaffolded lecture with the minimum content that should pass."""
    files = bootcamp.lecture_files(lecture, root)
    for name, path in files.items():
        path.write_text(path.read_text(encoding="utf-8").replace("TODO", "done"), encoding="utf-8")
        if name == "script.md":
            words = "word " * (lecture["minutes"] * bootcamp.PACE[lecture["kind"]] - 80)
            text = path.read_text(encoding="utf-8")
            path.write_text(text.replace("### Hook\n", f"### Hook\n\n{words}\n"), encoding="utf-8")
    option = "{text: a, why: b}, {text: c, why: d}, {text: e, correct: true, why: f}"
    question = f"  - {{prompt: q, options: [{option}]}}\n"
    files["quiz.yaml"].write_text("questions:\n" + question * 3, encoding="utf-8")
    files["main.py"].write_text('print("hello")\n', encoding="utf-8")
    files["expected_output.txt"].write_text("hello\n", encoding="utf-8")
    files["test_solution.py"].write_text("def test_ok():\n    assert True\n", encoding="utf-8")
    return files


def test_finished_lecture_passes_then_wrong_output_fails(course, workspace):
    lecture = bootcamp.find_lecture(course, "S03-L01")
    bootcamp.scaffold(course, lecture, workspace)
    files = finish(lecture, workspace)
    assert bootcamp.check_lecture(lecture, workspace) == []
    files["expected_output.txt"].write_text("goodbye\n", encoding="utf-8")
    assert bootcamp.check_lecture(lecture, workspace) == [
        "main.py output differs from expected_output.txt"
    ]


def test_narration_count_ignores_cues_and_code():
    script = "## Narration\n### Hook\nHello there\n> CODE: run\n```python\nx = 1\n```\n## Next\nno"
    assert bootcamp.narration_words(script) == 2
