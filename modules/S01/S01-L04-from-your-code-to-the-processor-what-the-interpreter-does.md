# From your code to the processor: what the interpreter does

## In one minute

A processor cannot read Python. When you run a Python program, another program called the **interpreter** reads your code, checks that its grammar is valid, translates it into compact instructions called **bytecode**, and then carries those instructions out one after another. Knowing these stages explains why some mistakes stop a program before it starts, while others appear halfway through.

## The problem

Here are two programs, each with one mistake. The first never prints anything:

```python broken
print("Welcome")
print("Goodbye"
```
```output
  File "example.py", line 2
    print("Goodbye"
         ^
SyntaxError: '(' was never closed
```

The second prints one line and *then* fails:

```python
print("Welcome")
print(10 / 0)
```
```output
Welcome
Traceback (most recent call last):
  File "example.py", line 2, in <module>
    print(10 / 0)
          ~~~^~~
ZeroDivisionError: division by zero
```

Both mistakes are on line 2. Why did only the second program manage to say "Welcome"?

## The idea

The answer is that running a program has separate stages.

![Source code is checked, translated to bytecode, then executed](../../diagrams/S01/S01-L04-V1.svg)

1. **Source code** is the text you write, saved in a file ending in `.py`.
2. **Checking the grammar.** The interpreter reads the *whole file* first. If a bracket is missing, it stops here, and nothing runs. That is a **syntax error**.
3. **Bytecode.** Valid code is translated into short, simple instructions for the interpreter.
4. **Execution.** Part of the interpreter, called the **virtual machine**, performs the instructions in order. Problems found here are **runtime errors**, also called **exceptions**.

Imagine giving a musician a sheet of music. First they glance over the whole page. If part of it is unreadable, they refuse to begin. If it is all readable, they start playing, and may only later reach a passage that cannot be played on their instrument. The comparison breaks because a musician might improvise. Python never does.

So the first program failed at the glance over the page. The second was readable, so Python began, printed "Welcome", and then reached a division that has no answer.

### Interpreter or compiler?

You may hear that Python is *interpreted* while languages such as C are *compiled*. The difference is mostly about when translation happens and what it produces.

- A **C compiler** translates the whole program into instructions for one type of processor and saves them as a separate file. You run that file.
- **Python** translates to bytecode automatically each time it is needed, and the interpreter carries it out. You run your source file directly.

The line is not sharp, because Python has a compiling step too. What matters in practice: Python lets you change a file and run it again immediately, and the same file can run on Windows, macOS and Linux, wherever a suitable interpreter is installed.

### What are those `__pycache__` folders?

When one Python file uses another, Python saves the second file's bytecode in a folder named `__pycache__`, so it can start faster next time. You can ignore the folder. If you delete it, Python makes it again.

## See it work

Follow one short program through the stages:

```python
apples = 6
print(apples + 1)
```
```output
7
```

- **Grammar:** the quotes, brackets and spacing are valid, so Python continues.
- **Translation:** the two lines become a handful of small steps. In plain words: load 6; attach the name `apples`; find `print`; look up `apples`; load 1; add; call `print` with the result.
- **Execution:** the virtual machine performs them in order, and 7 appears.

One readable line became several tiny steps. That is the bargain of a language like Python: you write less, and the interpreter does more.

There is a third type of mistake, and no stage catches it:

```python
apples = 6
print("Apples after eating one:", apples + 1)
```
```output
Apples after eating one: 7
```

The grammar is valid and nothing crashes, but the answer is wrong. This is a **logic error**. Python did what the code said. Only a person who knows what *should* happen can notice.

## Try it interactively

Step through this program. Before each step, say whether the line will succeed. Watch what is already in the output when the error arrives.

[Step through a runtime error](../../diagrams/S01/S01-L04-V2.html)

Notice that the last line never runs. When an error is not handled, the program stops where it is.

## Common mistakes

**Thinking an error on line 9 means lines 1 to 8 were fine.** For a runtime error, they did run, but one of them may have created the bad value that line 9 tripped over.

**Expecting some output before a syntax error.** There will be none from that file, because it never started.

**Believing "no error" means "correct".** Logic errors are silent. Always compare the result with one you worked out yourself.

## In industry

Teams move errors to earlier stages, because earlier is cheaper. A syntax error costs seconds. A runtime error might reach a customer. A silent logic error in an invoice can cost real money before anyone sees it. That is why professionals use editors that mark grammar mistakes as they type, automatic checkers, and tests that compare results with known answers. You will learn all three.

## Interview questions

<details><summary>Is Python compiled or interpreted?</summary>

Both ideas apply. The standard implementation, CPython, first compiles source code to bytecode and then interprets that bytecode with a virtual machine. It is usually called interpreted because you run source files directly, without producing a separate executable. Mentioning that this describes the *implementation* and not the language itself is a strong addition.

</details>

<details><summary>What is the difference between a syntax error and a runtime error?</summary>

A syntax error means the code breaks the grammar of the language. It is found before any of that file runs. A runtime error happens while valid code is executing, such as dividing by zero, so earlier lines have already taken effect.

</details>

## Quick reference

| Type of mistake | When you find out | Example |
|---|---|---|
| Syntax error | Before the file starts running | A missing bracket |
| Runtime error (exception) | When that line runs | Dividing by zero |
| Logic error | Only when someone checks the answer | Adding instead of subtracting |

**Path of a program:** source code → grammar check → bytecode → virtual machine

**`__pycache__`:** saved bytecode. Safe to ignore or delete.

## Sources

- [Python glossary: bytecode, interpreted, CPython](https://docs.python.org/3/glossary.html). Checked 2026-12-29.
- Error messages were produced by running the examples.
