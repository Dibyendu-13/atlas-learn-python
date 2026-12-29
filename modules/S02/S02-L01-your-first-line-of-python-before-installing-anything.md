# Your first line of Python, before installing anything

## In one minute

You can run Python right now, in a web page, with nothing installed. The page shows a **prompt**, written `>>>`, which means Python is waiting for you. You type one line, press Enter, and Python reads it, runs it and shows the result. To display text, write `print("your text")`: the name `print` in lowercase, brackets around what you want shown, and quotes around text.

## The problem

Installing software is a poor first step. Something may go wrong before you have seen a single line of code work, and then you cannot tell whether the problem is Python, your computer or you.

So we turn it around. First you make Python do something. Installing comes next, once you know what "working" looks like.

You need a computer with an up-to-date web browser and an internet connection. That is all.

## The idea

A **console** is a place where you type instructions and read replies as text. A **Python console** runs a loop that never varies.

![Python reads a line, runs it, shows the result and waits again](../../diagrams/S02/S02-L01-V1.svg)

Think of a ticket desk with one clerk. You make one request, the clerk deals with it, gives you the answer and looks up for the next request. The three arrows `>>>` are the clerk looking up. The comparison stops working at vague requests: a clerk would ask what you meant, while Python either understands the line exactly or reports an error.

You type only what comes *after* the arrows. Python supplies the arrows.

### Where to type

Open the [Pyodide console](https://pyodide.org/en/stable/console.html). Pyodide is a version of Python built to run inside a web browser. The first visit can take a while, because your browser downloads Python itself. When it is ready you see a welcome message with a version number, and then:

```text
>>>
```

Click beside the arrows and you can type.

If the page does not load, try the [console on python.org](https://www.python.org/shell/). It runs on another company's computers rather than in your browser, but you use it the same way.

Two warnings. A browser console is a scratchpad: refresh the page and everything you typed is gone. And never type passwords or private information into a console on a website.

## See it work

Imagine you are writing the message on a railway station's display board. Type this line and press Enter:

```pycon
>>> print("Platform 4")
Platform 4
```

You have run Python. Look at what each part does:

- `print` is the name of an instruction built into Python. It means "show this on the screen". It has nothing to do with paper.
- The brackets `( )` hold what you are giving to `print`.
- The quotes `" "` mark the beginning and end of the text. They are not shown in the output, because they are not part of the message. They only tell Python where the message starts and stops.

### Numbers do not need quotes

It is 38 minutes past the hour, and the train leaves at 45 minutes past. Before you run the next line, predict its output.

```pycon
>>> print(45 - 38)
7
```

Now put the same thing in quotes:

```pycon
>>> print("45 - 38")
45 - 38
```

Same characters, different result. Without quotes, Python sees numbers and does the subtraction. With quotes, it sees a piece of text and copies it without looking inside.

### Several things at once

Separate the items with commas, and `print` shows them on one line with a space between them:

```pycon
>>> print("Minutes to wait:", 45 - 38)
Minutes to wait: 7
```

The label is text, so it has quotes. The calculation does not.

### The console answers even without `print`

At the prompt, Python also shows the value of whatever you type:

```pycon
>>> 45 - 38
7
>>> "Platform 4"
'Platform 4'
```

The second reply has quotes, and `print` gave none. The console is showing you *what the value is*, a piece of text. `print` shows the text for a person to read. Later, when you save code in files, only `print` will show anything, so it is a good habit to use it now.

## Try it interactively

This board has three lines. Step through and watch the **Output** panel grow by one line at a time.

[Step through the station board](../../diagrams/S02/S02-L01-V2.html)

Then return to the console and experiment:

1. **Change** the platform to 9, run it and look.
2. **Predict** the output of `print("7", 7)`, then run it. Can you tell from the output which one was text?
3. **Break it** on purpose: remove one quote. Read the last line of the message.

## Common mistakes

You will see error messages today, and they cannot damage anything. Python shows the message, then gives you a new `>>>`.

**A capital letter in `print`.** Python treats `Print` and `print` as different names.

```python
Print("Platform 4")
```
```output
Traceback (most recent call last):
  File "example.py", line 1, in <module>
    Print("Platform 4")
    ^^^^^
NameError: name 'Print' is not defined. Did you mean: 'print'?
```

Read the last line first. It names the problem and suggests the fix. In a browser console, the lines above it look a little different, but the last line is the one that matters.

**A missing quote.** Python cannot find the end of the text:

```python broken
print("Platform 4)
```
```output
  File "example.py", line 1
    print("Platform 4)
          ^
SyntaxError: unterminated string literal (detected at line 1)
```

A **string** is Python's word for a piece of text, and "unterminated" means "never ended". Add the closing quote.

**No quotes at all.** `print(Boarding)` gives `NameError: name 'Boarding' is not defined`. Without quotes, Python thinks `Boarding` is the name of something it should already know.

**Curly quotes.** If you copy code from a document or a chat message, the quotes may be the curved kind. Python accepts only the straight ones. Typing the line yourself avoids the problem.

**Typing the arrows.** If you copy `>>>` along with the code, you get a syntax error. Type what comes after it.

## In industry

Experienced developers use a console every day, for the same reason you did: to check one small thing in seconds. How does this instruction treat an empty piece of text? Does this calculation round the way I expect? A two-line experiment is quicker and more reliable than a guess, and it is far cheaper than finding out from a customer.

## Interview questions

<details><summary>What is a REPL, and when would you use one instead of a file?</summary>

REPL stands for read, evaluate, print, loop: it reads a line, works out its value, prints the result and waits for more. Use it to explore and to test small ideas. Use a file when you want to keep the code, run it again, share it or test it. A strong answer names both sides: a REPL gives fast feedback but leaves no record.

</details>

<details><summary>In the Python console, why does <code>"hi"</code> show quotes while <code>print("hi")</code> does not?</summary>

The console displays a representation meant for programmers, so you can tell the text `'7'` from the number `7`. `print` displays the version meant for a reader. The interviewer is checking that you separate a value from the way it is shown.

</details>

## Quick reference

| You type after `>>>` | Python shows | Why |
|---|---|---|
| `print("Hello")` | `Hello` | Text needs quotes |
| `print(6 + 2)` | `8` | No quotes, so it is calculated |
| `print("6 + 2")` | `6 + 2` | Quotes, so it is copied |
| `print("Total:", 6 + 2)` | `Total: 8` | A comma separates items |

- `>>>` means Python is waiting. Do not type it.
- When there is an error, read the last line first.
- Refreshing the page erases your work.

## Sources

- [Pyodide console](https://pyodide.org/en/stable/console.html): opened and used to run `print`; it reported Python 3.14. Checked 2026-12-29.
- [Python.org shell page](https://www.python.org/shell/): shows an online console provided by PythonAnywhere. Checked 2026-12-29.
- [Python tutorial: Using the Python Interpreter](https://docs.python.org/3/tutorial/interpreter.html), for the `>>>` prompt. Checked 2026-12-29.
