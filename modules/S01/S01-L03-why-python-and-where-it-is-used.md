# Why Python, and where it is used

## In one minute

Python is a general-purpose language that reads almost like English and comes with thousands of ready-made tools. It is widely used for automation, web services, data work and AI. It is a weaker choice where every millisecond or every byte matters, or where another language owns the platform, such as code running inside a web page. Choosing a language means matching a tool to a job, not finding the best one in the world.

## The problem

Search for "which programming language should I learn" and you will find arguments, not answers. Each language has loyal fans, and beginners can lose weeks choosing instead of learning.

Two questions cut through this:

1. What do I want to make?
2. What does this language make easy, and what does it make hard?

## The idea

Think of vehicles. A van, a racing car and a bicycle are all good, and none is best. You choose by asking what you need to carry, how far and how fast.

Python is the van: easy to drive, carries almost anything and gets most jobs done. The comparison breaks because programs can combine languages. Many Python tools have parts written in faster languages such as C, so your van sometimes has a racing engine hidden inside.

![Where Python fits well and where it does not](../../diagrams/S01/S01-L03-V1.svg)

### Why Python is a good first language

**It is readable.** Here is a complete program:

```python
names = ["Lena", "Omar", "Yuki"]
for name in names:
    print("Hello", name)
```
```output
Hello Lena
Hello Omar
Hello Yuki
```

You can probably guess what it does. There are few symbols and little ceremony, so your attention goes to the idea.

**It includes a lot.** Python comes with a *standard library*: tools for dates, files, email, web requests and much more. Beyond it are *packages*, tools that other people have written and shared.

**It grows with you.** The language in your first program is the same one used in production web services and machine-learning systems. You will not have to abandon it when you become good.

### Why the name?

Python is named after the British comedy group Monty Python, not the snake. That is why its documentation sometimes mentions spam and eggs.

## See it work

Match some real jobs to tools.

| Job | Good choice | Why |
|---|---|---|
| Rename 3,000 photos by date | Python | A short script, written once and run rarely |
| A web service for an online shop | Python, among others | Mature frameworks and database tools |
| Predict which customers may leave | Python | The main data and machine-learning libraries are used from Python |
| Animations inside a web page | JavaScript | It is the language browsers run directly |
| Software for a tiny sensor with a small battery | C or Rust | Close control of memory and power |
| An iPhone app that follows Apple's design closely | Swift | Apple's own tools are built around it |
| A quick total of 40 numbers | A spreadsheet | No program needed |

The last row matters. Sometimes the best program is no program.

### Is Python slow?

For pure calculation, Python usually runs slower than languages such as C or Rust. In practice it often matters less than it sounds, for two reasons.

First, many programs spend their time *waiting*: for a database, a website or a person. A faster language does not make a website answer sooner.

Second, heavy calculation is usually handed to libraries written in faster languages. You write the Python; the library does the hard work at high speed.

There are still cases where Python's speed is a real obstacle, and Phase 3 shows you how to measure rather than guess.

## Try it interactively

Sort these six jobs into three groups: *Python is a good fit*, *possible but another tool is better*, and *no program needed*. Say your reason aloud before you check.

1. Download today's exchange rates every morning
2. Add up a restaurant bill once
3. Software controlling a car's brakes
4. Group 10,000 survey answers by topic
5. A menu that slides open on a web page
6. Turn 200 text files into one report

<details><summary>Check your reasoning</summary>

- **Python is a good fit:** 1, 4 and 6. They are repeated or too large to do by hand, and Python has strong tools for them.
- **Another tool is better:** 3 needs guaranteed timing and specially certified software. 5 is JavaScript and CSS territory.
- **No program needed:** 2.

</details>

## Common mistakes

**Switching languages every few weeks.** The ideas you are learning, such as decisions, repetition and functions, exist in nearly every language. Learn them once, properly, and a second language comes much faster.

**Choosing by popularity charts.** Different charts measure different things. Look instead at what people use for the work you want to do.

**Believing there is a winner.** "X is better than Y" is incomplete. Ask: better for what?

## In industry

Most companies use several languages at once. A shop might have JavaScript in the browser, Python for its web service and data analysis, and SQL to talk to its database. Teams also weigh things beyond the language: who already knows it, who can maintain it in three years, and which tools it has. A sensible answer to "why Python?" often includes "because our team knows it well".

## Interview questions

<details><summary>When would you not use Python?</summary>

Give conditions, not opinions. For example: when code must run directly in a browser; when hardware has very little memory; when strict, guaranteed timing is required; or when a platform's native tools expect another language. Add that calculation-heavy work can often stay in Python by using libraries with fast compiled parts, and that you would measure before deciding.

</details>

<details><summary>Why is Python popular for data and AI work?</summary>

It is readable to people who are not full-time programmers, it connects well to fast compiled code, and its main libraries work together. That created a cycle: more users brought more tools, which brought more users.

</details>

## Quick reference

| Python fits well | Consider something else |
|---|---|
| Automating files, documents and reports | Code running inside a web page |
| Web services and APIs | Devices with very little memory |
| Data analysis and machine learning | Strict real-time control |
| Connecting systems together | Apps built closely around one phone platform |

**Before choosing, ask:** What must it do? Where must it run? Who will maintain it?

## Sources

- [Python tutorial: Whetting Your Appetite](https://docs.python.org/3/tutorial/appetite.html), for suitable tasks and the origin of the name. Checked 2026-12-29.
