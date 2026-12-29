# S02-L01 · Your first line of Python, before installing anything

| | |
|---|---|
| Length | 6 minutes (about 600 spoken words) |
| Type | live-coding |
| Prerequisites | S01 Welcome: How Programming Works |

## Learning objectives

- Run a line of Python in a browser and read its output

## Slides and narration

### Your first line of Python

:::slide
Before installing anything
:::

In about a minute, you'll have run some Python. You don't need to install a thing. You only need a web browser.

Why start here? Because installing software can go wrong, and if it goes wrong first, you don't know what you're aiming for. So let's see Python working. Then we'll put it on your computer.

### Open a Python console

:::slide
**pyodide.org/en/stable/console.html**

```text
>>>
```

Three arrows: "I'm waiting"
:::

Open the Pyodide console. The address is on the screen, and there's a link in the lesson. Pyodide is Python, built to run inside a browser. Give it a moment the first time, because it's downloading Python for you.

When it's ready, you'll see some welcome text, and then three arrows. That's called the prompt. It means Python has finished whatever it was doing, and it's your turn.

### Say something

:::slide
```pycon
>>> print("Platform 4")
Platform 4
```
:::

Imagine you're in charge of the display board at a railway station. Click next to the arrows and type this line. All lowercase, round brackets, straight double quotes. Then press Enter.

And there it is. Platform four. You've given a computer an exact instruction, and it followed it.

Print doesn't mean paper, by the way. It means "show this on the screen". The brackets hold the thing you want shown. And the quotes? They mark where your text begins and where it ends. That's why they don't appear on the board. They're the frame, not the picture.

### The loop

:::slide
![](V1)
:::

That was one turn of a loop. Python reads your line, runs it, shows the result, and waits for the next one.

It's a bit like a ticket desk with a single clerk. You ask, you get an answer, and the clerk looks up again. But a clerk would help if you mumbled. Python won't guess.

### Quotes change everything

:::slide
```python
print(45 - 38)
print("45 - 38")
```

What will each one show?
:::

Now, a prediction. It's thirty-eight minutes past, and the train leaves at forty-five past. Here are two lines, and the only difference between them is a pair of quotes. What will each one show? Decide before you run them.

The first shows seven. Python saw two numbers and did the subtraction. The second shows the sum itself, exactly as it was typed. Because of the quotes, Python treats it as text, and it doesn't look inside text. It copies it.

So here's the question to ask every time. Do I want this worked out, or do I want it copied? If you want it copied, it needs quotes.

### Label your answers

:::slide
```pycon
>>> print("Minutes to wait:", 45 - 38)
Minutes to wait: 7
```
:::

A seven on its own isn't much use to a passenger. Seven what? So give print two things, with a comma between them. First a label, in quotes. Then the calculation, without quotes.

Print puts them on one line and adds the space for you. That's a line of code that would make sense on a real board.

### Watch the board fill up

:::slide
![](V2)
:::

And here are three of those lines in a row. Step through them. The highlighted line is about to run, and each time you press Next, one more line lands in the output. They go from top to bottom, one at a time, always in order.

### Now break it

:::slide
```python broken
Print("Platform 4")
```

```text
NameError: name 'Print' is not defined.
Did you mean: 'print'?
```
:::

Let's make a mistake on purpose, so the first red message you meet isn't a shock. Type print with a capital P.

Python isn't happy. But look at the last line. It says the name Print, with a capital, isn't defined. In other words, "I don't know that word." And then it suggests the right one!

Capital letters matter in Python. And notice what happened next: you got a fresh prompt. Nothing's broken. You can't hurt your computer with a typing mistake here, so make plenty of them.

### Your turn

:::slide
- Build a three-line departure board
- Predict each line **before** you press Enter
- Refreshing the page erases everything
:::

In the practice you'll build a small departure board, and Python will work out the waiting time. Predict every line before you press Enter.

One warning. This console's a scratchpad. Refresh the page, and your work is gone. To keep your programs, you need Python on your own machine. The next three lessons cover Windows, macOS and Linux, and you only need the one that matches your computer.

## Production notes

Show the real browser console for the typing sections, zoomed so the prompt is readable. Hold the two-line prediction slide for four seconds before the answer. Pyodide is pronounced "PIE-oh-dide".
