# S03-L05 · Booleans, None and checking a type

| | |
|---|---|
| Length | 6 minutes (about 600 spoken words) |
| Type | live-coding |
| Prerequisites | S03-L04 Numbers: int, float and why 0.1 + 0.2 surprises you |

## Learning objectives

- Identify a value's type and use None deliberately

## Slides and narration

### Booleans, None and checking a type

:::slide
**03:00** Temperature: **0**

Freezing? Or no reading?
:::

A cold-storage room reports its temperature every hour. At three in the morning, the sensor dies and sends nothing at all. The program needs to write something down, so it writes zero.

Next day, someone reads the log. Was it zero degrees at three o'clock? Or do we have no idea? You can't tell. The program has quietly turned "I don't know" into a fact.

Python has something better for that moment.

### Yes or no

:::slide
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
:::

First, a quick stop at yes-or-no questions. Is the door open? Is it too warm? Python answers with True or False, and those are called Booleans, after a mathematician named George Boole.

They need a capital letter. And you can get one by asking a question, as line two does. Nine is more than eight, so the name too warm now refers to True.

### Four kinds of nothing

:::slide
![](V1)
:::

Now, the heart of this lesson. Here are four things that all feel a bit like nothing.

Imagine a form that asks how many children you have. Zero is an answer. It means none. Empty text is a box with no letters in it. False is a firm no to a yes-or-no question.

And None? None means there's no answer. Maybe nobody asked. Maybe we don't know yet. It's Python's way of saying "nothing to report", and it's never confused with a real zero.

So before you type a zero, ask yourself: did I measure zero, or do I not know?

### Ask what it is

:::slide
```python
print(type("12"))
print(type(12))
print(type(None))
```
```output
<class 'str'>
<class 'int'>
<class 'NoneType'>
```
:::

How do you find out what you've got? Put it inside type.

The first one looks like a number, but it's wrapped in quotation marks, so Python says s-t-r. That's short for string, which is the programmer's word for text. The second is a real int. And None has a type all to itself.

When you print the text twelve and the number twelve, they look the same. So when something's behaving oddly, don't trust your eyes. Ask for its type.

### A night in the cold store

:::slide
![](V2)
:::

Let's give the sensor program another go. At the start there's no reading, so last reading is None. That's a decision we've made on purpose.

Then a value arrives: minus eighteen and a half. The name moves, and now look at the type. It's a float. Did the name change its type? Not really. Names don't have types. Objects do, and the tag's on a different object.

### When None joins the math

:::slide
```python
last_reading = None
print(last_reading + 0.5)
```

`TypeError: unsupported operand type(s) for +: 'NoneType' and 'float'`
:::

What if the reading never arrives, and we calculate with it anyway? Python stops us. It's a long message, but the useful part is at the end. NoneType and float. I can't add nothing to a number.

It might feel like None is causing trouble. I'd say it's doing you a favor. A zero would have slipped through, and the report would have been wrong without a sound.

So when you spot NoneType in an error, go looking for the value that never turned up.

### Your turn

:::slide
**Exercise:** a hiking club's member record

Zero, empty, no, or not known?
:::

In the exercise, you'll fill in a record for a hiking club. Some facts are zero, some are a no, and one isn't known yet. The skill is in choosing what to write for each.

Then there's a natural next question. If the text twelve isn't a number, how do we turn it into one? That's where we're going next.

## Production notes

On "Four kinds of nothing", reveal the four rows one at a time and `None` last. Spell out "s-t-r" on first use, then say "string". In V2, point to the gray type label when `last_reading` moves.
