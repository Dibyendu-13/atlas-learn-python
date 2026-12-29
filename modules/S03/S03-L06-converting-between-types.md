# Converting between types

## In one minute

A value's type decides what Python can do with it. The text `"128"` looks like a number to you, but to Python it is three characters. `int()`, `float()` and `str()` each take a value and build a **new** value of another type. Conversion works when the original can be read as the target type, and stops with an error when it cannot. It can also lose information quietly, so you need to know which case you are in.

## The problem

A small museum counts its visitors twice a day. The counting machine saves its numbers as text, so that is how they reach your program:

```python
morning = "128"
afternoon = "94"
print(morning + afternoon)
```
```output
12894
```

The museum did not have twelve thousand visitors. Both values are strings, and `+` between two strings joins them end to end. No error appeared, because joining text is a perfectly reasonable thing to ask for. Python did what the *types* said, not what the museum meant.

Text that looks like numbers is common. It comes from files, web pages, forms and, two lectures from now, the keyboard.

## The idea

Python has a built-in converter for each of the types you know. You write its name and put the value in the brackets.

| Write | You get | Example | Result |
|---|---|---|---|
| `int(value)` | a whole number | `int("128")` | `128` |
| `float(value)` | a number with a decimal point | `float("4.5")` | `4.5` |
| `str(value)` | text | `str(128)` | `"128"` |

Think of a translator who is handed a letter and writes a new one in another language. The original letter is still there, unchanged, and you now have two. The comparison stops working because a translator will guess at an unclear word. Python never guesses: if it cannot read the value, it stops.

![Whether a conversion works depends on the value](../../diagrams/S03/S03-L06-V1.svg)

The "two letters" part matters. Converting does not alter the original value or move its name tag. To keep the result, attach a name to it.

```python
morning = "128"
int(morning)
print(type(morning))
morning = int(morning)
print(type(morning))
```
```output
<class 'str'>
<class 'int'>
```

Line 2 built the number 128, and then nobody gave it a name, so it was lost. Line 4 builds it again and moves the name tag `morning` to the new number.

## See it work

### Fixing the museum

Convert first, then calculate. Before you read the output, predict it.

```python
morning = int("128")
afternoon = int("94")
total = morning + afternoon
print(total)
print("Visitors today: " + str(total))
```
```output
222
Visitors today: 222
```

The last line goes the other way. `+` can join text to text or add a number to a number, but it will not mix them. `str(total)` makes a text version for the join. You could also write `print("Visitors today:", total)`, because `print` converts everything it shows. The next lecture gives you a tidier tool for this.

### From float to int: information can disappear

A guided tour lasts 47.9 minutes on average. How many minutes is that as a whole number?

```python
tour_minutes = 47.9
print(int(tour_minutes))
print(round(tour_minutes))
print(int(-3.9))
```
```output
47
48
-3
```

`int()` does not round. It cuts off everything after the decimal point, so 47.9 becomes 47, and -3.9 becomes -3. This is called **truncation**. `round()` goes to the nearest whole number. Neither is "right" in general. Cutting is correct for "how many full minutes have passed?", and rounding is better for "about how long is it?"

### Predicting when it fails

Try each of these in the interactive prompt and predict the answer first.

```pycon
>>> int("  42  ")
42
>>> float("7")
7.0
>>> int(float("4.5"))
4
>>> str(4.50)
'4.5'
```

Spaces around the digits are ignored. `float` accepts whole numbers too. The third line goes in two steps: text to float, then float to int. The fourth shows that a float remembers a value, not how you typed it, so the final zero is gone.

What about `int("4.5")` in one step? That one fails, and it surprises nearly everyone. You will see its message below.

## Try it interactively

Step through a program that converts, forgets to keep the result, and then does it properly. At each step, say whether `price` is text or a number. Quote marks in the value tell you.

[Step through a conversion](../../diagrams/S03/S03-L06-V2.html)

Then change the museum program yourself: set the morning count to `"128 "` with a space at the end, then to `"128 people"`. Predict which one works before you run it.

## Common mistakes

**Asking `int()` to read a decimal.**

```python
ticket_price = "4.5"
print(int(ticket_price))
```
```output
Traceback (most recent call last):
  File "example.py", line 2, in <module>
    print(int(ticket_price))
          ~~~^^^^^^^^^^^^^^
ValueError: invalid literal for int() with base 10: '4.5'
```

`int()` can shorten the *number* 4.5, but the *text* `"4.5"` is not written as a whole number, and Python refuses to throw part of your text away silently. "Base 10" means ordinary decimal digits. Look at the end of the message: it shows you the exact text that failed. Use `float()` for prices and measurements.

**Expecting `float()` to understand a comma.** `float("12,50")` also raises a `ValueError`. Python expects a dot, whatever your country's custom is.

**Converting without keeping the result.** `int(morning)` on a line of its own has no lasting effect. Write `morning = int(morning)`.

**Using `bool()` to read the word "False".** `bool("False")` is `True`, because `bool()` treats *any* text that is not empty as true. It checks whether text exists, not what it says.

## In industry

Values that cross a boundary usually arrive as text: a column in a spreadsheet export, a setting, a field in a web form. Developers convert them once, as soon as they arrive, and use proper numbers from then on. The other habit is knowing what *not* to convert. A postal code such as `"01950"` or a phone number should stay text: `int("01950")` is `1950`, and the leading zero is gone. A useful question is "Would I ever do arithmetic with this?"

## Interview questions

<details><summary>What is the difference between int("7.9"), int(7.9) and round(7.9)?</summary>

`int("7.9")` raises a `ValueError`, because the text is not written as a whole number. `int(7.9)` gives 7, because converting a float truncates toward zero. `round(7.9)` gives 8, the nearest whole number. The interviewer wants to see that you separate parsing text from converting a number, and that you know truncation is not rounding.

</details>

<details><summary>You receive customer numbers such as "00417" from a file. Would you convert them to int?</summary>

Usually not. They are identifiers, not quantities: nobody adds them together, and conversion would drop the leading zeros, so "00417" and "417" would become the same customer. Keep them as strings. The interviewer is checking that you think about what data means, not only what it looks like.

</details>

## Quick reference

| You have | You want | Write | Watch out |
|---|---|---|---|
| `"42"` | whole number | `int("42")` | Fails on `"4.5"`, `"42 kg"` and `""` |
| `"4.5"` | decimal number | `float("4.5")` | Needs a dot, not a comma |
| `42` | text | `str(42)` | Needed when joining with `+` |
| `4.9` | whole number, cut off | `int(4.9)` | Gives 4 |
| `4.9` | whole number, nearest | `round(4.9)` | Gives 5 |

**Rule:** convert once, when the value arrives, and give the result a name.

## Sources

- [Built-in functions: int, float, round and bool](https://docs.python.org/3/library/functions.html). Checked 2026-12-29.
- The error message was produced by running the example.
