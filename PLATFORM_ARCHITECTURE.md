# Platform Architecture

What exists on 2026-12-30, then what is proposed. Nothing in "Proposed" has been built.

## What exists

The product is a static website. There is no server of ours, no database and no account. Every visitor gets the same files, and their work stays in their own browser.

```text
curriculum/ modules/ exercises/ quizzes/ ...   course content, checked by tools/bootcamp.py
        |  read while the site is built
web/ (Next.js static export) --> out/ --> any static host (planned: Netlify)
        |
Browser: pages + py-worker.js (Python in WebAssembly) + input-worker.js (typed answers)
         + localStorage (progress, code, notes) + YouTube player (after a click)
```

| Part | Where | Notes |
|---|---|---|
| Content to pages | `web/lib/content.ts`, `web/lib/markdown.ts` | Runs only during the build |
| Python | `web/public/py-worker.js`, `web/lib/python.ts` | Pyodide in a Web Worker. The page can end it at any time |
| Typed answers | `web/public/input-worker.js` | A service worker holds the program's question until the learner answers |
| Step-by-step view | `tools/recorder.py`, `web/components/Stepper.tsx` | Lines, names, objects, output and function calls |
| Grading | `check()` in `web/lib/python.ts` | Runs the learner's program and the solution on the same inputs and compares |
| Progress | `web/lib/progress.ts`, `web/lib/schedule.ts` | One localStorage entry, validated when read |

### Running learners' programs

A program never runs in the page itself. It runs in a separate worker that:

- can be stopped at any moment, including inside an endless loop
- starts from a clean interpreter state and an empty folder each time
- can contact this site but no other (Content-Security-Policy on `py-worker.js`)
- is cut off after 100,000 characters of output, 400 recorded steps, or 10 seconds when grading or recording
- has the memory limit of 32-bit WebAssembly, and reports a `MemoryError` beyond it

### Limits of this design

- Progress does not follow a learner to another device, except by saving and restoring a file.
- Tests and solutions are in the page, so a determined learner can read them. That is acceptable for self-study. It is not acceptable for certificates.
- Libraries with parts that Pyodide does not provide, real threads, servers and databases such as PostgreSQL cannot run here. Phases 6, 7 and parts of 3, 8 and 9 need another answer.

## Feature status

| Feature | Status | Evidence or gap |
|---|---|---|
| Python in the browser | Implemented | Browser tests in three engines |
| Code editor, terminal output | Implemented | Same |
| Execution, name and object visualization | Implemented | Stepper on every program |
| Automated exercise checks | Implemented | Solution passes and starter fails, for every graded exercise |
| Several test cases per exercise | Implemented | Visible in the page source, so not truly hidden |
| Progressive hints | Implemented | Fixed hints. 21 of 23 exercises had two or more at the start of the audit, 23 of 23 now |
| Search | Implemented | Titles, outcomes and terms |
| Progress tracking | Implemented | Per browser, with save and restore |
| Spaced review | Implemented 2026-12-30 | 1, 3, 7 and 21 days |
| Notes | Implemented 2026-12-30 | One note for each lesson |
| Downloads | Implemented 2026-12-30 | Course files and printable cheat sheets |
| Bookmarks | Missing | "Continue" remembers one lesson |
| Multi-file workspaces | Missing | Needed from S14 |
| Algorithm animation laboratory | Missing | Planned with Phase 4 |
| AI tutor | Missing | Needs a server, a budget and the safeguards in SECURITY_AUDIT.md |
| Skill tree, personal paths | Missing | Prerequisites exist as data in `curriculum/data` |
| Project milestones | Missing | No project has been written yet |
| Accounts, sync, payment | Missing | Owner's decision |
| Server-side execution | Missing | Not needed before S14 |

## Proposed, in the order it becomes necessary

1. **Multi-file workspace (before S14).** Extend the worker's folder to hold several files. No server.
2. **Accounts and sync (before selling access).** A managed service for sign-in and a small database with one row per learner and row-level access rules. Keep the browser copy as the working copy, so the site still works offline. `merge()` in `progress.ts` already defines how two copies are joined.
3. **Server-side execution (before Phases 6 and 7).** Compare three choices first: a hosted sandbox service, short-lived containers under gVisor or Firecracker, and not hosting it at all but guiding learners to run the project on their own computer. The last is free, safe and closer to real work, so it is the default until learners show it fails.
4. **AI tutor (after accounts).** Hints only, limited per learner, with the lesson text as context.
