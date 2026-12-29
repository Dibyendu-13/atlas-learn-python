# S01-L04 · From your code to the processor: what the interpreter does

| | |
|---|---|
| Length | 7 minutes (about 910 spoken words) |
| Type | concept |
| Prerequisites | S01-L03 Why Python, and where it is used |

## Learning objectives

- Trace source code through bytecode to execution

## Slides and narration

### From your code to the processor

:::slide
What happens after you press Run?
:::

Here's a small mystery. There are two programs. Each has one mistake, and both mistakes are on line two. Run the first, and you get an error and nothing else. Run the second, and it politely says "Welcome", and then it crashes.

Same line. Different behavior. Why did only one of them get to say hello? By the end of this lesson you'll know, and it'll make error messages a lot less mysterious.

### Your processor can't read Python

:::slide
You write **Python**

Your processor understands **tiny numeric instructions**

Something has to translate
:::

Let's start with an awkward fact. The chip in your computer has no idea what Python is. It understands extremely small instructions, all stored as numbers. Move this. Add that. Compare these two.

So when you run a Python program, something has to stand in the middle. That something is another program, called the interpreter. When people say "install Python", the interpreter is the main thing they're installing.

### Four stages

:::slide
![](V1)
:::

Here's what it does. First there's your source code. That's just text in a file, and the file name ends in dot py.

Next, the interpreter reads the entire file and checks the grammar. Are all the brackets closed? Is the punctuation where it should be? If something's wrong, it stops right here. Not one line has run.

If the grammar's fine, it translates your code into something more compact, called bytecode. Think of bytecode as very short, simple instructions meant for the interpreter and not for you.

And finally, a part of the interpreter called the virtual machine goes through that bytecode and actually does it, step by step.

### Change it, run it

:::slide
- Edit the file, run it again, **immediately**
- The same file runs on **Windows, macOS and Linux**
- Some other languages build a separate program first
:::

You might hear people say that Python is an interpreted language, and that others, like C, are compiled. In C, you translate the whole program first. That gives you a separate file, made for one kind of machine, and you run that. In Python, the translation happens automatically, every time it's needed, and you hardly notice.

What does that mean for you? Two nice things. You can change a line and run it again straight away. And the same file works on Windows, on a Mac and on Linux, as long as there's an interpreter there to read it.

### The musician

:::slide
1. **Glance** over the whole page
2. Unreadable? **Refuse to start**
3. Readable? **Play**, until something is impossible
:::

Picture a musician with a new sheet of music. First they look over the whole page. If a corner's been torn off, they'll hand it back and won't play a note.

If it's readable, they start. And maybe, half a page in, they reach a chord their instrument simply can't play. They've already performed the first half, and you heard it.

The comparison isn't perfect. A good musician might improvise something. Python never improvises. It stops, and it tells you where.

### Solving the mystery

:::slide
```python broken
print("Welcome")
print("Goodbye"
```

```python
print("Welcome")
print(10 / 0)
```
:::

Now look at our two programs. In the first, line two is missing its closing bracket. That's grammar. It's the torn page. Python noticed while reading, so it never started, and "Welcome" never appeared. We call that a syntax error.

In the second, the grammar's perfect. You're allowed to write ten divided by zero. It just has no answer. So Python starts, it says "Welcome", and only then does it reach the impossible part. That's a runtime error, and you'll also hear it called an exception.

Let's watch that happen.

### Watch it stop

:::slide
![](V2)
:::

We set the number of cakes. We set the number of guests, which is zero. We print a message. And then we try to share the cakes among nobody. Stop. Look at the output: the message is there, because that line had already run. And the final line, "Enjoy", never gets its turn.

### The quiet kind of mistake

:::slide
```python
apples = 6
print("Apples after eating one:", apples + 1)
```

Valid grammar. No crash. **Wrong answer.**
:::

There's one more kind, and it's the sneakiest. You have six apples, you eat one, and the program says you've got seven. The grammar's fine. Nothing crashed. But somebody typed plus when they meant minus.

This is a logic error, and Python can't warn you, because it doesn't know what you wanted. So here's a habit worth building from day one. Work out the answer to a small example yourself, then compare. "It ran" and "it's right" are two different things.

### Three kinds of mistake

:::slide
| Mistake | When you find out |
|---|---|
| Syntax error | Before it starts |
| Runtime error | When that line runs |
| Logic error | When someone checks |
:::

So that's the full set. Syntax errors, before it starts. Runtime errors, when the line runs. Logic errors, when somebody checks. When something goes wrong, your first question can now be: which of the three is this?

In the practice you'll sort some broken programs into those groups. Then, in the last lesson of this section, we'll talk about what to do when you're properly stuck.

## Production notes

On V1, light up each stage as it is described. For the comparison slide, show the two programs one after the other and keep each on screen while it is discussed.
