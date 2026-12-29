# Practice: Statements, comments and indentation

## Warm-up

Do not run this yet. Read only its shape.

```python
# Greenhouse morning check
temperature = 12  # degrees Celsius

print("Greenhouse 4")
if temperature < 15:
    # Seedlings are damaged below 15
    print("Turn on heater #2")
    print("Check again in an hour")
print("Water the tomatoes")
```

1. How many comments are there?
2. Which lines belong to the `if`?
3. How many lines will be printed? And if `temperature` were 20?

## Main exercise

`starter.py` holds a notice for a museum entrance. It runs, but it does not do what the museum asked for:

> Always show the museum's name, the closing time and the thank-you line. Only when there are more than 100 visitors, also show that the gallery is full and where to wait.

The starter uses 80 visitors, so the correct output is:

```text
Riverside Museum
Open until 17:00
Thank you for visiting
```

With 130 visitors, the correct output is:

```text
Riverside Museum
Open until 17:00
The gallery is full
Please wait at the desk
Thank you for visiting
```

Rules:

- **Before running it**, write down which two lines are wrong and why.
- Do not retype any message, and do not write a new `if`. You only need to change what is at the start of two lines.
- Add one comment that tells a future reader something the code does not already say.
- Test both numbers of visitors, then set the number back to 80.

## Stretch

A block can contain another header with its own block, set in by four more spaces. Work out the output for each row of the table by reading. Then run the program three times to check.

```python
rain = 5
wind = 30

print("Balloon flights")
if wind > 20:
    print("Flights delayed")
    if rain > 10:
        print("Field closed")
    print("Call before you travel")
print("Office open all day")
```

| `rain` | `wind` | Output |
|---|---|---|
| 5 | 30 | ? |
| 15 | 30 | ? |
| 15 | 10 | ? |

The third row is the interesting one. Why does heavy rain not close the field?

## Hints

<details><summary>Hint 1: the warm-up</summary>

A `#` inside quotation marks does not start a comment.

</details>

<details><summary>Hint 2: the main exercise</summary>

Compare the messages you see with the messages the museum wants. One statement never runs because Python thinks it is a note. The other is owned by a header that should not own it.

</details>

<details><summary>Hint 3: the stretch</summary>

To reach the line that prints "Field closed", Python has to pass two questions. Which one comes first?

</details>
