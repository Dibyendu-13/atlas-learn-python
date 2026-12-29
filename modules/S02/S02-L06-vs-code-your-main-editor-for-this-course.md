# VS Code: your main editor for this course

## In one minute

VS Code is a free editor from Microsoft, and it is the main editor for this course. You add the **Python extension**, open a *folder* rather than a single file, and choose the **interpreter**: the exact Python that runs your code. Then one button runs your file in a terminal below it. When an answer looks wrong, the **debugger** pauses the program so you can see every value.

## The problem

You can already run a program from the terminal. Now you need to write one. A word processor will not do: it adds invisible formatting and curly quotes, which Python cannot read. A basic text editor works, but it colors nothing, warns about nothing, and sends you back to another window for every run.

There is a second, quieter problem. Your computer may have several Pythons. An editor picks one for you, and it may not be the one you installed. Then you get a different result in the editor than in the terminal, and you lose an evening to it.

So this lesson has two goals: a comfortable place to write code, and certainty about *which* Python runs it.

## The idea

VS Code by itself is an editor for any kind of text. It becomes a Python workshop when three parts work together.

![The editor, the extension and the interpreter](../../diagrams/S02/S02-L06-V1.svg)

- The **editor** is where you type. It colors your code so that mistakes stand out.
- The **Python extension** is an add-on that understands Python. It adds the run button and the choice of interpreter.
- The **interpreter** is the Python you installed earlier in this section. It does the actual running.

Compare it with a car. The editor is the dashboard, the extension is the wiring, and the interpreter is the engine. A fine dashboard with no engine goes nowhere. Where does the comparison fail? You can swap this engine in two clicks, and people do, because different projects need different versions.

## See it work

### Step 1: install VS Code

Download it from [code.visualstudio.com/download](https://code.visualstudio.com/download) and install it as you would any other program. You do not need an account to use the editor, and you can leave the AI features switched off while you learn.

### Step 2: add the Python extension

Open the **Extensions** view from the bar at the side of the window. Search for `Python` and install the one published by **Microsoft**. Its identifier is `ms-python.python`. Check the publisher, because many extensions have similar names.

### Step 3: open a folder

Choose **File > Open Folder** and select the `python-course` folder you made in the last lesson. VS Code may ask whether you trust it, or open it in *Restricted Mode* with a banner that lets you change this. It is your own folder, so you can trust it. Think twice before you trust a project that a stranger sent you.

Always open the folder, not a single file. The built-in terminal then starts in the right place, and the "wrong folder" problem mostly disappears.

### Step 4: choose the interpreter

Open the **Command Palette**, a search box for everything VS Code can do: `Ctrl+Shift+P`, or `Cmd+Shift+P` on a Mac. Type `Python: Select Interpreter` and press Enter. Choose the entry for the version you installed, 3.15 or 3.14. When a Python file is open, the bar at the bottom of the window shows the chosen version. You can click it to change your mind.

### Step 5: write and run

Make a new file in the folder and call it `guesthouse.py`. The ending `.py` tells VS Code that this is Python. Type this:

```python
nights = 3
rate = 85
cleaning_fee = 40
total = nights * rate + cleaning_fee
print("Total to pay:", total)
```
```output
Total to pay: 295
```

You saw this style in section 1: `nights = 3` gives the value 3 a name, so later lines can use it. Section 3 teaches it properly.

Save with `Ctrl+S` (`Cmd+S` on a Mac). Then press the **run button**, the small triangle at the top right of the editor. A terminal opens below, shows the command that VS Code typed for you, and then the output. It is the command you learned in the last lesson. The button only saves you the typing.

### Step 6: prove which Python is running

Make a second file, `check.py`:

```python
import sys

print("Version is 3.14 or newer:", sys.version_info >= (3, 14))
```
```output
Version is 3.14 or newer: True
```

If it says `False`, the wrong interpreter is selected. Go back to step 4.

### Step 7: pause a program

Suppose the bill had come out as 375 instead of 295. You could stare at the code, or you could look inside while it runs. That is what a **debugger** does.

1. Click in the margin to the left of a line number. A red circle appears: a **breakpoint**, a place to stop.
2. Press `F5` and choose **Python File**. The program runs up to that line and waits.
3. The **Variables** section shows every name and its value at that moment.
4. Press `F10` to run one more line. Press `F5` to let the program finish.

The highlighted line has *not run yet*. It is about to.

## Try it interactively

This demo behaves like the debugger. Before each step, predict which value appears next.

[Step through the guesthouse bill](../../diagrams/S02/S02-L06-V2.html)

Now do the same in VS Code. Put a breakpoint on the line that starts with `total`. When the program stops there, is `total` in the list of variables yet? Press `F10` and look again. Then change `nights` to 5, predict the total and run it.

## Common mistakes

**The editor and the terminal disagree.** The same `check.py`, run in two places:

![One file, two interpreters, two answers](../../diagrams/S02/S02-L06-V3.svg)

The file is identical, so the interpreter must be different. Use **Python: Select Interpreter**.

**Running a file you have not saved.** In the terminal, Python reads the file on the disk, not what is on your screen. If your change seems to have no effect, look at the file's tab: a dot means that there are unsaved changes. **File > Auto Save** saves for you.

**No run button.** Either the file name does not end in `.py`, or the Python extension is not installed.

**Opening one file instead of the folder.** It works until your program needs a second file. Then the terminal is standing somewhere unexpected.

**Naming a file `random.py` or `math.py`.** Python has tools with those names, and yours can hide them. Choose a name that describes *your* program.

## In industry

A new developer joins a team, opens the project and sees forty errors. The code is fine: the editor is using the computer's general Python, and not the one with the project's packages. "Which interpreter have you selected?" is a very common first question to a new colleague. It is why teams write their Python version into the project, and why step 6 belongs in your routine.

## Interview questions

<details><summary>What is the difference between an editor and an interpreter?</summary>

An editor changes text files. An interpreter runs the program written in them. They are independent: any editor can be used with any interpreter, and a program runs without an editor at all. Editors such as VS Code start an interpreter for you, and this hides the boundary. A good answer adds the practical consequence: when the results differ between the editor and the terminal, compare the interpreters.

</details>

<details><summary>When would you use a debugger instead of adding <code>print</code> lines?</summary>

`print` is quick when you know which value you suspect. A debugger is better when you do not, because it shows all the values at a point you choose and lets you move forward line by line without editing the code. In running services you usually cannot pause the program, so you rely on logs instead. Naming when each one fits matters more than having a favorite.

</details>

## Quick reference

| To do this | In VS Code |
|---|---|
| Find any command | `Ctrl+Shift+P` (Mac: `Cmd+Shift+P`) |
| Choose which Python runs | **Python: Select Interpreter** |
| Save | `Ctrl+S` (Mac: `Cmd+S`) |
| Run the file | The triangle at the top right |
| Open a terminal | **Terminal > New Terminal** |
| Set a breakpoint | Click left of a line number, or `F9` |
| Start the debugger, or continue | `F5` |
| Run one line | `F10` |

**Open the folder. Select the interpreter. Save. Run.**

## Sources

- [VS Code: Getting started with Python](https://code.visualstudio.com/docs/python/python-tutorial) and [Python environments](https://code.visualstudio.com/docs/python/environments). Checked 2026-12-29.
- [VS Code: Debugging](https://code.visualstudio.com/docs/debugtest/debugging), [basic editing](https://code.visualstudio.com/docs/editing/codebasics) and [terminal basics](https://code.visualstudio.com/docs/terminal/basics). Checked 2026-12-29.
- [VS Code: Setup](https://code.visualstudio.com/docs/setup/setup-overview) and [Workspace Trust](https://code.visualstudio.com/docs/editing/workspaces/workspace-trust). Checked 2026-12-29.
