<!-- Generated from curriculum/data by tools/bootcamp.py. Do not edit. -->

# Phase 1: Python Fundamentals

Go from never having coded to writing complete command-line programs unaided.

**10 sections · 78 lectures · 11h 24m**

## S01 Welcome: How Programming Works

**After this section you can:** Explain what a program is and how Python runs one.  
**Prerequisites:** None.  
**Duration:** 0h 31m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S01-L01 | What you will build and how this course works | 5 | concept | Navigate the course and set a realistic weekly study rhythm | None |
| S01-L02 | What programming really is: precise instructions | 7 | concept | Describe a program as input, processing and output | S01-L01 |
| S01-L03 | Why Python, and where it is used | 6 | concept | Name real uses of Python and cases where it is a poor fit | S01-L02 |
| S01-L04 | From your code to the processor: what the interpreter does | 7 | concept | Trace source code through bytecode to execution | S01-L03 |
| S01-L05 | How to learn to code without getting stuck | 6 | concept | Apply a get-unstuck routine when an exercise resists you | S01-L04 |

## S02 Setting Up Your Tools

**After this section you can:** Run Python on your own machine in an editor, a debugger-ready IDE and a notebook.  
**Prerequisites:** S01 Welcome: How Programming Works.  
**Duration:** 0h 56m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S02-L01 | Your first line of Python, before installing anything | 6 | live-coding | Run a line of Python in a browser and read its output | S01 |
| S02-L02 | Installing Python on Windows | 7 | live-coding | Install and verify Python on Windows | S02-L01 |
| S02-L03 | Installing Python on macOS | 6 | live-coding | Install and verify Python on macOS without touching the system copy | S02-L01 |
| S02-L04 | Installing Python on Linux | 6 | live-coding | Install and verify Python on Linux without touching the system copy | S02-L01 |
| S02-L05 | The terminal: five commands you need | 8 | live-coding | Move between folders and run a script from a terminal | S02-L01 |
| S02-L06 | VS Code: your main editor for this course | 10 | live-coding | Configure VS Code and run a file with the correct interpreter | S02-L05 |
| S02-L07 | PyCharm: a tour of the alternative | 6 | live-coding | Create and run a project in PyCharm | S02-L06 |
| S02-L08 | Jupyter Notebook: code in cells | 7 | live-coding | Run cells and avoid out-of-order execution bugs | S02-L07 |

## S03 First Programs: Syntax, Variables and Input

**After this section you can:** Write small interactive programs that store, convert and print data.  
**Prerequisites:** S02 Setting Up Your Tools.  
**Duration:** 1h 20m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S03-L01 | Statements, comments and indentation | 8 | live-coding | Read a Python file's structure from its indentation | S02 |
| S03-L02 | Variables are name tags, not boxes | 9 | live-coding | Predict what a name refers to after reassignment | S03-L01 |
| S03-L03 | Naming conventions and constants | 6 | live-coding | Choose clear names that follow PEP 8 | S03-L02 |
| S03-L04 | Numbers: int, float and why 0.1 + 0.2 surprises you | 10 | live-coding | Choose int or float and explain rounding surprises | S03-L03 |
| S03-L05 | Booleans, None and checking a type | 6 | live-coding | Identify a value's type and use None deliberately | S03-L04 |
| S03-L06 | Converting between types | 8 | live-coding | Convert values safely and predict when conversion fails | S03-L05 |
| S03-L07 | Printing output with f-strings | 9 | live-coding | Format readable output with f-strings | S03-L06 |
| S03-L08 | Reading input from the user | 7 | live-coding | Read keyboard input and convert it to the right type | S03-L07 |
| S03-L09 | Reading your first error messages | 7 | live-coding | Locate the cause of an error from a traceback | S03-L08 |
| S03-L10 | Build together: a tip splitter | 10 | live-coding | Combine input, conversion and output in one program | S03-L09 |

## S04 Strings and Text

**After this section you can:** Slice, search, clean and assemble text.  
**Prerequisites:** S03 First Programs: Syntax, Variables and Input.  
**Duration:** 1h 00m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S04-L01 | Strings as sequences: indexing and slicing | 10 | live-coding | Extract any part of a string by position | S03 |
| S04-L02 | Why strings never change in place | 6 | live-coding | Explain why string methods return new strings | S04-L01 |
| S04-L03 | The string methods you will use weekly | 10 | live-coding | Clean and transform text with the core methods | S04-L02 |
| S04-L04 | Splitting and joining text | 8 | live-coding | Convert between strings and lists of words | S04-L03 |
| S04-L05 | Formatting numbers, columns and dates in f-strings | 9 | live-coding | Align and format values with format specifiers | S04-L04 |
| S04-L06 | Unicode, escapes and raw strings | 8 | live-coding | Handle emoji, newlines and Windows paths correctly | S04-L05 |
| S04-L07 | Build together: a name-badge formatter | 9 | live-coding | Turn messy text into consistent output | S04-L06 |

## S05 Operators and Decisions

**After this section you can:** Make programs choose between paths correctly.  
**Prerequisites:** S03 First Programs: Syntax, Variables and Input, S04 Strings and Text.  
**Duration:** 1h 08m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S05-L01 | Arithmetic operators and precedence | 9 | live-coding | Evaluate expressions, including // and %, by hand | S03, S04 |
| S05-L02 | Comparisons and chained comparisons | 6 | live-coding | Write comparisons, including ranges, that read naturally | S05-L01 |
| S05-L03 | and, or, not, and short-circuiting | 9 | live-coding | Combine conditions and predict what gets evaluated | S05-L02 |
| S05-L04 | if, elif and else | 10 | live-coding | Branch a program on one or more conditions | S05-L03 |
| S05-L05 | Truthiness: what counts as False | 7 | live-coding | Use truthiness without hiding bugs | S05-L04 |
| S05-L06 | Untangling nested conditions | 8 | live-coding | Flatten nested ifs with guard conditions | S05-L05 |
| S05-L07 | Pattern matching with match | 9 | live-coding | Choose between match and if for a set of cases | S05-L06 |
| S05-L08 | Build together: a ticket-price calculator | 10 | live-coding | Turn written business rules into tested branches | S05-L07 |

## S06 Loops

**After this section you can:** Repeat work with the right loop and stop it when intended.  
**Prerequisites:** S05 Operators and Decisions.  
**Duration:** 1h 09m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S06-L01 | Why loops exist: the for loop | 8 | live-coding | Repeat an action for each item in a sequence | S05 |
| S06-L02 | Counting with range | 7 | live-coding | Generate number sequences without off-by-one errors | S06-L01 |
| S06-L03 | while loops and stopping conditions | 9 | live-coding | Write a while loop that is certain to end | S06-L02 |
| S06-L04 | break, continue and loop else | 9 | live-coding | Control a loop's flow from inside it | S06-L03 |
| S06-L05 | Patterns: accumulate, count, search | 10 | live-coding | Recognize and apply three core loop patterns | S06-L04 |
| S06-L06 | enumerate and zip | 7 | live-coding | Loop with positions and over parallel sequences | S06-L05 |
| S06-L07 | Nested loops, one frame at a time | 9 | live-coding | Trace nested loops on paper | S06-L06 |
| S06-L08 | Build together: a multiplication-table trainer | 10 | live-coding | Combine loops, input and scoring | S06-L07 |

## S07 Collections: Lists, Tuples, Sets, Dictionaries

**After this section you can:** Pick the collection that fits the data and use it fluently.  
**Prerequisites:** S06 Loops.  
**Duration:** 1h 31m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S07-L01 | Lists: ordered and changeable | 10 | live-coding | Create, read and modify lists | S06 |
| S07-L02 | List methods, sorting and copying | 10 | live-coding | Sort lists and avoid the None-from-sort bug | S07-L01 |
| S07-L03 | Two names, one list: your first aliasing bug | 8 | live-coding | Predict when two variables share one list | S07-L02 |
| S07-L04 | Tuples and unpacking | 8 | live-coding | Group fixed values and unpack them into names | S07-L03 |
| S07-L05 | Dictionaries: look up by key | 10 | live-coding | Store and retrieve values by key | S07-L04 |
| S07-L06 | Looping over dictionaries and counting things | 9 | live-coding | Build a frequency count from any sequence | S07-L05 |
| S07-L07 | Sets: uniqueness and fast membership | 8 | live-coding | Remove duplicates and compare groups | S07-L06 |
| S07-L08 | Nested data: lists of dictionaries | 10 | live-coding | Navigate and update nested structures | S07-L07 |
| S07-L09 | Choosing the right collection | 7 | concept | Justify a choice of collection for a scenario | S07-L08 |
| S07-L10 | Build together: a contact book | 11 | live-coding | Build a menu-driven program around a dictionary | S07-L09 |

## S08 Functions and Scope

**After this section you can:** Break programs into small, named, reusable pieces.  
**Prerequisites:** S07 Collections: Lists, Tuples, Sets, Dictionaries.  
**Duration:** 1h 22m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S08-L01 | Why functions: naming a piece of work | 8 | live-coding | Extract repeated code into a function | S07 |
| S08-L02 | Parameters and arguments | 10 | live-coding | Pass data by position and by keyword | S08-L01 |
| S08-L03 | Return values versus printing | 9 | live-coding | Return results instead of printing them | S08-L02 |
| S08-L04 | Default values and the mutable default trap | 9 | live-coding | Set safe default parameter values | S08-L03 |
| S08-L05 | Flexible arguments: *args and **kwargs | 10 | live-coding | Accept and forward a variable number of arguments | S08-L04 |
| S08-L06 | Scope: where names live | 10 | live-coding | Resolve a name with the LEGB rule | S08-L05 |
| S08-L07 | Namespaces, global and nonlocal | 8 | live-coding | Explain why modifying globals causes trouble | S08-L06 |
| S08-L08 | Docstrings and your first type hints | 8 | live-coding | Document a function's purpose, inputs and result | S08-L07 |
| S08-L09 | Breaking a problem into functions | 10 | live-coding | Decompose a program before writing it | S08-L08 |

## S09 Debugging Fundamentals

**After this section you can:** Find bugs by method instead of guesswork.  
**Prerequisites:** S08 Functions and Scope.  
**Duration:** 0h 50m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S09-L01 | A debugging method: reproduce, isolate, explain, fix | 7 | concept | Follow a four-step process on an unfamiliar bug | S08 |
| S09-L02 | Tracebacks from bottom to top | 8 | live-coding | Read a multi-function traceback | S09-L01 |
| S09-L03 | print debugging done well | 6 | live-coding | Place prints that confirm or reject a hypothesis | S09-L02 |
| S09-L04 | Breakpoints and stepping in VS Code | 10 | live-coding | Pause a program and inspect its state | S09-L03 |
| S09-L05 | assert: catching wrong assumptions early | 6 | live-coding | State assumptions that fail loudly | S09-L04 |
| S09-L06 | Bug hunt: five broken programs | 13 | live-coding | Repair five programs by applying the method | S09-L05 |

## S10 Phase 1 Projects

**After this section you can:** Build six complete programs from written requirements.  
**Prerequisites:** S08 Functions and Scope, S09 Debugging Fundamentals.  
**Duration:** 1h 37m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S10-L01 | M01 Calculator: a menu that keeps running | 14 | project | Build an interactive calculator with input checks | S08, S09 |
| S10-L02 | M02 Number Guessing Game: random numbers and hints | 12 | project | Build a game loop with difficulty levels | S10-L01 |
| S10-L03 | M03 Password Generator: secrets, not random | 13 | project | Generate passwords with a cryptographically secure source | S10-L02 |
| S10-L04 | M04 Quiz Application: questions as data | 16 | project | Separate a program's data from its logic | S10-L03 |
| S10-L05 | M05 Expense Tracker: design and data model | 12 | project | Choose data structures from requirements | S10-L04 |
| S10-L06 | M05 Expense Tracker: reports and finishing touches | 15 | project | Summarize records by category and month | S10-L05 |
| S10-L07 | M06 Text Adventure: a world in a dictionary | 15 | project | Model connected rooms and player state | S10-L06 |
