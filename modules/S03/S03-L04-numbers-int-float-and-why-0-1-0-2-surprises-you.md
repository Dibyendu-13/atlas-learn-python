# Numbers: int, float and why 0.1 + 0.2 surprises you

## In one minute

Python has two main kinds of number. An **`int`** is a whole number and is always exact. A **`float`** has a decimal point and is stored as a very close approximation. That is why `0.1 + 0.2` gives `0.30000000000000004`. It is not a bug in Python, and most languages do the same. Use `int` for counting, `float` for measuring, and round when you show a result, not in the middle of a calculation.

## The problem

Ask Python to add two small numbers:

```python
print(0.1 + 0.2)
```
```output
0.30000000000000004
```

A child would say 0.3. Your computer, which can do billions of calculations, says something slightly different. If you do not know why, you may hunt for a bug that is not there. Worse, you may round in the wrong place and create a real one.

## The idea

### Two kinds of number

![When to use int and when to use float](../../diagrams/S03/S03-L04-V1.svg)

- An **int** (short for *integer*) is a whole number: `7`, `0`, `-3`. It can be as large as your computer's memory allows, and it is always exact.
- A **float** (short for *floating-point number*) has a decimal point: `7.5`, `0.1`, `-3.0`. The point is what matters. `3` is an int and `3.0` is a float, although they are equal in value.

Ask yourself: "Am I counting or measuring?" You count passengers, pages and clicks. You measure weight, distance and temperature. Measurements are never perfect anyway, so a close approximation suits them well.

### Why 0.1 is not exactly 0.1

Try to write one third as a decimal: 0.3333… You have to stop somewhere, so what you write is close to a third but not equal to it. This has nothing to do with one third being strange. Our decimal system builds fractions from tenths, hundredths and thousandths, and no number of those makes exactly one third.

A computer has the same difficulty with *different* fractions. It stores floats in **binary**, which builds fractions from halves, quarters, eighths and so on. One half is exact. One tenth is not: no fixed number of those pieces makes exactly 0.1. The computer keeps the nearest value it can store.

![Typing 0.1 stores the nearest binary value, and print shows a short version of it](../../diagrams/S03/S03-L04-V2.svg)

If you could see it in full, the number stored for `0.1` would begin like this:

```text
0.1000000000000000055511151231257827...
```

The error is tiny, far smaller than any ruler or kitchen scale can detect. When you print a float, Python shows the shortest decimal that leads back to the same stored value, so you see `0.1`. When you add two approximations, the result can land on a neighbor of the value stored for 0.3. That neighbor needs more digits, and the approximation becomes visible.

## See it work

### Some floats are exact

```python
print(0.5 + 0.25)
print(0.1 + 0.2)
```
```output
0.75
0.30000000000000004
```

One half and one quarter are made of binary pieces, so nothing is lost. The surprise depends on the numbers, and this is what makes it confusing until you know the reason.

### Which operations give a float?

```python
print(4 + 3)
print(4 + 3.0)
print(10 / 2)
```
```output
7
7.0
5.0
```

Two ints added together give an int. If a float joins in, the result is a float. Division with `/` *always* gives a float, even when the answer is whole. Section 5 introduces two more operators for whole-number division and remainders.

### Large numbers you can read

In code, use underscores to group digits. Python ignores them.

```python
city_population = 8_100_000
print(city_population)
```
```output
8100000
```

### Rounding with `round()`

Give `round()` a number and how many decimal places you want. Leave out the second part to get a whole number, as an int.

```python
average_rain_mm = 10 / 3
print(average_rain_mm)
print(round(average_rain_mm, 2))
print(round(average_rain_mm))
print(round(0.1 + 0.2, 2))
```
```output
3.3333333333333335
3.33
3
0.3
```

`round()` hands back a new number. It does not change `average_rain_mm`, which still has all its digits. Remember the name tag: nothing moves without an `=`.

### Round once, at the end

Three rain gauges each collected 0.44 mm. Here is the total, rounded late and rounded early:

```python
gauge_mm = 0.44
print("Rounded late:", round(gauge_mm + gauge_mm + gauge_mm, 1))

rounded_mm = round(gauge_mm, 1)
print("Rounded early:", rounded_mm + rounded_mm + rounded_mm)
```
```output
Rounded late: 1.3
Rounded early: 1.2000000000000002
```

Rounding early threw away 0.04 three times. That mistake is far bigger than anything the float approximation did. And because the rounded value is a float too, the extra digits came back. Keep full precision while you calculate, and round when a person is about to read the result.

## Try it interactively

A tap leaks 0.1 liters an hour. Step through three hours, and predict what `leaked` will show each time.

[Step through the leaking tap](../../diagrams/S03/S03-L04-V3.html)

The first two totals look perfect. The third does not. The approximation was there from the first line; it was only hidden.

## Common mistakes

**Using commas inside a number.** Python reads commas as separators, so you get three objects and no error:

```python
city_population = 8,100,000
print(city_population)
```
```output
(8, 100, 0)
```

Write `8_100_000`. (The result is a *tuple*, a kind of collection you will meet in section 7.)

**Starting a whole number with zeros.** This happens with codes and phone numbers.

```python broken
agent_code = 007
```
```output
  File "example.py", line 1
    agent_code = 007
                 ^^
SyntaxError: leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers
```

You can ignore the part about octal. The real lesson is that a code is not a number. You will never add two phone numbers together. If arithmetic on it makes no sense, use text: `agent_code = "007"`.

**Expecting every half to round up.** `round()` sends an exact half to the nearest *even* number, so that a long column of halves is not always pushed upward. And some values that look like halves are not:

```python
print(round(2.5))
print(round(3.5))
print(round(2.675, 2))
```
```output
2
4
2.67
```

The first two are exact halves, and they go to the even neighbors. The third is an approximation at work: the value stored for 2.675 is slightly below 2.675, so 2.67 really is nearer.

**Using floats for real money.** An invoice has to be exact to the last cent, and it must follow agreed rounding rules. Later in the course, when you save data to files, you will handle money exactly. Until then we use small amounts in practice programs, where a float is good enough.

## In industry

A payment system adds thousands of small amounts a day. Tiny float errors can grow until two reports disagree by a cent, and someone has to spend an afternoon finding out why. That is why such systems use exact decimal types, or store whole cents as integers. A weather or fitness application makes the opposite choice: its sensors are less precise than a float, so floats are fast and entirely suitable. The skill is knowing which situation you are in.

## Interview questions

<details><summary>Why does <code>0.1 + 0.2</code> not give exactly 0.3?</summary>

Floats are stored in binary with a fixed number of digits, and 0.1 and 0.2 have no exact binary form. Python stores the nearest available values, and their sum lands next to the value stored for 0.3. Say that this comes from the common floating-point format used by computer hardware and not from Python. Then say what you would do: round for display, compare with a tolerance, and use exact decimals for money.

</details>

<details><summary>How do you choose between int and float?</summary>

Counts and whole units are ints, because they are exact. Measurements and results of division are floats. A strong answer adds the third option: identifiers such as phone numbers and postal codes are text, because arithmetic on them has no meaning and leading zeros matter.

</details>

## Quick reference

| Situation | Use | Example |
|---|---|---|
| Counting | `int` | `passengers = 48` |
| Measuring | `float` | `distance_km = 12.5` |
| A code or phone number | text | `postal_code = "04109"` |
| Money that must be exact | exact types, taught later | |

| Code | Result |
|---|---|
| `10 / 2` | `5.0`, always a float |
| `4 + 3.0` | `7.0` |
| `8_100_000` | `8100000` |
| `round(3.14159, 2)` | `3.14` |
| `round(2.5)` | `2`, the even neighbor |

**Calculate with full precision. Round once, at the end.**

## Sources

- [Python tutorial: floating-point arithmetic, issues and limitations](https://docs.python.org/3/tutorial/floatingpoint.html). Checked 2026-12-29.
- [Python built-in functions: round()](https://docs.python.org/3/library/functions.html). Checked 2026-12-29.
- [Python reference: numeric literals](https://docs.python.org/3/reference/lexical_analysis.html). Checked 2026-12-29.
- [Python built-in types: numeric types](https://docs.python.org/3/library/stdtypes.html). Checked 2026-12-29.
