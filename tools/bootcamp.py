"""Course production tool: validate the curriculum, build docs, scaffold and check lectures.

Usage (from the repository root):
    uv run tools/bootcamp.py validate
    uv run tools/bootcamp.py build
    uv run tools/bootcamp.py new S01-L01
    uv run tools/bootcamp.py check S01-L01
"""

import argparse
import re
import subprocess
import sys
from collections import Counter
from dataclasses import dataclass
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
KINDS = {"concept", "live-coding", "project", "challenge"}
STATUSES = ["planned", "drafted", "validated", "human_reviewed", "recorded", "published"]
# Spoken words per minute of finished video. Coding lectures include typing and pauses.
PACE = {"concept": 130, "live-coding": 100, "project": 90, "challenge": 95}
PACE_TOLERANCE = 0.25
# Number of topics in each phase of the original brief. Every topic must be covered.
BRIEF_TOPICS = {1: 15, 2: 18, 3: 19, 4: 18, 5: 12, 6: 12, 7: 19, 8: 14, 9: 18, 10: 15, 11: 8}
MINUTES_ALLOWED = range(2, 21)
HOURS_ALLOWED = (70, 100)
MINIMUM_PROJECTS = {"mini": 25, "intermediate": 10, "capstone": 5}
MINIMUM_CHALLENGES = 75
UNFINISHED = "TODO"


@dataclass
class Course:
    phases: list[dict]
    projects: list[dict]
    challenges: list[dict]
    status: dict[str, str]

    @property
    def sections(self) -> list[dict]:
        return [section for phase in self.phases for section in phase["sections"]]

    @property
    def lectures(self) -> list[dict]:
        return [lecture for section in self.sections for lecture in section["lectures"]]


def load_yaml(path: Path):
    return yaml.safe_load(path.read_text(encoding="utf-8"))


def load_course(root: Path = ROOT) -> Course:
    data = root / "curriculum" / "data"
    return Course(
        phases=[load_yaml(path) for path in sorted(data.glob("[0-9][0-9]-*.yaml"))],
        projects=load_yaml(data / "projects.yaml"),
        challenges=load_yaml(data / "challenges.yaml"),
        status=load_yaml(data / "status.yaml") or {},
    )


def minutes_in(section: dict) -> int:
    return sum(lecture["minutes"] for lecture in section["lectures"])


def hours(minutes: int) -> str:
    return f"{minutes // 60}h {minutes % 60:02}m"


def validate_course(course: Course) -> list[str]:
    """Return every problem found; an empty list means the curriculum is sound."""
    problems: list[str] = []
    ids = [item["id"] for item in course.sections + course.lectures]
    problems += [f"duplicate id {i}" for i, count in Counter(ids).items() if count > 1]
    titles = Counter(lecture["title"] for lecture in course.lectures)
    problems += [f"duplicate title {t!r}" for t, count in titles.items() if count > 1]

    finished: set[str] = set()
    for section in course.sections:
        for need in section["requires"]:
            if need not in finished:
                problems.append(f"{section['id']} requires {need}, which is not taught earlier")
        for lecture in section["lectures"]:
            if not lecture["id"].startswith(section["id"] + "-L"):
                problems.append(f"{lecture['id']} is in the wrong section")
            if lecture["kind"] not in KINDS:
                problems.append(f"{lecture['id']} has unknown kind {lecture['kind']}")
            if lecture["minutes"] not in MINUTES_ALLOWED:
                problems.append(f"{lecture['id']} is {lecture['minutes']} minutes; allowed 2-20")
            for need in lecture["requires"]:
                if need not in finished:
                    problems.append(f"{lecture['id']} requires {need}, which is not taught earlier")
            finished.add(lecture["id"])
        finished.add(section["id"])

    covered = {topic for section in course.sections for topic in section["covers"]}
    expected = {f"{p}.{n}" for p, count in BRIEF_TOPICS.items() for n in range(1, count + 1)}
    problems += [f"brief topic {topic} is not covered" for topic in sorted(expected - covered)]
    problems += [f"unknown brief topic {topic}" for topic in sorted(covered - expected)]

    total = sum(lecture["minutes"] for lecture in course.lectures) / 60
    if not HOURS_ALLOWED[0] <= total <= HOURS_ALLOWED[1]:
        problems.append(f"total is {total:.1f} hours; allowed {HOURS_ALLOWED}")

    project_ids = {project["id"] for project in course.projects}
    for project in course.projects:
        if not project_lectures(course, project["id"]):
            problems.append(f"project {project['id']} has no lecture")
        if project["grows_into"] and project["grows_into"] not in project_ids:
            problems.append(f"project {project['id']} grows into an unknown project")
    tiers = Counter(project["tier"] for project in course.projects)
    for tier, minimum in MINIMUM_PROJECTS.items():
        if tiers[tier] < minimum:
            problems.append(f"only {tiers[tier]} {tier} projects; need {minimum}")

    if len(course.challenges) < MINIMUM_CHALLENGES:
        problems.append(f"only {len(course.challenges)} challenges; need {MINIMUM_CHALLENGES}")
    home = {challenge["id"]: challenge["section"] for challenge in course.challenges}
    for lecture in course.lectures:
        for challenge_id in re.findall(r"\bCH\d+\b", lecture["outcome"]):
            if home.get(challenge_id) != lecture["id"][:3]:
                problems.append(f"{lecture['id']} mentions {challenge_id} from another section")

    lecture_ids = {lecture["id"] for lecture in course.lectures}
    for lecture_id, status in course.status.items():
        if lecture_id not in lecture_ids or status not in STATUSES:
            problems.append(f"bad status entry {lecture_id}: {status}")
    return problems


def project_lectures(course: Course, project_id: str) -> list[dict]:
    return [x for x in course.lectures if x["title"].split()[0] == project_id]


def slugify(title: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", title.lower().replace("'", "")).strip("-")[:60].strip("-")


# --- Generated documents -------------------------------------------------------------------


def phase_name(phase: dict) -> str:
    return phase["title"] if phase["id"] == "C" else f"Phase {phase['id']}: {phase['title']}"


def phase_file(phase: dict) -> str:
    return f"{phase['order']:02}-{slugify(phase['title'])}.md"


def cell(text: str) -> str:
    return text.replace("|", "\\|")


def phase_table(course: Course) -> str:
    rows = ["| Phase | Sections | Lectures | Video |", "|---|---|---:|---:|"]
    for phase in course.phases:
        sections = phase["sections"]
        count = sum(len(section["lectures"]) for section in sections)
        minutes = sum(map(minutes_in, sections))
        link = f"[{phase_name(phase)}](curriculum/{phase_file(phase)})"
        rows.append(
            f"| {link} | {sections[0]['id']}–{sections[-1]['id']} | {count} | {hours(minutes)} |"
        )
    total = sum(lecture["minutes"] for lecture in course.lectures)
    rows.append(
        f"| **Total** | **{len(course.sections)}** | **{len(course.lectures)}** "
        f"| **{hours(total)}** |"
    )
    return "\n".join(rows)


def volume_table(course: Course) -> str:
    rows = ["| Lecture type | Lectures | Video | Narration words |", "|---|---:|---:|---:|"]
    total_words = 0
    for kind, pace in PACE.items():
        chosen = [lecture for lecture in course.lectures if lecture["kind"] == kind]
        minutes = sum(lecture["minutes"] for lecture in chosen)
        total_words += minutes * pace
        rows.append(f"| {kind} | {len(chosen)} | {hours(minutes)} | {minutes * pace:,} |")
    total = sum(lecture["minutes"] for lecture in course.lectures)
    rows.append(
        f"| **Total** | **{len(course.lectures)}** | **{hours(total)}** | **{total_words:,}** |"
    )
    return "\n".join(rows)


def project_table(course: Course) -> str:
    rows = ["| ID | Project | Tier | Taught in | Grows into |", "|---|---|---|---|---|"]
    for project in course.projects:
        lectures = project_lectures(course, project["id"])
        place = f"{lectures[0]['id'][:3]} ({len(lectures)} lecture{'s' * (len(lectures) > 1)})"
        rows.append(
            f"| {project['id']} | {project['title']} | {project['tier']} | {place} "
            f"| {project['grows_into'] or ''} |"
        )
    return "\n".join(rows)


def progress_table(course: Course) -> str:
    rows = [
        "| Section | Title | Lectures | " + " | ".join(STATUSES) + " |",
        "|---|---|---:|" + "---:|" * len(STATUSES),
    ]
    for section in course.sections:
        counts = Counter(course.status.get(x["id"], "planned") for x in section["lectures"])
        cells = " | ".join(str(counts[status] or "") for status in STATUSES)
        rows.append(
            f"| {section['id']} | {section['title']} | {len(section['lectures'])} | {cells} |"
        )
    return "\n".join(rows)


def phase_document(course: Course, phase: dict) -> str:
    names = {section["id"]: section["title"] for section in course.sections}
    minutes = sum(map(minutes_in, phase["sections"]))
    lines = [
        f"<!-- Generated from curriculum/data by tools/bootcamp.py. Do not edit. -->\n\n"
        f"# {phase_name(phase)}\n\n{phase['goal']}\n\n"
        f"**{len(phase['sections'])} sections · "
        f"{sum(len(s['lectures']) for s in phase['sections'])} lectures · {hours(minutes)}**"
    ]
    for section in phase["sections"]:
        needs = ", ".join(f"{i} {names[i]}" for i in section["requires"]) or "None"
        lines.append(
            f"\n## {section['id']} {section['title']}\n\n"
            f"**After this section you can:** {section['outcome']}.  \n"
            f"**Prerequisites:** {needs}.  \n"
            f"**Duration:** {hours(minutes_in(section))}\n\n"
            "| ID | Lecture | Min | Type | You will be able to | Requires |\n"
            "|---|---|---:|---|---|---|"
        )
        for x in section["lectures"]:
            lines.append(
                f"| {x['id']} | {cell(x['title'])} | {x['minutes']} | {x['kind']} "
                f"| {cell(x['outcome'])} | {', '.join(x['requires']) or 'None'} |"
            )
        challenges = [c for c in course.challenges if c["section"] == section["id"]]
        if challenges:
            lines.append(
                "\n**Coding challenges**\n\n| ID | Challenge | Pattern | Level |\n|---|---|---|---|"
            )
            lines += [
                f"| {c['id']} | {cell(c['title'])} | {c['pattern']} | {c['difficulty']} |"
                for c in challenges
            ]
    return "\n".join(lines) + "\n"


def replace_block(text: str, name: str, content: str) -> str:
    pattern = re.compile(rf"(<!-- BEGIN {name} -->\n).*?(<!-- END {name} -->)", re.DOTALL)
    updated, count = pattern.subn(lambda m: f"{m[1]}{content}\n{m[2]}", text)
    if count != 1:
        raise ValueError(f"expected one {name} block, found {count}")
    return updated


def documents(course: Course, root: Path = ROOT) -> dict[Path, str]:
    """Map each generated file to the text it should contain."""
    result = {
        root / "curriculum" / phase_file(phase): phase_document(course, phase)
        for phase in course.phases
    }
    plan, progress = root / "COURSE_PLAN.md", root / "PROGRESS.md"
    text = plan.read_text(encoding="utf-8")
    text = replace_block(text, "PHASES", phase_table(course))
    text = replace_block(text, "VOLUME", volume_table(course))
    result[plan] = replace_block(text, "PROJECTS", project_table(course))
    result[progress] = replace_block(
        progress.read_text(encoding="utf-8"), "STATUS", progress_table(course)
    )
    return result


# --- Lectures ------------------------------------------------------------------------------


def find_lecture(course: Course, lecture_id: str) -> dict:
    for lecture in course.lectures:
        if lecture["id"] == lecture_id:
            return lecture
    raise SystemExit(f"Unknown lecture {lecture_id}")


def lecture_files(lecture: dict, root: Path = ROOT) -> dict[str, Path]:
    """Map each template file name to its destination for this lecture."""
    section = lecture["id"][:3]
    name = f"{lecture['id']}-{slugify(lecture['title'])}"
    files = {
        "script.md": root / "instructor-scripts" / section / f"{name}.md",
        "notes.md": root / "modules" / section / f"{name}.md",
        "exercise.md": root / "exercises" / section / name / "README.md",
        "solution.md": root / "solutions" / section / name / "README.md",
        "quiz.yaml": root / "quizzes" / section / f"{name}.yaml",
    }
    if lecture["kind"] == "live-coding":
        files |= {
            "main.py": root / "source-code" / section / name / "main.py",
            "expected_output.txt": root / "source-code" / section / name / "expected_output.txt",
            "starter.py": root / "exercises" / section / name / "starter.py",
            "solution.py": root / "solutions" / section / name / "solution.py",
            "test_solution.py": root / "solutions" / section / name / "test_solution.py",
        }
    return files


def scaffold(course: Course, lecture: dict, root: Path = ROOT) -> list[Path]:
    """Create any missing files for a lecture. Existing files are never overwritten."""
    names = {item["id"]: item["title"] for item in course.sections + course.lectures}
    values = {
        "ID": lecture["id"],
        "TITLE": lecture["title"],
        "MINUTES": str(lecture["minutes"]),
        "KIND": lecture["kind"],
        "OUTCOME": lecture["outcome"],
        "PREREQUISITES": "; ".join(f"{i} {names[i]}" for i in lecture["requires"]) or "None",
        "WORDS": str(lecture["minutes"] * PACE[lecture["kind"]]),
    }
    created = []
    for template, target in lecture_files(lecture, root).items():
        if target.exists():
            continue
        text = (root / "templates" / "lecture" / template).read_text(encoding="utf-8")
        for key, value in values.items():
            text = text.replace("{{" + key + "}}", value)
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(text, encoding="utf-8")
        created.append(target)
    return created


def narration_words(script: str) -> int:
    """Count spoken words: everything under Narration except cues, code and headings."""
    match = re.search(r"^## Narration\n(.*?)(?=^## |\Z)", script, re.DOTALL | re.MULTILINE)
    if not match:
        return 0
    spoken = re.sub(r"```.*?```", "", match[1], flags=re.DOTALL)
    spoken = re.sub(r"^(?:#|>).*$", "", spoken, flags=re.MULTILINE)
    return len(spoken.split())


def headings(text: str) -> list[str]:
    return re.findall(r"^## .+$", text, re.MULTILINE)


def check_quiz(path: Path) -> list[str]:
    problems = []
    questions = (load_yaml(path) or {}).get("questions") or []
    if len(questions) < 3:
        problems.append("quiz needs at least 3 questions")
    for number, question in enumerate(questions, 1):
        options = question.get("options") or []
        if len(options) < 3 or sum(option.get("correct") is True for option in options) != 1:
            problems.append(f"quiz question {number} needs 3+ options and exactly 1 correct")
        if not all(option.get("why") for option in options):
            problems.append(f"quiz question {number} must explain every option")
    return problems


def check_lecture(lecture: dict, root: Path = ROOT) -> list[str]:
    """Return problems that prevent a lecture from being marked validated."""
    files = lecture_files(lecture, root)
    problems = [f"missing {p.relative_to(root)}" for p in files.values() if not p.exists()]
    if problems:
        return problems
    for template, path in files.items():
        text = path.read_text(encoding="utf-8")
        if UNFINISHED in text:
            problems.append(f"{path.relative_to(root)} still contains {UNFINISHED}")
        if path.suffix == ".md":
            source = (root / "templates" / "lecture" / template).read_text(encoding="utf-8")
            missing = [h for h in headings(source) if h not in headings(text)]
            problems += [f"{path.relative_to(root)} lacks heading {h!r}" for h in missing]
    if problems:
        return problems

    target = lecture["minutes"] * PACE[lecture["kind"]]
    words = narration_words(files["script.md"].read_text(encoding="utf-8"))
    if abs(words - target) > target * PACE_TOLERANCE:
        problems.append(f"narration is {words} words; {lecture['minutes']} minutes needs ~{target}")
    problems += check_quiz(files["quiz.yaml"])

    if "main.py" in files:
        main = files["main.py"]
        stdin = main.with_name("sample_input.txt")
        run = subprocess.run(
            [sys.executable, "-X", "utf8", main.name],
            cwd=main.parent,
            input=stdin.read_text(encoding="utf-8") if stdin.exists() else "",
            capture_output=True,
            text=True,
            encoding="utf-8",
            timeout=60,
        )
        expected = files["expected_output.txt"].read_text(encoding="utf-8")
        if run.returncode:
            problems.append(f"main.py failed: {run.stderr.strip()[-300:]}")
        elif run.stdout.strip() != expected.strip():
            problems.append("main.py output differs from expected_output.txt")
        tests = subprocess.run(
            [sys.executable, "-m", "pytest", "-q", "test_solution.py"],
            cwd=files["test_solution.py"].parent,
            capture_output=True,
            text=True,
            timeout=120,
        )
        if tests.returncode:
            problems.append(f"solution tests failed: {tests.stdout.strip()[-300:]}")
    return problems


# --- Command line --------------------------------------------------------------------------


def report(problems: list[str], success: str) -> int:
    for problem in problems:
        print(f"PROBLEM: {problem}")
    if not problems:
        print(success)
    return 1 if problems else 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Course production tool")
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("validate", help="check the curriculum and generated documents")
    commands.add_parser("build", help="regenerate curriculum documents and tables")
    for name, text in {"new": "scaffold a lecture", "check": "check a finished lecture"}.items():
        commands.add_parser(name, help=text).add_argument("lecture_id")
    arguments = parser.parse_args(argv)
    course = load_course()

    if arguments.command == "validate":
        problems = validate_course(course)
        for path, text in documents(course).items():
            if not path.exists() or path.read_text(encoding="utf-8") != text:
                problems.append(f"{path.relative_to(ROOT)} is out of date; run build")
        minutes = sum(lecture["minutes"] for lecture in course.lectures)
        return report(
            problems,
            f"OK: {len(course.sections)} sections, {len(course.lectures)} lectures, "
            f"{hours(minutes)}, {len(course.projects)} projects, "
            f"{len(course.challenges)} challenges",
        )
    if arguments.command == "build":
        problems = validate_course(course)
        if not problems:
            for path, text in documents(course).items():
                path.write_text(text, encoding="utf-8")
        return report(problems, "Documents rebuilt")
    lecture = find_lecture(course, arguments.lecture_id)
    if arguments.command == "new":
        created = scaffold(course, lecture)
        for path in created:
            print(f"created {path.relative_to(ROOT)}")
        return report([], f"{len(created)} files created")
    return report(check_lecture(lecture), f"OK: {lecture['id']} passes automated checks")


if __name__ == "__main__":
    raise SystemExit(main())
