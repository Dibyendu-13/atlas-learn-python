# Practice: Installing Python on macOS

## Warm-up

For each line, say who should receive it: **macOS** (`%`) or **Python** (`>>>`).

1. `python3 --version`
2. `print(7 * 6)`
3. `which python3`
4. `quit()`

## Main exercise

**Part 1: your setup card.** Start Python with `python3` and type the lines from `starter.py`, replacing `???` with the command you use. The last answer must be `True`.

**Part 2: detective work.** Each learner below is stuck. Name the most likely cause and the next thing to do.

**Marta**

```text
marta@Mac ~ % python
zsh: command not found: python
```

**Tunde** installed Python 3.15 ten minutes ago, in another window.

```text
tunde@Mac ~ % python3 --version
Python 3.9.6
tunde@Mac ~ % which python3
/usr/bin/python3
```

**Hana**

```text
>>> python3 --version
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
    python3 --version
    ^^^^^^^
NameError: name 'python3' is not defined
```

## Stretch

Someone claims: "3.9 is newer than 3.14, because 3.9 is the bigger number." Type the two comparisons and explain the results.

```python
print((3, 9) > (3, 14))
print(3.9 > 3.14)
```

In Python, `>` between two values asks "is the left one greater?" and answers `True` or `False`. Which of the two lines treats the version correctly, and why?

## Hints

<details><summary>Hint 1: the detectives</summary>

Look at the prompt first. Who was listening? For Tunde, look at the path. Whose copy is that?

</details>

<details><summary>Hint 2: the stretch</summary>

Is the 14 in 3.14 "fourteen" or "one tenth and four hundredths"? Think of chapter 3, section 9 and chapter 3, section 14.

</details>
