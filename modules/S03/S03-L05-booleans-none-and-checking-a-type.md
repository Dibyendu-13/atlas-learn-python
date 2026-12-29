# Booleans, None and checking a type

## In one minute

Every object has a **type**, which decides what you can do with it. `type()` tells you what it is. You know `int` and `float`; text has the type `str`, short for *string*. A **Boolean**, type `bool`, is either `True` or `False`. `None` is a special object that means "no value here". It is not the same as zero, empty text or `False`, and choosing it on purpose keeps your data honest.

## The problem

A cold-storage room sends its temperature to a program every hour. At 03:00 the sensor failed and sent nothing. The program recorded this:

```python
temperature_at_3 = 0
print("Temperature at 03:00:", temperature_at_3)
```
```output
Temperature at 03:00: 0
```

Zero degrees is a real temperature. Tomorrow, nobody will be able to tell "it was freezing" from "we do not know". The program needs a way to say *there is no reading*.

## The idea

### Four things that mean different things

![Four names refer to four different objects: None, 0, empty text and False](../../diagrams/S03/S03-L05-V1.svg)

Think of a paper form with a box for "Number of children":

- **`0`** is an answer: none.
- **`""`** is a text box that contains no characters. The two quotation marks have nothing between them, not even a space.
- **`False`** is the answer "no" to a yes-or-no question.
- **`None`** says that there is no answer: not asked, not known, or not yet.

The comparison has a limit. A blank space on paper is nothing at all, while `None` is a real object that a name can refer to and `print` can show. It exists to represent absence.

### Booleans

A **Boolean** answers a yes-or-no question. There are only two, `True` and `False`, and both need a capital letter. They are named after George Boole, a mathematician who studied logic.

You can write a Boolean directly, or get one by asking a question. You have already seen questions such as `wind_speed > 40`. Such an expression produces an object, like any other:

```python
door_open = False
too_warm = 9 > 8
print(door_open)
print(too_warm)
```
```output
False
True
```

Section 5 covers comparisons properly and uses them to make decisions.

### Asking for a type

Put an object, or a name that refers to one, inside `type()`:

```python
print(type(12))
print(type(12.0))
print(type("12"))
print(type(True))
print(type(None))
```
```output
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
<class 'NoneType'>
```

Read the word between the single quotation marks. In Python, *class* and *type* mean the same thing here. Notice the third line: the quotation marks make `"12"` a piece of text, although it looks like a number.

## See it work

The cold-storage program can now be honest. `None` is a promise that a value may come later.

```python
temperature = None
print(temperature, type(temperature))

temperature = -18.5
print(temperature, type(temperature))
```
```output
None <class 'NoneType'>
-18.5 <class 'float'>
```

The *name* `temperature` has no type of its own. Types belong to objects. When the tag moves, `type()` reports on the new object.

### Similar on screen, different underneath

```python
print(True)
print("True")
print(type(True))
print(type("True"))
```
```output
True
True
<class 'bool'>
<class 'str'>
```

`print` leaves out quotation marks, so the first two lines look identical. When a value behaves strangely, do not trust its appearance. Ask for its type.

### `None` from `print`

`print` *shows* something, but it has no result to hand back. If you tie a name to it, you get `None`:

```python
message = print("Door closed")
print(message)
```
```output
Door closed
None
```

If an unexpected `None` appears in your output, look for a line like the first one.

## Try it interactively

Step through one night in the cold store. Before each step, predict the value *and* the type of the name that changes.

[Step through the sensor readings](../../diagrams/S03/S03-L05-V2.html)

The small gray word beside each value is its type. Watch it change as `last_reading` moves from `None` to a number.

## Common mistakes

**Forgetting the capital letter.** Other languages write `true`. Python thinks it is a name you have not created:

```python
delivered = true
```
```output
Traceback (most recent call last):
  File "example.py", line 1, in <module>
    delivered = true
                ^^^^
NameError: name 'true' is not defined. Did you mean: 'True'?
```

**Calculating with `None`.**

```python
last_reading = None
print(last_reading + 0.5)
```
```output
Traceback (most recent call last):
  File "example.py", line 2, in <module>
    print(last_reading + 0.5)
          ~~~~~~~~~~~~~^~~~~
TypeError: unsupported operand type(s) for +: 'NoneType' and 'float'
```

Read it as "I cannot add nothing and a number". `NoneType` in an error message almost always means that a value you expected never arrived. This error is useful: with 0 in place of `None`, the program would have continued with a false reading.

**Putting quotation marks around `None`, `True` or `False`.** `"None"` is a four-letter piece of text. A name such as `last_reading = "None"` will look right when printed and be wrong everywhere else.

## In industry

Databases and web forms separate "zero", "empty" and "unknown" for the same reason. Suppose a survey asks how many days people exercise. If skipped answers are stored as 0, the average drops and the report is wrong, with no error to warn anyone. Teams agree in advance what a missing answer looks like. In Python it is usually `None`.

## Interview questions

<details><summary>What is the difference between <code>None</code>, <code>0</code>, <code>""</code> and <code>False</code>?</summary>

They are different objects with different types: `NoneType`, `int`, `str` and `bool`. `0`, `""` and `False` are real values: a quantity, a text of length zero and a "no". `None` represents the absence of a value. A good answer gives a case where mixing them up does harm, such as storing 0 for a missing measurement.

</details>

<details><summary>Is a Boolean a number in Python?</summary>

Technically, yes. `bool` is a special kind of `int`, so `True + True` gives 2. The documentation discourages relying on this, because it makes code harder to read. The interviewer is checking that you know the detail and that you would still use Booleans for yes-or-no answers only.

</details>

## Quick reference

| Object | Type | Use it for |
|---|---|---|
| `7` | `int` | A count |
| `7.5` | `float` | A measurement |
| `"seven"`, `""` | `str` | Text, including empty text |
| `True`, `False` | `bool` | The answer to a yes-or-no question |
| `None` | `NoneType` | Not known, not yet, or not applicable |

**Check a type:** `print(type(name))`

**Before you write 0:** did you measure zero, or do you not know?

## Sources

- [Python built-in constants: True, False and None](https://docs.python.org/3/library/constants.html). Checked 2026-12-29.
- [Python built-in functions: type()](https://docs.python.org/3/library/functions.html). Checked 2026-12-29.
- [Python built-in types: Boolean type](https://docs.python.org/3/library/stdtypes.html). Checked 2026-12-29.
- Outputs and error messages were produced by running the examples.
