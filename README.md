# The Complete Python Developer Bootcamp

Production repository for a zero-to-professional Python course: scripts, code, exercises, projects and publishing material.

**Status:** planning is complete and lecture production has not started. See [PROGRESS.md](PROGRESS.md).

## Start here

| Document | Use it to |
|---|---|
| [COURSE_PLAN.md](COURSE_PLAN.md) | See the curriculum, durations, projects, decisions and roadmap |
| [STYLE_GUIDE.md](STYLE_GUIDE.md) | Write material that sounds and looks like one course |
| [PROGRESS.md](PROGRESS.md) | Find out what is done and what comes next |
| [templates/lecture](templates/lecture/README.md) | Understand the parts of a lecture |

## Commands

Install [uv](https://docs.astral.sh/uv/), then run these from this folder. uv installs Python if needed.

```bash
uv run tools/bootcamp.py validate       # check curriculum, totals and prerequisites
uv run tools/bootcamp.py build          # regenerate documents after editing the data
uv run tools/bootcamp.py new S01-L01    # create the files for a lecture
uv run tools/bootcamp.py check S01-L01  # check a finished lecture
uv run pytest                           # test the tool itself
```

## Folders

| Folder | Contents |
|---|---|
| `curriculum/` | Generated phase pages; the source data is in `curriculum/data/` |
| `modules/` | Student reference notes |
| `instructor-scripts/` | Narration and recording cues |
| `presentations/`, `diagrams/` | Slides, illustrations and animations |
| `source-code/` | Finished code from live-coding lectures |
| `exercises/`, `solutions/` | Practice and tested answers, including the coding challenges |
| `quizzes/`, `practice-tests/` | Lecture quizzes and the two full tests |
| `projects/`, `capstone-projects/` | 35 mini and intermediate projects, and 5 capstones |
| `cheat-sheets/` | One-page downloads |
| `publishing/` | Udemy landing page, promotional scripts and messages |
| `templates/`, `tools/`, `tests/` | Lecture template, production tool and its tests |
