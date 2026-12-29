# Practice: Your first line of Python, before installing anything

## Warm-up

Without running anything, write down what each line shows. One of them causes an error: say which, and why.

```python
print("12 + 3")
print(12 + 3)
print("Gate", 12 + 3)
print(Gate)
```

Now run them one at a time in the browser console and compare.

## Main exercise

A coach leaves at **50** minutes past the hour. It is now **27** minutes past. There are **52** seats, and **39** are taken.

Using exactly four lines of code, make Python show this:

```text
COACH TO LAKESIDE
Minutes until departure: 23
Seats left: 13
Have a good trip
```

Rules:

- Python must work out 23 and 13. Do not type those two numbers.
- Run each line at the prompt and check it before you type the next.

The file `starter.py` in this folder has the first line and notes for the rest. Copy lines from it if you like, or type them.

## Stretch

A friend types this and is surprised by the output:

```python
print("Seats left:", "52 - 39")
```

1. Predict what it shows.
2. Explain the surprise in one sentence, using the words *text* and *calculate*.
3. Write one line that shows both the working and the answer: `52 - 39 = 13`. Python must still calculate the 13.

## Hints

<details><summary>Hint 1: the labels</summary>

Everything you want copied exactly, including the colon, goes inside the quotes. What you want calculated goes after a comma, outside the quotes.

</details>

<details><summary>Hint 2: the stretch</summary>

You need the same characters twice: once for Python to copy, and once for Python to work out.

</details>
