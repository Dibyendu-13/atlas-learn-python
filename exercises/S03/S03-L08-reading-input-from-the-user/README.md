# Practice: Reading input from the user

## Warm-up

The person types `4` each time. Predict what each program prints after the prompt. One of them stops with an error.

1. `print(input("Number? ") * 3)`
2. `print(int(input("Number? ")) * 3)`
3. `print(float(input("Number? ")) * 3)`
4. `print(input("Number? ") + 3)`

## Main exercise

Write a paint calculator. One liter of paint covers 10 square meters. Ask these three questions, in this order and with these exact prompts. Each prompt ends with one space.

1. `Wall width in meters? `
2. `Wall height in meters? `
3. `How many coats? `

Then print two lines. A complete run in the terminal looks like this:

```text
Wall width in meters? 4.2
Wall height in meters? 2.5
How many coats? 2
Area to paint: 21.0 square meters
Paint needed: 2.10 liters
```

Rules:

- A width can have decimals, but nobody paints half a coat. Choose each type to match.
- "Area to paint" counts every coat, so the same wall counts twice for two coats.
- Give the 10 a constant name in capitals at the top of the program.

## Stretch

Walls have doors and windows. Add a fourth question at the end, `Area of doors and windows in square meters? `, and leave that area out for every coat. For the wall above with 1.5 square meters of openings, the paint needed is 1.80 liters.

Then run it with an opening larger than the wall. What does the program say, and what would a sensible painter say?

## Hints

<details><summary>Hint 1: start small</summary>

Get one question working and print the answer with its type before you add the next: `print(type(width))`.

</details>

<details><summary>Hint 2: an error mentions "sequence" or "str"</summary>

One of your values is still text. Which `input()` is not inside a converter?

</details>

<details><summary>Hint 3: the stretch</summary>

Should you subtract the openings before or after multiplying by the coats?

</details>
