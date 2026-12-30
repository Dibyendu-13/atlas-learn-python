# The Complete Python Developer Bootcamp

A complete self-study Python course: lessons, slides with narration, interactive demos, exercises, quizzes and projects. No instructor needed.

**Status:** in production. See [PROGRESS.md](PROGRESS.md) for finished sections.

## The website

`web/` holds the interactive React site, ready for Netlify. Python runs in the learner's browser. See [web/README.md](web/README.md) to run and deploy it.

## Study the course without the website

Open `site/index.html` in a browser. It works offline. If the folder is missing, run `uv run tools/bootcamp.py render all`.

## Work on the course

| Document | Use it to |
|---|---|
| [COURSE_PLAN.md](COURSE_PLAN.md) | See the curriculum, durations, projects, decisions and roadmap |
| [STYLE_GUIDE.md](STYLE_GUIDE.md) | Write material that sounds and looks like one course |
| [PROGRESS.md](PROGRESS.md) | Find out what is done and what comes next |
| [S01](modules/S01) and [templates](templates/lecture) | Understand the parts of a lecture |

## Commands

Install [uv](https://docs.astral.sh/uv/), then run these from this folder. uv installs Python if needed.

```bash
uv run tools/bootcamp.py validate       # check curriculum, totals and prerequisites
uv run tools/bootcamp.py build          # regenerate documents after editing the data
uv run tools/bootcamp.py new S01-L01    # create the files for a lecture
uv run tools/bootcamp.py render S01     # build diagrams, slides and pages for a section
uv run tools/bootcamp.py check S01      # check a lecture or a whole section
uv run pytest                           # test the tool itself
```

## Folders

| Folder | Contents |
|---|---|
| `curriculum/` | Generated phase pages; the source data is in `curriculum/data/` |
| `web/` | The interactive website, built from the folders below |
| `site/` | The rendered course; built locally and not stored in Git |
| `modules/` | Written lessons |
| `instructor-scripts/` | Source for slides and narration |
| `presentations/`, `diagrams/` | Rendered slides, diagrams and step-through demos |
| `source-code/` | Finished code from live-coding lectures |
| `exercises/`, `solutions/` | Practice and tested answers, including the coding challenges |
| `quizzes/`, `practice-tests/` | Knowledge checks, section quizzes and examinations |
| `projects/`, `capstone-projects/` | 35 mini and intermediate projects, and 5 capstones |
| `cheat-sheets/` | Quick reference for each section |
| `publishing/` | Product pages, promotional scripts and messages |
| `templates/`, `tools/`, `tests/` | Lecture template, production tool and its tests |

## Platform documents

| Read | For |
|---|---|
| `PLATFORM_AUDIT.md`, `QUALITY_SCORECARD.md` | What exists, and how good it is |
| `IMPROVEMENT_BACKLOG.md`, `RELEASE_CHECKLIST.md` | What to do next, and what blocks release |
| `PLATFORM_ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `TESTING_STRATEGY.md` | How it is built, looks and is tested |
| `PEDAGOGICAL_STANDARD.md`, `CONTENT_QUALITY_STANDARD.md` | What every lesson must do, with measurements |
| `SECURITY_AUDIT.md`, `ACCESSIBILITY_AUDIT.md`, `PERFORMANCE_REPORT.md`, `VISUAL_AUDIT.md` | Evidence by area |
| `STUDENT_JOURNEY.md`, `ANALYTICS_STRATEGY.md` | Learners, and what could be measured |

