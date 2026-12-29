# Practice: Variables are name tags, not boxes

## Warm-up

Write down the output before you run it. For each line, say which name moves.

```python
morning = 18
noon = morning
morning = 15
evening = noon + morning
noon = 26
print(morning, noon, evening)
```

## Main exercise

Two people want to change seats, but this attempt loses one of them:

```python
left_seat = "Bruno"
right_seat = "Hana"
left_seat = right_seat
right_seat = left_seat
print(left_seat, right_seat)
```

1. Draw the names and objects after **each** line. Mark the line after which no name refers to "Bruno".
2. Open `starter.py` and make the swap work. The output should be:

```text
Hana Bruno
```

Rules:

- Do not type `"Bruno"` or `"Hana"` a second time. Your lines must work for any two people.
- Do not change the `print` line.

Then test your lines: change the two names at the top to any others and run it again.

## Stretch

Three friends move one seat to the right, and the person at the right end walks around to the left. So `"Ada", "Ben", "Chloe"` becomes `"Chloe", "Ada", "Ben"`.

```python
seat_1 = "Ada"
seat_2 = "Ben"
seat_3 = "Chloe"
```

Do it with only **one** extra name. The order of your lines matters: before you move a name away from a person, ask whether another name still refers to that person.

## Hints

<details><summary>Hint 1: the warm-up</summary>

Work out the right side using what each name refers to at that moment, not at the end.

</details>

<details><summary>Hint 2: the main exercise</summary>

"Bruno" disappears because his only tag is moved. What if he had a second tag before that happened?

</details>

<details><summary>Hint 3: the stretch</summary>

Give the person at the end an extra tag first. That frees `seat_3`. Who moves into it? Which seat does that free?

</details>
