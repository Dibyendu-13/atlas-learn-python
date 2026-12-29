# S03-L09 · Reading your first error messages

| | |
|---|---|
| Length | 7 minutes (about 700 spoken words) |
| Type | live-coding |
| Prerequisites | S03-L08 Reading input from the user |

## Learning objectives

- Locate the cause of an error from a traceback

## Slides and narration

### Reading your first error messages

:::slide
```text
Traceback (most recent call last):
  File "example.py", line 3, in <module>
    distance = float(distance_text)
ValueError: could not convert string to float: '86 km'
```
:::

Mateo has written a program about a bike ride, and this is what he gets. Most people's first reaction to a block like this is to look away, and then change something at random.

But read it again, slowly. It tells him the file. The line. What was on the line. And the exact piece of text that caused the trouble. That's four useful facts in four lines. That isn't Python being angry. That's a report, and it's written for him.

### Start at the bottom

:::slide
![](V1)
:::

It's called a traceback, and the trick is to read it from the bottom.

The last line says what happened. First the type of error, and then, after the colon, a sentence explaining it. Next, look up for the line number. That's where Python stopped. And then comes the question that you have to answer yourself: why did that line get something it couldn't use?

Think of a note from a delivery driver. "Couldn't deliver. No name on the bell. Ten past two." What, where, why. Useful. But the real mistake might've happened days ago, when the label was printed. The note only knows about the door.

### Five common types

:::slide
| Type | Python is saying |
|---|---|
| `SyntaxError` | I can't read this |
| `IndentationError` | These spaces don't fit |
| `NameError` | I don't know this name |
| `TypeError` | These types don't mix |
| `ValueError` | I can't use this value |
:::

These five cover most of what you'll see for now. The first two are about grammar, so they stop the program before it starts. The other three happen while it's running.

The last two get confused a lot. Type error: wrong kind of thing, like adding text to a number. Value error: right kind of thing, but not a value I can use. Float is happy to take text. It can't do anything with "eighty-six k m".

### Fix one, run again

:::slide
```python
distance = float("86")
hours = 4
speed = distance / hors
```
```output
Traceback (most recent call last):
  File "example.py", line 3, in <module>
    speed = distance / hors
                       ^^^^
NameError: name 'hors' is not defined. Did you mean: 'hours'?
```
:::

So Mateo takes the "k m" out of his text, and runs it again. Another error! Has he made it worse?

No. Look at where it is. It's further down. The conversion works now, and Python has got to a part it never reached before. A new message is progress.

This one's a name error. He typed "hors", and Python even offers a suggestion. It's usually a good one, but it is a guess, so check it's the name you meant.

### And once more

:::slide
```python
speed = 21.5
print("Average speed: " + speed)
```
```output
Traceback (most recent call last):
  File "example.py", line 2, in <module>
    print("Average speed: " + speed)
          ~~~~~~~~~~~~~~~~~~^~~~~~~
TypeError: can only concatenate str (not "float") to str
```
:::

Fix that, and we get the third and last one. Before I say anything, you try. What type is it? Where do the little marks point? What would you change?

It's a type error, and the marks sit under the plus sign, with text on one side and a number on the other. An f-string solves it. Three errors, three small repairs, and nobody had to guess.

### When Python can't read it

:::slide
```python broken
rider = "Mateo
print(rider)
```
```output
  File "example.py", line 1
    rider = "Mateo
            ^
SyntaxError: unterminated string literal (detected at line 1)
```
:::

Grammar errors look slightly different. The word "traceback" is missing, because nothing ever ran. And you might remember why: Python checks the grammar of the whole file before it runs a single line. Unterminated string literal sounds alarming. It means: you opened a quote and never closed it. The little mark shows you which quote.

### The line isn't always to blame

:::slide
![](V2)
:::

One last thing, and it's the part that separates reading from understanding. Step through this with me. Three nights, fourteen a night. Stop there and look at the cost. That's not forty-two. It's a long row of threes. And Python hasn't complained!

It only complains on the next line, when we add five. So the report says line four. But line four is fine. The value was wrong when it arrived. So whenever the reported line looks fine to you, don't keep staring at it. Ask what it was given. Walk backward. Cost came from nights. Nights has quote marks. Line one. That's the cause.

### Your turn

:::slide
1. Last line
2. Line number
3. Where did the value come from?
4. Change **one** thing, run again
:::

In the practice, you'll get a five-line program with five errors, one of each type. Fix them one at a time, and write down what each message told you.

And then we'll put everything from this section together, and build something you might really use at a restaurant table.

## Production notes

On the first slide, hold the full message for three seconds before speaking. Highlight the last line, the line number and the code line in turn during "Start at the bottom".
