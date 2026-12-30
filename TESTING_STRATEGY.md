# Testing Strategy

Test what a learner depends on, in the way a learner meets it. Run everything before a commit that changes the website.

| Question | Check | Command |
|---|---|---|
| Is the curriculum consistent? | Structure, prerequisites, totals | `uv run tools/bootcamp.py validate` |
| Is a lesson correct and complete? | Runs every example and compares its output; checks links, quizzes, diagrams, narration length, solutions and grading rules | `uv run tools/bootcamp.py check S03` |
| Does it work on both Python versions? | The same, on each | add `-p 3.14` or `-p 3.15` after `uv run` |
| Do lessons meet the standard? | Counts for the 20 criteria | `uv run tools/content_audit.py` |
| Do the tools work? | pytest, Ruff, Pyright | `uv run pytest`, `uv run ruff check .` |
| Is the logic right? | Vitest: review dates, saved progress, content | `npm run test:unit` |
| Does the site work? | A real browser uses it as a learner | `npm run test:browser` |
| And in other browsers? | Firefox, and WebKit for Safari | `BROWSER=webkit npm run test:browser` |
| Does it look right and is it accessible? | 13 page types, 6 widths, 2 themes: axe, overflow, layout shift, touch targets, console errors, comparison with `web/visual` | `npm run audit:pages` |
| Is it fast? | Lighthouse against a budget, median of three | `npm run audit:speed` |
| Are dependencies safe? | Known vulnerabilities | `npm audit`, `uvx pip-audit` |

After an intended visual change, look at the new pictures and then run `npm run audit:pages -- --update`.

Run `audit:speed` when nothing else is running. On 2026-12-30 the home page scored 84 while other tests shared the processor, and 96 alone.

`.github/workflows/ci.yml` runs all of this on GitHub. **It has never run**, because the repository has not been pushed.

## Not tested

- Real phones, real Safari and real Windows. WebKit on Linux is close to Safari, not equal to it.
- Screen readers used by a person.
- The installation lessons on real computers.
- A live host: headers and compression are imitated by `web/scripts/serve.mjs`.
- Backend, API, database, sign-in, sessions and concurrency: these do not exist.
