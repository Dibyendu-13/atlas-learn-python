# Installing Python on macOS

## In one minute

**This lesson is for macOS. If you use Windows, do S02-L02 instead; on Linux, do S02-L04. You need only one of the three.**

A Mac may already have a Python that belongs to Apple. Leave it alone. Install your own copy with the official installer from python.org, run the certificate step at the end, and use the command `python3`. Check the result with `python3 --version`, and with two lines of Python that should both answer `True`.

## The problem

You open a terminal on your Mac, type `python`, and read this:

```text
zsh: command not found: python
```

So you try `python3`. Now there are two possibilities. Your Mac may offer to install some developer tools, or you may get a Python that is several years old. In the second case everything *seems* fine, until a lesson uses something your version has never heard of.

You need a current Python that belongs to you, and a way to tell which one is answering.

## The idea

Two separate Pythons can live on one Mac.

![Apple's Python and your own Python, side by side](../../diagrams/S02/S02-L03-V1.svg)

- **Apple's copy** is at `/usr/bin/python3`. It comes with Apple's developer tools, it is older, and Apple's software or other programs may depend on it. The Python documentation says never to modify or delete it.
- **Your copy** comes from python.org. You choose the version, and you can update it or remove it without affecting macOS.

Imagine a rented apartment with a toolbox that belongs to the building. You could borrow the screwdriver, but you would not repaint it or throw it away, because the caretaker needs it. You buy your own. The comparison breaks in one way: both of these tools answer to the same name, `python3`, so you need to check which one you picked up.

### What is a terminal?

A **terminal** is a window where you type commands to your computer instead of clicking. You need a few today, and lesson S02-L05 teaches it properly.

Click the Spotlight icon in the menu bar, type `Terminal` and open it. You see a line ending in `%`, similar to:

```text
noor@Noors-Mac ~ %
```

A `%` means macOS is listening. Three arrows, `>>>`, mean Python is listening.

## See it work

The course works with Python 3.14 or newer. The current stable version is 3.15.

### Step 1: run the installer

Go to [python.org/downloads](https://www.python.org/downloads/) and choose the macOS download for Python 3.15. You receive a file ending in `.pkg`. Double-click it and continue through the screens: some information, the license, then **Install**. Keep the standard choices. macOS asks for the password of an administrator account, because Python becomes available to everybody who uses the Mac.

### Step 2: install the certificates

When the installer finishes, open **Applications**, then the folder **Python 3.15**, and double-click **Install Certificates.command**. A terminal window opens, works for a moment and ends with `update complete`.

Do not skip this. Certificates let Python confirm that a website is who it claims to be. Without them, everything works for weeks, and then the first program that contacts a secure website fails with a confusing message.

### Step 3: check it

Open a **new** terminal window and type:

```text
python3 --version
which python3
```

![Checking which Python answers on a Mac](../../diagrams/S02/S02-L03-V2.svg)

The first line should begin with `Python 3.15`. The last number changes with each bug-fix release and does not matter. The second command, `which`, shows *where* the answering program lives. A path containing `/Library/Frameworks/Python.framework` or `/usr/local/bin` is yours. `/usr/bin/python3` is Apple's.

### Step 4: let Python speak for itself

Type `python3` and press Enter. The `>>>` prompt from the browser appears, now running on your own Mac. Type these lines, one at a time:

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

Now something of your own:

```python
print("Two Pythons, one Mac")
print("Mine is number", 3 - 1)
```
```output
Two Pythons, one Mac
Mine is number 2
```

Type `quit()` and press Enter to leave Python.

### `python3`, `python` or `py`?

| Command | On a Mac it means |
|---|---|
| `python3` | Start the Python 3 found first. **Use this one.** |
| `python3.15` | Start exactly version 3.15, even if another version comes first |
| `python` | Usually not found. It does work inside a virtual environment, which you meet in S14. |
| `py` | A Windows command. When a lesson shows `py`, type `python3`. |

## Try it interactively

1. **Predict:** will `python3.15 --version` and `python3 --version` give the same answer on your Mac?
2. **Run** both and compare.
3. **Observe** Apple's copy without changing it: type `/usr/bin/python3 --version`. You may see an older version, or an offer to install developer tools. You can decline the offer.
4. **Explain** to yourself why typing the full path reached a different Python.

## Common mistakes

**`zsh: command not found: python`.** Nothing is broken. On macOS the command is `python3`. Add the 3.

**`python3 --version` still shows an old version.** The terminal was open before you installed. Open a new window. If the old version is still there, `which python3` tells you which copy is answering, and `python3.15` reaches yours directly.

**Python code typed at the `%` prompt.** zsh, the program that reads your commands on a Mac, tries to understand `print("Hello")` as a command of its own and fails. Type `python3` first and wait for `>>>`.

**Deleting Apple's Python to tidy up.** Do not. Other software may rely on it. Two copies side by side are normal.

**Following an old tutorial that replaces the system copy.** Close the page. No step in this course ever changes anything inside `/usr/bin`.

## In industry

A designer's build tool stops working the morning after a macOS update. The cause: it was using Apple's Python, and the update changed it. Teams avoid this by keeping their own Python, separate from the operating system's, and by writing down which version each project needs. You have now set up your Mac the same way. Some teams use the Homebrew package manager to install Python instead. It works too, but choose one method, because mixing them adds a third copy to keep track of.

## Interview questions

<details><summary>Why should you not use or modify the Python that comes with the operating system?</summary>

It exists for the operating system and its tools. It may be old, it can change with a system update, and changing its version or its packages can break software you did not know depended on it. Installing your own copy separates your needs from the system's. A good answer mentions the risk in both directions: you can break the system, and a system update can break you.

</details>

<details><summary>Two copies of Python are installed. How do you find out which one runs when you type <code>python3</code>?</summary>

Use `which python3` for its location and `python3 --version` for its version. The terminal searches a list of folders called PATH, in order, and starts the first match. To avoid depending on the order, use a specific command such as `python3.15`.

</details>

## Quick reference

| To do this | Type in Terminal |
|---|---|
| Check the version | `python3 --version` |
| Find which copy answers | `which python3` |
| Start Python | `python3` |
| Start exactly 3.15 | `python3.15` |
| Leave Python | `quit()` |

- After installing, run **Install Certificates.command** once.
- `%` is macOS waiting. `>>>` is Python waiting.
- Never change or delete `/usr/bin/python3`.

## Sources

- [Using Python on macOS](https://docs.python.org/3/using/mac.html), Python 3.15 documentation, for the installer steps, the certificate step and the advice about Apple's copy. Checked 2026-12-29.
- [Python downloads](https://www.python.org/downloads/), for the current version. Checked 2026-12-29.
- [Apple: Open or quit Terminal on Mac](https://support.apple.com/guide/terminal/open-or-quit-terminal-apd5265185d-f365-44cb-8b09-71a064a42125/mac). Checked 2026-12-29.
