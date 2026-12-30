# Progress and Handoff

Read this first when resuming work. Update it at the end of every session.

## Current state

- **Direction:** a standalone self-study product for our own platform. No marketplace rules, no approval stops, and no instructor details needed.
- **Finished:** Batch 0 (planning and tools) and Batch A, the quality benchmark: S01, S02 and S03. That is 23 of 538 lectures, with section quizzes and three practical assessments.
- **Next action:** Batch B, starting with S04, then S05 to S10, the six Phase 1 projects and the Phase 1 examination.
- **Explainer videos come first.** The owner approved the style and English narration on 2026-12-29. Every topic gets a short animated story with Leo and Bolt. Sections 1 and 2 are done (13 videos). Next: S03, then new sections with a video for each lesson. Read `videos/README.md` first.
- **Videos will be hosted on YouTube.** The owner created the channel @PythonDeveloperBootcamp on 2026-12-29. Titles, descriptions and the artwork source are in `videos/youtube`. Videos 01 to 10 were published as Unlisted on 2026-12-30, with titles, descriptions, tags, "not made for kids", "Yes, AI was used", and two Unlisted playlists. The owner approved this. IDs: S01-L01 Unzv8YsvEWE, S01-L02 l2IzKPh2c-I, S01-L03 vThKc9Ly6tM, S01-L04 5mrAi4i-FQs, S01-L05 gAIJj4PpQoI, S02-L01 2rYphJuscfY, S02-L02 wM6Q4fcqzaw, S02-L03 xcK4-qXpFvw, S02-L04 nPelHXAh_vs, S02-L05 0kRAhjFA80w. Still to upload: 11 to 13 (S02-L06 to L08). The owner still has to add the custom thumbnails and the .srt subtitles. All ten are in `web/content/youtube.json` and were seen playing embedded in a page on another site. Lessons without an address there play the site's own copy. Keep videos Unlisted or Public, because private ones do not play on other sites.
- **Quality work:** read `IMPROVEMENT_BACKLOG.md` for open issues and `TESTING_STRATEGY.md` for every check. After a change to the website run `npm test` and `npm run audit:pages` in `web/`.
- **Website:** `web/` is a separate site for Netlify (Next.js static export with Pyodide). It reads lessons marked `complete` straight from this repository, so new sections appear at the next build. It has not been deployed. Only the owner decides when to publish.
- **Each coded exercise needs `checks.yaml`** beside `starter.py` when its output can be graded. The format is described in `check_grading` in `tools/bootcamp.py`, which proves that the solution passes and the starter does not.

## How to resume

1. Read `STYLE_GUIDE.md`, then the decisions, lecture contents and roadmap in `COURSE_PLAN.md`.
2. Run `uv run tools/bootcamp.py validate` and `uv run pytest`. Both should pass before you change anything.
3. Open `site/index.html` and read one S01 lecture to see the expected quality. If `site/` is missing, run `uv run tools/bootcamp.py render all`.
4. Follow "Steps for each section" in `COURSE_PLAN.md`, starting at the next action above.
5. After finishing a section, run `uv run tools/content_audit.py --write`, then `npm run build` and `npm test` in `web/`.
6. Do not publish, upload or push anything.

When several writers work in parallel, give each one its own lectures and `templates/WRITER_BRIEF.md`. Only one person or agent edits the plan files, `tools/`, `status.yaml` or commits.

## Status by section

Statuses come from `curriculum/data/status.yaml`. `complete` means that automated checks pass and the material has been reviewed.

<!-- BEGIN STATUS -->
| Section | Title | Lectures | planned | drafted | complete |
|---|---|---:|---:|---:|---:|
| S01 | Welcome: How Programming Works | 5 |  |  | 5 |
| S02 | Setting Up Your Tools | 8 |  |  | 8 |
| S03 | First Programs: Syntax, Variables and Input | 10 |  |  | 10 |
| S04 | Strings and Text | 7 | 7 |  |  |
| S05 | Operators and Decisions | 8 | 8 |  |  |
| S06 | Loops | 8 | 8 |  |  |
| S07 | Collections: Lists, Tuples, Sets, Dictionaries | 10 | 10 |  |  |
| S08 | Functions and Scope | 9 | 9 |  |  |
| S09 | Debugging Fundamentals | 6 | 6 |  |  |
| S10 | Phase 1 Projects | 7 | 7 |  |  |
| S11 | Object-Oriented Programming: Classes and Objects | 7 | 7 |  |  |
| S12 | Object-Oriented Programming: Working Together | 8 | 8 |  |  |
| S13 | Errors, Files and Data Formats | 8 | 8 |  |  |
| S14 | Modules, Packages and Environments | 7 | 7 |  |  |
| S15 | Comprehensions and Functional Tools | 6 | 6 |  |  |
| S16 | Iterators, Generators, Closures and Decorators | 9 | 9 |  |  |
| S17 | Text Patterns, Dates and Times | 7 | 7 |  |  |
| S18 | Type Hints and Static Checking | 5 | 5 |  |  |
| S19 | Bridge: First Commits and First Tests | 5 | 5 |  |  |
| S20 | Phase 2 Projects | 7 | 7 |  |  |
| S21 | The Object Model and Memory | 8 | 8 |  |  |
| S22 | Magic Methods and Context Managers | 6 | 6 |  |  |
| S23 | Descriptors and Metaclasses | 5 | 5 |  |  |
| S24 | Advanced Typing and Functional Programming | 7 | 7 |  |  |
| S25 | Threads, Processes and the GIL | 8 | 8 |  |  |
| S26 | Asynchronous Programming with asyncio | 7 | 7 |  |  |
| S27 | Profiling and Performance | 6 | 6 |  |  |
| S28 | Software Design | 9 | 9 |  |  |
| S29 | Packaging and Publishing | 4 | 4 |  |  |
| S30 | Phase 3 Projects | 7 | 7 |  |  |
| S31 | Big O, Arrays and Window Techniques | 9 | 9 |  |  |
| S32 | Linked Lists, Stacks and Queues | 8 | 8 |  |  |
| S33 | Hash Maps and Recursion | 7 | 7 |  |  |
| S34 | Searching and Sorting | 7 | 7 |  |  |
| S35 | Trees, Heaps and Priority Queues | 7 | 7 |  |  |
| S36 | Graphs: BFS and DFS | 7 | 7 |  |  |
| S37 | Backtracking and Greedy Algorithms | 5 | 5 |  |  |
| S38 | Dynamic Programming | 7 | 7 |  |  |
| S39 | Interview Problem-Solving Strategy | 4 | 4 |  |  |
| S40 | Files, the System and Command-Line Tools | 7 | 7 |  |  |
| S41 | Spreadsheets, PDFs and Reports | 6 | 6 |  |  |
| S42 | Email and REST APIs | 5 | 5 |  |  |
| S43 | Web Scraping and Browser Automation | 6 | 6 |  |  |
| S44 | Scheduling, Logging and Recovery | 5 | 5 |  |  |
| S45 | Phase 5 Projects | 6 | 6 |  |  |
| S46 | Relational Thinking and SQL with SQLite | 7 | 7 |  |  |
| S47 | PostgreSQL, Relationships and Queries | 10 | 10 |  |  |
| S48 | SQLAlchemy and Alembic | 7 | 7 |  |  |
| S49 | MongoDB and Redis | 5 | 5 |  |  |
| S50 | Database Performance, Security and Project | 6 | 6 |  |  |
| S51 | HTTP, REST and the Framework Landscape | 7 | 7 |  |  |
| S52 | FastAPI Foundations | 9 | 9 |  |  |
| S53 | Data-Driven APIs | 9 | 9 |  |  |
| S54 | Authentication, Authorization and API Security | 9 | 9 |  |  |
| S55 | Real Time, Background Work and Scale | 5 | 5 |  |  |
| S56 | Production Deployment | 5 | 5 |  |  |
| S57 | Phase 7 Projects | 8 | 8 |  |  |
| S58 | NumPy and Pandas | 8 | 8 |  |  |
| S59 | Cleaning, Exploring and Visualizing Data | 7 | 7 |  |  |
| S60 | Statistics and Probability for Developers | 5 | 5 |  |  |
| S61 | Supervised Learning with scikit-learn | 8 | 8 |  |  |
| S62 | Evaluation, Features and Clustering | 5 | 5 |  |  |
| S63 | Shipping Models and Phase 8 Projects | 6 | 6 |  |  |
| S64 | LLM Foundations and APIs | 7 | 7 |  |  |
| S65 | Embeddings and RAG | 8 | 8 |  |  |
| S66 | LangChain and LangGraph | 5 | 5 |  |  |
| S67 | Tools, Agents, MCP and Memory | 6 | 6 |  |  |
| S68 | LLM Evaluation, Safety and Production | 6 | 6 |  |  |
| S69 | Phase 9 Projects | 6 | 6 |  |  |
| S70 | Git, GitHub and Code Quality | 7 | 7 |  |  |
| S71 | Testing in Depth | 6 | 6 |  |  |
| S72 | Docker and Docker Compose | 5 | 5 |  |  |
| S73 | CI/CD, Configuration and Cloud | 5 | 5 |  |  |
| S74 | Observability and Application Security | 5 | 5 |  |  |
| S75 | Capstone 1: Personal Finance and Expense Management API | 5 | 5 |  |  |
| S76 | Capstone 2: Intelligent Business Automation Platform | 5 | 5 |  |  |
| S77 | Capstone 3: E-commerce Backend with Payments | 5 | 5 |  |  |
| S78 | Capstone 4: Machine Learning Prediction Service | 5 | 5 |  |  |
| S79 | Capstone 5: Agentic AI Knowledge Assistant | 5 | 5 |  |  |
| S80 | Portfolio, Resume and Finding Work | 4 | 4 |  |  |
| S81 | Interviews, System Design and Roadmaps | 7 | 7 |  |  |
<!-- END STATUS -->

## Known limits

- Automated checks cannot judge teaching quality. No real learner has tested any lecture yet.
- Installation steps for Windows and macOS are written from official documentation; they have not been run on those systems. The same is true of the VS Code and PyCharm steps, and of a few sample error messages from Windows.
- Phase 1 needs project folders with their own `pyproject.toml`; `tools/bootcamp.py` does not check projects or phase examinations yet. Add that in Batch B.

## Log

| Date | Work | Notes |
|---|---|---|
| 2026-12-29 | Batch 0 | First draft was 113.6 hours. Lectures were shortened to fit the 100-hour limit; no topic was removed. |
| 2026-12-29 | New direction | Marketplace limits and approval stops removed. Assessment plan expanded. Rendering tools, step-through demos and an offline site added. |
| 2026-12-29 | S01 | First finished section and example of expected quality. |
| 2026-12-29 | S02, S03 | Written in parallel and reviewed. Fixed during review: quiz answers were visible before answering, long code was cut off in demos, and links between lessons broke on the site. Each now has a check or test, except the demo width. Checked on 3.14 and on the final 3.15 release. |
| 2026-12-29 | Website | Interactive site built and tested in Chrome: live examples, step-through with name tags, graded exercises, quizzes, review of missed questions, slides, search and saved progress. |
| 2026-12-29 | Pilot video | S01-L02 rendered and placed on the site. Rendering took 12 minutes on 2 cores, and speech recognition was used to check the voice. |
| 2026-12-29 | Section 1 videos | S01-L01, L03, L04 and L05 made with the shared kit in `videos/kit`. Rendering takes 2 to 3 minutes each. |
| 2026-12-30 | YouTube support | Lessons can play YouTube videos (`web/content/youtube.json`). `input()` now waits with a service worker instead of shared memory, so the site no longer needs the cross-origin headers. Checked in Chrome only. |
| 2026-12-30 | Section 2 videos | S02-L01 to L08 made, with windows, terminals and furniture in `videos/kit/tools.js`. Upload files are in `youtube-uploads` beside the project. |
| 2026-12-30 | Website redesign | New design built around Leo and Bolt on every page, light and dark themes, a home page where Bolt says what a program prints, lesson pictures, a two-pane playground. Removed old development headers that blocked YouTube in `npm run dev`. All browser tests pass, and an axe audit of ten pages found no problems at two sizes in both themes. Checked in Chrome only. |
| 2026-12-30 | Platform audit | Baseline 62, now 76 of 100 (`QUALITY_SCORECARD.md`). 25 issues in `IMPROVEMENT_BACKLOG.md`, 13 fixed: worker isolation and clean runs, recording limit, course files, spaced review, saved progress, notes, cheat sheets, a way back on every page, layout shift, Firefox. Tests now run in Chrome, Firefox and WebKit. |
