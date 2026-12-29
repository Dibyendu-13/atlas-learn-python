# PyCharm: a tour of the alternative

## In one minute

PyCharm is an editor built only for Python work, made by JetBrains. Its core features are free. It thinks in **projects**: a folder plus the Python that belongs to it. You create a project, add a Python file, right-click and run it, and the result appears in the **Run** window. This course uses VS Code on screen, but everything works in PyCharm too. Try both once, choose one, and stop comparing.

## The problem

You start your first job, open the laptop they give you, and the team uses PyCharm. Or a friend tells you that serious Python developers use nothing else. Is what you learned in VS Code wasted?

No. Editing, choosing an interpreter, running and debugging are the same ideas everywhere. Only the buttons move. A short tour now means that you will never be lost in the other one.

## The idea

VS Code is a general editor that you extend for Python. PyCharm is an **IDE**, an *integrated development environment*: one large program with the Python tools already inside.

![VS Code and PyCharm compared](../../diagrams/S02/S02-L07-V1.svg)

Think of cooking in an empty kitchen that you equip yourself, compared with a rented professional kitchen. In the first, you bring only the tools you want. In the second, everything is on the wall when you arrive, including machines that you will not touch for a year. The comparison stops at the cooking: the dish, your Python file, is identical, and you can carry it from one kitchen to the other at any time.

PyCharm needs a stronger computer. JetBrains asks for 8 GB of memory and 10 GB of disk space. If yours has less, stay with VS Code.

## See it work

### Step 1: install it

Download PyCharm from [jetbrains.com/pycharm](https://www.jetbrains.com/pycharm/), directly or through the JetBrains Toolbox App. There is one PyCharm for everybody. It begins with a trial of the paid Pro features. When the trial ends, the core features remain free, and they are all you need here.

### Step 2: create a project

1. On the welcome screen, choose **New Project**.
2. Select the plain Python type, **Pure Python**.
3. Set the **Location** to a new folder, such as `greenhouse`. The folder's name becomes the project's name.
4. Leave the suggested interpreter. PyCharm creates a **virtual environment**: a private Python setup for this project, based on the Python you installed. S14 explains it fully. For today, check that it is based on 3.14 or newer.
5. Choose **Create**.

### Step 3: add a file and run it

In the project panel, right-click the project's folder, choose **New**, then **Python File**, and name it `seedlings`. Type this:

```python
trays = 6
per_tray = 8
seedlings = trays * per_tray
print("Seedlings to water:", seedlings)
```
```output
Seedlings to water: 48
```

Right-click in the editor and choose **Run 'seedlings'**. The **Run** window opens at the bottom. It shows the command, then your output, then a line that begins `Process finished with exit code 0`. Zero means that the program ended normally. It does *not* mean that the answer is right.

### Step 4: read an error

Change the third line so that it uses `tray` instead of `trays`, and run again:

```python
trays = 6
per_tray = 8
seedlings = tray * per_tray
print("Seedlings to water:", seedlings)
```
```output
Traceback (most recent call last):
  File "example.py", line 3, in <module>
    seedlings = tray * per_tray
                ^^^^
NameError: name 'tray' is not defined. Did you mean: 'trays'?
```

It is the same message as in the terminal, because the same interpreter wrote it. The editor probably marked the word before you ran the program, too. PyCharm reads your code as you type and points out names it does not recognize. Such a mark is a hint to look at, not a verdict.

### Step 5: pause it

Click the line number of line 3 to set a breakpoint. Choose **Debug** in place of **Run**. The program stops there, and you see `trays` and `per_tray` with their values. **Step Over** runs one more line. It is the same idea as in VS Code, with the buttons in another place.

## Try it interactively

First step through the broken version here. Before each step, say whether the line will work.

[Step through the greenhouse program](../../diagrams/S02/S02-L07-V2.html)

Then, in PyCharm:

1. **Change** `trays` to 10 and predict the result before you run it.
2. **Break** one name on purpose, and find out where PyCharm warns you *before* you run.
3. **Compare:** open the terminal, go to the project's folder with `cd`, and run the same file there. The output should be identical.

## Common mistakes

**The Run button runs a different file.** You press the green triangle and see only this:

```text
Process finished with exit code 0
```

There is no error, and none of your output. PyCharm's main Run button repeats the *last* thing it ran, which may be another file, perhaps an empty one. Look at the first line in the Run window: it names the file. To run the one you are looking at, right-click inside it and choose **Run** with its name.

**No interpreter configured.** PyCharm needs to know which Python to use. Click the interpreter's name in the bar at the bottom of the window and choose one.

**Creating a project inside another project.** It gets confusing quickly. Give every project its own folder, side by side.

**Exploring every menu.** PyCharm has hundreds of commands. You need four: new file, run, debug and select interpreter.

**Switching back and forth each week.** Your fingers learn shortcuts through repetition. Pick one editor for at least this phase of the course.

## In industry

Teams rarely force one editor on everybody. They agree on things that must be equal, such as the Python version, the formatting rules and the tests, and let people choose their own window onto them. That works only if a project does not depend on one editor's buttons. This is why you learned the terminal command first: it works on a colleague's laptop, on a server and inside any editor.

## Interview questions

<details><summary>Which editor do you use, and why?</summary>

There is no correct product. Give one or two reasons linked to your work, such as "I use VS Code because I switch between Python and web files, and the debugger covers what I need", and show that you could change: "On a team with PyCharm I would be productive within a few days, since the interpreter, debugger and tests work the same way." Interviewers notice dogma, and prefer to hear about habits.

</details>

<details><summary>A program ends with exit code 0. What do you know, and what do you not know?</summary>

You know that it ended without reporting a problem: other programs, such as automated build systems, read this number, and by convention anything except 0 means failure. You do not know that the result is correct. A logic error also ends with 0. You need tests or a known answer to judge the result.

</details>

## Quick reference

| To do this | In PyCharm |
|---|---|
| Start something new | **New Project**, then **Pure Python** |
| Add a file | Right-click the folder, **New**, **Python File** |
| Run the file you see | Right-click in the editor, **Run** |
| Set a breakpoint | Click the line number |
| Change the interpreter | Click its name in the bottom bar |

- Exit code 0: it ended normally. The answer can still be wrong.
- No output? Check *which file* ran.

## Sources

- [PyCharm: Create and run your first project](https://www.jetbrains.com/help/pycharm/creating-and-running-your-first-python-project.html), PyCharm 2026.3 documentation. Checked 2026-12-29.
- [PyCharm: Installation guide](https://www.jetbrains.com/help/pycharm/installation-guide.html), for requirements and the free core. Checked 2026-12-29.
- [PyCharm: Debugging](https://www.jetbrains.com/help/pycharm/debugging-your-first-python-application.html) and [configuring an interpreter](https://www.jetbrains.com/help/pycharm/configuring-python-interpreter.html). Checked 2026-12-29.
- [JetBrains support: code not running as expected](https://support.jetbrains.com/hc/en-us/articles/40035602852242-Code-not-running-as-expected-in-PyCharm), for the wrong-file problem. Checked 2026-12-29.
