# Build together: a tip splitter

## In one minute

You can now build a complete program: it asks three questions, converts the answers, calculates, and prints a clear result. The way you build it matters as much as the result. Start with fixed values and check the arithmetic by hand. Then add input, then the output, then make a deliberate decision about rounding. After each stage, the program runs. If something breaks, the cause is in the last few lines you wrote.

## The problem

Four friends finish dinner. The bill is 84.60 and they want to add a 15 percent tip. How much does each person pay?

You could do this on a phone calculator. But the next group has a different bill, another tip and seven people. The steps stay the same and the values change, which is exactly when a program helps.

There is also a trap in this small task. The exact share is 24.3225, and nobody can pay a quarter of a cent.

## The idea

Before writing code, answer three questions: what comes in, what should come out, and what turns one into the other?

![Plan: three answers in, three calculations, four lines out](../../diagrams/S03/S03-L10-V1.svg)

Then build it in small stages, and **run it after each one**. It is like cooking a new dish for guests: you taste as you go, so if it suddenly becomes too salty, you know which spoonful did it. The comparison breaks because you cannot take salt out again. In code, you can undo the last change.

You also need an example with an answer you can check yourself. Choose friendly numbers: a bill of 50, a tip of 10 percent and 2 people. The tip is 5, the total is 55, and each person pays 27.50. Write that down before you start.

## See it work

### Stage 1: the arithmetic, with fixed values

There is no input yet, so you do not have to type three answers for every run.

```python
bill = 50
tip_percent = 10
people = 2

tip = bill * tip_percent / 100
total = bill + tip
share = total / people
print(tip, total, share)
```
```output
5.0 55.0 27.5
```

This matches the answer worked out by hand. "Percent" means "out of 100", which is why the tip is divided by 100. Without that, the tip would be 500.

### Stage 2: ask for the values

Replace the three fixed values with questions. The bill can have decimals, and so can a tip such as 12.5 percent. People are counted.

```python
bill = float(input("Bill total: "))
tip_percent = float(input("Tip in percent: "))
people = int(input("Number of people: "))

tip = bill * tip_percent / 100
total = bill + tip
share = total / people
print(tip, total, share)
```
```input
50
10
2
```
```output
Bill total: Tip in percent: Number of people: 5.0 55.0 27.5
```

Use the same test values as before. The result is the same, so the new lines work. Only now try the real dinner. With 84.60, 15 and 4, the last line in the terminal is:

```text
12.69 97.28999999999999 24.322499999999998
```

The arithmetic is right, and those long tails are the float surprises you have met before.

### Stage 3: output for people

```python
bill = 84.60
tip = bill * 15 / 100
total = bill + tip
share = total / 4

print(f"Tip:         {tip:.2f}")
print(f"Total:       {total:.2f}")
print(f"Each person: {share:.2f}")
```
```output
Tip:         12.69
Total:       97.29
Each person: 24.32
```

(The three answers are fixed values here, to keep the example short.)

It looks finished. But check it like a suspicious friend would: four people pay 24.32. What do they put on the table? 4 × 24.32 is 97.28. The restaurant wants 97.29. **One cent is missing**, and the program does not say so.

### Stage 4: decide the rounding

This is not a bug that you can fix with a cleverer format. 97.29 cannot be divided equally among four people in whole cents. Somebody has to choose a rule:

| Rule | Good | Bad |
|---|---|---|
| Show the share rounded, say nothing | Shortest code | The missing cent is hidden |
| Round to the nearest cent and show what is collected | Fair and honest | The group must settle a cent or two |
| Round every share up | The bill is always covered | Everyone may pay slightly too much |

We choose the second. The tip and the share are amounts that real people pay, so each is rounded to whole cents with `round`, at the moment it is worked out. Then the program shows what the group will really collect.

```python
bill = float(input("Bill total: "))
tip_percent = float(input("Tip in percent: "))
people = int(input("Number of people: "))

# Round amounts that are really paid to whole cents.
tip = round(bill * tip_percent / 100, 2)
total = bill + tip
share = round(total / people, 2)
collected = share * people

print()
print(f"Tip:         {tip:.2f}")
print(f"Total:       {total:.2f}")
print(f"Each person: {share:.2f}")
print(f"Collected:   {collected:.2f}")
```
```input
84.60
15
4
```
```output
Bill total: Tip in percent: Number of people: 
Tip:         12.69
Total:       97.29
Each person: 24.32
Collected:   97.28
```

An empty `print()` leaves a blank line. In the terminal, a complete run looks like this:

```text
Bill total: 84.60
Tip in percent: 15
Number of people: 4

Tip:         12.69
Total:       97.29
Each person: 24.32
Collected:   97.28
```

Now everyone can see that a cent is missing, and someone can add it. Notice that `round` was needed this time, not only `:.2f`: `collected` must be calculated from the amount that people really pay.

## Try it interactively

Step through the finished calculation. Before `collected` appears, work it out from `share`.

[Step through the tip splitter](../../diagrams/S03/S03-L10-V2.html)

Then run your program with a bill of 100, no tip and 3 people. Predict all four lines first. Can you find a group that collects too *much*?

## Common mistakes

**Typing an answer the program cannot use.** Someone answers "four":

```python
people = int(input("Number of people: "))
print(people)
```
```input
four
```
```output
Number of people: Traceback (most recent call last):
  File "example.py", line 1, in <module>
    people = int(input("Number of people: "))
ValueError: invalid literal for int() with base 10: 'four'
```

Your program has this weakness, and it is better to say so than to hide it. A bill typed as `84,60` stops it in the same way. An answer of `0` people gives a `ZeroDivisionError`. An answer of `-4` is worse: there is no error, only a silly result. To handle these cases you need decisions and repetition, which come in later sections. For now, give clear prompts and know the limits.

**Writing everything and running it once.** Ten new lines with one mistake are much harder to search than two new lines with one mistake.

**Forgetting the 100.** `bill * tip_percent` for 50 and 10 is 500. A tip larger than the bill should make you stop and look.

**Testing only with friendly numbers.** With 50, 10 and 2, all the versions look perfect. The missing cent only appeared with 84.60 and 4.

## In industry

Splitting money is a real design question in shops, payroll and banking. When an invoice is divided into three payments, the software needs a written rule for the leftover cent, and the amounts must add up exactly. A common rule is that the last payment takes the difference, and you will build that in the practice. Professional systems also avoid floats for money. They count whole cents or use a decimal number type, which this course introduces later. Floats are acceptable here because the amounts are small and we round at clear points.

## Interview questions

<details><summary>How would you split 100.00 among three people in software?</summary>

Say first that it cannot be done equally in whole cents: 3 × 33.33 is 99.99. Then offer a rule, for example that two people pay 33.33 and the last pays 33.34, so the sum is exact. Mention that you would keep money in whole cents or a decimal type. The interviewer wants to see you notice the leftover before you write code.

</details>

<details><summary>How do you approach a small program you have never written before?</summary>

Describe input, output and steps; work out one example by hand; build the calculation with fixed values; then add input and formatting, running it after every stage. Finish by trying awkward values and naming the cases it does not handle. This shows a method and honesty about limits, both of which matter more than speed.

</details>

## Quick reference

**Build order**

1. Plan: what comes in, what comes out, which steps.
2. Work out one example by hand.
3. Calculate with fixed values.
4. Add input and conversions.
5. Format the output.
6. Decide the rounding, and write it in a comment.
7. Try awkward values. Know what still fails.

**Rounding**

| Need | Use |
|---|---|
| Show fewer digits | `f"{share:.2f}"` |
| Calculate with whole cents | `round(share, 2)` |

## Sources

- [Built-in functions: round](https://docs.python.org/3/library/functions.html). Checked 2026-12-29.
- [Python tutorial: floating-point arithmetic, issues and limitations](https://docs.python.org/3/tutorial/floatingpoint.html). Checked 2026-12-29.
