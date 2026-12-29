# Reading input from the user

## In one minute

`input()` pauses your program, waits for someone to type a line and press Enter, and gives you what they typed. It **always** gives you text, even when they typed digits. If you want to calculate with the answer, convert it with `int()` or `float()` first. The usual pattern asks and converts in one line: `plants = int(input("How many plants? "))`.

## The problem

This program works out how much water a balcony garden needs for a week:

```python
plants = 6
liters_each = 1.5
print(f"Water for the week: {plants * liters_each:.1f} liters")
```
```output
Water for the week: 9.0 liters
```

It is correct for exactly one balcony. If Leila has eleven plants, she has to open your code and edit it. That is fine for you, but most people who use a program never see its code. The program should ask.

## The idea

`input()` is the opposite of `print()`. One sends text out to the screen, and the other brings text in from the keyboard.

![Keys become text, and a conversion turns text into a number](../../diagrams/S03/S03-L08-V1.svg)

Here is the shortest useful example:

```python
name = input("What is your name? ")
print(f"Hello, {name}!")
```
```input
Leila
```
```output
What is your name? Hello, Leila!
```

The text in the brackets is the **prompt**: the question the person sees. In your terminal it looks like this, with the answer typed after the prompt:

```text
What is your name? Leila
Hello, Leila!
```

The two boxes above differ because of how this lesson records output. The recording holds only what the *program* wrote. What Leila typed, including her Enter key, is not part of it, so the greeting follows the prompt directly. When you run the program yourself, you see the second version.

Three things happen in that first line:

1. Python shows the prompt.
2. The program **waits**. Nothing else happens until Enter is pressed.
3. The typed line becomes a string, and `name` refers to it.

Imagine a receptionist with a notepad. You ask a question, and they write down the answer, letter for letter. If someone says "six", the notepad says *six*. The comparison stops working because a receptionist would notice an answer that makes no sense. `input()` accepts anything, even an empty line.

### Always text

This is the fact that causes the most trouble:

```python
plants = input("How many plants? ")
print(type(plants))
print(plants * 2)
```
```input
6
```
```output
How many plants? <class 'str'>
66
```

Someone typed 6, but the program received `"6"`. Multiplying text by 2 repeats it, so the answer is 66 and there is no error message. Python cannot know whether `6` is a quantity, a house number or part of a password, so it hands you the exact characters and leaves the decision to you.

## See it work

### Ask, then convert

Take it in two steps first:

```python
plants_text = input("How many plants? ")
plants = int(plants_text)
print(f"Next year, with twice as many: {plants * 2}")
```
```input
6
```
```output
How many plants? Next year, with twice as many: 12
```

The first name refers to text and the second to a number. In practice, the two steps are usually written as one:

```python
plants = int(input("How many plants? "))
print(plants * 2)
```
```input
6
```
```output
How many plants? 12
```

Read nested brackets from the inside out. `input` runs first and produces text. That text goes straight into `int`, and the number that comes out is named `plants`.

### The finished program

Plants are counted, so `int` fits. Liters are measured, so use `float`.

```python
name = input("Whose garden is it? ")
plants = int(input("How many plants? "))
liters_each = float(input("Liters per plant each week? "))

total = plants * liters_each
print(f"{name} needs {total:.1f} liters a week.")
```
```input
Leila
11
1.5
```
```output
Whose garden is it? How many plants? Liters per plant each week? Leila needs 16.5 liters a week.
```

In the terminal, the same run looks like this:

```text
Whose garden is it? Leila
How many plants? 11
Liters per plant each week? 1.5
Leila needs 16.5 liters a week.
```

The name is not converted, because text is what we want there. The questions are answered in the order in which the program asks them.

## Try it interactively

Step through the garden program. The answers have been typed for you. Before each step, say whether the new name will refer to text or to a number.

[Step through reading input](../../diagrams/S03/S03-L08-V2.html)

Then run your own copy and give it unusual answers: `011`, `11 ` with a space, `1,5`, and nothing at all. Predict which ones will stop the program.

## Common mistakes

**Calculating with an answer that was never converted.**

```python
plants = input("How many plants? ")
print(plants + 1)
```
```input
6
```
```output
How many plants? Traceback (most recent call last):
  File "example.py", line 2, in <module>
    print(plants + 1)
          ~~~~~~~^~~
TypeError: can only concatenate str (not "int") to str
```

*Concatenate* means join end to end. Python says: "The value on the left is text, so I can only join more text to it." The error is on line 2, but the cause is on line 1, where `int()` is missing.

**Thinking the program is stuck.** If the terminal shows nothing new, it may be waiting for you. This happens most when the prompt is missing: `input()` with empty brackets waits in silence. Always give a prompt.

**Leaving no space at the end of the prompt.** `input("Name?")` shows `Name?Leila`. Put a space before the closing quote.

**Putting the bracket in the wrong place.** `int(input("Plants? ")` has two opening brackets and one closing bracket, which is a `SyntaxError`. Count them.

**An answer that cannot be converted.** If someone types `six`, `int()` raises a `ValueError` and the program ends. For now, that is expected. You will learn to check answers and ask again in later sections.

## In industry

Anything a person types is called *user input*, and developers treat it as unknown until it has been checked. People type "12 kg", leave boxes empty and paste in whole paragraphs. The same rule applies to web forms, where every answer also arrives as text. Good programs convert and check at the entrance, so that the rest of the code can rely on its values. Good prompts help too: "Weight in kg, for example 2.5" prevents more errors than "Weight?"

## Interview questions

<details><summary>What type does input() return in Python 3?</summary>

Always `str`, whatever the person types. To use the answer as a number, convert it explicitly with `int()` or `float()`, and expect a `ValueError` if the text is not suitable. A strong answer adds why this is a good design: only the programmer knows what the characters are supposed to mean.

</details>

<details><summary>A program asks for two numbers and prints 57 when the user enters 5 and 7. What went wrong?</summary>

The answers were never converted, so `+` joined the strings "5" and "7". Wrap each `input()` in `int()` or `float()`. The interviewer wants the cause, not only the repair: the operator depends on the types, and no error appears because joining strings is valid.

</details>

## Quick reference

| Need | Write |
|---|---|
| Text | `city = input("City? ")` |
| A whole number | `plants = int(input("Plants? "))` |
| A decimal number | `liters = float(input("Liters? "))` |

- `input()` always returns text.
- End the prompt with a space.
- Read nested brackets from the inside out.

## Sources

- [Built-in functions: input](https://docs.python.org/3/library/functions.html). Checked 2026-12-29.
- Error messages were produced by running the examples.
