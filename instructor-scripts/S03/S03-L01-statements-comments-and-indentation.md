# S03-L01 · Statements, comments and indentation

| | |
|---|---|
| Length | 8 minutes (about 800 spoken words) |
| Type | live-coding |
| Prerequisites | S02 Setting Up Your Tools |

## Learning objectives

- Read a Python file's structure from its indentation

## Slides and narration

### Statements, comments and indentation

:::slide
Four spaces can change what a program does
:::

A small harbor has a program that shows ferry news. It's been fine for months. Then somebody tidies the file and nudges the last line a little to the right. Four spaces. Nothing else changes.

From that day on, passengers stop seeing the time of the next update. There's no crash and no error message. The line has gone quiet, and nobody can work out why.

By the end of this lesson you'll be able to spot that problem without running the program at all.

### Four kinds of line

:::slide
![](V1)
:::

Start with a wide view. Open any Python file, and each line you see is one of four kinds.

Some lines are blank. They give your eyes a rest, and Python skips them. Some are comments, which are notes for people, and Python skips those too.

The rest are statements. A statement is one complete instruction: show this text, remember this number. And statements come in two kinds. Some begin at the left edge. Others are pushed to the right, and those belong to a line above them.

So half of reading a file is looking at its left edge. You don't have to know every word to do that.

### Comments talk to people

:::slide
```python
wind_speed = 45  # knots

# Above 40 knots the crew may not dock
```

- **Weak:** repeats the code
- **Strong:** gives a reason, a unit or a source
:::

Here's the harbor file. A hash sign starts a comment, and Python ignores everything after it on that line.

Look at what these two comments give you. The first says the wind is measured in knots. You'd never get that from the number alone. The second explains why the limit exists at all. That's a comment doing its job.

What would a poor one look like? Imagine a line that prints a title, and above it a note saying "print the title". You could see that already. Worse, when the code changes and the note doesn't, now you have two stories, and you don't know which to believe.

### Read the shape

:::slide
```python
wind_speed = 35
print("Ferry to Elm Island")
if wind_speed > 40:
    print("Sailing canceled")
    print("Refunds at the ticket office")
print("Next update at 14:00")
```
:::

Now look at the left edge of this program and find the line that ends with a colon. That's a header. A colon at the end is a promise: something that belongs to me is coming next.

Under it, two lines are set in by four spaces. They're the block, and the header controls them. Then the last line comes back to the left, and that's what closes the block. There's no closing symbol. Moving back is the signal.

You won't write an if statement until section five, so don't worry about the details. All I want you to notice is ownership. Which lines does the if own? The canceled message and the refunds message. That's all.

So with a wind of thirty-five, what'll appear? Take a moment and decide.

### Watch the block get skipped

:::slide
![](V2)
:::

Let's step through. The wind speed is set. The ferry title appears. Now Python asks its question: is thirty-five more than forty? It isn't.

Watch where the highlight goes. It leaps over both indented lines and lands on the last one. The block is skipped as a unit, and the update still appears, since it was never part of the block.

Did you notice what else the highlight ignored? The comment. It never stopped there, not even for a moment.

If you change the wind to forty-five, all four messages appear. Try that yourself when we're done.

### The mistake Python catches

:::slide
```python broken
print("Doors open at 18:00")
    print("Show starts at 19:00")
```

`IndentationError: unexpected indent`
:::

Let's break something. Here's a theater notice, and I've let the second line drift to the right. There's no header above it, so there's no reason for it to be there.

Run it, and Python says "unexpected indent", along with the line number. And look: the doors message didn't appear either. Python checks the layout while it's reading the file, before it performs a single line.

The opposite can happen too. If you write a header and forget to indent the next line, Python tells you it expected an indented block. Both messages are friendly once you know that word, block.

### The mistake Python can't catch

:::slide
```python
wind_speed = 35
if wind_speed > 40:
    print("Sailing canceled")
    print("Next update at 14:00")
```

Valid. Runs. **Prints nothing.**
:::

Now back to our harbor. Here's the tidied version. The update line has slipped inside the block, so it only appears when a sailing is canceled. On a calm day, silence.

Python has no complaint, because this is a perfectly good program. It's a different program from the one they wanted.

So when a line isn't running and you can't see why, check its left edge first. Ask: should this happen every time, or only when the condition's true? That question finds a lot of bugs.

### Your turn

:::slide
**Exercise:** repair a museum notice

1. Look at the left edge
2. Decide who owns each line
3. Then run it
:::

In the exercise, you'll repair a notice for a museum. One line's been switched off, and another is in the wrong block. Work out what's wrong by reading, and use the run to confirm it.

You've also seen lines like "wind speed equals thirty-five" a few times now. It looks as if the number goes into a box with a label on it. That picture's popular, and it'll mislead you. Next, we'll replace it with a better one.

## Production notes

Play V2 one step per sentence and pause for two seconds on the `if` line. On "Read the shape", draw a thin vertical guide at the left edge, then a second one four spaces in. Hold three seconds after "Take a moment and decide".
