# Lecture template

`uv run tools/bootcamp.py new S01-L01` copies these files to the right folders and fills in the lecture's details. Existing files are never overwritten.

| Template | Becomes | Brief requirements it holds |
|---|---|---|
| `script.md` | `instructor-scripts/S01/…md` | Title, duration, objectives, prerequisites, narration, analogy, visuals, live-coding cues, code explanation, mistakes, best practices, recap |
| `notes.md` | `modules/S01/…md` | Lecture summary and downloadable reference notes |
| `main.py`, `expected_output.txt` | `source-code/S01/…/` | Live-coding source and expected terminal output |
| `exercise.md`, `starter.py` | `exercises/S01/…/` | Practice exercises |
| `solution.md`, `solution.py`, `test_solution.py` | `solutions/S01/…/` | Tested solutions |
| `quiz.yaml` | `quizzes/S01/…yaml` | Multiple-choice questions, every option explained |

Code files are created for live-coding lectures only. Project code lives in `projects/` or `capstone-projects/`. Challenge solutions live in `solutions/challenges/`.

If a program reads the keyboard, add `sample_input.txt` beside `main.py`. The checker feeds it in.

`uv run tools/bootcamp.py check S01-L01` fails while any placeholder or heading is missing, when narration length is more than 25% off its target, when a quiz is malformed, when `main.py` output differs from `expected_output.txt`, or when solution tests fail. It cannot judge teaching quality or accuracy; that is the human review.
