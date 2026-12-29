<!-- Generated from curriculum/data by tools/bootcamp.py. Do not edit. -->

# Phase 3: Advanced Python

Understand how Python works inside and design software that survives change.

**10 sections · 67 lectures · 10h 56m**

## S21 The Object Model and Memory

**After this section you can:** Explain what happens in memory when Python code runs.  
**Prerequisites:** S20 Phase 2 Projects.  
**Duration:** 1h 12m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S21-L01 | Everything is an object: identity, type, value | 9 | live-coding | Distinguish is from == with evidence | S20 |
| S21-L02 | Mutable and immutable objects revisited | 8 | live-coding | Predict which operations change an object in place | S21-L01 |
| S21-L03 | How arguments are really passed | 9 | live-coding | Explain call-by-sharing with a memory diagram | S21-L02 |
| S21-L04 | Reference counting | 9 | live-coding | Track an object's lifetime by its references | S21-L03 |
| S21-L05 | Garbage collection and reference cycles | 10 | live-coding | Create a cycle and watch the collector free it | S21-L04 |
| S21-L06 | Shallow and deep copies | 10 | live-coding | Choose the correct copy for nested data | S21-L05 |
| S21-L07 | Weak references and caches | 7 | live-coding | Cache objects without keeping them alive | S21-L06 |
| S21-L08 | Bytecode: reading dis output | 10 | live-coding | Relate source lines to interpreter instructions | S21-L07 |

## S22 Magic Methods and Context Managers

**After this section you can:** Make your objects behave like built-in ones.  
**Prerequisites:** S21 The Object Model and Memory.  
**Duration:** 0h 56m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S22-L01 | How len, + and == find your code | 8 | live-coding | Map operators and built-ins to special methods | S21 |
| S22-L02 | Operator overloading: a Money type | 11 | live-coding | Implement arithmetic that refuses invalid mixes | S22-L01 |
| S22-L03 | Equality, ordering and hashing | 10 | live-coding | Keep __eq__ and __hash__ consistent | S22-L02 |
| S22-L04 | Container methods: behaving like a list | 9 | live-coding | Support indexing, iteration and membership | S22-L03 |
| S22-L05 | Context managers with __enter__ and __exit__ | 10 | live-coding | Guarantee clean-up even when code fails | S22-L04 |
| S22-L06 | contextlib: context managers from generators | 8 | live-coding | Write a context manager as a generator | S22-L05 |

## S23 Descriptors and Metaclasses

**After this section you can:** Understand the machinery behind properties, ORMs and frameworks.  
**Prerequisites:** S22 Magic Methods and Context Managers.  
**Duration:** 0h 46m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S23-L01 | Attribute lookup in full detail | 10 | live-coding | Trace attribute lookup through instance, class and parents | S22 |
| S23-L02 | Descriptors: how property works | 11 | live-coding | Write a reusable validating attribute | S23-L01 |
| S23-L03 | __init_subclass__: the simpler tool | 8 | live-coding | Register subclasses without a metaclass | S23-L02 |
| S23-L04 | Metaclasses: classes that build classes | 11 | live-coding | Explain what a metaclass controls | S23-L03 |
| S23-L05 | Should you use a metaclass? | 6 | concept | Choose the least powerful tool that works | S23-L04 |

## S24 Advanced Typing and Functional Programming

**After this section you can:** Write reusable typed code and compose small functions.  
**Prerequisites:** S23 Descriptors and Metaclasses.  
**Duration:** 1h 05m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S24-L01 | Generic functions and classes | 10 | live-coding | Write a generic with type parameter syntax | S23 |
| S24-L02 | Protocols: typed duck typing | 10 | live-coding | Describe behavior without inheritance | S24-L01 |
| S24-L03 | TypedDict, Literal and Annotated | 9 | live-coding | Type structured dictionaries precisely | S24-L02 |
| S24-L04 | Typing decorators with ParamSpec | 10 | live-coding | Keep a wrapped function's signature | S24-L03 |
| S24-L05 | Pure functions and immutability | 8 | live-coding | Separate calculation from side effects | S24-L04 |
| S24-L06 | partial, cache and singledispatch | 10 | live-coding | Apply the main functools features | S24-L05 |
| S24-L07 | Composing pipelines of functions | 8 | live-coding | Build a data pipeline from small functions | S24-L06 |

## S25 Threads, Processes and the GIL

**After this section you can:** Choose the right concurrency model and avoid race conditions.  
**Prerequisites:** S24 Advanced Typing and Functional Programming.  
**Duration:** 1h 12m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S25-L01 | Concurrency and parallelism: the kitchen analogy | 7 | concept | Classify work as CPU-bound or I/O-bound | S24 |
| S25-L02 | Threads for waiting | 10 | live-coding | Speed up I/O with a thread pool | S25-L01 |
| S25-L03 | Race conditions and locks | 11 | live-coding | Reproduce a race and fix it | S25-L02 |
| S25-L04 | Queues: sharing work safely | 9 | live-coding | Coordinate workers with a queue | S25-L03 |
| S25-L05 | What the Global Interpreter Lock does | 9 | concept | Explain which work the GIL limits | S25-L04 |
| S25-L06 | Processes for computing | 10 | live-coding | Speed up CPU-bound work with a process pool | S25-L05 |
| S25-L07 | Free-threaded Python: running without the GIL | 10 | live-coding | Compare standard and free-threaded builds by measurement | S25-L06 |
| S25-L08 | Choosing a concurrency model | 6 | concept | Defend a choice for a given workload | S25-L07 |

## S26 Asynchronous Programming with asyncio

**After this section you can:** Handle many waiting tasks in one thread.  
**Prerequisites:** S25 Threads, Processes and the GIL.  
**Duration:** 1h 04m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S26-L01 | The event loop: one waiter, many tables | 8 | concept | Explain cooperative multitasking | S25 |
| S26-L02 | async, await and coroutines | 10 | live-coding | Write and run a coroutine | S26-L01 |
| S26-L03 | Running tasks together with TaskGroup | 10 | live-coding | Run tasks concurrently and handle failures | S26-L02 |
| S26-L04 | Timeouts and cancellation | 10 | live-coding | Stop slow work cleanly | S26-L03 |
| S26-L05 | Limiting concurrency with semaphores | 8 | live-coding | Protect a service from too many requests | S26-L04 |
| S26-L06 | Blocking the loop: the classic mistake | 9 | live-coding | Detect and move blocking work off the loop | S26-L05 |
| S26-L07 | Async iterators and context managers | 9 | live-coding | Use async for and async with | S26-L06 |

## S27 Profiling and Performance

**After this section you can:** Make slow code faster using measurements.  
**Prerequisites:** S21 The Object Model and Memory, S26 Asynchronous Programming with asyncio.  
**Duration:** 0h 59m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S27-L01 | Measure first: timeit and honest benchmarks | 9 | live-coding | Benchmark two versions fairly | S21, S26 |
| S27-L02 | Finding hot spots with a profiler | 11 | live-coding | Locate the function that costs the most | S27-L01 |
| S27-L03 | Finding memory use with tracemalloc | 9 | live-coding | Identify what allocates memory | S27-L02 |
| S27-L04 | Data structures beat micro-optimization | 9 | live-coding | Speed up code by changing its data structure | S27-L03 |
| S27-L05 | Caching, laziness and doing less | 8 | live-coding | Remove repeated and unnecessary work | S27-L04 |
| S27-L06 | Case study: from 40 seconds to under one | 13 | live-coding | Apply measure, change, re-measure to a slow program | S27-L05 |

## S28 Software Design

**After this section you can:** Structure programs so that change stays cheap.  
**Prerequisites:** S12 Object-Oriented Programming: Working Together, S24 Advanced Typing and Functional Programming.  
**Duration:** 1h 35m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S28-L01 | Coupling and cohesion: why code gets hard to change | 8 | concept | Diagnose design problems in a sample | S12, S24 |
| S28-L02 | SOLID, part one: S and O | 10 | live-coding | Split responsibilities and add behavior by extension | S28-L01 |
| S28-L03 | SOLID, part two: L, I and D | 11 | live-coding | Fix broken substitutions and depend on abstractions | S28-L02 |
| S28-L04 | Dependency injection without a framework | 10 | live-coding | Pass dependencies in to make code testable | S28-L03 |
| S28-L05 | Creational patterns: factory and builder | 10 | live-coding | Centralize complex object creation | S28-L04 |
| S28-L06 | Structural patterns: adapter and facade | 10 | live-coding | Wrap awkward interfaces behind clear ones | S28-L05 |
| S28-L07 | Behavioral patterns: strategy and observer | 11 | live-coding | Swap algorithms and publish events | S28-L06 |
| S28-L08 | Clean architecture: rules inside, details outside | 11 | concept | Draw dependency directions for an application | S28-L07 |
| S28-L09 | Refactoring to clean architecture | 14 | live-coding | Move business rules away from storage and I/O | S28-L08 |

## S29 Packaging and Publishing

**After this section you can:** Turn a project into something others can install.  
**Prerequisites:** S14 Modules, Packages and Environments, S19 Bridge: First Commits and First Tests.  
**Duration:** 0h 35m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S29-L01 | Project layout and pyproject.toml | 10 | live-coding | Configure a package with the src layout | S14, S19 |
| S29-L02 | Building wheels and source distributions | 8 | live-coding | Build and inspect distributable files | S29-L01 |
| S29-L03 | Versioning, changelogs and licenses | 7 | concept | Communicate changes with semantic versions | S29-L02 |
| S29-L04 | Publishing to TestPyPI, then PyPI | 10 | live-coding | Publish safely with trusted publishing | S29-L03 |

## S30 Phase 3 Projects

**After this section you can:** Build and publish advanced Python tools.  
**Prerequisites:** S26 Asynchronous Programming with asyncio, S28 Software Design, S29 Packaging and Publishing.  
**Duration:** 1h 32m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S30-L01 | Just enough HTTP for the next project | 8 | live-coding | Make a request and read its status, headers and body | S26, S28, S29 |
| S30-L02 | I01 Asynchronous API Client: design and first request | 13 | project | Design a typed async client around a local mock API | S30-L01 |
| S30-L03 | I01 Asynchronous API Client: retries, limits and timeouts | 15 | project | Make network code survive failure | S30-L02 |
| S30-L04 | I01 Asynchronous API Client: tests without a network | 12 | project | Test async code with a mock transport | S30-L03 |
| S30-L05 | M12 Concurrent File Processor: threads or processes? | 16 | project | Choose a pool by measuring real work | S30-L04 |
| S30-L06 | I02 Custom Package: from idea to public API | 13 | project | Design a small, stable public interface | S30-L05 |
| S30-L07 | I02 Custom Package: docs, tests and release | 15 | project | Release a tested, documented package | S30-L06 |
