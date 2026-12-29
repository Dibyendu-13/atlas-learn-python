# Solutions: Installing Python on Windows

## Warm-up

1. Windows. `py --version` starts a program, so the terminal must receive it.
2. Python. `print` is a Python instruction.
3. Windows.
4. Python. It tells Python to stop.

## Main exercise

**Part 1.** Your card should look like this:

```text
MY SETUP CARD
Command that starts Python: py
New enough for this course: True
```

If the last answer is `False`, an older Python started. Leave with `quit()`, run `py list` and check whether 3.15 is there. If it is, use `py -V:3.15`.

**Part 2.** In every case, look at the prompt, then read the message.

- **Marta** typed Python code at the Windows prompt. Windows has its own old command called `print`, for paper printers, so the message talks about a device. She should type `py` first, then the same line at `>>>`.
- **Tunde** has an old launcher that answers to `py` before the install manager does. The path gives it away: `Python39` is an old version. He should uninstall **Python launcher** in Installed apps, open a new terminal and try again.
- **Hana** is already inside Python, as the `>>>` shows, and typed a Windows command there. She should type `quit()` and then run `py --version`.

## Stretch

The first line shows `False` and the second shows `True`.

A version number is not a decimal. The dot separates two whole numbers: the release series, 3, and the release within it, 9 or 14. Release 14 came after release 9, so 3.14 is newer. `(3, 9)` keeps the two numbers apart, and Python compares them one after the other, so the first line is right. `3.9` is an ordinary decimal, and as decimals 3.9 is bigger than 3.14. The rule matters: people have installed the wrong version because of it.

## Other valid approaches

Running `py -V:3.15` is another way to pass the version check when an older Python is the default. It is quick and changes nothing. The cost is that you must remember to type it each time, so removing an old version you no longer need is usually better.
