"""Measure every finished lecture against the 20 criteria in PEDAGOGICAL_STANDARD.md.

    uv run tools/content_audit.py          show the table and the problems
    uv run tools/content_audit.py --write  also update the table in CONTENT_QUALITY_STANDARD.md

It counts what a program can count. Accuracy, originality and prerequisites need a reader, so
they are never reported as passed here.
"""

import re
import sys
from pathlib import Path

import bootcamp

DEBUGGING = re.compile(r"\b(fix|repair|wrong|mistake|bug|error|loses|breaks)", re.I)
READING_SPEED = 180  # words a minute, for adults reading unfamiliar technical text


def section(text: str, title: str) -> str:
    match = re.search(rf"^## {re.escape(title)}\n(.*?)(?=^## |\Z)", text, re.S | re.M)
    return match[1] if match else ""


def grade_level(text: str) -> float:
    """Flesch-Kincaid grade: the US school year that can read the text comfortably."""
    text = re.sub(
        r"```.*?```|`[^`]*`|\|.*\||<[^>]+>|\[([^\]]*)\]\([^)]*\)", r"\1", text, flags=re.S
    )
    sentences = [s for s in re.split(r"[.!?:]\s|\n\n", text) if len(s.split()) > 2]
    words = re.findall(r"[A-Za-z']+", " ".join(sentences))
    syllables = sum(max(1, len(re.findall(r"[aeiouy]+", w.lower().rstrip("e")))) for w in words)
    return 0.39 * len(words) / len(sentences) + 11.8 * syllables / len(words) - 15.59


def measure(lecture: dict) -> dict:
    files = bootcamp.lecture_files(lecture)
    lesson = files["notes.md"].read_text(encoding="utf-8")
    exercise = files["exercise.md"].read_text(encoding="utf-8")
    solution = files["solution.md"].read_text(encoding="utf-8")
    quiz = bootcamp.load_yaml(files["quiz.yaml"])["questions"]
    blocks = list(bootcamp.BLOCK.finditer(lesson))
    words = bootcamp.words_in(lesson)
    return {
        "id": lecture["id"],
        "outcome": bool(lecture["outcome"]),
        "minutes to read": round(words / READING_SPEED),
        "grade": round(grade_level(lesson), 1),
        "programs": len(blocks),
        "outputs proved": sum(block["output"] is not None for block in blocks),
        "visuals": len(bootcamp.visuals.load_visuals(files["visuals.yaml"])),
        "mistakes": len(re.findall(r"^\*\*.+?\*\*", section(lesson, "Common mistakes"), re.M)),
        "hints": exercise.count("<details>"),
        "debugging": bool(DEBUGGING.search(exercise)),
        "auto-graded": (files["exercise.md"].parent / "checks.yaml").exists(),
        "solution words": bootcamp.words_in(solution),
        "questions": len(quiz),
        "industry": bool(section(lesson, "In industry").strip()),
        "sources": section(lesson, "Sources").count("](https://"),
        "calls itself a lecture": len(re.findall(r"\blectures?\b", lesson + exercise, re.I)),
    }


def problems_in(row: dict) -> list[str]:
    tests = [
        (row["outcome"], "no learning outcome"),
        (row["minutes to read"] <= 12, "takes more than 12 minutes to read"),
        (row["grade"] <= 9, f"reads at grade {row['grade']}; aim for 9 or lower"),
        (row["visuals"] >= 1, "no visual"),
        (row["mistakes"] >= 2, "fewer than 2 common mistakes"),
        (row["hints"] >= 2, "fewer than 2 hints"),
        (row["debugging"], "the exercise has no debugging"),
        (row["questions"] >= 3, "fewer than 3 questions"),
        (row["industry"], "no practical application"),
        (row["sources"] >= 1, "no link to documentation"),
        (not row["calls itself a lecture"], "says 'lecture'; learners see 'lesson'"),
    ]
    return [message for good, message in tests if not good]


def main() -> int:
    course = bootcamp.load_course()
    finished = [x for x in course.lectures if course.status.get(x["id"]) == "complete"]
    rows = [measure(lecture) for lecture in finished]
    show = {True: "yes", False: "no"}
    names = list(rows[0])
    table = ["| " + " | ".join(names) + " |", "|" + "---|" * len(names)]
    for row in rows:
        cells = [show[value] if isinstance(value, bool) else str(value) for value in row.values()]
        table.append("| " + " | ".join(cells) + " |")
    notes = [f"- {row['id']}: {'; '.join(found)}" for row in rows if (found := problems_in(row))]
    summary = f"{len(rows)} lectures measured, {len(notes)} with something to improve."
    result = "\n".join([*table, "", summary, "", *notes])
    print(result)
    if "--write" in sys.argv:
        path = Path(bootcamp.ROOT) / "CONTENT_QUALITY_STANDARD.md"
        text = path.read_text(encoding="utf-8")
        path.write_text(bootcamp.replace_block(text, "CONTENT AUDIT", result), encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
