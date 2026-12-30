# Release Checklist

Nothing is deployed. Only the owner decides to publish. A failed item in the first group blocks release, whatever the score.

## Must pass

- [x] No open P0 issue
- [x] Every open lesson passes `check` on Python 3.14 and 3.15
- [x] Browser tests pass in Chrome, Firefox and WebKit
- [x] No broken internal link
- [x] No known critical vulnerability
- [x] axe finds nothing; every speed budget is met
- [ ] Score of 90 or more in `QUALITY_SCORECARD.md`
- [ ] Phase 1 is complete, or the page says clearly what is being offered (IMP-15)
- [ ] CI has passed on GitHub (IMP-13)
- [ ] A person has listened to every published video (IMP-16)
- [ ] Five beginners have been observed, and the worst problems fixed (IMP-21)

## On the live address

- [ ] Headers arrive as written in `web/public/_headers`
- [ ] A typed answer reaches a program, and a video plays
- [ ] Tested on a real iPhone, a real Android phone, Safari on a Mac, and Windows
- [ ] `URL` is set, so that the sitemap has the right address

## The owner provides

- [ ] Domain name
- [ ] Price, terms, refund rule and privacy notice, if anything is sold or collected
- [ ] An address for learners' questions
