# Progress and Handoff

Read this first when resuming work. Update it at the end of every session.

## Current state

- **Finished:** Batch 0, the foundation: curriculum, plan, style guide, lecture template and tools.
- **Not started:** all lecture content. No scripts, exercises, slides, projects or publishing copy exist yet.
- **Next action:** Batch A, the pilot. Begin with S01, then S02 and S03.
- **Waiting on the instructor:** the open decisions below. None of them blocks S01.

## How to resume

1. Read `STYLE_GUIDE.md`, then the decisions and roadmap in `COURSE_PLAN.md`.
2. Run `uv run tools/bootcamp.py validate` and `uv run pytest`. Both should pass before you change anything.
3. Follow "Steps for each section" in `COURSE_PLAN.md`.
4. Never mark a lecture `human_reviewed`, `recorded` or `published` on the instructor's behalf.

## Status by section

Statuses come from `curriculum/data/status.yaml`. `validated` means the automated checks pass, not that a person has approved it.

<!-- BEGIN STATUS -->
| Section | Title | Lectures | planned | drafted | validated | human_reviewed | recorded | published |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| S01 | Welcome: How Programming Works | 5 | 5 |  |  |  |  |  |
| S02 | Setting Up Your Tools | 8 | 8 |  |  |  |  |  |
| S03 | First Programs: Syntax, Variables and Input | 10 | 10 |  |  |  |  |  |
| S04 | Strings and Text | 7 | 7 |  |  |  |  |  |
| S05 | Operators and Decisions | 8 | 8 |  |  |  |  |  |
| S06 | Loops | 8 | 8 |  |  |  |  |  |
| S07 | Collections: Lists, Tuples, Sets, Dictionaries | 10 | 10 |  |  |  |  |  |
| S08 | Functions and Scope | 9 | 9 |  |  |  |  |  |
| S09 | Debugging Fundamentals | 6 | 6 |  |  |  |  |  |
| S10 | Phase 1 Projects | 7 | 7 |  |  |  |  |  |
| S11 | Object-Oriented Programming: Classes and Objects | 7 | 7 |  |  |  |  |  |
| S12 | Object-Oriented Programming: Working Together | 8 | 8 |  |  |  |  |  |
| S13 | Errors, Files and Data Formats | 8 | 8 |  |  |  |  |  |
| S14 | Modules, Packages and Environments | 7 | 7 |  |  |  |  |  |
| S15 | Comprehensions and Functional Tools | 6 | 6 |  |  |  |  |  |
| S16 | Iterators, Generators, Closures and Decorators | 9 | 9 |  |  |  |  |  |
| S17 | Text Patterns, Dates and Times | 7 | 7 |  |  |  |  |  |
| S18 | Type Hints and Static Checking | 5 | 5 |  |  |  |  |  |
| S19 | Bridge: First Commits and First Tests | 5 | 5 |  |  |  |  |  |
| S20 | Phase 2 Projects | 7 | 7 |  |  |  |  |  |
| S21 | The Object Model and Memory | 8 | 8 |  |  |  |  |  |
| S22 | Magic Methods and Context Managers | 6 | 6 |  |  |  |  |  |
| S23 | Descriptors and Metaclasses | 5 | 5 |  |  |  |  |  |
| S24 | Advanced Typing and Functional Programming | 7 | 7 |  |  |  |  |  |
| S25 | Threads, Processes and the GIL | 8 | 8 |  |  |  |  |  |
| S26 | Asynchronous Programming with asyncio | 7 | 7 |  |  |  |  |  |
| S27 | Profiling and Performance | 6 | 6 |  |  |  |  |  |
| S28 | Software Design | 9 | 9 |  |  |  |  |  |
| S29 | Packaging and Publishing | 4 | 4 |  |  |  |  |  |
| S30 | Phase 3 Projects | 7 | 7 |  |  |  |  |  |
| S31 | Big O, Arrays and Window Techniques | 9 | 9 |  |  |  |  |  |
| S32 | Linked Lists, Stacks and Queues | 8 | 8 |  |  |  |  |  |
| S33 | Hash Maps and Recursion | 7 | 7 |  |  |  |  |  |
| S34 | Searching and Sorting | 7 | 7 |  |  |  |  |  |
| S35 | Trees, Heaps and Priority Queues | 7 | 7 |  |  |  |  |  |
| S36 | Graphs: BFS and DFS | 7 | 7 |  |  |  |  |  |
| S37 | Backtracking and Greedy Algorithms | 5 | 5 |  |  |  |  |  |
| S38 | Dynamic Programming | 7 | 7 |  |  |  |  |  |
| S39 | Interview Problem-Solving Strategy | 4 | 4 |  |  |  |  |  |
| S40 | Files, the System and Command-Line Tools | 7 | 7 |  |  |  |  |  |
| S41 | Spreadsheets, PDFs and Reports | 6 | 6 |  |  |  |  |  |
| S42 | Email and REST APIs | 5 | 5 |  |  |  |  |  |
| S43 | Web Scraping and Browser Automation | 6 | 6 |  |  |  |  |  |
| S44 | Scheduling, Logging and Recovery | 5 | 5 |  |  |  |  |  |
| S45 | Phase 5 Projects | 6 | 6 |  |  |  |  |  |
| S46 | Relational Thinking and SQL with SQLite | 7 | 7 |  |  |  |  |  |
| S47 | PostgreSQL, Relationships and Queries | 10 | 10 |  |  |  |  |  |
| S48 | SQLAlchemy and Alembic | 7 | 7 |  |  |  |  |  |
| S49 | MongoDB and Redis | 5 | 5 |  |  |  |  |  |
| S50 | Database Performance, Security and Project | 6 | 6 |  |  |  |  |  |
| S51 | HTTP, REST and the Framework Landscape | 7 | 7 |  |  |  |  |  |
| S52 | FastAPI Foundations | 9 | 9 |  |  |  |  |  |
| S53 | Data-Driven APIs | 9 | 9 |  |  |  |  |  |
| S54 | Authentication, Authorization and API Security | 9 | 9 |  |  |  |  |  |
| S55 | Real Time, Background Work and Scale | 5 | 5 |  |  |  |  |  |
| S56 | Production Deployment | 5 | 5 |  |  |  |  |  |
| S57 | Phase 7 Projects | 8 | 8 |  |  |  |  |  |
| S58 | NumPy and Pandas | 8 | 8 |  |  |  |  |  |
| S59 | Cleaning, Exploring and Visualizing Data | 7 | 7 |  |  |  |  |  |
| S60 | Statistics and Probability for Developers | 5 | 5 |  |  |  |  |  |
| S61 | Supervised Learning with scikit-learn | 8 | 8 |  |  |  |  |  |
| S62 | Evaluation, Features and Clustering | 5 | 5 |  |  |  |  |  |
| S63 | Shipping Models and Phase 8 Projects | 6 | 6 |  |  |  |  |  |
| S64 | LLM Foundations and APIs | 7 | 7 |  |  |  |  |  |
| S65 | Embeddings and RAG | 8 | 8 |  |  |  |  |  |
| S66 | LangChain and LangGraph | 5 | 5 |  |  |  |  |  |
| S67 | Tools, Agents, MCP and Memory | 6 | 6 |  |  |  |  |  |
| S68 | LLM Evaluation, Safety and Production | 6 | 6 |  |  |  |  |  |
| S69 | Phase 9 Projects | 6 | 6 |  |  |  |  |  |
| S70 | Git, GitHub and Code Quality | 7 | 7 |  |  |  |  |  |
| S71 | Testing in Depth | 6 | 6 |  |  |  |  |  |
| S72 | Docker and Docker Compose | 5 | 5 |  |  |  |  |  |
| S73 | CI/CD, Configuration and Cloud | 5 | 5 |  |  |  |  |  |
| S74 | Observability and Application Security | 5 | 5 |  |  |  |  |  |
| S75 | Capstone 1: Personal Finance and Expense Management API | 5 | 5 |  |  |  |  |  |
| S76 | Capstone 2: Intelligent Business Automation Platform | 5 | 5 |  |  |  |  |  |
| S77 | Capstone 3: E-commerce Backend with Payments | 5 | 5 |  |  |  |  |  |
| S78 | Capstone 4: Machine Learning Prediction Service | 5 | 5 |  |  |  |  |  |
| S79 | Capstone 5: Agentic AI Knowledge Assistant | 5 | 5 |  |  |  |  |  |
| S80 | Portfolio, Resume and Finding Work | 4 | 4 |  |  |  |  |  |
| S81 | Interviews, System Design and Roadmaps | 7 | 7 |  |  |  |  |  |
<!-- END STATUS -->

## Open decisions for the instructor

| # | Question | Working assumption |
|---|---|---|
| 1 | Who appears as the instructor, and which true background details may be used? | Placeholders marked `[INSTRUCTOR …]` |
| 2 | Launch complete, or launch early and add phases? | Launch complete |
| 3 | What license applies to student code and to course text? | All rights reserved until decided |
| 4 | On camera, screen only, or both? | Screen with short on-camera section openings |

## Log

| Date | Work | Notes |
|---|---|---|
| 2026-12-29 | Batch 0 | First draft was 113.6 hours. Lectures were shortened to fit the 100-hour limit with room to spare; no topic was removed. |
