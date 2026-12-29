# Reading your first error messages

## In one minute

An error message is a report, written for you, about the exact place where Python had to stop. Read it from the bottom. The last line names the **type** of problem and explains it. The lines above say **where**. Then ask what *caused* it, because the cause is sometimes on an earlier line. Fix one problem, run the program again, and expect the next message to be different. A different message means progress.

## The problem

Mateo writes a short program about a bike ride. It has three mistakes. He runs it:

```python
distance_text = "86 km"
hours = 4
distance = float(distance_text)
speed = distance / hors
print("Average speed: " + speed)
```
```output
Traceback (most recent call last):
  File "example.py", line 3, in <module>
    distance = float(distance_text)
ValueError: could not convert string to float: '86 km'
```

Many beginners see a block like this, feel that something is badly broken, and change lines at random. But look at what it contains: the file, the line number, the line itself, and the text that could not be converted. That is most of the answer.

## The idea

The report is called a **traceback**, because it traces the path back to where the error happened. Read it from the bottom up.

![Read the last line first, then the line number, then look for the cause](../../diagrams/S03/S03-L09-V1.svg)

1. **The last line: what happened?** Before the colon is the error type, here `ValueError`. After it is the explanation, often with the value involved.
2. **The line number: where?** `line 3` is where Python stopped, and that line is printed below it. Small marks (`^` and `~`) may show the exact part.
3. **The cause: why?** Ask how that line got a value it could not use. The cause may be on the same line or earlier.

It is like a delivery note left on your door: "Could not deliver parcel, no name on bell, 14:10." It says what failed, where and why. The comparison breaks in one way: the note describes the problem at the door, but the cause may be a mistake made when the label was printed. In the same way, a traceback shows where the trouble *surfaced*.

### Five types you will meet first

| Type | Python is saying | First thing to check |
|---|---|---|
| `SyntaxError` | I cannot read this as Python | Quotes, brackets and commas on that line |
| `IndentationError` | The spaces at the start do not fit | Spaces at the start of that line |
| `NameError` | I do not know this name | Spelling, capitals and missing quotes |
| `TypeError` | These types do not work together | Which value is text and should be a number |
| `ValueError` | Right type, but I cannot use this value | The text you are converting |

The first two are found while Python reads the file, so nothing runs at all. The other three happen while the program is running.

## See it work

### One at a time

Go back to Mateo's program. The last line of the message says `could not convert string to float: '86 km'`. The marked line is line 3, but the unit was typed on line 1. He fixes line 1 and runs it again:

```python
distance_text = "86"
hours = 4
distance = float(distance_text)
speed = distance / hors
print("Average speed: " + speed)
```
```output
Traceback (most recent call last):
  File "example.py", line 4, in <module>
    speed = distance / hors
                       ^^^^
NameError: name 'hors' is not defined. Did you mean: 'hours'?
```

There is a new message, on a later line. That is good news: line 3 now works. This time Python even suggests the fix. Treat a suggestion as a good guess, and check that it is the name you meant.

```python
distance_text = "86"
hours = 4
distance = float(distance_text)
speed = distance / hours
print("Average speed: " + speed)
```
```output
Traceback (most recent call last):
  File "example.py", line 5, in <module>
    print("Average speed: " + speed)
          ~~~~~~~~~~~~~~~~~~^~~~~~~
TypeError: can only concatenate str (not "float") to str
```

Predict the fix before you read on. The marks point at the `+` between text and a number. An f-string solves it:

```python
distance_text = "86"
hours = 4
distance = float(distance_text)
speed = distance / hours
print(f"Average speed: {speed}")
```
```output
Average speed: 21.5
```

Three errors, three small repairs, no guessing.

### Errors in the grammar

A `SyntaxError` looks a little different. There is no "Traceback" line, because the program never started:

```python broken
rider = "Mateo
print(rider)
```
```output
  File "example.py", line 1
    rider = "Mateo
            ^
SyntaxError: unterminated string literal (detected at line 1)
```

A *string literal* is text written in quotes, and *unterminated* means that it never ends. The closing quote is missing.

An `IndentationError` is a special kind of `SyntaxError`:

```python broken
rider = "Mateo"
  print(rider)
```
```output
  File "example.py", line 2
    print(rider)
IndentationError: unexpected indent
```

Line 2 starts with two spaces for no reason. Remove them.

### When the cause is earlier

Predict which line will be reported here, and which line you would change:

```python
nights = "3"
price = 14
cost = nights * price
print(cost + 5)
```
```output
Traceback (most recent call last):
  File "example.py", line 4, in <module>
    print(cost + 5)
          ~~~~~^~~
TypeError: can only concatenate str (not "int") to str
```

Line 4 is reported, and nothing is wrong with it. `cost` is text. Why? Because line 3 repeated the text `"3"` fourteen times. Why? Because line 1 has quote marks. Walk backward from the reported line, and ask where each value came from.

## Try it interactively

Step through the hostel program. Stop as soon as a value looks wrong, and note how many lines later Python complains.

[Step through a late error](../../diagrams/S03/S03-L09-V2.html)

Then break a program of your own on purpose. Remove a quote, misspell a name, add a space at the start of a line. Write down what you expect the message to say before you run it.

## Common mistakes

**Reading only the word "Error".** The useful part is after the colon. Read that sentence to the end.

**Fixing several things at once.** If the program then behaves differently, you cannot tell which change did it. Change one thing and run it.

**Using a name without quotes.** `print(Hello)` gives a `NameError`, because Python looks for something named `Hello`. Text needs quotes.

**Capital letters.** Names are matched exactly, so `Print(rider)` is a `NameError` too.

**Deleting the line that failed.** The message goes away, and so does part of your program. The cause is still there.

## In industry

Companies often collect tracebacks from running programs automatically, so a developer may begin the day with a report from a machine they have never seen. The skill is the one you practiced here: type, place, cause. It also matters when you ask for help. Paste the complete traceback as text, along with the line it mentions. A message such as "it gives an error" only leads to someone asking you for the traceback.

## Interview questions

<details><summary>What is the difference between a TypeError and a ValueError?</summary>

A `TypeError` means the *kind* of value does not suit the operation, such as adding text to a number. A `ValueError` means the kind is acceptable but this particular value is not: `float()` accepts text, but not the text `"86 km"`. A pair of examples makes the difference clear, and interviewers usually ask for them.

</details>

<details><summary>A traceback points to a line that looks correct. What do you do?</summary>

Assume the line received a bad value. Check the values it uses, for example with `print(f"{cost=}")` on the line before. Then follow the wrong value back to where it was created. The interviewer is looking for a method, not a lucky guess.

</details>

## Quick reference

1. Read the **last line**: type and explanation.
2. Find the **line number**.
3. Ask where the bad value **came from**.
4. Change **one** thing.
5. Run it again. A new message is progress.

## Sources

- [Python tutorial: errors and exceptions](https://docs.python.org/3/tutorial/errors.html). Checked 2026-12-29.
- [Built-in exceptions](https://docs.python.org/3/library/exceptions.html). Checked 2026-12-29.
- All messages were produced by running the examples. The wording can change a little between Python versions.
