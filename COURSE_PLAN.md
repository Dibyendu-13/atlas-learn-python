# Course Plan

**The Complete Python Developer Bootcamp: Zero to Professional**

For absolute beginners, college students, career switchers and working developers. No programming knowledge is assumed. Learners build from the first section and finish with five portfolio systems.

The curriculum lives in `curriculum/data/*.yaml`. The tables between `BEGIN` and `END` markers, and every `curriculum/*.md` page, are generated from it. Edit the data, then run `uv run tools/bootcamp.py build`.

## Curriculum and duration

<!-- BEGIN PHASES -->
| Phase | Sections | Lectures | Video |
|---|---|---:|---:|
| [Phase 1: Python Fundamentals](curriculum/01-python-fundamentals.md) | S01–S10 | 78 | 11h 24m |
| [Phase 2: Intermediate Python](curriculum/02-intermediate-python.md) | S11–S20 | 69 | 11h 11m |
| [Phase 3: Advanced Python](curriculum/03-advanced-python.md) | S21–S30 | 67 | 10h 56m |
| [Phase 4: Data Structures and Algorithms](curriculum/04-data-structures-and-algorithms.md) | S31–S39 | 61 | 11h 08m |
| [Phase 5: Python Automation](curriculum/05-python-automation.md) | S40–S45 | 35 | 5h 55m |
| [Phase 6: Databases and SQL](curriculum/06-databases-and-sql.md) | S46–S50 | 35 | 6h 08m |
| [Phase 7: Backend Web Development](curriculum/07-backend-web-development.md) | S51–S57 | 52 | 9h 16m |
| [Phase 8: Data Science and Machine Learning](curriculum/08-data-science-and-machine-learning.md) | S58–S63 | 39 | 6h 52m |
| [Phase 9: AI and LLM Engineering](curriculum/09-ai-and-llm-engineering.md) | S64–S69 | 38 | 6h 58m |
| [Phase 10: Professional Software Engineering](curriculum/10-professional-software-engineering.md) | S70–S74 | 28 | 4h 47m |
| [Capstone Projects](curriculum/11-capstone-projects.md) | S75–S79 | 25 | 6h 20m |
| [Phase 11: Career Preparation](curriculum/12-career-preparation.md) | S80–S81 | 11 | 1h 51m |
| **Total** | **81** | **538** | **92h 46m** |
<!-- END PHASES -->

Durations are planning estimates for finished video. The brief allows 70–100 hours, so there is room for recordings to run long. Exercises, quizzes, challenges and practice tests are extra learning time and are not counted.

Each phase page lists every section and lecture with its duration, outcome and prerequisites.

## Decisions

| Decision | Reason |
|---|---|
| Record on Python 3.15; support 3.14 and later | 3.15 is what a new learner downloads today and is due to be supported until October 2031. All 44 planned libraries resolved from prebuilt packages on both versions on 2026-12-29. |
| Label anything that needs 3.15 | Learners on 3.14 must be able to finish every exercise. Lazy imports and `frozendict` are examples. |
| Teach `venv` and `pip`, then use `uv` | Learners meet the standard tools first, then one fast tool for the rest of the course. |
| FastAPI is the main framework | It is the one the brief takes to advanced level. Flask and Django get one build each and a comparison. |
| PostgreSQL with pgvector is the default vector store | Learners already know PostgreSQL by then, so there is no extra service to run. |
| AI lectures run on an offline mock provider | Nobody needs a paid key to finish. Real providers sit behind the same interface. |
| Payments use a mock gateway | The capstone teaches the payment states and webhooks without real money or credentials. |
| Email and scraping use local practice targets | Lessons keep working, and no real site or person is affected. |

## Where the order differs from the brief

Every topic in the brief is covered; `validate` checks this. These changes keep prerequisites in order:

1. **Git and pytest basics move up to S19.** Projects from Phase 2 onward need history and tests. The full treatment stays in Phase 10.
2. **First type hints appear in S08.** Dataclasses in S12 depend on them. The full treatment stays in S18.
3. **A short HTTP lecture opens S30.** The asynchronous API client needs it before Phase 7.
4. **Two pointers and sliding window join arrays in S31.** They are array techniques, and practicing them early helps later sections.
5. **PostgreSQL in S47 and deployment in S56 use supplied Docker files.** Learners run them there and write their own in S72.
6. **Capstones sit between Phases 10 and 11.** They need testing, Docker and CI, and the portfolio lectures need finished capstones.

## Projects

<!-- BEGIN PROJECTS -->
| ID | Project | Tier | Taught in | Grows into |
|---|---|---|---|---|
| M01 | Calculator | mini | S10 (1 lecture) |  |
| M02 | Number Guessing Game | mini | S10 (1 lecture) |  |
| M03 | Password Generator | mini | S10 (1 lecture) |  |
| M04 | Quiz Application | mini | S10 (1 lecture) |  |
| M05 | Expense Tracker | mini | S10 (2 lectures) | M08 |
| M06 | Text Adventure | mini | S10 (1 lecture) |  |
| M07 | Library Management System | mini | S20 (2 lectures) |  |
| M08 | Personal Finance Manager | mini | S20 (2 lectures) | C1 |
| M09 | Inventory Management System | mini | S20 (2 lectures) | I03 |
| M10 | File Organizer | mini | S20 (1 lecture) |  |
| M11 | Log Analyzer | mini | S17 (1 lecture) |  |
| M12 | Concurrent File Processor | mini | S30 (1 lecture) |  |
| M13 | Expression Calculator | mini | S32 (1 lecture) |  |
| M14 | LRU Cache | mini | S33 (1 lecture) |  |
| M15 | Maze Solver | mini | S36 (1 lecture) |  |
| M16 | Job Listing Tracker | mini | S45 (2 lectures) |  |
| M17 | Automated Report Generator | mini | S45 (1 lecture) | C2 |
| M18 | Website Monitor | mini | S45 (2 lectures) |  |
| M19 | Spreadsheet Processor | mini | S45 (1 lecture) | C2 |
| M20 | Movie Library | mini | S46 (1 lecture) |  |
| M21 | House Price Prediction | mini | S63 (2 lectures) | C4 |
| M22 | Customer Segmentation | mini | S63 (1 lecture) |  |
| M23 | Sales Analytics | mini | S59 (1 lecture) |  |
| M24 | Spam Classifier | mini | S63 (1 lecture) |  |
| M25 | Semantic FAQ Search | mini | S65 (1 lecture) | I08 |
| I01 | Asynchronous API Client | intermediate | S30 (3 lectures) | I02 |
| I02 | Custom Python Package | intermediate | S30 (2 lectures) |  |
| I03 | Inventory Management Backend | intermediate | S50 (4 lectures) |  |
| I04 | Task Management Backend | intermediate | S57 (2 lectures) |  |
| I05 | E-commerce REST API | intermediate | S57 (2 lectures) | C3 |
| I06 | Real-Time Chat Server | intermediate | S57 (2 lectures) |  |
| I07 | Authentication Service | intermediate | S57 (2 lectures) | C3 |
| I08 | Document Q&A Assistant | intermediate | S69 (2 lectures) | C5 |
| I09 | Research Agent | intermediate | S69 (2 lectures) |  |
| I10 | Customer Support Agent | intermediate | S69 (2 lectures) | C2 |
| C1 | Personal Finance and Expense Management API | capstone | S75 (5 lectures) |  |
| C2 | Intelligent Business Automation Platform | capstone | S76 (5 lectures) |  |
| C3 | E-commerce Backend with Payments | capstone | S77 (5 lectures) |  |
| C4 | Machine Learning Prediction Service | capstone | S78 (5 lectures) |  |
| C5 | Agentic AI Knowledge Assistant | capstone | S79 (5 lectures) |  |
<!-- END PROJECTS -->

"Grows into" marks work that a later project extends, so learners see one codebase mature. Each project still runs on its own.

Mini-projects ship with requirements, source, tests and a README. Intermediate projects add an architecture note, a schema where relevant and security notes. Each capstone must contain all of the following:

- [ ] Product requirements and real-world use case
- [ ] Architecture diagram, technology stack and folder structure
- [ ] Step-by-step build guide and complete source
- [ ] Database schema
- [ ] Testing strategy with passing tests
- [ ] Error handling and security considerations
- [ ] Deployment instructions, tested from a clean checkout
- [ ] Professional README and extension challenges

## Coding challenges

There are 78 challenges, listed under their sections in the [Phase 4 page](curriculum/04-data-structures-and-algorithms.md). Each gets a statement, examples, constraints, hints, a step-by-step solution, tests, and time and space analysis. S39 and the walkthrough lectures solve 28 of them on video.

The techniques are standard, so the originality is in the scenarios, wording, examples and explanations. Never copy or lightly reword a problem from a practice site.

## Size of the work

<!-- BEGIN VOLUME -->
| Lecture type | Lectures | Video | Narration words |
|---|---:|---:|---:|
| concept | 63 | 8h 28m | 66,040 |
| live-coding | 383 | 61h 31m | 369,100 |
| project | 80 | 19h 43m | 106,470 |
| challenge | 12 | 3h 04m | 17,480 |
| **Total** | **538** | **92h 46m** | **559,090** |
<!-- END VOLUME -->

Word counts use the pace per lecture type set in `tools/bootcamp.py`. The script figure alone is several full-length books, so production happens in the batches below, and each batch must be finished before the next begins.

## Production roadmap

| Batch | Scope | Finished when |
|---|---|---|
| 0 | Curriculum, plans, template, tools | `validate` and `pytest` pass |
| A | Pilot: S01–S03 | The instructor approves voice, pace, slide design and depth after recording one lecture |
| B | Rest of Phase 1: S04–S10 | A person with no coding background completes M01 unaided |
| C | Phase 2: S11–S20, practice test 1 | All four Phase 2 projects run from a clean checkout |
| D | Phase 3: S21–S30 | Concurrency timings are reproduced on two machines |
| E | Phase 4: S31–S39, all challenges | Every reference solution passes its tests |
| F | Phase 5: S40–S45 | Every automation runs against local targets only |
| G | Phase 6: S46–S50 | Migrations run up and down on an empty and a filled database |
| H | Phase 7: S51–S57 | Security review of all four backends is complete |
| I | Phase 8: S58–S63 | Notebooks run top to bottom; data licenses are recorded |
| J | Phase 9: S64–S69 | Everything runs offline with the mock provider |
| K | Phase 10: S70–S74 | The CI pipeline passes on a fresh fork |
| L | Capstones: S75–S79 | Every item in the capstone checklist is ticked |
| M | Phase 11: S80–S81 | Career claims are sourced and contain no income promises |
| N | Udemy publishing pack, practice test 2, final audit | The landing page matches what the course contains |

### Steps for each section

1. Read `PROGRESS.md`, `STYLE_GUIDE.md` and the section's entry in the curriculum.
2. Check facts against current official documentation and record the links in each script.
3. Scaffold with `new`, then write code and tests before the narration.
4. Write narration, notes, exercises, solutions and quizzes, then slides and diagrams.
5. Run `check` on every lecture, and run the examples on Python 3.14 and 3.15.
6. Review: read scripts aloud, confirm nothing is used before it is taught, and look at every slide.
7. Set statuses in `curriculum/data/status.yaml`, run `build`, and update the handoff in `PROGRESS.md`.
8. **The instructor edits and approves.** Only then does a lecture become `human_reviewed` and ready to record.

## Udemy constraints

Checked on 2026-12-29. Check again before publishing.

| Constraint | Effect on this course |
|---|---|
| Udemy says courses overloaded with AI-generated content violate its policies and can be removed, and warns against unedited AI outlines, scripts and images ([teaching center](https://teach.udemy.com/publishing/high-quality-course-content-best-practices/)) | Step 8 above is mandatory. The instructor adds personal experience, corrects the scripts and records them. |
| A regular course can hold at most two practice tests ([support](https://support.udemy.com/hc/articles/1500006547442)) | Test 1 follows Phase 2 and test 2 closes the course. Further tests would need a separate practice-test course of up to six. |
| Titles are limited to 60 characters and subtitles to 120 ([teaching center](https://teach.udemy.com/clp-checklist-1-titles-subtitles-and-overall-tips/)) | The working title is exactly 60. |
| Titles, subtitles and descriptions cannot promise income ([support](https://support.udemy.com/hc/articles/229232467)) | Career lectures and marketing describe skills, not earnings. |

## Technology versions

These versions resolved together from prebuilt packages on Linux on 2026-12-29. That proves they install together, not that every lesson has been run on them. Each project pins its own versions when it is built.

| Area | Versions |
|---|---|
| Quality | pytest 9.2.0, pytest-asyncio 1.5.0, ruff 0.17.8, mypy 2.5.0 |
| Web | fastapi 0.170.2, starlette 1.11.2, uvicorn 0.58.0, pydantic 2.14.4, pydantic-settings 2.16.4, httpx 0.29.0, flask 3.1.3, django 6.1.4 |
| Security | pyjwt 2.15.1, pwdlib 0.4.2 with Argon2 |
| Data stores | sqlalchemy 2.1.10, alembic 1.20.1, psycopg 3.3.11, pgvector 0.5.1, pymongo 4.20.3, redis 8.2.1 |
| Automation | openpyxl 3.1.5, pypdf 7.4.2, reportlab 5.2.0, jinja2 3.1.6, typer 0.30.3, rich 15.0.0, beautifulsoup4 4.15.0, playwright 1.66.1, apscheduler 3.11.4, aiosmtpd 1.4.6 |
| Data science | numpy 2.6.0, pandas 3.1.2, matplotlib 3.11.2, seaborn 0.13.2, scikit-learn 1.10.0, joblib 1.6.0, jupyterlab 4.7.0 |
| AI | langchain 1.7.1, langgraph 1.3.6, mcp 2.4.1, openai 3.76.1, anthropic 2.25.0 |
| Operations | structlog 26.1.0 |

## Risks

| Risk | Response |
|---|---|
| Fast-moving AI libraries change before launch | Produce Phase 9 late, teach the raw technique before the framework, and isolate providers behind one interface |
| 90-plus hours is slow to finish and to update | Each phase stands alone, so the course can launch early with only the finished phases advertised |
| Beginners drop out during setup | S02 starts in a browser, and each operating system has its own lecture |
| Scripts sound written rather than spoken | The pilot batch exists to settle the voice before volume production |
| A dependency breaks a lesson after launch | Versions are pinned per project and re-tested before each course update |
