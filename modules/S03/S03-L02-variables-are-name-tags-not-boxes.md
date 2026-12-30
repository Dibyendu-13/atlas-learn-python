# Variables are name tags, not boxes

## In one minute

A **variable** is a name that refers to an **object**, which is a value such as a number or a piece of text. The `=` sign ties the name on its left to the object on its right. Using `=` again moves the name to a different object; it does not change the old one. If two names refer to the same object, moving one of them leaves the other where it was.

## The problem

A game keeps a record score. Before a new match, it notes the score to beat. Then the record improves.

```python
high_score = 120
score_to_beat = high_score
high_score = 150
print(score_to_beat)
```

Does this print 120 or 150? Line 2 says that `score_to_beat` equals `high_score`, so perhaps it follows along. Or perhaps it does not.

If you have to guess here, you will have to guess in every program you write. You need a picture that always gives the right answer.

## The idea

A common picture is a box: the variable is the box, and the value goes inside. It works for one variable, then causes trouble with two. Here is a better one.

**A variable is a name tag tied to an object.** The object exists in the computer's memory. The tag is a way to find it. One object can have several tags, and a tag can be untied and tied to something else.

![The name a refers to 4, then a and b both refer to 4, then a moves to 10 while b stays on 4](../../diagrams/S03/S03-L02-V1.svg)

Read the picture from top to bottom:

1. `a = 4` creates the tag `a` and ties it to the object 4.
2. `b = a` finds the object that `a` refers to, and ties a second tag to it. Nothing was copied, and `b` was not connected to `a`. Both refer to the same 4.
3. `a = 10` moves the tag `a` to the object 10. Nobody touched `b`.

Tying a name to an object is called **assignment**. Doing it again with the same name is called **reassignment**.

The tag comparison has a limit. A tag moves only when you assign to that name. In section 7 you will meet objects that can be changed *while* tags are tied to them, and there the picture becomes even more useful. Numbers and text can never be changed in that way, so today every change is a tag moving.

### How to read the `=` sign

In math, `=` says that two sides are equal. In Python, it is an action with two steps:

1. Work out the **right** side, until you have one object.
2. Tie the name on the **left** to that object.

"Right first, then left" explains every example in this lesson. In your head, read `a = 10` as "a now refers to 10".

## See it work

Back to the game. Use the two steps on each line, then check.

```python
high_score = 120
score_to_beat = high_score
high_score = 150
print(score_to_beat)
print(high_score)
```
```output
120
150
```

On line 2, the right side was worked out *at that moment*. It gave 120, and `score_to_beat` was tied to 120. Line 3 moved a different tag.

### Using a name to update itself

```python
visitors = 40
visitors = visitors + 1
print(visitors)
```
```output
41
```

As math, line 2 is impossible: nothing equals itself plus one. As two steps, it makes sense. First the right side: look up `visitors`, find 40, add 1, get the object 41. Then the left: move the tag `visitors` to 41.

![The name visitors refers to 40, then moves to the new object 41, leaving 40 without a name](../../diagrams/S03/S03-L02-V3.svg)

The 40 did not turn into 41. A different object was found, and the tag moved to it. An object that no name can reach is of no use to the program, and Python can clear it away for you.

### A result does not update itself

If you have used a spreadsheet, this one may surprise you.

```python
hours = 3
hourly_rate = 20
pay = hours * hourly_rate
hourly_rate = 25
print(pay)
```
```output
60
```

A spreadsheet cell remembers its *formula*. A Python name refers to a *result*. Line 3 worked out 60 and tied `pay` to it. To use the new rate, the program has to calculate again after line 4, with another `pay = hours * hourly_rate`.

## Try it interactively

Step through the pay program with one more line at the end. Before each step, say which tag will move and which will stay.

[Step through the pay calculation](../../diagrams/S03/S03-L02-V2.html)

The highlight marks the name that has moved. At the line that changes `hourly_rate`, notice that `pay` does not light up. It changes only when the program assigns to `pay` again.

## Common mistakes

**Using a name before it exists.** A tag has to be tied before you can follow it.

```python
print(high_score)
high_score = 120
```
```output
Traceback (most recent call last):
  File "example.py", line 1, in <module>
    print(high_score)
          ^^^^^^^^^^
NameError: name 'high_score' is not defined
```

Line 2 does create the name, but Python had not reached it yet. Move the assignment above the first use. You will see the same `NameError` when you misspell a name.

**Writing the assignment backwards.** The name always goes on the left.

```python broken
10 = guests
```
```output
  File "example.py", line 1
    10 = guests
    ^^
SyntaxError: cannot assign to literal here. Maybe you meant '==' instead of '='?
```

A *literal* is a value written directly in the code, such as 10. Python can tie a name to 10, but it cannot tie 10 to a name. Here the suggestion about `==` is not what you need; swap the two sides.

**Losing a value while trying to swap two names.**

```python
left_seat = "Bruno"
right_seat = "Hana"
left_seat = right_seat
right_seat = left_seat
print(left_seat, right_seat)
```
```output
Hana Hana
```

After line 3, no tag refers to "Bruno", so line 4 cannot bring him back. You will fix this in the exercise.

## In industry

A frequent bug in billing and reporting code is a **stale value**: a total was calculated, one of its inputs changed later, and nobody calculated again. The code looks right line by line. Developers find it by asking exactly what you asked here: "When was this name last assigned, and what were its inputs at that moment?" A debugger, which you will meet later, shows the same view as the step-through demo.

## Interview questions

<details><summary>After <code>a = 5</code>, <code>b = a</code> and <code>a = 7</code>, what is <code>b</code>, and why?</summary>

5. The assignment `b = a` made `b` refer to the object that `a` referred to at that moment. It created no lasting link between the names. Then `a = 7` tied `a` to a different object. The interviewer wants the reason, not only the number, so describe names and objects and avoid saying that "the value was copied".

</details>

<details><summary>Why is "a variable is a box that holds a value" a poor description of Python?</summary>

A box suggests that each variable has its own private copy. In Python, assignment never copies an object. It makes a name refer to one, so two names can refer to the same object. With numbers and text, both pictures predict the same output. With objects that can change, the box picture gives wrong predictions, and that causes real bugs.

</details>

## Quick reference

| Code | What happens |
|---|---|
| `a = 4` | The name `a` refers to 4 |
| `b = a` | `b` refers to the same object as `a` |
| `a = 10` | `a` moves to 10; `b` stays |
| `a = a + 1` | Work out the right side, then move `a` to the result |

**Right first, then left.** Work out the right side, then tie the name.

**Nothing updates itself.** A name moves only when a statement assigns to it.

## Sources

- [Python programming FAQ: names, objects and assignment](https://docs.python.org/3/faq/programming.html). Checked 2026-12-29.
- Outputs and error messages were produced by running the examples.
