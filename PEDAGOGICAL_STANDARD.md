# Pedagogical Standard

The 20 things a lesson must do, who can judge each one, and where it is checked. Writing rules are in `STYLE_GUIDE.md`. Measurements are in `CONTENT_QUALITY_STANDARD.md`.

| # | A lesson must | Judged by |
|---|---|---|
| 1 | Name one thing the learner will be able to do | Validator: every lecture has an outcome; a reader judges the wording |
| 2 | Use only ideas already taught | Validator: prerequisites exist and come earlier; a reader judges the text |
| 3 | Explain correctly, and say where an analogy breaks | **Reader only** |
| 4 | Go from worked example to shared work to independent work | Reader |
| 5 | Open with a problem someone could really have | Reader |
| 6 | Contain programs that run | `check` runs every one |
| 7 | Show only output that Python really produced | `check` compares every one |
| 8 | Draw what is easier to see than to read | `check`: at least one visual |
| 9 | Ask for a prediction before the answer | Reader; quizzes are counted |
| 10 | Include something to repair, once code has begun | Content audit |
| 11 | Offer at least two hints, from gentle to direct | Content audit |
| 12 | Give a complete solution with reasons | `check` runs it against the tests |
| 13 | Show at least two common mistakes with their real messages | Content audit |
| 14 | End with at least three questions that explain every option | `check` |
| 15 | Connect to real work | `check`: the section exists; a reader judges it |
| 16 | Link to documentation, with the date it was checked | Content audit |
| 17 | Use one word for one thing. Learners see "lesson", never "lecture" | Content audit; a reader for technical terms |
| 18 | Take at most 12 minutes to read, at school grade 9 or lower | Content audit |
| 19 | Be original | **Reader only** |
| 20 | Say what to do next | The site: next part, next lesson, review dates |

A program never reports 3 or 19 as passed. Length is a limit, not a target: do not add words to reach a number.

## Learning alone

There is no teacher to ask, so the material must answer the questions a teacher would hear.

- When a program fails, show the real message and explain its last line.
- When an exercise fails, show the expected output beside the learner's, and mark the line that differs.
- When a lesson needs a file, a tool or an account, the learner must be able to get it from the page they are reading.
- A question they miss returns after 1, 3, 7 and 21 days. Spaced practice and self-testing were the two techniques with the strongest support in [a 2013 review of ten study methods](https://psychologicalscience.org/?p=82014). The exact intervals are our choice, not a research result.
