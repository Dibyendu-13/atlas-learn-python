# Naming conventions and constants

## In one minute

Python accepts almost any name, but people have to read it. A good name says what the object *means*, including its unit when there is one. By convention, Python names use lowercase words joined by underscores, such as `bag_weight_kg`. A value that should stay the same while the program runs gets a name in capitals, such as `BAG_LIMIT_KG`, and is called a **constant**.

## The problem

This program works. What does it calculate?

```python
x = 31
y = 23
z = 12
q = (x - y) * z
print(q)
```
```output
96
```

You can see that it subtracts and multiplies. You cannot see *why*, or whether 23 is a price, an age or a limit. If the rule changes next month, which number do you edit?

Here is the same program with different names.

```python
BAG_LIMIT_KG = 23
FEE_PER_EXTRA_KG = 12

bag_weight_kg = 31
extra_kg = bag_weight_kg - BAG_LIMIT_KG
fee = extra_kg * FEE_PER_EXTRA_KG
print(fee)
```
```output
96
```

Now it explains itself: an airline charges for each kilogram over the limit. Python treats the two programs alike. Only the second one can be checked by a person.

## The idea

Two sets of guidance apply to names. One is enforced by Python; the other is agreed between people.

![Rules that Python enforces, beside conventions that people follow](../../diagrams/S03/S03-L03-V1.svg)

### Rules: break these and Python complains

- Use letters, digits and underscores. No spaces, hyphens or other symbols.
- Do not start with a digit: `place_2` works, `2nd_place` does not.
- Do not use a **keyword**, a word that is part of Python's grammar, such as `if`, `class`, `for` or `import`.
- Capital letters count. `total`, `Total` and `TOTAL` are three different names.

### Conventions: break these and people complain

Python has an official style guide called **PEP 8**. (PEP stands for Python Enhancement Proposal.) For variables it recommends lowercase words joined by underscores: `departure_time`, not `departureTime` or `Departuretime`. This style is often called **snake case**, because the words lie low and flat.

### Choosing the words

A name is a label on a jar in a shared kitchen. "Stuff" is technically a label, but it saves nobody from opening the jar. "Ground cumin" does. The comparison stops working because a jar's label can go out of date without any effect on the cooking, while in Python the name is also how the program finds the object.

Ask three questions:

1. **What does it represent?** `passenger_count`, not `n`.
2. **In what unit?** `delay_minutes`, not `delay`, when a reader could wonder.
3. **Is any word doing no work?** `the_passenger_count_number` says no more than `passenger_count`.

### Constants

A **constant** is a value fixed for the whole run of the program: a limit, a rate, a number of days in a week. Write its name in capitals with underscores, near the top of the file.

This gives you two benefits. The number has a meaning, and there is one place to change it. A bare number in the middle of a calculation is called a **magic number**, because readers cannot tell where it came from.

## See it work

When the airline raises its fee, one line changes, although the fee is used twice:

```python
FEE_PER_EXTRA_KG = 15

outbound_extra_kg = 8
return_extra_kg = 3
print("Outbound:", outbound_extra_kg * FEE_PER_EXTRA_KG)
print("Return:", return_extra_kg * FEE_PER_EXTRA_KG)
```
```output
Outbound: 120
Return: 45
```

Without a constant, you would search for every 12 in the file and hope that each one was a fee and not, say, a dozen.

Python does **not** protect a constant. The capitals are a message to people:

```python
BAG_LIMIT_KG = 23
BAG_LIMIT_KG = 99
print(BAG_LIMIT_KG)
```
```output
99
```

It ran without a complaint. A reader who sees a capitalized name being reassigned, however, knows that something is wrong.

## Try it interactively

Step through the baggage program. At each step, cover the right side of the line and see whether the name alone tells you what the object means.

[Step through the baggage fee](../../diagrams/S03/S03-L03-V2.html)

Then copy the program into your editor and change the limit to 20. How many lines did you edit? What is the new fee?

## Common mistakes

**Using a keyword as a name.**

```python broken
class = "Yoga"
```
```output
  File "example.py", line 1
    class = "Yoga"
          ^
SyntaxError: invalid syntax
```

The message does not say "keyword", so it can puzzle you. The clue is that a line which looks correct is rejected at the first word or right after it. Editors usually color keywords differently, which helps. Choose a more specific name, such as `class_name`.

**Taking over a name that Python already uses.** `print` is not a keyword, so Python lets you reassign it, and then you have lost it.

```python
print = 5
print("Boarding closes at 18:40")
```
```output
Traceback (most recent call last):
  File "example.py", line 2, in <module>
    print("Boarding closes at 18:40")
    ~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
TypeError: 'int' object is not callable
```

The tag `print` now refers to the number 5, and you cannot ask a number to show text. "Not callable" means "this is not something you can run with brackets". Rename the variable and run the file again. The same trap waits for `input`, `sum`, `max` and `type`.

**Changing the capitals between lines.**

```python
Total_steps = 8200
print(total_steps)
```
```output
Traceback (most recent call last):
  File "example.py", line 2, in <module>
    print(total_steps)
          ^^^^^^^^^^^
NameError: name 'total_steps' is not defined. Did you mean: 'Total_steps'?
```

If you always use lowercase, this problem goes away.

**Letting a name lie.** After an edit, `price_with_tax` may no longer include tax. A misleading name is worse than a vague one, because nobody thinks to check it.

## In industry

Units in names prevent expensive confusion. One system may record a time limit in seconds and another in milliseconds, so `timeout = 30` is an invitation to a mistake, while `timeout_seconds = 30` is not. Code reviewers often ask for exactly this change. Teams also keep limits and rates together as constants, so that a change to a business rule is a one-line edit that anyone can review.

## Interview questions

<details><summary>How does Python stop you from changing a constant?</summary>

It does not. Capital letters are a convention from PEP 8 that tells other developers not to reassign the name. The language will run the reassignment. A good answer adds that tools can help: type checkers can report the reassignment of a name marked as final, a feature that comes later in this course.

</details>

<details><summary>What is a magic number, and what would you do about one?</summary>

It is an unexplained number inside a calculation or condition, such as `if days > 14`. I would give it a named constant, such as `RETURN_WINDOW_DAYS = 14`, so the meaning is visible and there is one place to change it. The interviewer may be looking for judgment too: not every number needs this. In `width / 2`, the 2 is already clear.

</details>

## Quick reference

| Kind | Style | Example |
|---|---|---|
| Variable | lowercase with underscores | `bag_weight_kg` |
| Constant | capitals with underscores | `BAG_LIMIT_KG` |

**Python enforces:** letters, digits and underscores; no digit first; no keywords; capitals matter.

**People expect:** the meaning, the unit if it is unclear, and no wasted words.

**Avoid:** `l`, `O` and `I` as single-letter names, because they look like 1 and 0. Also avoid names that Python already uses, such as `print`.

## Sources

- [PEP 8: naming conventions](https://peps.python.org/pep-0008/). Checked 2026-12-29.
- [Python reference: names and keywords](https://docs.python.org/3/reference/lexical_analysis.html). Checked 2026-12-29.
- Error messages were produced by running the examples.
