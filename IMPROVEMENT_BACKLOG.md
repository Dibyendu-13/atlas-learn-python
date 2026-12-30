# Improvement Backlog

The one register of issues. Other documents refer to these IDs. Priorities: **P0** security, correctness and critical failures; **P1** the core learning experience; **P2** visual quality, accessibility and speed; **P3** advanced features; **P4** growth.

13 fixed, 12 open or partly fixed.

| ID | Category | Priority | Issue | Status |
|---|---|---|---|---|
| [IMP-01](#imp-01) | Security | P0 critical | Programs could contact any website | Fixed 2026-12-30 |
| [IMP-02](#imp-02) | Correctness | P0 critical | One program could break all later ones | Fixed 2026-12-30 |
| [IMP-03](#imp-03) | Content | P0 critical | Files that lessons need were missing | Fixed 2026-12-30 |
| [IMP-04](#imp-04) | Correctness | P0 high | A recording could hang for ever | Fixed 2026-12-30 |
| [IMP-05](#imp-05) | Student data | P1 high | Progress could not be saved elsewhere | Fixed 2026-12-30 |
| [IMP-06](#imp-06) | Learning | P1 high | Review forgot questions after one answer | Fixed 2026-12-30 |
| [IMP-07](#imp-07) | Navigation | P1 high | No way back on any page | Fixed 2026-12-30 |
| [IMP-08](#imp-08) | Correctness | P1 high | Endless output froze Firefox | Fixed 2026-12-30 |
| [IMP-09](#imp-09) | Performance | P2 medium | Pages jumped while loading | Fixed 2026-12-30 |
| [IMP-10](#imp-10) | Usability | P2 medium | Search ignored a quick Enter | Fixed 2026-12-30 |
| [IMP-11](#imp-11) | Accessibility | P2 medium | Accessibility names and keyboard access | Fixed 2026-12-30 |
| [IMP-12](#imp-12) | Security | P2 medium | No script policy | Fixed 2026-12-30 |
| [IMP-13](#imp-13) | Testing | P2 medium | Thin automated testing | Partly fixed: CI has never run |
| [IMP-14](#imp-14) | Content | P2 low | Missing hints, sources and one word for lesson | Fixed 2026-12-30 |
| [IMP-15](#imp-15) | Content | P1 critical for release | 4% of lessons and no projects are finished | Open |
| [IMP-16](#imp-16) | Content | P1 medium | Videos incomplete and not listened to | Open |
| [IMP-17](#imp-17) | Learning | P2 medium | Too little debugging practice | Open |
| [IMP-18](#imp-18) | Content | P2 medium | Lessons need an independent reader | Open |
| [IMP-19](#imp-19) | Accessibility | P2 medium | No screen reader test | Open |
| [IMP-20](#imp-20) | Onboarding | P3 low | No route by goal | Open |
| [IMP-21](#imp-21) | Student research | P1 high | No student has been observed | Open |
| [IMP-22](#imp-22) | Interactive learning | P3 medium | Advanced tools do not exist | Open |
| [IMP-23](#imp-23) | Performance | P2 low | Small jump on very slow connections | Open |
| [IMP-24](#imp-24) | Growth | P4 low | No feedback channel or measurement | Open |
| [IMP-25](#imp-25) | Maintainability | P3 low | Two renderers | Open |

## IMP-01

**Programs could contact any website.** Security, P0 critical. Status: Fixed 2026-12-30.

- **Files:** web/public/_headers, web/public/py-worker.js
- **Evidence:** `open_url('https://pypi.org/..')` in the playground returned 233,074 characters.
- **Effect on learners:** Code copied from a stranger could send a learner's data to any website.
- **Fix:** Limit the worker's connections to this site with a Content-Security-Policy.
- **Done when:** The same program ends with NetworkError.
- **Verified by:** Browser test: a program cannot reach another website.

## IMP-02

**One program could break all later ones.** Correctness, P0 critical. Status: Fixed 2026-12-30.

- **Files:** web/public/py-worker.js
- **Evidence:** After `builtins.print = ..`, `print("still here")` showed nothing until the page was reloaded.
- **Effect on learners:** One mistake makes every later program look broken, and exercises fail for no visible reason.
- **Fix:** Restore the interpreter, its modules, streams and folder before every run.
- **Done when:** The next program works normally.
- **Verified by:** Browser test: one program cannot break the next one.

## IMP-03

**Files that lessons need were missing.** Content, P0 critical. Status: Fixed 2026-12-30.

- **Files:** web/scripts/prepare.mjs, web/components/Practice.tsx
- **Evidence:** S02-L05 needs the `hunt` folder "in the course files"; the site offered no files. 16 exercises mention a file.
- **Effect on learners:** The terminal exercise was impossible for a website learner.
- **Fix:** Build course-files.zip from finished sections and link it from every exercise.
- **Done when:** The zip holds each file that lessons mention, and no internal files.
- **Verified by:** Browser test: the course files hold what the lessons mention.

## IMP-04

**A recording could hang for ever.** Correctness, P0 high. Status: Fixed 2026-12-30.

- **Files:** web/lib/python.ts, web/components/useTrace.ts
- **Evidence:** Stepping through `10 ** 10 ** 8` ran for ever, with no Stop button.
- **Effect on learners:** The learner has to reload the page and guess why.
- **Fix:** A 10-second limit, a Stop button and a clear message.
- **Done when:** The message appears and the next program runs.
- **Verified by:** Browser test: a line that never ends stops being recorded.

## IMP-05

**Progress could not be saved elsewhere.** Student data, P1 high. Status: Fixed 2026-12-30.

- **Files:** web/lib/progress.ts, web/components/ProgressPage.tsx
- **Evidence:** Progress existed only in localStorage.
- **Effect on learners:** Clearing browser data deletes months of work.
- **Fix:** Save, restore and delete on a progress page; validate restored files.
- **Done when:** Save, delete and restore give the same data; a wrong file is refused.
- **Verified by:** Unit tests for clean and merge; browser test.

## IMP-06

**Review forgot questions after one answer.** Learning, P1 high. Status: Fixed 2026-12-30.

- **Files:** web/lib/schedule.ts, web/components/Review.tsx
- **Evidence:** A missed question left Review after one correct answer.
- **Effect on learners:** Learners forget what they answered minutes after seeing the reason.
- **Fix:** Bring questions back after 1, 3, 7 and 21 days.
- **Done when:** Dates grow with success and restart after a mistake.
- **Verified by:** 6 unit tests; browser test two days later.

## IMP-07

**No way back on any page.** Navigation, P1 high. Status: Fixed 2026-12-30.

- **Files:** web/components/Back.tsx, web/app
- **Evidence:** Reported by the owner: no page had a back link, and on phones the sidebar was hidden.
- **Effect on learners:** Learners feel stuck in a lesson.
- **Fix:** A labelled way back on every page except Home; previous and next at the top of lessons.
- **Done when:** Every page type shows it.
- **Verified by:** Browser test: every page except Home has a way back.

## IMP-08

**Endless output froze Firefox.** Correctness, P1 high. Status: Fixed 2026-12-30.

- **Files:** web/public/py-worker.js, web/components/Terminal.tsx
- **Evidence:** Firefox: an endless `print` was not stopped within 60 seconds.
- **Effect on learners:** The page stops responding for Firefox users.
- **Fix:** Send large output in pieces and draw once for each frame.
- **Done when:** Stopped within the test's limit in all three engines.
- **Verified by:** Browser test in Firefox.

## IMP-09

**Pages jumped while loading.** Performance, P2 medium. Status: Fixed 2026-12-30.

- **Files:** web/app/globals.css, web/app/layout.tsx, web/components/YouTube.tsx
- **Evidence:** Lighthouse: layout shift 0.154 (lesson), 0.167 (playground), 0.213 (review); largest paint 3.0 s on video lessons.
- **Effect on learners:** Text jumps while people read; the video picture arrives late.
- **Fix:** Size-matched fonts, reserved space, smaller pictures loaded first.
- **Done when:** Shift at most 0.1 and largest paint at most 2.5 s on six pages.
- **Verified by:** npm run audit:speed.

## IMP-10

**Search ignored a quick Enter.** Usability, P2 medium. Status: Fixed 2026-12-30.

- **Files:** web/components/Header.tsx
- **Evidence:** Pressing Enter before the search list arrived did nothing.
- **Effect on learners:** Search seems broken on a slow connection.
- **Fix:** Remember the request and open the lesson when the list arrives.
- **Done when:** Search works when Enter is pressed at once.
- **Verified by:** Browser test: search finds a lesson.

## IMP-11

**Accessibility names and keyboard access.** Accessibility, P2 medium. Status: Fixed 2026-12-30.

- **Files:** web/components/Header.tsx, web/lib/markdown.ts
- **Evidence:** axe: the search button's name did not match its text on 11 page types; scrolling tables and code could not be reached by keyboard.
- **Effect on learners:** Voice control and keyboard users cannot use them.
- **Fix:** Name the button by its text; make scrolling areas focusable.
- **Done when:** No axe violations.
- **Verified by:** npm run audit:pages.

## IMP-12

**No script policy.** Security, P2 medium. Status: Fixed 2026-12-30.

- **Files:** web/scripts/csp.mjs
- **Evidence:** Pages had no script policy.
- **Effect on learners:** If markup were ever injected, its scripts would run.
- **Fix:** A policy with the hash of each built script.
- **Done when:** Pages work and no policy errors appear.
- **Verified by:** Browser tests fail on any console error.

## IMP-13

**Thin automated testing.** Testing, P2 medium. Status: Partly fixed: CI has never run.

- **Files:** web/test, web/scripts/audit.mjs, .github/workflows/ci.yml
- **Evidence:** No frontend unit tests, no picture comparison, no CI, Chrome only.
- **Effect on learners:** Defects return unnoticed.
- **Fix:** Vitest, page audit, speed budget, Firefox and WebKit, CI file.
- **Done when:** All pass here; CI passes on GitHub.
- **Verified by:** Run on GitHub.

## IMP-14

**Missing hints, sources and one word for lesson.** Content, P2 low. Status: Fixed 2026-12-30.

- **Files:** modules/S01, exercises/S01
- **Evidence:** Two exercises had one hint; three lessons linked to no documentation; three places said "lecture".
- **Effect on learners:** Less help when stuck.
- **Fix:** Add hints and checked sources; say "lesson".
- **Done when:** The content audit lists none of them.
- **Verified by:** tools/content_audit.py.

## IMP-15

**4% of lessons and no projects are finished.** Content, P1 critical for release. Status: Open.

- **Files:** modules, exercises, projects
- **Evidence:** 23 of 538 lessons and 0 of 40 projects are finished.
- **Effect on learners:** The product cannot deliver its promise.
- **Fix:** Finish Phase 1 (S04 to S10 and six projects) and offer that first.
- **Done when:** Every Phase 1 section passes `check` and a reader's review.
- **Verified by:** tools/bootcamp.py check.

## IMP-16

**Videos incomplete and not listened to.** Content, P1 medium. Status: Open.

- **Files:** videos/, web/content/youtube.json
- **Evidence:** S03 has no videos. 11 to 13 are not on YouTube. Nobody has listened to all 13.
- **Effect on learners:** The lesson format changes halfway through Phase 1.
- **Fix:** Make ten S03 videos; upload three; listen to all.
- **Done when:** Every S01 to S03 lesson opens with a film a person has approved.
- **Verified by:** Watch them.

## IMP-17

**Too little debugging practice.** Learning, P2 medium. Status: Open.

- **Files:** exercises/S02, exercises/S03
- **Evidence:** 8 of 23 exercises contain no debugging task.
- **Effect on learners:** Beginners get little practice at repairing code before S09.
- **Fix:** Add a short broken program to S03-L04, L05 and S02-L08. The installation lessons do not need one.
- **Done when:** The content audit lists only S01-L01 and the installation lessons.
- **Verified by:** tools/content_audit.py.

## IMP-18

**Lessons need an independent reader.** Content, P2 medium. Status: Open.

- **Files:** modules
- **Evidence:** In this audit 5 of 23 lessons were read in full; the rest were only measured.
- **Effect on learners:** A wrong explanation could remain.
- **Fix:** A Python teacher who did not write them reads all 23.
- **Done when:** Findings recorded and fixed.
- **Verified by:** Human review.

## IMP-19

**No screen reader test.** Accessibility, P2 medium. Status: Open.

- **Files:** web
- **Evidence:** No person has used the site with a screen reader.
- **Effect on learners:** Automatic checks find only part of the barriers.
- **Fix:** Test five tasks with VoiceOver and NVDA.
- **Done when:** Each task can be finished without help.
- **Verified by:** Human test.

## IMP-20

**No route by goal.** Onboarding, P3 low. Status: Open.

- **Files:** web/app/course
- **Evidence:** Prerequisites exist as data, but learners cannot see a route for their goal.
- **Effect on learners:** People who want only automation see 538 lessons.
- **Fix:** Let learners choose a goal and highlight that route.
- **Done when:** Choosing "automation" shows Phases 1, 2 and 5.
- **Verified by:** Browser test.

## IMP-21

**No student has been observed.** Student research, P1 high. Status: Open.

- **Files:** STUDENT_JOURNEY.md
- **Evidence:** No student has been observed.
- **Effect on learners:** Every judgement about usability is a guess.
- **Fix:** Watch five beginners for 30 minutes each.
- **Done when:** Notes from five people and a list of changes.
- **Verified by:** Human test.

## IMP-22

**Advanced tools do not exist.** Interactive learning, P3 medium. Status: Open.

- **Files:** web
- **Evidence:** Bookmarks, multi-file workspace, algorithm laboratory, skill tree and AI tutor do not exist.
- **Effect on learners:** None before S14; then projects cannot be done in the browser.
- **Fix:** Build the multi-file workspace before S14, the others with the phases that need them.
- **Done when:** See PLATFORM_ARCHITECTURE.md.
- **Verified by:** Browser tests.

## IMP-23

**Small jump on very slow connections.** Performance, P2 low. Status: Open.

- **Files:** web/app/globals.css
- **Evidence:** With a connection of 200 KB/s the outcome line on a lesson can wrap differently when its font arrives (shift 0.149). Lighthouse measures 0.
- **Effect on learners:** A small jump on very slow first visits.
- **Fix:** Tune the fallback font's width, or show fonts only when they are already loaded.
- **Done when:** Shift at most 0.1 at 200 KB/s.
- **Verified by:** Throttled browser measurement.

## IMP-24

**No feedback channel or measurement.** Growth, P4 low. Status: Open.

- **Files:** ANALYTICS_STRATEGY.md
- **Evidence:** Nothing is measured, and there is no way to report a mistake in a lesson.
- **Effect on learners:** Problems stay unknown after launch.
- **Fix:** A "report a problem" link first; anonymous counts later, after the owner agrees.
- **Done when:** A learner can report a problem in two clicks.
- **Verified by:** Browser test.

## IMP-25

**Two renderers.** Maintainability, P3 low. Status: Open.

- **Files:** tools/render.py, site/, presentations/
- **Evidence:** Slides and lessons are also rendered as older standalone pages, beside the website.
- **Effect on learners:** Two versions of the same page to keep working.
- **Fix:** Retire `site/` when the website is deployed, and keep only the checks it provides.
- **Done when:** One renderer.
- **Verified by:** Code review.
