# Practice: Build together: a tip splitter

## Warm-up

Work these out by hand for the finished program from the lesson. Then run it to check.

1. Bill 100, tip 0, people 3. What is collected?
2. Bill 20, tip 0, people 3. What is collected, and what is different this time?
3. Bill 80, tip 12.5, people 1. Why is there never a missing cent with one person?

## Main exercise

Improve the tip splitter so that the money on the table always matches the total. Everyone pays the rounded share, except the **last person, who pays the rest**.

Ask these questions, in this order. Each prompt ends with one space.

1. `Bill total: `
2. `Tip in percent: `
3. `Number of people: `

Then print an empty line and four result lines. A complete run in the terminal:

```text
Bill total: 84.60
Tip in percent: 15
Number of people: 4

Tip: 12.69
Total: 97.29
Each person: 24.32
Last person: 24.33
```

Rules:

- Round the tip and the share to whole cents, as in the lesson.
- Work in stages and run the program after each one. Begin with fixed values.
- Add a comment above the rounding that explains your rule.

Check by hand that three shares and the last person's amount make the total.

## Stretch

Some groups prefer to avoid coins completely. Each person pays a whole amount that is enough to cover the bill, and the extra becomes a larger tip. For the dinner above, each person pays 25 and the extra is 2.71.

Write it with `int()`, which cuts off decimals. Then test it with a total of exactly 100.00 and 4 people. Is the result what you want? What would you need to be able to say in Python to repair it?

## Hints

<details><summary>Hint 1: how much is left for the last person?</summary>

If there are 4 people, how many of them pay the normal share?

</details>

<details><summary>Hint 2: the last amount shows a long tail</summary>

You are subtracting floats. You need the amount for display only, so which tool is enough?

</details>

<details><summary>Hint 3: the stretch</summary>

`int(24.3225)` is 24. How do you get from there to an amount that is enough?

</details>
