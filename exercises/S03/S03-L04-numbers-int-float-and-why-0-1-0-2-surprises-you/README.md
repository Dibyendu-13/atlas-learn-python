# Practice: Numbers: int, float and why 0.1 + 0.2 surprises you

## Warm-up

Choose `int`, `float` or text for each fact, and give a reason in a few words.

1. The number of pages in a book
2. The weight of a parcel in kilograms
3. A postal code such as 04109
4. The average number of children per family
5. A bus line called 38

Then predict what each of these prints: `print(8 / 4)`, `print(6 + 1.0)`, `print(round(4.5))`.

## Main exercise

Write a rain report in `starter.py`. Three gauges stand in different parts of a park, and each one collected 0.44 mm today. The park's area is 1250000 square meters.

Your program should print exactly this:

```text
Gauges: 3
Park area: 1250000
Total, all digits: 1.32
Total for the sign: 1.3
Average for the sign: 0.4
Total if rounded too early: 1.2000000000000002
```

Rules:

- Type each fact from the text above once, with a clear name. Give the area underscores so that it can be read.
- Calculate the average from the unrounded total.
- For the last line, round the reading of each gauge to one decimal place *before* adding, on purpose.

Now change all three readings to 0.1 and run it again. The line "Total, all digits" shows something strange. Explain it in two sentences, as if to a friend who thinks that your program is broken. Then set the readings back to 0.44.

## Stretch

Predict each line, then run it. For every result that surprises you, write down whether the cause is **binary storage**, the **round-half-to-even rule**, or **neither**.

```python
print(0.5 + 0.5)
print(0.7 + 0.1)
print(round(6.5))
print(round(2.675, 2))
print(3 * 0.5)
print(round(7.5))
```

## Hints

<details><summary>Hint 1: the warm-up</summary>

Would it make sense to add two of them together? If not, it is probably a label.

</details>

<details><summary>Hint 2: the average</summary>

Divide the unrounded total by the number of gauges, then round what you get.

</details>

<details><summary>Hint 3: the stretch</summary>

Which fractions can be built exactly from halves, quarters and eighths? For those, binary storage cannot be the reason.

</details>
