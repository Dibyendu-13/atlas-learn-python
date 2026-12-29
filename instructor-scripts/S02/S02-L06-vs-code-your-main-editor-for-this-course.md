# S02-L06 · VS Code: your main editor for this course

| | |
|---|---|
| Length | 10 minutes (about 1000 spoken words) |
| Type | live-coding |
| Prerequisites | S02-L05 The terminal: five commands you need |

## Learning objectives

- Configure VS Code and run a file with the correct interpreter

## Slides and narration

### VS Code: your main editor

:::slide
Write, run and look inside, all in one window
:::

You know how to run a program from the terminal. But so far, somebody else wrote the program. Where are you going to write yours?

A word processor's the wrong tool. It quietly swaps your straight quotes for curly ones, and Python can't read those. What you want is an editor that's made for code. We'll use VS Code, because it's free and it runs on Windows, macOS and Linux.

And there's one setting that causes more confusion than all the others put together. We'll get that right today too.

### Three parts

:::slide
![](V1)
:::

It helps to see that there are three separate things here. First, the editor. That's the window where you type. On its own, it doesn't know anything special about Python.

Second, the Python extension. That's an add-on, and it's what teaches the editor to understand Python, and gives you a run button.

And third, the interpreter. That's the Python you installed earlier in this section, and it's the one that does the work.

If this were a car, the editor would be the dashboard, the extension would be the wiring, and the interpreter would be the engine. A beautiful dashboard won't get you anywhere without an engine. The difference is that here you can swap the engine in a couple of clicks. That's useful, and it's also how people end up driving with the wrong one.

### Install it, then add Python

:::slide
1. **code.visualstudio.com/download**
2. Open the *Extensions* view
3. Search for `Python`
4. Publisher: **Microsoft**
:::

Download VS Code from its official site, and install it like any other program. You don't need an account, so you can skip anything that asks you to sign in.

Then find Extensions, in the bar at the side. Search for Python. You'll get a long list, so check who published it. You want the one from Microsoft. Anyone can publish an extension, and an extension can run code on your computer, so looking at the publisher is a good habit. Install it, and give it a moment.

### Open the folder

:::slide
**File > Open Folder**

Choose `python-course`

Not a single file: the **whole folder**
:::

Now open your work. And here's a small thing that prevents a big annoyance. Don't open a file. Open the folder. Choose the python course folder you made in the last lesson.

Why the folder? Because VS Code has a terminal built in, and it starts in whichever folder you've opened. So you're already standing in the right room, and that "no such file" message mostly goes away.

VS Code might ask if you trust this folder. It's yours, so yes. If a stranger sends you a project one day, slow down at that question.

### The setting that matters most

:::slide
**Ctrl + Shift + P** (Mac: **Cmd + Shift + P**)

```text
Python: Select Interpreter
```

Choose **3.15** or **3.14**
:::

Here it is. The setting that matters most. Your computer might have more than one Python, and VS Code has to pick one. It'll make a guess. We're going to make sure.

Press Control, Shift and P together, or Command, Shift and P on a Mac. That opens the Command Palette. It's a search box for everything this program can do, so if you forget where a button is, you can always look here.

Type "select interpreter", and press Enter. You'll see a list of the Pythons it's found. Choose the version you installed. From now on, the bar at the bottom of the window shows which one you're using.

### Write something

:::slide
```python
nights = 3
rate = 85
cleaning_fee = 40
total = nights * rate + cleaning_fee
print("Total to pay:", total)
```
:::

Make a new file, and call it guesthouse dot py. The dot py matters. It tells the editor what kind of file this is, and as soon as you've typed it, you'll see your code in color.

This works out a guest's bill. Three nights, eighty-five a night, and a cleaning fee that's charged once. You've seen this kind of code before, and you'll learn to write it yourself in the next section. For now, type it exactly.

Before we run it, what's the total? Three times eighty-five, and then forty more.

### Save, then run

:::slide
**Ctrl + S**, then the triangle at the top right

```text
Total to pay: 295
```

A **dot** on the tab means "not saved yet"
:::

Save it. Then find the small triangle at the top right, and press it.

A terminal opens underneath, and there's your answer. Two hundred and ninety-five. Now look at the line just above it. That's a command, with Python and the name of your file. You typed one like it in the last lesson! The button isn't magic. It types the command for you.

And about saving. If you run your file from a terminal, Python reads what's on the disk, and not what's on your screen. So if you change something and nothing changes, look at the tab at the top. A dot there means it isn't saved yet.

### Which Python was that?

:::slide
![](V3)
:::

Here's the mistake I want you to recognize. The same file, run twice. In the terminal it says true: version three point fourteen or newer. In the editor it says false.

How can the same file give two answers? The file hasn't changed. So something else must be different, and the only other thing involved is the Python that's running it. The editor's using an old one.

You already know the fix. Command Palette, select interpreter, choose the right one. When two places disagree about the same code, ask which interpreter each of them is using. That question will save you hours, and not only as a beginner.

### Look inside

:::slide
![](V2)
:::

One more tool, and it's a wonderful one. Suppose the bill comes out wrong. You could stare at the code. Or you could pause the program halfway, and look at what it's holding.

That's a debugger. Click to the left of a line number, and you'll get a red dot. That's a breakpoint. It means "stop here". Then press F5, and choose Python File.

It stops, and it shows you every name and its value at that moment. Press F10, and it runs one line. This demo works in the same way, so step through it with me. Nights is three. The rate's eighty-five. The fee is forty. And the highlighted line hasn't run yet, so there's no total. Press next, and there it is.

Now compare each value with what you expected. The first one that surprises you is very close to your bug.

### Your turn

:::slide
Open the **folder**

Select the **interpreter**

**Save**, then **run**
:::

So, four habits. Open the folder. Select the interpreter. Save. Run.

In the practice, there's a bicycle rental shop with a bill that's wrong. There's no error message. It runs perfectly and gives the wrong answer, so reading the red text won't help you. Use a breakpoint, find the first value that surprises you, and fix that one line.

Next, we'll take a quick look at the other popular choice.

## Production notes

Record in the default dark theme at a large font size. Keep the status bar visible while choosing the interpreter. In the V2 section, advance one step per sentence. Labels in VS Code change over time, so check them against the documentation before recording.
