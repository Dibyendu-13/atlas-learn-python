# Practice: Installing Python on Windows

## Warm-up

For each command, say who should receive it: **Windows** (`>`) or **Python** (`>>>`).

1. `py --version`
2. `print(7 * 6)`
3. `py list`
4. `quit()`

## Main exercise

**Part 1: your setup card.** Start Python with `py` and type the lines from `starter.py`, replacing `???` with the command you use. The last answer must be `True`.

**Part 2: detective work.** Each learner below is stuck. Name the most likely cause and the next thing to do. The exact wording of Windows messages can vary.

**Marta**

```text
PS C:\Users\Marta> print("Hello")
Unable to initialize device PRN
```

**Tunde**

```text
PS C:\Users\Tunde> py install 3.15
C:\Python39\python.exe: can't open file 'C:\\Users\\Tunde\\install': [Errno 2] No such file or directory
```

**Hana**

```text
>>> py --version
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
    py --version
    ^^
NameError: name 'py' is not defined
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

Look at the prompt first. Who was listening? Then ask what that listener thought the words meant.

</details>

<details><summary>Hint 2: the stretch</summary>

Is the 14 in 3.14 "fourteen" or "one tenth and four hundredths"? Think of chapter 3, section 9 and chapter 3, section 14.

</details>
