# S02-L03 · Installing Python on macOS

| | |
|---|---|
| Length | 6 minutes (about 600 spoken words) |
| Type | live-coding |
| Prerequisites | S02-L01 Your first line of Python, before installing anything |

## Learning objectives

- Install and verify Python on macOS without touching the system copy

## Slides and narration

### Installing Python on macOS

:::slide
**Windows?** Go to S02-L02

**Linux?** Go to S02-L04

You need only one of the three
:::

This lesson's for Mac users. If you're on Windows, go back one, and on Linux, go forward one.

Your Mac might already have a Python on it. So why install another? Because that one isn't yours. It belongs to Apple, it's usually a few years old, and other software may be relying on it. We're going to leave it completely alone, and give you your own.

### Two Pythons, side by side

:::slide
![](V1)
:::

Say you're renting an apartment, and there's a toolbox in the hall that belongs to the building. You wouldn't throw out the old screwdriver, because the caretaker needs it. You'd buy your own.

That's what we're doing. Apple's copy stays in its own folder, and yours goes somewhere else. There's one wrinkle. They both answer to the name python three. So today you'll install Python, and you'll also learn to check which one picked up the phone.

### Run the installer

:::slide
1. **python.org/downloads**
2. Open the `.pkg` file
3. Keep the standard choices, then *Install*
:::

Go to python dot org, slash downloads, and check that you typed the address correctly. Choose the macOS download for Python three point fifteen. Then open the file and move through the screens. You don't need to change any of the options.

It'll ask for an administrator's password. That's expected, because Python will be available to everyone who uses this Mac.

### Don't skip the certificates

:::slide
*Applications* → *Python 3.15*

Double-click **Install Certificates.command**

Wait for `update complete`
:::

Now a step that lots of people miss. In your Applications folder there's a new folder for Python. Open it, and double-click Install Certificates.

Why? Certificates are how Python checks that a website really is who it says it is. If you skip this, nothing goes wrong today. It goes wrong in a few months, when your program first tries to talk to a secure site, and by then you'll have forgotten all about it. So do it now.

### Ask which one answers

:::slide
![](V2)
:::

Open Terminal. You can find it with Spotlight. If a terminal was already open, open a new window, because the old one won't know about the change.

Type: python three, dash dash version. You're hoping for three point fifteen, and then some other number. Then type: which python three. That asks where this program lives. If the answer mentions Library Frameworks, or user local bin, it's yours. If it says slash user slash bin, that's Apple's copy answering.

### Let Python answer

:::slide
```python
import sys

print("Python 3 is working:", sys.version_info.major == 3)
print("Version is 3.14 or newer:", sys.version_info >= (3, 14))
```
:::

Now type python three on its own. There are your three arrows, the same as in the browser, only this time it's your own machine doing the work.

Type these lines. You don't need to understand them yet. We're asking Python two questions about itself. What are you hoping for?

True, and true. That's your proof. To leave, type quit with round brackets, and you're back at the percent sign.

### The message everyone sees

:::slide
```text
zsh: command not found: python
```

On a Mac, add the **3**
:::

Here's the mistake nearly everybody makes, so make it on purpose. Type python, without the three.

Command not found. It looks as if the whole installation failed! But read it again. It's telling you one small thing: there's no command with that exact name. On a Mac, the name is python three. That's all that was wrong.

And if a tutorial tells you to type py? That's the Windows spelling. You use python three.

### Your turn

:::slide
- `python3 --version`
- `which python3`
- two answers of `True`
:::

In the practice, you'll fill in a setup card, and help a few other Mac owners who are stuck. Each of them has everything they need on the screen already. You only have to read it carefully.

Then jump to lesson five. Skip the Linux one. We'll take that terminal window and learn how to move around in it.

## Production notes

Say "/usr" as "slash user". Use a clean macOS account with a fictional user name. The installer screens change between releases, so film them again when the version changes.
