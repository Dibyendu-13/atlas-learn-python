# Statements, comments and indentation

## In one minute

A Python file is a list of **statements**, and each statement is one complete instruction. A **comment** starts with `#` and is a note for people; Python skips it. **Indentation**, the space at the start of a line, tells Python which statements belong together. Once you can read those three things, you can see how a file is organized before you understand every word in it.

## The problem

Here are two versions of a notice for a small ferry harbor. The wind is calm, so both use a wind speed of 35.

```python
wind_speed = 35
print("Ferry to Elm Island")
if wind_speed > 40:
    print("Sailing canceled")
print("Next update at 14:00")
```
```output
Ferry to Elm Island
Next update at 14:00
```

```python
wind_speed = 35
print("Ferry to Elm Island")
if wind_speed > 40:
    print("Sailing canceled")
    print("Next update at 14:00")
```
```output
Ferry to Elm Island
```

The words are identical. Four spaces were added to the last line, and the passengers lost their update. No error appeared. In many languages, space at the start of a line is decoration. In Python it is part of the meaning.

## The idea

You can sort every line in a Python file into one of four kinds.

![Four kinds of line: blank, comment, statement at the left edge, and indented statement](../../diagrams/S03/S03-L01-V1.svg)

### Statements

A **statement** is one complete instruction, such as `print("Ferry to Elm Island")` or `wind_speed = 35`. Python performs statements from top to bottom. The usual style is one statement per line.

### Comments

When Python meets a `#`, it ignores the rest of that line. A comment can have a line to itself or follow a statement. In the second case, leave at least two spaces before the `#`.

Good comments give information the code cannot show: a reason, a unit, a source. `# Above 40 knots the crew may not dock` is useful. `# print the title` above a print statement repeats what anyone can already see.

### Indentation

A line that ends with a colon, such as `if wind_speed > 40:`, is a **header**. It promises that something belonging to it comes next. The indented lines below it are its **block**. The block ends at the first statement that moves back to the left.

Think of a document outline. Points set further to the right belong to the heading above them, and returning to the left edge starts something new. The comparison stops working in one important way: if you misalign an outline, a reader still understands it. If you misalign Python, the program does something different or refuses to start.

The standard is **four spaces** for each level. You will learn to write `if` yourself in section 5. For now you only need to see which lines it owns.

## See it work

Read this file by its shape. Which lines are comments? Which belong to the `if`? Then predict the output.

```python
# Notice board for the harbor office
wind_speed = 45  # knots

print("Ferry to Elm Island")

# Above 40 knots the crew may not dock
if wind_speed > 40:
    print("Sailing canceled")
    print("Refunds at the ticket office")

print("Next update at 14:00")
```
```output
Ferry to Elm Island
Sailing canceled
Refunds at the ticket office
Next update at 14:00
```

There are three comments, one of them after a statement. Two print statements belong to the `if`. The last one is back at the left edge, so it runs whatever the wind does. The blank line above it helps you, but Python does not need it: moving back to the left is what ended the block.

### A `#` inside quotes is ordinary text

```python
print("Dock #3")  # the sign uses this exact spelling
```
```output
Dock #3
```

The first `#` is inside quotation marks, so it is part of the text. The second is outside them, so it starts a comment.

### One statement can cover several lines

If a bracket is open, Python keeps reading until it closes.

```python
print(
    "Ferry number",
    7,
    "leaves from dock",
    3,
)
```
```output
Ferry number 7 leaves from dock 3
```

This is one statement written on six lines. The space inside the brackets is only layout, because no header came before it. Notice too that `print` puts one space between the items you separate with commas.

### Switching a line off

Putting `#` in front of a statement stops it from running, without deleting it. Programmers call this **commenting out** a line. It is handy for a quick experiment.

```python
print("Ferry to Elm Island")
# print("Bicycles travel free")
print("Next update at 14:00")
```
```output
Ferry to Elm Island
Next update at 14:00
```

## Try it interactively

Step through the harbor program with a calm wind of 35. Before each press, point to the line you think will be highlighted next. Pay attention to what happens after the `if` line.

[Step through the harbor notice](../../diagrams/S03/S03-L01-V2.html)

The highlight never stops on a comment or a blank line. It also jumps over the whole block, because 35 is not greater than 40.

Then try this in your editor: copy the program, change 35 to 45, and predict the output before you run it.

## Common mistakes

**A stray space at the start of a line.** Without a header, there is no reason to indent.

```python broken
print("Doors open at 18:00")
    print("Show starts at 19:00")
```
```output
  File "example.py", line 2
    print("Show starts at 19:00")
IndentationError: unexpected indent
```

This is a kind of syntax error, so Python finds it before running anything. Even the first line does not print. Move line 2 back to the left edge.

**A header with nothing under it.**

```python broken
seats = 0
if seats == 0:
print("Sold out")
```
```output
  File "example.py", line 3
    print("Sold out")
    ^^^^^
IndentationError: expected an indented block after 'if' statement on line 2
```

Python points to the line that should have moved, and the message names the header that was waiting for it. Indent line 3 by four spaces.

**Indentation that is valid but wrong.** The second ferry program at the top of this lesson ran without a complaint. No error message will help you here. Check the left edge of each line and ask, "Should this happen every time, or only when the condition is true?"

**Mixing tabs and spaces.** They can look the same on screen, but Python compares them strictly and may refuse the file. Python editors normally insert spaces when you press Tab. Keep it that way.

## In industry

When developers review each other's work, a moved line deserves real attention. A change that shows only four extra spaces can decide whether a customer is charged once or not at all. Teams run automatic formatters so that layout is always the same, but a formatter cannot know which block you *meant* a line to be in. A person has to read for that.

Old comments are another review topic. If someone changes the limit to 45 but leaves a comment saying 40, the next reader has to work out which one is true.

## Interview questions

<details><summary>Why is indentation important in Python?</summary>

It defines blocks, which many languages mark with braces. Changing the indentation of a statement can change when it runs, so it affects behavior and not only appearance. A strong answer adds the convention, four spaces per level, and mentions that wrong indentation is not always an error: a line in the wrong block can run silently.

</details>

<details><summary>What makes a comment useful?</summary>

It tells the reader something the code cannot, such as why a limit exists, what unit a number uses or which rule it comes from. The interviewer wants to hear that comments have a cost: they must be updated with the code, and a comment that contradicts it is worse than none. Clear names often remove the need for a comment that explains *what* is happening.

</details>

## Quick reference

| You see | It means |
|---|---|
| One instruction | A statement |
| `#` outside quotes | Python ignores the rest of the line |
| A line ending in `:` | A header; an indented block must follow |
| Lines indented under a header | The block that belongs to it |
| First statement back at the left | The block has ended |
| `unexpected indent` | A line moved right without a header |
| `expected an indented block` | A header has nothing under it |

**Style:** four spaces per level, one statement per line, two spaces before a comment that follows code.

## Sources

- [Python reference: lexical analysis (comments, indentation, line joining)](https://docs.python.org/3/reference/lexical_analysis.html). Checked 2026-12-29.
- [PEP 8: indentation and comments](https://peps.python.org/pep-0008/). Checked 2026-12-29.
- Error messages were produced by running the examples.
