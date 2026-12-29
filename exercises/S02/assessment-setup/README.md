# Debugging challenge: five broken setups

Five people wrote to you for help. Each one sent what is on their screen. Nobody needs a new computer, and nobody needs to reinstall everything.

**Time:** about 40 minutes. **Pass mark:** 70% (14 of 20 points). You may use the cheat sheet for this section, but try each case before you open a lesson.

For **each** case, write four short answers:

1. **Evidence:** which words or numbers on the screen matter most?
2. **Cause:** what is wrong, in one sentence?
3. **Fix:** what exactly should the person type or choose?
4. **Proof:** what should they see when it is fixed?

Each answer is worth 1 point, so a case is worth 4.

## Case 1: Nadia's new Mac

Nadia installed Python 3.15 from python.org this morning. She opened a new terminal and followed a tutorial.

```text
nadia@MacBook ~ % python --version
zsh: command not found: python
nadia@MacBook ~ % python3 --version
Python 3.15.3
```

She writes: "The installation failed. Should I delete it and start again?"

## Case 2: Emre's missing report

Emre can see `report.py` in his file window, inside the folder `accounts`.

```text
emre@desktop:~$ pwd
/home/emre
emre@desktop:~$ ls
accounts  holiday.jpg
emre@desktop:~$ python3 report.py
python3: can't open file '/home/emre/report.py': [Errno 2] No such file or directory
```

He writes: "Python says my file doesn't exist, but I'm looking at it!"

## Case 3: Grace gets two answers

Grace has a file called `check.py`:

```python
import sys

print("Version is 3.14 or newer:", sys.version_info >= (3, 14))
```

In her terminal:

```text
grace@laptop:~/course$ python3.15 check.py
Version is 3.14 or newer: True
```

With the run button in VS Code:

```text
Version is 3.14 or newer: False
```

She writes: "Is the file damaged? I saved it twice."

## Case 4: Kofi's syntax error

Kofi uses Windows. His file `invoice.py` ran perfectly yesterday. Today he opened PowerShell and did this:

```text
PS C:\Users\Kofi\shop> py
>>> py invoice.py
  File "<stdin>", line 1
    py invoice.py
       ^^^^^^^
SyntaxError: invalid syntax
```

He writes: "There must be a mistake in `invoice.py`, but I haven't changed it."

## Case 5: Ines and the shrinking budget

Ines plans a party in a notebook. Her page looks like this:

```text
[1]:  budget = 500

[4]:  budget = budget - 120

[5]:  print("Left after the hall:", budget)

      Left after the hall: 140
```

She writes: "500 minus 120 is 380. I have checked every line, and they are all right. Is Jupyter broken?"

For the **evidence** in this case, explain exactly how many times each cell was run. Assume that Ines ran nothing except these three cells. For the **fix**, say what to do now, and also how to rewrite the cells so that it cannot happen again.

## When you have finished

Compare your answers with the solution and rubric in the course files, `solutions/S02/assessment-setup/README.md`, and give yourself points honestly. If a case scores less than 3, study the lesson named in its solution, wait a day, and try that case again.
