# Quality Scorecard

Date: 2026-12-30. Scored by the AI that built the platform, so treat the judgement parts as a self-assessment. Missing features and unwritten lessons earn nothing. Unverified items earn nothing or part marks, as noted.

| Area | Max | Baseline | Now |
|---|---:|---:|---:|
| Educational quality | 20 | 9.5 | 11.5 |
| Visual design | 15 | 12 | 12.5 |
| User experience | 15 | 9 | 12 |
| Interactive learning | 15 | 8 | 9.5 |
| Code correctness | 10 | 7.5 | 9.5 |
| Performance | 8 | 5.5 | 7 |
| Security | 7 | 4 | 6 |
| Accessibility | 5 | 3.5 | 4 |
| Maintainability | 5 | 3 | 4 |
| **Total** | **100** | **62** | **76** |

**Release needs 90. This is not ready for release as the full product.** No amount of polishing closes the gap: about 11 of the missing 24 points are lessons, projects and tools that do not exist yet.

## Evidence

| Area | Points | Why |
|---|---|---|
| Educational quality | 9 of 10 for the finished lessons | Every example's output is proved; all 23 measured; grade 3 to 7. One point held back: no independent reader (IMP-18) |
| | 0.2 of 5 for coverage | 23 of 538 lessons |
| | 2.3 of 3 for learning alone | Files, hints, checks, review and next steps now work. Not observed with learners. Baseline 0.8: one exercise was impossible |
| | 0 of 2 for projects | None written |
| Visual design | 12.5 | Consistent system; no overflow in 156 views; both themes. Rest held back: nobody independent has judged it |
| User experience | 12 | Way back, saved progress, search, no sign-up. Missing: sync, goal routes, a way to report problems, observed learners |
| Interactive learning | 9.5 | Working: run, edit, step through, objects, checks, hints, search, notes, spaced review, downloads. Missing: several files, algorithm laboratory, tutor, skill tree, personal paths, bookmarks |
| Code correctness | 9.5 | Three engines and two Python versions pass. Half a point held back: installation lessons not run on real computers |
| Performance | 7 | Six pages at 96 to 100. One point held back: no field data, INP unknown |
| Security | 6 | Attacks repeated and stopped. One point held back: no independent review, headers not checked live |
| Accessibility | 4 | axe and Lighthouse clean. One point held back: no screen reader test |
| Maintainability | 4 | Typed, tested, documented. One point held back: CI has never run, and two renderers remain |

## The shortest way to 90

| Step | Gain, about |
|---|---:|
| Finish Phase 1 with its six projects and present **Phase 1 as the first product**. Coverage and projects are then scored against what is offered | 6 |
| Multi-file workspace, goal routes, bookmarks | 3 |
| Watch five beginners and fix what stops them; independent design and lesson review | 4 |
| Screen reader test, security review, live check, CI | 3 |

That leads to about 92. The estimate assumes that the reviews go well.
