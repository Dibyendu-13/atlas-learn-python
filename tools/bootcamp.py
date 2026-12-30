"""Course production tool: validate the curriculum, build docs, scaffold and check lectures.

Usage (from the repository root):
    uv run tools/bootcamp.py validate
    uv run tools/bootcamp.py build
    uv run tools/bootcamp.py new S01-L01
    uv run tools/bootcamp.py render S01        # diagrams, slides, cheat sheet and site pages
    uv run tools/bootcamp.py check S01-L01     # or a whole section: check S01
"""

import argparse
import doctest
import os
import re
import subprocess
import sys
import tempfile
from collections import Counter
from dataclasses import dataclass
from pathlib import Path
from xml.etree import ElementTree

import render
import visuals
import yaml

ROOT = Path(__file__).resolve().parent.parent
KINDS = {"concept", "live-coding", "project", "challenge"}
STATUSES = ["planned", "drafted", "complete"]
# Spoken words per minute of narration. Coding lectures include typing and pauses.
PACE = {"concept": 130, "live-coding": 100, "project": 90, "challenge": 95}
PACE_TOLERANCE = 0.25
# Number of topics in each phase of the original brief. Every topic must be covered.
BRIEF_TOPICS = {1: 15, 2: 18, 3: 19, 4: 18, 5: 12, 6: 12, 7: 19, 8: 14, 9: 18, 10: 15, 11: 8}
MINUTES_ALLOWED = range(2, 21)
HOURS_ALLOWED = (70, 100)
MINIMUM_PROJECTS = {"mini": 25, "intermediate": 10, "capstone": 5}
MINIMUM_CHALLENGES = 75
UNFINISHED = ("TODO", "[INSTRUCTOR", "{{", "lorem ipsum")
MINIMUM_LESSON_WORDS = 600
MINIMUM_SLIDES = 5
MAXIMUM_SLIDE_WORDS = 70
MAXIMUM_SLIDE_CODE_LINES = 14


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


def find_section(course: Course, section_id: str) -> dict:
    for section in course.sections:
        if section["id"] == section_id:
            return section
    raise SystemExit(f"Unknown section {section_id}")


def lecture_files(lecture: dict, root: Path = ROOT) -> dict[str, Path]:
    """Map each written file of a lecture to its place. Keys are template names."""
    section = lecture["id"][:3]
    name = f"{lecture['id']}-{slugify(lecture['title'])}"
    files = {
        "notes.md": root / "modules" / section / f"{name}.md",
        "script.md": root / "instructor-scripts" / section / f"{name}.md",
        "visuals.yaml": root / "diagrams" / section / f"{name}.yaml",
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


def slides_path(lecture: dict, root: Path = ROOT) -> Path:
    name = f"{lecture['id']}-{slugify(lecture['title'])}.html"
    return root / "presentations" / lecture["id"][:3] / name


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


# --- Checks --------------------------------------------------------------------------------


def run_python(arguments: list[str], cwd: Path, stdin: str = "") -> subprocess.CompletedProcess:
    environment = os.environ | {"PYTHONHASHSEED": "0", "NO_COLOR": "1", "PYTHON_COLORS": "0"}
    environment.pop("FORCE_COLOR", None)
    return subprocess.run(
        [sys.executable, "-X", "utf8", *arguments],
        cwd=cwd,
        input=stdin,
        capture_output=True,
        text=True,
        encoding="utf-8",
        env=environment,
        timeout=120,
    )


def headings(text: str) -> list[str]:
    return re.findall(r"^## .+$", text, re.MULTILINE)


def words_in(text: str) -> int:
    without_code = re.sub(r"```.*?```", "", text, flags=re.DOTALL)
    return len(without_code.split())


def check_quiz(path: Path, minimum: int = 3) -> list[str]:
    problems = []
    questions = (load_yaml(path) or {}).get("questions") or []
    if len(questions) < minimum:
        problems.append(f"{path.name} needs at least {minimum} questions")
    positions = Counter()
    for number, question in enumerate(questions, 1):
        options = question.get("options") or []
        correct = [i for i, option in enumerate(options) if option.get("correct") is True]
        if len(options) < 3 or len(correct) != 1:
            problems.append(f"{path.name} question {number} needs 3+ options and exactly 1 correct")
            continue
        positions[correct[0]] += 1
        if not all(option.get("why") for option in options):
            problems.append(f"{path.name} question {number} must explain every option")
    if questions and len(positions) == 1:
        problems.append(f"{path.name} always has the correct answer in the same position")
    return problems


BLOCK = re.compile(
    r"^```python(?P<info>[^\n]*)\n(?P<code>.*?)^```\n"
    r"(?:\s*^```input\n(?P<input>.*?)^```\n)?"
    r"(?:\s*^```output\n(?P<output>.*?)^```$)?",
    re.DOTALL | re.MULTILINE,
)


def check_code_blocks(text: str, name: str) -> list[str]:
    """Run every Python example that is followed by an output block and compare the two."""
    problems = []
    for number, match in enumerate(BLOCK.finditer(text), 1):
        if match["output"] is None:
            if "broken" in match["info"]:
                continue
            try:
                compile(match["code"], name, "exec")
            except SyntaxError as error:
                problems.append(f"{name} Python block {number} does not compile: {error}")
            continue
        with tempfile.TemporaryDirectory() as folder:
            (Path(folder) / "example.py").write_text(match["code"], encoding="utf-8")
            result = run_python(["example.py"], Path(folder), match["input"] or "")
        shown = result.stdout
        if result.returncode:
            trace = result.stderr.replace(str(Path(folder)) + os.sep, "")
            shown += trace
        if shown.strip() != match["output"].strip():
            problems.append(f"{name} Python block {number} really prints:\n{shown.strip()}")
    sessions = "\n\n".join(re.findall(r"^```pycon\n(.*?)^```", text, re.DOTALL | re.MULTILINE))
    if sessions:
        test = doctest.DocTestParser().get_doctest(sessions + "\n", {}, name, name, 0)
        report: list[str] = []
        doctest.DocTestRunner(verbose=False).run(test, out=report.append)
        if report:
            problems.append(f"{name} interactive example is wrong:\n{''.join(report)}")
    return problems


def check_links(path: Path) -> list[str]:
    text = re.sub(r"```.*?```", "", path.read_text(encoding="utf-8"), flags=re.DOTALL)
    links = re.findall(r"\]\(([^)\s#]+)", text)
    return [
        f"{path.name} links to missing {link}"
        for link in links
        if not re.match(r"https?://|mailto:|V\d+$", link) and not (path.parent / link).exists()
    ]


def check_script(lecture: dict, script: str, visual_ids: set[str]) -> list[str]:
    problems = []
    slides = render.parse_slides(script)
    if len(slides) < MINIMUM_SLIDES:
        problems.append(f"script has {len(slides)} slides; need {MINIMUM_SLIDES}")
    if len(slides) != len(
        re.findall(r"^### ", render.section_of(script, "Slides and narration"), re.M)
    ):
        problems.append("a slide in the script is malformed")
    for slide in slides:
        if words_in(slide["screen"]) > MAXIMUM_SLIDE_WORDS:
            problems.append(f"slide {slide['title']!r} has too many words")
        for code in re.findall(r"```\w*\n(.*?)```", slide["screen"], re.DOTALL):
            if code.count("\n") > MAXIMUM_SLIDE_CODE_LINES:
                problems.append(f"slide {slide['title']!r} has too many lines of code")
        if not slide["speech"]:
            problems.append(f"slide {slide['title']!r} has no narration")
        for visual_id in re.findall(r"!\[\]\((V\d+)\)", slide["screen"]):
            if visual_id not in visual_ids:
                problems.append(f"slide {slide['title']!r} uses unknown visual {visual_id}")
    target = lecture["minutes"] * PACE[lecture["kind"]]
    words = sum(words_in(slide["speech"]) for slide in slides)
    if abs(words - target) > target * PACE_TOLERANCE:
        problems.append(f"narration is {words} words; {lecture['minutes']} minutes needs ~{target}")
    return problems


def check_lecture(lecture: dict, root: Path = ROOT) -> list[str]:
    """Return problems that prevent a lecture from being marked complete."""
    files = lecture_files(lecture, root)
    problems = [f"missing {p.relative_to(root)}" for p in files.values() if not p.exists()]
    if problems:
        return problems
    texts = {name: path.read_text(encoding="utf-8") for name, path in files.items()}
    for template, path in files.items():
        for marker in UNFINISHED:
            if marker in texts[template]:
                problems.append(f"{path.relative_to(root)} still contains {marker}")
        if path.suffix == ".md":
            source = (root / "templates" / "lecture" / template).read_text(encoding="utf-8")
            missing = [h for h in headings(source) if h not in headings(texts[template])]
            problems += [f"{path.relative_to(root)} lacks heading {h!r}" for h in missing]
    if problems:
        return problems

    lesson = texts["notes.md"]
    if words_in(lesson) < MINIMUM_LESSON_WORDS:
        problems.append(f"lesson has {words_in(lesson)} words; need {MINIMUM_LESSON_WORDS}")
    if render.section_of(lesson, "Interview questions").count("<details>") < 2:
        problems.append("lesson needs at least 2 interview questions with answers")
    for name in ("notes.md", "exercise.md", "solution.md", "script.md"):
        problems += check_code_blocks(texts[name], name)
        problems += check_links(files[name])

    specs = visuals.load_visuals(files["visuals.yaml"])
    if not specs:
        problems.append("lecture needs at least 1 visual")
    for spec in specs:
        target = visuals.visual_path(files["visuals.yaml"], spec)
        expected = visuals.KINDS[spec["kind"]][0](spec)
        if not target.exists() or target.read_text(encoding="utf-8") != expected:
            problems.append(f"{target.name} is missing or out of date; run render")
        elif target.suffix == ".svg":
            ElementTree.fromstring(expected)
        if target.name not in lesson:
            problems.append(f"lesson does not use {target.name}")
    problems += check_script(lecture, texts["script.md"], {spec["id"] for spec in specs})
    slides = slides_path(lecture, root)
    expected = render.deck(lecture, texts["script.md"], specs) if not problems else ""
    if expected and (not slides.exists() or slides.read_text(encoding="utf-8") != expected):
        problems.append("slides are missing or out of date; run render")
    problems += check_quiz(files["quiz.yaml"])

    if "main.py" in files:
        main = files["main.py"]
        stdin = main.with_name("sample_input.txt")
        run = run_python(
            [main.name], main.parent, stdin.read_text(encoding="utf-8") if stdin.exists() else ""
        )
        if run.returncode:
            problems.append(f"main.py failed: {run.stderr.strip()[-300:]}")
        elif run.stdout.strip() != texts["expected_output.txt"].strip():
            problems.append(f"main.py really prints:\n{run.stdout.strip()}")
        try:
            compile(texts["starter.py"], "starter.py", "exec")
        except SyntaxError as error:
            problems.append(f"starter.py does not compile: {error}")
        folder = files["test_solution.py"].parent
        problems += run_tests(folder) + check_grading(files["starter.py"].parent, folder)
    return problems


def check_grading(exercise: Path, answer: Path) -> list[str]:
    """Check the website's grading: the solution must pass it and the starter must not.

    checks.yaml holds: cases (lists of answers), replace (one mapping per variant), lines
    (compare only the first lines), require (pattern and message) and start (starting code
    that differs from starter.py). All are optional.
    """
    path = exercise / "checks.yaml"
    if not path.exists():
        return []
    spec = load_yaml(path) or {}
    file = next(p for name in ("starter.py", "broken.py") if (p := exercise / name).exists())
    start = spec.get("start") or file.read_text(encoding="utf-8")
    solution = (answer / "solution.py").read_text(encoding="utf-8")

    def results(source: str) -> list:
        rules = spec.get("require", [])
        found: list[object] = [bool(re.search(r["pattern"], source, re.M)) for r in rules]
        for variant in spec.get("replace") or [{}]:
            program = source
            for old, new in variant.items():
                program = program.replace(old, new)
            for case in spec.get("cases") or [[]]:
                with tempfile.TemporaryDirectory() as folder:
                    (Path(folder) / "main.py").write_text(program, encoding="utf-8")
                    stdin = "".join(f"{line}\n" for line in case)
                    run = run_python(["main.py"], Path(folder), stdin)
                lines = [line.rstrip() for line in run.stdout.rstrip().split("\n")]
                found.append((run.returncode == 0, lines[: spec.get("lines")]))
        return found

    problems = []
    expected = results(solution)
    if not all(x if isinstance(x, bool) else x[0] for x in expected):
        problems.append(f"{exercise.name}: the solution fails checks.yaml")
    if results(start) == expected:
        problems.append(f"{exercise.name}: the unchanged starter passes checks.yaml")
    return problems


def run_tests(folder: Path) -> list[str]:
    result = run_python(["-m", "pytest", "-q", "-p", "no:cacheprovider", "."], folder)
    if result.returncode:
        return [f"tests failed in {folder.name}: {result.stdout.strip()[-600:]}"]
    return []


def assessment_files(section: dict, root: Path = ROOT) -> tuple[Path, list[Path]]:
    """Return the section quiz and any written assessments (assignment, debugging)."""
    quiz = root / "quizzes" / section["id"] / "section-quiz.yaml"
    folder = root / "exercises" / section["id"]
    return quiz, sorted(folder.glob("assessment-*/README.md"))


def check_section(section: dict, root: Path = ROOT) -> list[str]:
    problems = []
    for lecture in section["lectures"]:
        problems += [f"{lecture['id']}: {p}" for p in check_lecture(lecture, root)]
    quiz, extras = assessment_files(section, root)
    problems += check_quiz(quiz, 10) if quiz.exists() else ["missing section quiz"]
    if any(lecture["kind"] == "live-coding" for lecture in section["lectures"]) and not extras:
        problems.append("section needs at least one exercises/Sxx/assessment-*/README.md")
    for path in extras:
        answer = root / "solutions" / section["id"] / path.parent.name
        if not (answer / "README.md").exists():
            problems.append(f"{path.parent.name} has no solution")
        elif "Rubric" not in (answer / "README.md").read_text(encoding="utf-8"):
            problems.append(f"{path.parent.name} solution has no Rubric")
        problems += check_grading(path.parent, answer)
        if list(answer.glob("test_*.py")):
            problems += run_tests(answer)
        problems += check_links(path)
    return problems + check_site(section, root)


def check_site(section: dict, root: Path = ROOT) -> list[str]:
    """Follow every local link and image on the section's site pages."""
    folder = root / "site" / section["id"]
    pages = sorted(folder.glob("*.html"))
    problems = [] if pages else ["site pages are missing; run render"]
    for path in pages:
        markup = re.sub(r"<script>.*?</script>", "", path.read_text(encoding="utf-8"), flags=re.S)
        for link in re.findall(r'(?:href|src)="([^"#]+)', markup):
            if not re.match(r"[a-z]+:", link) and not (folder / link).exists():
                problems.append(f"site page {path.name} has a broken link: {link}")
    return problems


# --- Rendering -----------------------------------------------------------------------------


def render_section(course: Course, section: dict, root: Path = ROOT) -> int:
    """Build diagrams, slides, the cheat sheet and site pages for the lectures that exist."""
    written = {
        lecture["id"]: lecture_files(lecture, root)
        for lecture in section["lectures"]
        if all(path.exists() for path in lecture_files(lecture, root).values())
    }
    ready = set(written)
    quiz, extras = assessment_files(section, root)
    if quiz.exists():
        ready.add(f"{section['id']}-quiz")
    site = root / "site" / section["id"]
    site.mkdir(parents=True, exist_ok=True)
    lessons = []
    for lecture in section["lectures"]:
        if lecture["id"] not in written:
            continue
        files = written[lecture["id"]]
        visuals.build_visuals(files["visuals.yaml"])
        slides = slides_path(lecture, root)
        slides.parent.mkdir(parents=True, exist_ok=True)
        script = files["script.md"].read_text(encoding="utf-8")
        specs = visuals.load_visuals(files["visuals.yaml"])
        slides.write_text(render.deck(lecture, script, specs), encoding="utf-8")
        content = render.lecture_page(section, lecture, files | {"slides": slides}, ready, site)
        (site / f"{lecture['id']}.html").write_text(content, encoding="utf-8")
        lessons.append((lecture, files["notes.md"].read_text(encoding="utf-8")))
    if quiz.exists():
        content = render.assessment_page(section, load_yaml(quiz), extras, ready, site)
        (site / f"{section['id']}-quiz.html").write_text(content, encoding="utf-8")
    if lessons:
        sheet = root / "cheat-sheets" / f"{section['id']}-{slugify(section['title'])}.md"
        sheet.write_text(render.cheat_sheet(section, lessons), encoding="utf-8")
    everything = {path.stem for path in (root / "site").glob("S*/S*.html")}
    index = render.index_page(course.phases, everything)
    (root / "site" / "index.html").write_text(index, encoding="utf-8")
    return len(lessons)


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
    details = {
        "new": "scaffold a lecture (S01-L01)",
        "render": "build diagrams, slides and site pages for a section (S01) or 'all'",
        "check": "check a lecture (S01-L01) or a section (S01)",
    }
    for name, text in details.items():
        commands.add_parser(name, help=text).add_argument("target")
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
    target = arguments.target
    if arguments.command == "new":
        created = scaffold(course, find_lecture(course, target))
        for path in created:
            print(f"created {path.relative_to(ROOT)}")
        return report([], f"{len(created)} files created")
    if arguments.command == "render":
        chosen = course.sections if target == "all" else [find_section(course, target)]
        count = sum(render_section(course, section) for section in chosen)
        return report([], f"{count} lectures rendered; open site/index.html")
    if "-L" in target:
        return report(check_lecture(find_lecture(course, target)), f"OK: {target}")
    return report(check_section(find_section(course, target)), f"OK: {target} is complete")


if __name__ == "__main__":
    raise SystemExit(main())
