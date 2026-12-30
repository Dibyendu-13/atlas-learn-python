# Platform Audit

Date: 2026-12-30. Baseline: commit `1f2a650`. Method: inventory of the repository, all automated checks, deliberate attempts to break the Python worker, 132 page views at six widths in two themes, Lighthouse, and a reading of five lessons. Issues are in `IMPROVEMENT_BACKLOG.md`; scores are in `QUALITY_SCORECARD.md`.

## In short

The finished lessons and the way they are checked are strong. Before this audit, three defects would have hurt real learners: an exercise that could not be done, a program that could break every later one, and learner code that could contact any website. All three are fixed. The largest remaining problem is not technical: **23 of 538 lessons and none of the 40 projects exist.**

## Content completeness

| | Finished | Planned |
|---|---:|---:|
| Sections | 3 | 81 |
| Lessons | 23 | 538 |
| Section assessments | 3 | |
| Projects (25 small, 10 medium, 5 capstone) | 0 | 40 |
| Challenges | 0 | 78 |
| Explainer videos | 13 (10 on YouTube, unlisted) | one for each lesson |

No finished lesson contains placeholder text; the validator refuses it. Folders for projects, practice tests and publishing hold only a README, and say so.

## Architecture

A static Next.js site built from plain course files. Python runs in the visitor's browser. No server, accounts or database. See `PLATFORM_ARCHITECTURE.md`, which also lists every requested feature as implemented or missing.

## Findings by area

| Area | Found | Issues |
|---|---|---|
| Security | No way to limit where learners' code connects; no script policy. No secrets found by searching the repository for keys. 0 known vulnerable packages (npm audit, pip-audit) | IMP-01, 12 |
| Correctness | State leaked between programs; a recording could hang; Firefox froze on endless output | IMP-02, 04, 08 |
| Learning | Missing files; weak review; hints and sources missing in S01 | IMP-03, 06, 14, 17 |
| Usability | No way back; progress could be lost; search ignored a quick Enter; cheat sheets existed but were not on the site | IMP-05, 07, 10 |
| Design | Consistent. One tab had two names ("Learn" and "Read"); now "Read" | |
| Accessibility | One wrong name on every page; scrolling areas without keyboard access | IMP-11, 19 |
| Performance | Layout shift on three of six pages; a late video picture | IMP-09, 23 |
| Testing | Good course checks and browser tests; no unit tests, picture comparison, CI or other browsers | IMP-13 |
| Technical debt | The same step-recording code in two components (now one hook); an unused package, `codemirror` (removed); an older renderer beside the website | IMP-25 |
| Scale | Static files scale without work. At 538 lessons, the search list and `quizzes.json` must be split; today they hold 23 lessons | |

## Correction

After the redesign earlier the same day, a report said an accessibility check found no remaining problems. That check used fewer rules. The wider check here found IMP-11.
