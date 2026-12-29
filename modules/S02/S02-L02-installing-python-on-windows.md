# Installing Python on Windows

## In one minute

**This lesson is for Windows. If you use a Mac, do S02-L03 instead; on Linux, do S02-L04. You need only one of the three.**

On Windows, you install a small program called the **Python install manager**, and it installs Python for you. You then use the command `py` in a terminal. Three quick checks prove the result: `py list`, `py --version` and two lines of Python at the `>>>` prompt.

## The problem

You open a terminal on a new Windows computer, type `python`, and the Microsoft Store opens. Or you follow a three-year-old tutorial, tick the boxes it shows, and end up with two copies of Python that answer to different commands.

Both problems have the same cause: several ways to install Python on Windows exist, and old advice mixes them. Use one current method and check it, and the confusion goes away.

## The idea

Python on Windows has two layers.

![You use the install manager, which looks after one or more versions of Python](../../diagrams/S02/S02-L02-V1.svg)

- The **install manager** is the part you install by hand, once. It gives you the commands `py` and `python`.
- A **runtime** is Python itself: the interpreter you met in section 1, in one particular version, such as 3.15. The manager downloads it for you.

Think of a librarian and books. You ask the librarian, `py`, for a book, and the librarian fetches the right edition. The comparison stops at lending: a runtime stays on your computer until you uninstall it, and you never have to return it.

### What is a terminal?

A **terminal** is a window where you type commands to your computer instead of clicking. You need three or four commands today. Lesson S02-L05 teaches it properly.

To open one, press the Windows key, type `PowerShell` and press Enter. You see a line ending in `>`, called the prompt, similar to:

```text
PS C:\Users\Lina>
```

One `>` means Windows is listening. Three, `>>>`, mean Python is listening. That difference will save you a lot of trouble.

## See it work

The course works with Python 3.14 or newer. The current stable version is 3.15.

### Step 1: install the manager

Go to [python.org/downloads](https://www.python.org/downloads/) and choose **Download Python install manager**. Open the downloaded file and select **Install**.

The Microsoft Store offers the same program, published by the Python Software Foundation, and the documentation describes the two as identical. Use whichever your computer allows. Windows 10 and 11 are both supported.

### Step 2: install Python

Close any terminal that was already open, open a new one, and type:

```text
py install 3.15
```

The manager downloads Python 3.15 and sets it up. It may ask whether to add a folder to `PATH`, the list of places where Windows looks for commands. That is optional for this course, because you will use `py`.

### Step 3: check it

```text
py list
py --version
```

`py list` shows a table of the versions you have. `py --version` prints one line beginning with `Python 3.15`. The last number changes with each bug-fix release, so it does not need to match anyone else's.

![Installing and checking Python in a Windows terminal](../../diagrams/S02/S02-L02-V2.svg)

### Step 4: let Python speak for itself

Type `py` on its own and press Enter. You get the `>>>` prompt that you know from the browser, now running on your own machine. Type these lines, one at a time:

```python
import sys

print("Python 3 is working:", sys.version_info.major == 3)
print("Version is 3.14 or newer:", sys.version_info >= (3, 14))
```
```output
Python 3 is working: True
Version is 3.14 or newer: True
```

You are not expected to understand these lines yet. They ask Python to describe itself, and two `True` answers mean you are ready.

Now do something of your own:

```python
print("Installed in", 2026, "on Windows")
print("Minutes in a day:", 24 * 60)
```
```output
Installed in 2026 on Windows
Minutes in a day: 1440
```

To leave Python, type `quit()` and press Enter. The Windows prompt returns.

### `py`, `python` or `python3`?

| Command | On Windows it means |
|---|---|
| `py` | Start the default Python. It can also manage versions: `py list`, `py install`. **Use this one.** |
| `python` | Usually starts the same Python. The one to type inside a virtual environment, which you meet in S14. |
| `python3` | Exists to help people arriving from macOS and Linux. Not recommended here. |

Lessons written for every system often show `python3`. When you read `python3 something`, type `py something`.

## Try it interactively

1. **Predict** whether this works at the *Windows* prompt: `print("Hello")`. Then try it.
2. **Observe** the message. It comes from Windows, not from Python, because Python was not running.
3. **Change** one thing: type `py` first, then the same line. Now it works.
4. Leave Python with `quit()`, and check that the prompt has a single `>` again.

## Common mistakes

**`py install 3.15` answers with "can't open file".** The message ends like this:

```text
can't open file 'C:\\Users\\Lina\\install': [Errno 2] No such file or directory
```

An older launcher, also called `py`, is on the computer and answers first. It thinks `install` is the name of a program you want to run. Open **Installed apps** in Windows settings, uninstall **Python launcher**, open a new terminal and try again.

**`python` opens the Microsoft Store.** First check that the manager is installed. Then open Start, search for **Manage app execution aliases**, and make sure the entry for `python.exe` is set to **Python (default)**. If it is already on, switch it off and on again.

**`py` is not recognized.** The terminal was probably open before you installed. Close it and open a new one.

**The wrong version appears.** You may have an older Python as well. `py list` shows every version it knows and marks the default. Start a particular one with `py -V:3.15`. If you no longer need the old one, uninstall it.

**Python code typed at the Windows prompt.** Look at the arrows: `>` is Windows and `>>>` is Python.

## In industry

Developers often keep several Python versions side by side. A payroll system might stay on 3.14 while a new project starts on 3.15, and both have to be maintained from the same laptop. A manager makes that ordinary: install both, then choose with `py -V:3.14` or `py -V:3.15`. On a company laptop you may not be allowed to install software yourself. Ask your IT team for the Python install manager by name.

## Interview questions

<details><summary>A colleague says "Python is broken on my Windows laptop: it runs the wrong version." What do you check?</summary>

First, evidence: `py list` shows which versions exist and which is the default, and `py --version` and `python --version` show which one each command starts. If they differ, an older installation or a setting is taking priority. Then use an explicit version, `py -V:3.15`, to confirm that the right one works, and remove or reorder the old one. The interviewer wants diagnosis before reinstallation.

</details>

<details><summary>What does PATH do?</summary>

It is a list of folders. When you type a command name, the system searches those folders in order and starts the first match. That explains two common problems: "not recognized" means that no folder in the list has the command, and "wrong version" means that another folder came first.

</details>

## Quick reference

| To do this | Type in a Windows terminal |
|---|---|
| Install Python 3.15 | `py install 3.15` |
| See installed versions | `py list` |
| See the default version | `py --version` |
| Start Python | `py` |
| Leave Python | `quit()` |
| Start one version | `py -V:3.15` |

`>` is Windows waiting. `>>>` is Python waiting.

## Sources

- [Using Python on Windows](https://docs.python.org/3/using/windows.html), Python 3.15 documentation, for the install manager, its commands and its troubleshooting advice. Checked 2026-12-29.
- [Python downloads](https://www.python.org/downloads/), for the current version and the download button. Checked 2026-12-29.
