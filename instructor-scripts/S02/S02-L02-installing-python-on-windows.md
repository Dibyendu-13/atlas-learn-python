# S02-L02 · Installing Python on Windows

| | |
|---|---|
| Length | 7 minutes (about 700 spoken words) |
| Type | live-coding |
| Prerequisites | S02-L01 Your first line of Python, before installing anything |

## Learning objectives

- Install and verify Python on Windows

## Slides and narration

### Installing Python on Windows

:::slide
**Mac?** Go to S02-L03

**Linux?** Go to S02-L04

You need only one of the three
:::

This one's for Windows. If you're on a Mac, skip to the next lesson, and on Linux, skip two. You'll only need one of them.

Maybe you've tried this before. You typed "python" into a terminal, and the Microsoft Store opened. Or you followed an old tutorial and ended up with two Pythons that disagree with each other. There are several ways to install Python on Windows, and a lot of advice online describes old ones. We'll use the current official method, and we'll prove that it worked.

### Two layers

:::slide
![](V1)
:::

It helps to know there are two layers. You install a small helper called the Python install manager. Then the helper installs Python itself, in whichever version you ask for.

Think of a librarian. You don't walk into the storeroom and dig through the shelves. You ask the person at the desk, and they fetch the right edition. Our librarian answers to a very short name. It's "py". P, Y.

Why bother with a helper? Because one day you'll have a project that needs an older Python, and another that needs the newest. You'll ask the librarian for each, and they won't get in each other's way.

### Step one: the manager

:::slide
**python.org/downloads**

Choose *Download Python install manager*

Open the file, then *Install*
:::

Open your browser and go to python dot org, slash downloads. Always check that address, by the way, because plenty of other sites offer something called a Python download.

Choose the Python install manager, open the file when it arrives, and select Install. If you prefer the Microsoft Store, you'll find the same thing there, from the Python Software Foundation. Same program, different door.

### Open a terminal

:::slide
Press the Windows key, type **PowerShell**, press Enter

```text
PS C:\Users\Lina>
```
:::

Now we need a terminal. That's a window where you type commands instead of clicking. Press the Windows key, type PowerShell, and press Enter.

If you already had one open, close it and open a fresh one. A terminal that was open before the install may not know about the new command yet.

You'll see a line ending in one arrow. That's Windows, waiting for you.

### Step two: install Python

:::slide
![](V2)
:::

Type: py install three point one five. Press Enter, and give it a minute. It's downloading Python and setting it up. It might ask about adding a folder to something called PATH. That's the list of places Windows looks for commands. For this course it's optional, because we'll be using py.

When it's done, we check. Never assume an installation worked. Ask it! "py list" shows every version you've got. And "py dash dash version" tells you which one starts by default. You want three point one five, and then another number. That last number is the bug-fix release, and it doesn't matter if yours is higher than mine.

### Step three: talk to Python

:::slide
```python
import sys

print("Python 3 is working:", sys.version_info.major == 3)
print("Version is 3.14 or newer:", sys.version_info >= (3, 14))
```
:::

One more check, and it's the best one, because Python itself answers. Type "py" and press Enter. There are the three arrows you know from the browser. Only this time, it's running on your own computer.

Type these lines in. You don't have to understand them yet. We're asking Python to look at its own version and answer two questions. Before you press Enter on the last one, what are you hoping to see?

True, and True. If that's what you've got, you're finished. Type quit, with a pair of round brackets after it, to go back to Windows.

### Count the arrows

:::slide
| Prompt | Who is listening |
|---|---|
| `PS C:\Users\Lina>` | Windows |
| `>>>` | Python |
:::

Here's the habit that'll save you the most confusion. Before you type, count the arrows. One arrow means Windows is listening, so it wants Windows commands, like py list. Three arrows mean Python's listening, so it wants Python, like print.

Mix them up and you'll get an error that sounds alarming, and it only means you were talking to the wrong one.

### When it goes wrong

:::slide
```text
can't open file 'C:\\Users\\Lina\\install':
[Errno 2] No such file or directory
```

An **old launcher** is answering first
:::

Now a real problem you might meet. You type "py install", and you're told it can't open a file called install. Strange! You never mentioned a file.

What's happened is that an older program, also called py, is still on this computer. It's never heard of installing. It thinks "install" is the name of a program you want to run. So go to Installed apps in Windows settings, remove the one called Python launcher, open a new terminal, and try again.

Can you see what we did there? We didn't reinstall everything and hope. We read the message, and asked why it said that.

### Your turn

:::slide
- `py list`
- `py --version`
- two answers of `True`
:::

In the practice, you'll fill in a small setup card and play detective with a few terminals that went wrong. After that, skip ahead to lesson five, where the terminal starts to feel like home.

## Production notes

Record on a clean Windows 11 account. Blur the user name or use a fictional one. Pronounce `py` as the word "pie". Do not show exact installer dialogs that differ from the current release.
