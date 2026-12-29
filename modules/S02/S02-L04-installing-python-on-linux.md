# Installing Python on Linux

## In one minute

**This lesson is for Linux. If you use Windows, do S02-L02 instead; on a Mac, do S02-L03. You need only one of the three.**

Linux almost always has Python already, and the system itself uses it. So check before you install anything: `python3 --version`. If it says 3.14 or newer, you are finished. If it is older, add a second Python *beside* the system's, never in place of it, and start it by its full name, `python3.15`.

## The problem

Your Linux computer says `Python 3.12.3`, and this course needs 3.14 or newer. A forum answer suggests removing the old Python and installing the new one.

Please do not. On many distributions, parts of the desktop, the software updater and the package tools are Python programs. People who removed the system's Python have lost their graphical desktop with one command.

You need a newer Python that the system never notices.

## The idea

Give the two Pythons two names.

![Check the version first, and install a second copy only if you need it](../../diagrams/S02/S02-L04-V1.svg)

- `python3` is the **system's** Python. The distribution chooses its version, and other programs count on it.
- `python3.15` is **yours**. It has its own files and its own name, so the two never meet.

Think of a bakery that supplies half the town. You want to try a new recipe, so you set up a second oven. You do not rebuild the one that is baking tomorrow's bread. The comparison is weak on cost: a second oven is expensive, while a second Python takes only some disk space.

### What is a terminal?

A **terminal** is a window where you type commands to your computer. Most desktops list it in the applications menu as *Terminal* or *Konsole*. You need a few commands today, and lesson S02-L05 teaches it properly. The prompt usually ends in `$`:

```text
ivan@laptop:~$
```

A `$` means Linux is listening. Three arrows, `>>>`, mean Python is listening. Do not type the `$`.

## See it work

### Step 1: check what you have

```text
python3 --version
```

- **3.14 or newer:** go straight to Step 3. Ubuntu 26.04, for example, comes with 3.14.
- **Older, or not found:** continue with Step 2. Ubuntu 24.04, for example, comes with 3.12.

### Step 2: add a second Python, only if you need it

There are two good ways. Choose one.

**A. Your distribution's own package.** This is the best choice when it is offered, because the system keeps it updated. On Fedora:

```text
sudo dnf install python3.15
```

On Ubuntu, `sudo apt install python3.15` works on releases that offer that package, such as 26.10. `sudo` runs one command with administrator rights and asks for your password. If the package is not found, use B.

**B. The uv tool.** uv installs Python inside your home folder, needs no administrator rights and works on most distributions. The first command downloads and runs an installation script, so it is good practice to read a script like this before you run it:

```text
curl -LsSf https://astral.sh/uv/install.sh | less
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Press `q` to leave the first one. When the second has finished, open a **new** terminal and type:

```text
uv python install 3.15
```

![Checking, installing and checking again on Linux](../../diagrams/S02/S02-L04-V2.svg)

### Step 3: check it

```text
python3.15 --version
```

It should print a line beginning with `Python 3.15`. The last number changes with each bug-fix release and does not matter. Now run `python3 --version` again: the system's Python still gives its old answer. That is what success looks like.

From here on, **your command** means `python3` if the system's version was new enough, and `python3.15` if you added one.

### Step 4: let Python speak for itself

Type your command on its own and press Enter. The `>>>` prompt from the browser appears, now on your own machine. Type these lines, one at a time:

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
print("Ovens in use:", 1 + 1)
print("Bread still baking")
```
```output
Ovens in use: 2
Bread still baking
```

Type `quit()` and press Enter to leave Python.

### `python3`, `python` or `py`?

| Command | On Linux it means |
|---|---|
| `python3` | The system's Python 3. Use it if it is 3.14 or newer. |
| `python3.15` | Exactly version 3.15, if you installed it |
| `python` | Depends on the distribution: Python 3, Python 2 or nothing. It is reliable inside a virtual environment, which you meet in S14. |
| `py` | A Windows command. When a lesson shows `py`, type your command. |

## Try it interactively

1. **Predict** what `python --version` does on your computer: a version, or an error?
2. **Run** it. Compare with the table above.
3. **Observe** where each command lives: `which python3`, and `which python3.15` if you installed it. Different folders mean separate copies.
4. **Explain** in one sentence why the system will not notice your new one.

## Common mistakes

**`python: command not found`.** Many distributions provide only `python3`. Nothing is wrong. Add the 3.

**`python3.15: command not found` right after using uv.** The terminal was open before the installation. Open a new one. If that does not help, run `uv python update-shell` and open another new one.

**Removing or replacing the system's Python.** Commands such as `sudo apt remove python3` can remove large parts of your desktop with it. If a command offers to remove a long list of packages, answer no.

**Pointing `python3` at the new version.** Some guides change what `python3` means for the whole system. The system's tools then run on a Python they were not tested with. Use the longer name instead.

**Python code typed at the `$` prompt.** `print("Hello")` gives a shell error, because Python was not running. Type your command first and wait for `>>>`.

## In industry

Servers show why this matters. A web service may need Python 3.15 on a machine whose operating system stays on 3.12 for years, for stability. Teams put the newer Python beside the old one, or place the service in its own container, which you will do in Phase 7. In both cases the rule is today's rule: the operating system's Python belongs to the operating system.

## Interview questions

<details><summary>A server has Python 3.12, and your application needs 3.15. What do you do?</summary>

Install 3.15 alongside it, or run the application in a container, and start the application with that exact interpreter. Leave the system's version unchanged, because system tools depend on it. The interviewer is listening for isolation, and for the reason behind it. Mention checking that the application really needs 3.15: sometimes the requirement is only a habit.

</details>

<details><summary>What is the risk in <code>curl ... | sh</code>, and when is it acceptable?</summary>

It runs downloaded instructions immediately, with your permissions, before you have seen them. Reduce the risk by using only the project's official address over HTTPS, reading the script first, avoiding `sudo`, and preferring a package from your distribution when a suitable one exists. Many reputable projects offer this method, so the useful answer is about judgment, not a flat yes or no.

</details>

## Quick reference

| To do this | Type in a terminal |
|---|---|
| Check the system's version | `python3 --version` |
| Add 3.15 on Fedora | `sudo dnf install python3.15` |
| Add 3.15 with uv | `uv python install 3.15` |
| Start your copy | `python3.15` |
| Find where a command lives | `which python3.15` |
| Leave Python | `quit()` |

- Is `python3` 3.14 or newer? Then install nothing.
- Add beside the system's Python. Never remove or replace it.

## Sources

- [Using Python on Unix platforms](https://docs.python.org/3/using/unix.html), Python 3.15 documentation. Checked 2026-12-29.
- [Ubuntu: available Python versions](https://ubuntu.com/developers/docs/reference/availability/python.md), for the version in each release. Checked 2026-12-29.
- [Fedora Developer Portal: multiple Python versions](https://developer.fedoraproject.org/tech/languages/python/multiple-pythons.html), for the form of the `dnf` command. Checked 2026-12-29.
- [uv: installation](https://docs.astral.sh/uv/getting-started/installation/) and [installing Python with uv](https://docs.astral.sh/uv/guides/install-python/). Checked 2026-12-29.
- [PEP 394](https://peps.python.org/pep-0394/), for what `python` and `python3` mean on Unix-like systems. Checked 2026-12-29.
