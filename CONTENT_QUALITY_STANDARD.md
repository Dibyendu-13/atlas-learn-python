# Content Quality Standard

A section is `complete` when `tools/bootcamp.py check` passes, a reader who did not write it has gone through `PEDAGOGICAL_STANDARD.md`, and the website tests pass.

## Reader's review

1. Do the exercise from the page alone, with nothing else open. Can it be finished?
2. Change one line in each example. Does the explanation still predict the result?
3. Read every wrong quiz option. Would somebody really choose it? Does the reason help them?
4. Open each source. Does it support the sentence that uses it?
5. Read one page aloud. Rewrite what makes you stumble.

**State of this review:** in the audit of 2026-12-30, S01-L01, S01-L04, S02-L05, S03-L02 and S03-L06 were read in full by the AI that maintains this repository, which also wrote them. That is not an independent review (IMP-18). It did find that the S02-L05 exercise could not be done on the website.

## Measurements

Written by `uv run tools/content_audit.py --write`. "Outputs proved" counts programs whose printed result is compared with a real run on Python 3.14 and 3.15. "Grade" is the Flesch-Kincaid school grade; it counts sentence and word length and knows nothing about clarity.

<!-- BEGIN CONTENT AUDIT -->
| id | outcome | minutes to read | grade | programs | outputs proved | visuals | mistakes | hints | debugging | auto-graded | solution words | questions | industry | sources | calls itself a lecture |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| S01-L01 | yes | 6 | 4.8 | 0 | 0 | 2 | 4 | 2 | no | no | 245 | 3 | yes | 1 | 0 |
| S01-L02 | yes | 5 | 5.9 | 2 | 2 | 2 | 4 | 2 | yes | no | 372 | 4 | yes | 1 | 0 |
| S01-L03 | yes | 6 | 4.9 | 1 | 1 | 1 | 3 | 2 | yes | no | 279 | 3 | yes | 1 | 0 |
| S01-L04 | yes | 6 | 6.6 | 4 | 4 | 2 | 3 | 2 | yes | no | 219 | 3 | yes | 1 | 0 |
| S01-L05 | yes | 6 | 3.9 | 2 | 2 | 1 | 4 | 2 | yes | no | 257 | 3 | yes | 1 | 0 |
| S02-L01 | yes | 7 | 4.2 | 2 | 2 | 2 | 5 | 2 | yes | yes | 250 | 4 | yes | 3 | 0 |
| S02-L02 | yes | 7 | 4.9 | 2 | 2 | 2 | 5 | 2 | no | no | 337 | 4 | yes | 2 | 0 |
| S02-L03 | yes | 7 | 5.2 | 2 | 2 | 2 | 5 | 2 | no | no | 316 | 4 | yes | 3 | 0 |
| S02-L04 | yes | 7 | 4.5 | 2 | 2 | 2 | 5 | 2 | no | no | 329 | 3 | yes | 6 | 0 |
| S02-L05 | yes | 8 | 3.7 | 1 | 1 | 3 | 5 | 2 | no | no | 252 | 4 | yes | 3 | 0 |
| S02-L06 | yes | 8 | 4.6 | 2 | 2 | 3 | 5 | 2 | yes | yes | 252 | 4 | yes | 7 | 0 |
| S02-L07 | yes | 7 | 4.7 | 2 | 2 | 2 | 5 | 2 | yes | yes | 262 | 3 | yes | 5 | 0 |
| S02-L08 | yes | 8 | 5.1 | 3 | 3 | 3 | 4 | 2 | no | yes | 330 | 4 | yes | 3 | 0 |
| S03-L01 | yes | 7 | 5.2 | 8 | 8 | 2 | 4 | 3 | yes | yes | 399 | 4 | yes | 2 | 0 |
| S03-L02 | yes | 7 | 4.0 | 7 | 6 | 3 | 3 | 3 | yes | yes | 286 | 4 | yes | 1 | 0 |
| S03-L03 | yes | 6 | 5.1 | 7 | 7 | 2 | 4 | 2 | yes | yes | 294 | 4 | yes | 2 | 0 |
| S03-L04 | yes | 7 | 5.0 | 9 | 9 | 3 | 4 | 3 | no | yes | 427 | 4 | yes | 4 | 0 |
| S03-L05 | yes | 5 | 4.4 | 8 | 8 | 2 | 3 | 2 | no | yes | 321 | 4 | yes | 3 | 0 |
| S03-L06 | yes | 6 | 4.4 | 5 | 5 | 2 | 4 | 3 | yes | yes | 252 | 4 | yes | 1 | 0 |
| S03-L07 | yes | 6 | 4.6 | 9 | 9 | 2 | 4 | 3 | yes | yes | 254 | 4 | yes | 2 | 0 |
| S03-L08 | yes | 6 | 4.5 | 7 | 7 | 2 | 5 | 3 | yes | yes | 257 | 4 | yes | 1 | 0 |
| S03-L09 | yes | 6 | 4.0 | 7 | 7 | 2 | 5 | 3 | yes | yes | 328 | 4 | yes | 2 | 0 |
| S03-L10 | yes | 7 | 3.1 | 5 | 5 | 2 | 4 | 3 | yes | yes | 296 | 4 | yes | 2 | 0 |

23 lectures measured, 8 with something to improve.

- S01-L01: the exercise has no debugging
- S02-L02: the exercise has no debugging
- S02-L03: the exercise has no debugging
- S02-L04: the exercise has no debugging
- S02-L05: the exercise has no debugging
- S02-L08: the exercise has no debugging
- S03-L04: the exercise has no debugging
- S03-L05: the exercise has no debugging
<!-- END CONTENT AUDIT -->

The remaining notes are IMP-17. Installing software, moving between folders and planning study time have nothing to debug, so those five lessons, S01-L01 and S02-L02 to L05, are accepted as they are.
