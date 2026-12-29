# Solutions: Installing Python on Linux

## Warm-up

1. Linux. It starts a program, so the terminal must receive it.
2. Python. `print` is a Python instruction.
3. Linux.
4. Python. It tells Python to stop.

## Main exercise

**Part 1.** Your card should look like this. The command is `python3.15` instead if you added a second Python.

```text
MY SETUP CARD
Command that starts Python: python3
New enough for this course: True
```

If the last answer is `False`, you started the system's older Python. Leave with `quit()` and start yours by its full name.

**Part 2.** In every case, read the evidence before acting.

- **Marta** used a name her distribution does not provide. She should try `python3 --version`.
- **Tunde** has probably installed it correctly, but this terminal was open before the installation, so it does not know the new folder. He should open a new terminal and try again. If it is still not found, `uv python update-shell` adds the folder, followed by another new terminal. The `3.12.3` is not a problem: it is the system's copy, and it should stay.
- **Hana** is about to remove the Python that her system depends on. She must answer `n`. Then she should add a second Python beside it.

## Stretch

The first line shows `False` and the second shows `True`.

A version number is not a decimal. The dot separates two whole numbers: the release series, 3, and the release within it, 9 or 14. Release 14 came after release 9, so 3.14 is newer. `(3, 9)` keeps the two numbers apart, and Python compares them one after the other, so the first line is right. `3.9` is an ordinary decimal, and as decimals 3.9 is bigger than 3.14.

## Other valid approaches

You can also build Python from its source code. The official documentation describes this and recommends `make altinstall`, which avoids overwriting `python3`. It gives you full control, but it takes longer, needs extra development packages, and leaves updates to you. For learning, a ready-made package is the better trade.
