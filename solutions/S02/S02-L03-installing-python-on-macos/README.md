# Solutions: Installing Python on macOS

## Warm-up

1. macOS. It starts a program, so the terminal must receive it.
2. Python. `print` is a Python instruction.
3. macOS.
4. Python. It tells Python to stop.

## Main exercise

**Part 1.** Your card should look like this:

```text
MY SETUP CARD
Command that starts Python: python3
New enough for this course: True
```

If the last answer is `False`, another copy started. Leave with `quit()` and start yours with `python3.15`.

**Part 2.** In every case, look at the prompt, then read the message.

- **Marta** has done nothing wrong except leave out a character. On macOS the command is `python3`. She should try `python3 --version`.
- **Tunde** is getting Apple's copy: the path is `/usr/bin/python3`. His installation may be fine, but this window was open before it happened. He should open a new terminal window and check again. If Apple's copy still answers, `python3.15 --version` tests his own copy directly. He should *not* delete the one in `/usr/bin`.
- **Hana** is already inside Python, as the `>>>` shows, and typed a terminal command there. She should type `quit()` and then run the command.

## Stretch

The first line shows `False` and the second shows `True`.

A version number is not a decimal. The dot separates two whole numbers: the release series, 3, and the release within it, 9 or 14. Release 14 came after release 9, so 3.14 is newer. `(3, 9)` keeps the two numbers apart, and Python compares them one after the other, so the first line is right. `3.9` is an ordinary decimal, and as decimals 3.9 is bigger than 3.14. Tunde needs to know this: 3.9 is too old for the course.

## Other valid approaches

Always typing `python3.15` avoids every question about which copy comes first. The cost is that you type more, and that you must change your habit when you move to the next version. Checking with `which python3` once, after installing, is usually enough.
