# Solutions: Your first line of Python, before installing anything

## Warm-up

| Line | Shows | Why |
|---|---|---|
| `print("12 + 3")` | `12 + 3` | Quotes, so it is copied |
| `print(12 + 3)` | `15` | No quotes, so it is calculated |
| `print("Gate", 12 + 3)` | `Gate 15` | Text, then a calculated number |
| `print(Gate)` | An error | Without quotes, `Gate` is a name Python does not know |

The error's last line is `NameError: name 'Gate' is not defined`.

## Main exercise

Take each output line and split it into two parts: what is always the same, and what must be worked out. "Minutes until departure:" never changes, so it is text. The 23 comes from 50 minus 27, so it is a calculation.

```python
print("COACH TO LAKESIDE")
print("Minutes until departure:", 50 - 27)
print("Seats left:", 52 - 39)
print("Have a good trip")
```
```output
COACH TO LAKESIDE
Minutes until departure: 23
Seats left: 13
Have a good trip
```

If your numbers are negative, you subtracted the wrong way around. That is a logic error: Python ran perfectly and gave the wrong answer.

## Stretch

1. It shows `Seats left: 52 - 39`.
2. The quotes make `52 - 39` a piece of text, so Python copies it and does not calculate it.
3. Give `print` both versions:

```python
print("52 - 39 =", 52 - 39)
```
```output
52 - 39 = 13
```

## Other valid approaches

You could type `52 - 39` at the prompt, read 13 and then type `print("Seats left: 13")`. The board looks the same today. The drawback appears tomorrow: when 41 seats are taken, you have to do the subtraction again yourself, and you might forget. Let the program do the calculating.
