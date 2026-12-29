# Lecture template

`uv run tools/bootcamp.py new S04-L01` copies these files into place and fills in the lecture's details. Existing files are never overwritten.

| Template | Becomes |
|---|---|
| `notes.md` | The written lesson in `modules/` |
| `script.md` | Slides and narration in `instructor-scripts/` |
| `visuals.yaml` | Visual specifications in `diagrams/` |
| `exercise.md`, `starter.py` | Practice in `exercises/` |
| `solution.md`, `solution.py`, `test_solution.py` | Tested answers in `solutions/` |
| `quiz.yaml` | Knowledge check in `quizzes/` |
| `main.py`, `expected_output.txt` | Demonstration code in `source-code/` |

The `.py` files and the expected output are created for live-coding lectures only. If a program reads the keyboard, add `sample_input.txt` beside `main.py`.
