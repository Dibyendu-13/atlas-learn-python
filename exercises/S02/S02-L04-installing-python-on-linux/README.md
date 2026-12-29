# Practice: Installing Python on Linux

## Warm-up

For each line, say who should receive it: **Linux** (`$`) or **Python** (`>>>`).

1. `python3 --version`
2. `print(7 * 6)`
3. `which python3`
4. `quit()`

## Main exercise

**Part 1: your setup card.** Start Python with your command and type the lines from `starter.py`, replacing `???` with that command. The last answer must be `True`.

**Part 2: detective work.** Each learner below is stuck. Name the most likely cause and the next thing to do.

**Marta**

```text
marta@laptop:~$ python
bash: python: command not found
```

**Tunde** installed Python 3.15 with uv a minute ago, in this same window.

```text
tunde@laptop:~$ python3.15 --version
bash: python3.15: command not found
tunde@laptop:~$ python3 --version
Python 3.12.3
```

**Hana** wants a newer Python.

```text
hana@laptop:~$ sudo apt remove python3
The following packages will be REMOVED:
  (a list of several hundred packages, including the desktop)
Do you want to continue? [Y/n]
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

Marta and Tunde both read "not found", for different reasons. When did each command come into existence? For Hana, think about who else uses that Python.

</details>

<details><summary>Hint 2: the stretch</summary>

Is the 14 in 3.14 "fourteen" or "one tenth and four hundredths"? Think of chapter 3, section 9 and chapter 3, section 14.

</details>
