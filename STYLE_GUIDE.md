# Style Guide

Rules for anyone, human or AI, who writes course material.

## Teaching

1. **Problem first.** Open with something the learner cannot yet do, then introduce the tool.
2. **One new idea per lecture.** If the outcome needs "and" twice, split it.
3. **Predict, run, explain.** Ask for a prediction before each important run.
4. **Teach nothing early.** Use only concepts from the lecture's prerequisites. If a preview is unavoidable, say so in one sentence.
5. **Show failure on purpose.** Every live-coding lecture contains one real mistake with its real error message.
6. **Fade the help.** Demonstrate fully, then complete together, then let the learner work alone.
7. **Define a term when it first appears**, in everyday words, and use the same term afterwards.

## Narration

- Write for the ear: contractions, short sentences, "you" and "we".
- The narration must make sense when read aloud by a synthetic voice, so write symbols as words: "plus", "dot py".
- Explain why a line exists. Never read code symbol by symbol.
- Say the sentence in your head. Rewrite anything that makes you stumble.
- Spell out what must be spoken: say "dunder init" on first use and show `__init__`.
- Avoid "simply", "just", "obviously" and "easy" about anything the learner has to do. ("Just enough Git" as a title is fine.)
- No filler openings such as "In this video we're going to". Start with the problem.
- The narrator has no name, biography or credentials. Never invent personal stories, employers, reviews or student numbers. Use clearly fictional learners, such as Sofia or Raj, for examples.
- Plan for these paces: concept 130 words a minute, live coding 100, challenge 95, project 90.

## Analogies

Reuse these so the course feels like one voice. Always say where an analogy stops working.

| Idea | Analogy | Where it breaks |
|---|---|---|
| Variable | A name tag tied to an object | A tag is moved by assignment, not by changing the object |
| Function | A kitchen appliance: input, work, output | Functions can also have side effects |
| Class and object | A form template and a completed form | Objects also have behavior |
| Exception | A fire alarm passed up floor by floor | Handling one is normal, not always an emergency |
| Decorator | Gift wrap around a box | The wrapping can change what comes out |
| Event loop | One waiter serving many tables | The waiter cannot leave a table that never says "wait" |
| Hash map | A coat check with numbered hooks | Two coats can be assigned the same hook |
| Database transaction | An all-or-nothing house exchange | Isolation levels have no everyday match |
| Embedding | A location on a map of meaning | The map has hundreds of dimensions |
| Container | A lunchbox packed at home | Containers share the host's kernel |

## Terminology

| Use | Not |
|---|---|
| parameter (in the definition), argument (in the call) | used interchangeably |
| dictionary, list, tuple, set | hash, array (except NumPy arrays and in Phase 4 when defined) |
| method (on a class), function (otherwise) | used interchangeably |
| virtual environment | venv, unless naming the tool |
| type hint | type annotation, after S18 explains both |
| name refers to an object | variable contains a value |
| raise and handle an exception | throw and catch |
| language model or LLM | "the AI" |
| authentication, authorization | "auth" in narration |

Write in clear international English with American spelling in learner-facing text and code. Use names from many cultures, and amounts and dates that make sense worldwide.

## Code

- Follow PEP 8 and format with Ruff at 100 columns. Slides use at most 60 columns and 14 lines.
- Choose full names: `total_price`, not `tp`. Loop variables name the thing: `for book in books`.
- Add type hints from S18 on, plus the simple ones introduced in S08.
- Open text files with `encoding="utf-8"`. Use `pathlib` for paths from S13 on.
- Use `datetime.now(UTC)`, never the deprecated `utcnow()`. Use `Decimal` or integer minor units for money from S13 on, and say why floats were acceptable before.
- Comments explain reasons, not syntax. In Phase 1 only, comments may explain syntax.
- Never use a bare `except:`. Never build SQL, shell or HTML from raw input.
- Every example runs from its own folder with the command shown, on Windows, macOS and Linux.
- Expected output is copied from a real run. Seed randomness and fix dates so it repeats.
- Commit no keys, tokens or real personal data. Provide `.env.example` with placeholders. Record the source and license of every dataset.

## Exercises and quizzes

- Each exercise uses only what has been taught and names its expected result.
- Order: warm-up, main exercise, stretch.
- Test normal, edge and invalid input in solution tests.
- Each quiz has at least three questions with one correct option. Every wrong option reflects a real misconception, and every option has an explanation.
- Do not ask trivia. Ask learners to predict, diagnose or choose.
- Vary the position of the correct answer, and keep it from being the longest option.

## Visual identity

| Role | Color | Contrast on background |
|---|---|---:|
| Background | `#0F1724` | |
| Panel | `#182235` | |
| Text | `#F4F7FB` | 16.7 |
| Secondary text | `#A9B6C9` | 8.7 |
| Blue: structure, names, links | `#5AA9E6` | 7.1 |
| Yellow: the thing to look at now | `#FFD343` | 12.5 |
| Green: success | `#5FD38D` | 9.6 |
| Red: error | `#FF7B7B` | 7.2 |

- **Type:** Inter for text and JetBrains Mono for code, with system fonts as fallbacks. The look is defined once in `tools/theme.py`.
- **One yellow item at a time.** Yellow means "look here", so it loses meaning if repeated.
- **Never rely on color alone.** Add a label, icon or shape.
- **One idea per slide.** Do not put narration on the slide.
- **Motion** shows a change in state: a tag moving, a frame being pushed, a request traveling. No decorative motion.
- **Memory diagrams:** names on the left as tags, objects on the right as panels, arrows between them. Frames stack upward.
- Do not use the Python logo in branding without checking the Python Software Foundation's trademark policy.

## Writing the lesson

- The lesson stands alone. A learner who never opens the slides must be able to learn everything from it.
- Lesson and narration teach the same idea in different words. Do not paste one into the other.
- Every heading in the template is required. Vary what is under them; do not fill them mechanically.
- "In industry" names a specific situation, not "this is widely used".
- Interview answers explain what the interviewer is looking for.

### Code blocks the checker understands

| Write | Meaning |
|---|---|
| ` ```python ` then ` ```output ` | Run as `example.py` and compared exactly, including any traceback |
| ` ```input ` between them | Text supplied to `input()` |
| ` ```python broken ` | Deliberately invalid code |
| ` ```pycon ` | An interactive session, tested with doctest |
| ` ```python ` alone | Must compile |
| ` ```text ` | Not checked |

When a program reads input, the recorded output has no line break after a prompt, because the learner's typing is not part of it. Show a friendly session in a `text` block as well.

### Choosing a visual

Use `trace` when order or changing values matter, `memory` for names and objects, `flow` for stages, `compare` for two ways of doing something, and `terminal` for commands. Add a new kind to `tools/visuals.py` when none fits, such as trees, graphs or call timelines.

## Files and names

| Material | Location |
|---|---|
| Student notes | `modules/S03/S03-L02-title.md` |
| Slides and narration (source) | `instructor-scripts/S03/S03-L02-title.md` |
| Slides (rendered) | `presentations/S03/S03-L02-title.html` |
| Visual specifications | `diagrams/S03/S03-L02-title.yaml` |
| Visuals (rendered) | `diagrams/S03/S03-L02-V1.svg` or `.html` |
| Demo code | `source-code/S03/S03-L02-title/` |
| Exercise and solution | `exercises/S03/S03-L02-title/`, `solutions/S03/S03-L02-title/` |
| Challenge and solution | `exercises/challenges/CH01-title/`, `solutions/challenges/CH01-title/` |
| Quiz | `quizzes/S03/S03-L02-title.yaml` |
| Project | `projects/M01-title/`, `capstone-projects/C1-title/` |

**IDs are permanent.** Learners, files and links depend on them. To insert a lecture, give it the next unused number in its section and place it where it belongs; position in the YAML file sets the teaching order. Never renumber or reuse an ID.

## Accuracy

- Check version-dependent claims against official documentation, and record the link and date under "Sources checked".
- Measure performance claims on a named machine and show the method. Say that results vary.
- If something cannot be verified, leave it out.
- Write original explanations, examples and problems. Do not adapt another course, book or practice site.
