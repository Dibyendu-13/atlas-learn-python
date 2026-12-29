<!-- Generated from curriculum/data by tools/bootcamp.py. Do not edit. -->

# Phase 2: Intermediate Python

Write organized, typed, file-backed programs the way working developers do.

**10 sections · 69 lectures · 11h 11m**

## S11 Object-Oriented Programming: Classes and Objects

**After this section you can:** Model real things as classes with state and behavior.  
**Prerequisites:** S10 Phase 1 Projects.  
**Duration:** 1h 05m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S11-L01 | From dictionaries to objects | 9 | live-coding | Explain what a class adds over a dictionary | S10 |
| S11-L02 | Your first class: __init__ and self | 11 | live-coding | Define a class and create independent objects | S11-L01 |
| S11-L03 | Methods that protect an object's rules | 10 | live-coding | Put behavior beside the data it changes | S11-L02 |
| S11-L04 | Class attributes versus instance attributes | 9 | live-coding | Predict attribute lookup and avoid shared-state bugs | S11-L03 |
| S11-L05 | Readable objects: __repr__ and __str__ | 7 | live-coding | Give objects useful printed forms | S11-L04 |
| S11-L06 | Class methods and static methods | 9 | live-coding | Add alternative constructors with classmethod | S11-L05 |
| S11-L07 | Build together: a bank account | 10 | live-coding | Enforce rules through an object's methods | S11-L06 |

## S12 Object-Oriented Programming: Working Together

**After this section you can:** Combine classes using inheritance, composition, abstract classes and dataclasses.  
**Prerequisites:** S11 Object-Oriented Programming: Classes and Objects.  
**Duration:** 1h 12m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S12-L01 | Inheritance and super() | 10 | live-coding | Extend a class without copying it | S11 |
| S12-L02 | Polymorphism and duck typing | 9 | live-coding | Treat different objects through one interface | S12-L01 |
| S12-L03 | Encapsulation, underscores and properties | 10 | live-coding | Validate attributes with a property | S12-L02 |
| S12-L04 | Composition: has-a instead of is-a | 9 | live-coding | Choose composition over inheritance when it fits | S12-L03 |
| S12-L05 | Abstract classes: a contract for subclasses | 9 | live-coding | Define methods that subclasses must provide | S12-L04 |
| S12-L06 | Dataclasses: less boilerplate | 10 | live-coding | Replace a hand-written data class with a dataclass | S12-L05 |
| S12-L07 | Frozen dataclasses, defaults and slots | 8 | live-coding | Configure a dataclass for safety and size | S12-L06 |
| S12-L08 | Enums: a fixed set of choices | 7 | live-coding | Replace magic strings with an Enum | S12-L07 |

## S13 Errors, Files and Data Formats

**After this section you can:** Read and write files safely and recover from failure.  
**Prerequisites:** S12 Object-Oriented Programming: Working Together.  
**Duration:** 1h 14m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S13-L01 | Exceptions: what happens when things go wrong | 8 | live-coding | Describe how an exception travels up the call stack | S12 |
| S13-L02 | try, except, else and finally | 10 | live-coding | Handle only the errors you can act on | S13-L01 |
| S13-L03 | Raising errors and custom exceptions | 9 | live-coding | Signal invalid states with a clear exception | S13-L02 |
| S13-L04 | Reading and writing text files | 10 | live-coding | Open files with a context manager and explicit encoding | S13-L03 |
| S13-L05 | Paths with pathlib | 9 | live-coding | Build paths that work on every operating system | S13-L04 |
| S13-L06 | CSV: rows in, rows out | 10 | live-coding | Read and write CSV with the csv module | S13-L05 |
| S13-L07 | JSON: nested data on disk | 9 | live-coding | Save and load nested data as JSON | S13-L06 |
| S13-L08 | Validating data you did not create | 9 | live-coding | Reject bad records without losing good ones | S13-L07 |

## S14 Modules, Packages and Environments

**After this section you can:** Organize code across files and isolate each project's dependencies.  
**Prerequisites:** S13 Errors, Files and Data Formats.  
**Duration:** 1h 00m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S14-L01 | Splitting a program into modules | 9 | live-coding | Import your own code from another file | S13 |
| S14-L02 | __name__ and the main guard | 6 | live-coding | Make a file both importable and runnable | S14-L01 |
| S14-L03 | Packages and import paths | 10 | live-coding | Arrange modules in a package and import from it | S14-L02 |
| S14-L04 | A tour of the standard library | 9 | live-coding | Find a standard-library tool before writing your own | S14-L03 |
| S14-L05 | Why virtual environments exist | 6 | concept | Explain the dependency conflicts environments prevent | S14-L04 |
| S14-L06 | venv and pip, step by step | 10 | live-coding | Create an environment and install a package into it | S14-L05 |
| S14-L07 | uv: faster project and dependency management | 10 | live-coding | Manage a project with pyproject.toml and a lock file | S14-L06 |

## S15 Comprehensions and Functional Tools

**After this section you can:** Transform data concisely while keeping it readable.  
**Prerequisites:** S14 Modules, Packages and Environments.  
**Duration:** 0h 48m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S15-L01 | List comprehensions | 10 | live-coding | Rewrite a loop as a comprehension and back | S14 |
| S15-L02 | Set and dictionary comprehensions | 7 | live-coding | Build sets and dictionaries in one expression | S15-L01 |
| S15-L03 | When a comprehension is the wrong choice | 6 | live-coding | Judge when a loop reads better | S15-L02 |
| S15-L04 | Functions are values | 8 | live-coding | Pass a function to another function | S15-L03 |
| S15-L05 | Lambda functions and sort keys | 8 | live-coding | Sort records with a key function | S15-L04 |
| S15-L06 | map, filter and reduce | 9 | live-coding | Compare functional tools with comprehensions | S15-L05 |

## S16 Iterators, Generators, Closures and Decorators

**After this section you can:** Produce values lazily and wrap functions with new behavior.  
**Prerequisites:** S15 Comprehensions and Functional Tools.  
**Duration:** 1h 29m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S16-L01 | What a for loop really does | 9 | live-coding | Drive an iterator by hand with next | S15 |
| S16-L02 | Writing your own iterator class | 9 | live-coding | Implement the iterator protocol | S16-L01 |
| S16-L03 | Generators and yield | 10 | live-coding | Write a generator that pauses and resumes | S16-L02 |
| S16-L04 | Generator pipelines for large files | 10 | live-coding | Process a file larger than memory | S16-L03 |
| S16-L05 | itertools highlights | 9 | live-coding | Combine iterators with standard tools | S16-L04 |
| S16-L06 | Closures: functions that remember | 10 | live-coding | Explain what a closure captures, and when | S16-L05 |
| S16-L07 | Decorators from first principles | 12 | live-coding | Build a decorator without the @ syntax first | S16-L06 |
| S16-L08 | Decorators with arguments and functools.wraps | 10 | live-coding | Write a configurable decorator that keeps metadata | S16-L07 |
| S16-L09 | Build together: a retry decorator | 10 | live-coding | Combine closures, exceptions and decorators | S16-L08 |

## S17 Text Patterns, Dates and Times

**After this section you can:** Extract patterns from text and handle time without mistakes.  
**Prerequisites:** S16 Iterators, Generators, Closures and Decorators.  
**Duration:** 1h 10m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S17-L01 | Regular expressions: the core symbols | 11 | live-coding | Read and write basic patterns | S16 |
| S17-L02 | Groups, named groups and substitution | 10 | live-coding | Extract structured fields from text | S17-L01 |
| S17-L03 | Greedy matching and when not to use regex | 8 | live-coding | Fix over-matching and choose simpler tools | S17-L02 |
| S17-L04 | Dates, times and timedelta | 9 | live-coding | Calculate with dates and durations | S17-L03 |
| S17-L05 | Time zones without tears | 10 | live-coding | Store UTC and display local time with zoneinfo | S17-L04 |
| S17-L06 | Parsing and formatting dates | 7 | live-coding | Convert between text and datetime objects | S17-L05 |
| S17-L07 | M11 Log Analyzer: regex meets datetime | 15 | project | Turn raw logs into an hourly error report | S17-L06 |

## S18 Type Hints and Static Checking

**After this section you can:** Use types to catch bugs before running the program.  
**Prerequisites:** S12 Object-Oriented Programming: Working Together, S16 Iterators, Generators, Closures and Decorators.  
**Duration:** 0h 44m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S18-L01 | What type hints do, and do not do | 7 | concept | Explain why hints are not enforced at run time | S12, S16 |
| S18-L02 | Annotating functions and collections | 9 | live-coding | Annotate everyday code accurately | S18-L01 |
| S18-L03 | Optional values and unions | 8 | live-coding | Handle None in a way a type checker can verify | S18-L02 |
| S18-L04 | Running a type checker | 10 | live-coding | Read and fix mypy errors | S18-L03 |
| S18-L05 | Typing a real module, start to finish | 10 | live-coding | Add hints to existing code incrementally | S18-L04 |

## S19 Bridge: First Commits and First Tests

**After this section you can:** Save history and test code from here on, ahead of the deep dives in Phase 10.  
**Prerequisites:** S14 Modules, Packages and Environments, S18 Type Hints and Static Checking.  
**Duration:** 0h 44m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S19-L01 | Why version control: a safety net | 6 | concept | Explain commits as restorable snapshots | S14, S18 |
| S19-L02 | Just enough Git: init, add, commit, log | 10 | live-coding | Record a project's history locally | S19-L01 |
| S19-L03 | Pushing to GitHub | 9 | live-coding | Publish a repository without leaking secrets | S19-L02 |
| S19-L04 | Just enough pytest: your first test | 10 | live-coding | Write and run a test for a function | S19-L03 |
| S19-L05 | Testing errors and edge cases | 9 | live-coding | Test that code fails correctly | S19-L04 |

## S20 Phase 2 Projects

**After this section you can:** Build four tested, file-backed applications.  
**Prerequisites:** S18 Type Hints and Static Checking, S19 Bridge: First Commits and First Tests.  
**Duration:** 1h 45m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S20-L01 | M07 Library Management: modeling the domain | 14 | project | Turn requirements into cooperating classes | S18, S19 |
| S20-L02 | M07 Library Management: loans, due dates and tests | 16 | project | Enforce lending rules with tests as proof | S20-L01 |
| S20-L03 | M08 Personal Finance Manager: storage layer | 14 | project | Separate storage from business rules | S20-L02 |
| S20-L04 | M08 Personal Finance Manager: budgets and reports | 16 | project | Produce monthly budget reports from saved data | S20-L03 |
| S20-L05 | M09 Inventory Management: stock movements | 15 | project | Derive stock levels from a movement history | S20-L04 |
| S20-L06 | M09 Inventory Management: import, export and alerts | 14 | project | Exchange inventory data as CSV and JSON | S20-L05 |
| S20-L07 | M10 File Organizer: dry run first | 16 | project | Move files safely with preview and undo | S20-L06 |
