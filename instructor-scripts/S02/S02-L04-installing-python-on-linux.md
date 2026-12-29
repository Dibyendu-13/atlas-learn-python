# S02-L04 · Installing Python on Linux

| | |
|---|---|
| Length | 6 minutes (about 600 spoken words) |
| Type | live-coding |
| Prerequisites | S02-L01 Your first line of Python, before installing anything |

## Learning objectives

- Install and verify Python on Linux without touching the system copy

## Slides and narration

### Installing Python on Linux

:::slide
**Windows?** Go to S02-L02

**Mac?** Go to S02-L03

You need only one of the three
:::

This lesson's for Linux. If you're on Windows or a Mac, you want one of the two before this.

I've got good news, and a warning. The good news is that you probably have Python already, so this might take you thirty seconds. The warning is that your system is using that Python too. People have broken their whole desktop by trying to upgrade it. We won't be doing that.

### Check first

:::slide
```text
python3 --version
```

**3.14 or newer?** You're done

**Older?** Add a second one
:::

Open a terminal. It's in your applications menu. Then type: python three, dash dash version.

If the answer's three point fourteen or higher, you've finished installing. You really have! Ubuntu twenty-six oh four, for example, already comes with that. You can skip to the check at the end.

If it's older, you need a newer one. But notice what I said. You need another one. You don't need to replace this one.

### Two ovens

:::slide
![](V1)
:::

Imagine a bakery that supplies half the town, and you'd like to try out a new recipe. You wouldn't take apart the oven that's baking tomorrow's bread. You'd put a second oven next to it.

On Linux, parts of your desktop and your software updater can be written in Python, and they expect the version that came with the system. That's the first oven. So the new Python gets its own place and its own name: python three point fifteen. The two never meet.

### Two good ways

:::slide
**A. Your distribution's package**

```text
sudo dnf install python3.15
```

**B. The uv tool**

```text
uv python install 3.15
```
:::

How do you add it? Try your distribution first. On Fedora, it's one command with dnf. Newer Ubuntu releases offer a package as well, with apt. If it's there, use it, because the system will keep it updated for you.

If it isn't, there's a tool called uv. It puts Python inside your own home folder, so you don't need administrator rights, and it can't disturb the system. You install uv with a script from its official site. The exact commands are in the lesson.

One habit to start now. That script is something you're downloading and running, so look at it first. You won't understand all of it. But checking where it came from, and pausing before you run it, is worth practicing.

### Check again

:::slide
![](V2)
:::

Now open a new terminal, so that it notices the change, and ask both of them. Python three point fifteen says three point fifteen. And plain python three? It gives the same old answer as before.

Does that mean it failed? No, that's exactly what we wanted. The system's copy hasn't changed, and yours is sitting next to it.

### Let Python answer

:::slide
```python
import sys

print("Python 3 is working:", sys.version_info.major == 3)
print("Version is 3.14 or newer:", sys.version_info >= (3, 14))
```
:::

Start your Python by typing its name and pressing Enter. You'll see the three arrows from the browser lesson. Then type these lines. Don't worry about how they work. They ask Python two questions about itself.

We're hoping for true, and true. Got them? Then you're ready. Type quit, with round brackets, to get back to your terminal.

### Two traps

:::slide
```text
bash: python: command not found
```

Add the **3**

Never run `sudo apt remove python3`
:::

Two things to watch for. If you type python without a number, you may be told it's not found. That's normal on many systems. Add the three.

And here's the one that really hurts. If any guide tells you to remove python three, close it. Your package manager will show you a list of everything that'll go with it, and that list can include your desktop. Whenever a command offers to delete a long list of things, say no, and read it again.

### Your turn

:::slide
- Which command is **yours**?
- Two answers of `True`
- The system copy, unchanged
:::

In the practice you'll fill in a setup card with your own command, and then help three people who are stuck. Write that command down, because every later lesson says python three, and you'll know what to type.

Next, we'll take this terminal and learn to move around in it.

## Production notes

"uv" is said as two letters, "you vee". Record on a virtual machine with an older system Python, so both answers can be shown. Leave the version line on screen for three seconds.
