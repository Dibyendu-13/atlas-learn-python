<!-- Generated from curriculum/data by tools/bootcamp.py. Do not edit. -->

# Phase 10: Professional Software Engineering

Work the way strong engineering teams work.

**5 sections · 28 lectures · 4h 47m**

## S70 Git, GitHub and Code Quality

**After this section you can:** Collaborate through clean history, reviews and documentation.  
**Prerequisites:** S20 Phase 2 Projects, S28 Software Design.  
**Duration:** 1h 10m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S70-L01 | Branches and merging | 10 | live-coding | Develop a change on its own branch | S20, S28 |
| S70-L02 | Conflicts, rebase and undoing mistakes | 12 | live-coding | Resolve a conflict and recover lost work | S70-L01 |
| S70-L03 | Pull requests, end to end | 10 | live-coding | Propose a small, reviewable change | S70-L02 |
| S70-L04 | Giving and receiving code reviews | 10 | concept | Write comments that improve code | S70-L03 |
| S70-L05 | Organizing a professional project | 9 | live-coding | Lay out a repository newcomers understand | S70-L04 |
| S70-L06 | Formatting and linting with Ruff | 9 | live-coding | Enforce one style automatically | S70-L05 |
| S70-L07 | Documentation people read | 10 | live-coding | Write a README and a decision record | S70-L06 |

## S71 Testing in Depth

**After this section you can:** Trust your code because you tested it.  
**Prerequisites:** S53 Data-Driven APIs, S70 Git, GitHub and Code Quality.  
**Duration:** 1h 05m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S71-L01 | What makes a test valuable | 8 | concept | Judge a test by the bugs it catches | S53, S70 |
| S71-L02 | Fixtures and parametrization | 11 | live-coding | Remove duplication from tests | S71-L01 |
| S71-L03 | Mocking without lying to yourself | 11 | live-coding | Replace only what you must | S71-L02 |
| S71-L04 | Integration tests with real services | 11 | live-coding | Test database code with a disposable database | S71-L03 |
| S71-L05 | Test-driven development, live | 14 | live-coding | Build a feature red, green, refactor | S71-L04 |
| S71-L06 | Coverage, flaky tests and property testing | 10 | live-coding | Find gaps and fix unreliable tests | S71-L05 |

## S72 Docker and Docker Compose

**After this section you can:** Run software the same way everywhere.  
**Prerequisites:** S56 Production Deployment, S70 Git, GitHub and Code Quality.  
**Duration:** 0h 50m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S72-L01 | Images, containers and layers | 9 | concept | Explain what a container isolates | S56, S70 |
| S72-L02 | Writing a Dockerfile | 11 | live-coding | Build an image for a Python service | S72-L01 |
| S72-L03 | Smaller, faster, safer images | 10 | live-coding | Use caching, multi-stage builds and a non-root user | S72-L02 |
| S72-L04 | Compose: several services together | 11 | live-coding | Run an API, database and cache with one command | S72-L03 |
| S72-L05 | Debugging containers | 9 | live-coding | Diagnose a container that will not start | S72-L04 |

## S73 CI/CD, Configuration and Cloud

**After this section you can:** Ship every change through an automated path.  
**Prerequisites:** S71 Testing in Depth, S72 Docker and Docker Compose.  
**Duration:** 0h 51m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S73-L01 | Continuous integration with GitHub Actions | 11 | live-coding | Run checks on every pull request | S71, S72 |
| S73-L02 | Building and publishing images | 10 | live-coding | Produce traceable images from CI | S73-L01 |
| S73-L03 | Environment variables and secrets management | 10 | live-coding | Keep secrets out of code, logs and images | S73-L02 |
| S73-L04 | Cloud building blocks | 9 | concept | Map an application to cloud services | S73-L03 |
| S73-L05 | Continuous deployment and rollback | 11 | live-coding | Release automatically and reverse safely | S73-L04 |

## S74 Observability and Application Security

**After this section you can:** See problems early and close common holes.  
**Prerequisites:** S54 Authentication, Authorization and API Security, S73 CI/CD, Configuration and Cloud.  
**Duration:** 0h 51m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S74-L01 | Structured logging | 10 | live-coding | Emit searchable logs with context | S54, S73 |
| S74-L02 | Metrics, traces and alerts | 11 | live-coding | Trace one request across services | S74-L01 |
| S74-L03 | Threat modeling for developers | 9 | concept | List what could go wrong before attackers do | S74-L02 |
| S74-L04 | Common vulnerabilities in Python services | 12 | live-coding | Find and fix flaws in a practice application | S74-L03 |
| S74-L05 | Dependency and supply-chain security | 9 | live-coding | Audit and update dependencies | S74-L04 |
