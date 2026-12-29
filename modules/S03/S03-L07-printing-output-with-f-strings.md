# Printing output with f-strings

## In one minute

An **f-string** is text with gaps that Python fills in for you. Put the letter `f` before the opening quote, and put a name or a calculation inside curly braces: `f"Made {energy} kWh"`. After a colon, you can say how the value should look, such as two decimals with `:.2f` or thousands separators with `:,`. Formatting changes only what is *shown*. The value itself stays exactly as it was.

## The problem

A school has solar panels on its roof. You want a sentence for the screen in the entrance hall:

```python
panels = 24
energy = 31.746
print("Our", panels, "panels made", energy, "kWh (", energy / panels, "each ).")
```
```output
Our 24 panels made 31.746 kWh ( 1.3227499999999999 each ).
```

Two things look careless. `print` puts a space between every pair of items, so there are gaps inside the parentheses. And nobody in an entrance hall needs sixteen decimals. (You met the reason for that odd tail in the lecture on `float`.)

Joining with `+` gives control over the spaces, but every number needs `str()`, and the sentence disappears among quotes and plus signs:

```python
panels = 24
energy = 31.746
print("Our " + str(panels) + " panels made " + str(energy) + " kWh.")
```
```output
Our 24 panels made 31.746 kWh.
```

## The idea

Write the sentence as you want to read it, and mark the gaps.

```python
panels = 24
energy = 31.746
print(f"Our {panels} panels made {energy} kWh.")
```
```output
Our 24 panels made 31.746 kWh.
```

The `f` stands for *formatted*. It tells Python to look for curly braces inside the text. Python works out what is in each pair, turns it into text and puts it in that spot. You do not need `str()`.

It works like a printed form with blank spaces, such as a certificate: "Awarded to ____ on ____". The wording is fixed and the blanks change. The comparison stops working because a blank on paper only holds what someone writes. A gap in an f-string can also calculate.

### The parts of a gap

![A gap has a value and an optional format after a colon](../../diagrams/S03/S03-L07-V1.svg)

Before the colon comes **what** to show. After it comes **how** to show it. The colon and the part after it are optional.

| Format | Meaning | `1234.5` becomes |
|---|---|---|
| none | as `print` would show it | `1234.5` |
| `:.2f` | exactly two digits after the point | `1234.50` |
| `:.0f` | no digits after the point | `1234` |
| `:,` | a comma between thousands | `1,234.5` |
| `:,.2f` | both | `1,234.50` |

In `.2f`, the `f` means *fixed-point*: a fixed number of digits after the decimal point. It has nothing to do with the `f` before the quote. If you wondered why 1234.5 became 1234 and not 1235, that is a tie: it lies exactly halfway, and Python chooses the even neighbor, as `round()` does.

## See it work

### A tidy sentence

A gap can hold a calculation, so the average needs no name of its own:

```python
panels = 24
energy = 31.746
print(f"Our {panels} panels made {energy:.1f} kWh ({energy / panels:.2f} each).")
```
```output
Our 24 panels made 31.7 kWh (1.32 each).
```

The parentheses now touch the text inside them, because you chose every space. If a calculation is longer than this one, give it a name first. A sentence full of arithmetic is hard to read.

### Large numbers

Predict the second line. How many digits will follow the point?

```python
yearly_energy = 11587.3
price = 0.24
print(f"Energy this year: {yearly_energy:,} kWh")
print(f"Money saved: {yearly_energy * price:,.2f}")
```
```output
Energy this year: 11,587.3 kWh
Money saved: 2,780.95
```

The exact product is 2780.952. The format shows two digits, which is right for money.

### Showing is not changing

This is the part to remember. Divide 10 among 3:

```python
share = 10 / 3
print(f"Shown: {share:.2f}")
print(share)
print(f"Three shares: {share * 3:.2f}")
```
```output
Shown: 3.33
3.3333333333333335
Three shares: 10.00
```

Line 2 shows 3.33, but `share` still refers to the long number. That is why three shares give 10.00 and not 9.99. If you want to *calculate* with 3.33, use `round(share, 2)` and give the result a name. You will need exactly that decision at the end of this section.

### A quick look at a value

Add `=` inside the braces and Python prints the name as well as the value:

```python
panels = "24"
print(f"{panels=}")
```
```output
panels='24'
```

The quote marks reveal that `panels` is text. This is a fast way to check what your program is really holding.

## Try it interactively

Step through the program. Watch two places at once: the value of `share` among the names, and the text in the output.

[Step through formatting](../../diagrams/S03/S03-L07-V2.html)

Then change `:.2f` to `:.4f`, to `:.0f` and to nothing. Predict the output each time. Which version would you choose for a price, and which for a number of people?

## Common mistakes

**Forgetting the `f`.** There is no error. The braces are printed as ordinary text:

```python
panels = 24
print("Our {panels} panels")
```
```output
Our {panels} panels
```

**Asking for decimals on text.** The value looks like a number, but it is a string:

```python
energy = "31.746"
print(f"Made {energy:.2f} kWh")
```
```output
Traceback (most recent call last):
  File "example.py", line 2, in <module>
    print(f"Made {energy:.2f} kWh")
                 ^^^^^^^^^^^^
ValueError: Unknown format code 'f' for object of type 'str'
```

Read the end first: the format `f` is not known for a `str`. The format is fine; the type is the problem. Convert with `float(energy)` before you format.

**Putting quotes around the name inside the braces.** `f"{"panels"}"` shows the word *panels*. Without the inner quotes, Python looks up the name.

**Swapping the comma and the point.** It is `:,.2f`, with the comma first.

## In industry

Programs in use write a **log**: a running record of what happened and when. When something fails at night, the log is often all that is left. "Error" helps nobody. `f"Payment {payment_id} refused after {seconds:.1f} s"` gives the next person a place to start. Developers also keep a firm line between stored and shown values: a report may display 2 decimals, but the full value is what gets saved and used in the next calculation.

## Interview questions

<details><summary>What does an f-string do, and why use one rather than joining with +?</summary>

It builds text by evaluating the expressions in curly braces and inserting the results. It converts values automatically, keeps the sentence readable, and allows formatting such as `:.2f` in the same place. With `+`, every number needs `str()`, and forgetting one raises a `TypeError`. A good answer mentions readability first, since that is the main gain.

</details>

<details><summary>What is the difference between f"{x:.2f}" and round(x, 2)?</summary>

The first produces *text* with exactly two digits after the point, so 3.5 becomes "3.50". The second produces a *number*, so 3.5 stays 3.5. Use the format for display and `round` when later calculations must use the rounded value. Interviewers like this question because mixing them up causes totals that do not match the lines above them.

</details>

## Quick reference

| Write | Shows |
|---|---|
| `f"{name}"` | the value |
| `f"{price * 3}"` | the result of a calculation |
| `f"{price:.2f}"` | two digits after the point |
| `f"{people:,}"` | thousands separators |
| `f"{price:,.2f}"` | both, comma first |
| `f"{price=}"` | the name and the value, for checking |

**Remember:** a format changes what you see, never what you have.

## Sources

- [Python tutorial: input and output](https://docs.python.org/3/tutorial/inputoutput.html). Checked 2026-12-29.
- [Format specification mini-language](https://docs.python.org/3/library/string.html). Checked 2026-12-29.
