# Assessment: repair a broken receipt program

A plant shop wrote a program that prints a receipt. It has **five planted bugs**. Your task is to find them, repair them and explain them.

**Time:** about 40 minutes. **Pass mark:** 70 points out of 100. You may use your notes and the lessons.

## What the program should do

It asks three questions, in this order:

1. `Customer: `
2. `Number of plants: `
3. `Price per plant: `

Then it prints an empty line and the receipt. The rules are:

- The **subtotal** is the number of plants times the price.
- Every customer gets a **discount** of 10 percent of the subtotal.
- **Delivery** costs 4.50 and is added after the discount.
- The **total** is the subtotal, minus the discount, plus delivery.
- All four amounts are shown with exactly two decimals.

A correct run looks like this:

```text
Customer: Noor
Number of plants: 3
Price per plant: 12.50

Receipt for Noor
Subtotal: 37.50
Discount: 3.75
Delivery: 4.50
Total: 38.25
```

## Your task

1. Copy `broken.py` to a new file named `solution.py`, and work on the copy. Keep the original so that you can compare.
2. Work out the example above by hand, so that you know why the total is 38.25.
3. Find and repair the five bugs. There is one of each kind:
   - a grammar problem (`SyntaxError`)
   - a wrong name (`NameError`)
   - a missing or wrong type conversion
   - a wrong formula, which gives **no error message**
   - a formatting problem, which gives **no error message**
4. Fix one bug at a time and run the program after each repair.
5. Keep a bug log. For each bug, write its kind, the line where you noticed it, the line you changed, and the cause in one sentence. You can write the log as comments at the end of your file.

Repair the program; do not rewrite it. The questions, their order and the words on the receipt must stay the same.

## Check your work

Run your program with these answers and compare every line:

| Customer | Plants | Price | Subtotal | Discount | Delivery | Total |
|---|---:|---:|---:|---:|---:|---:|
| Noor | 3 | 12.50 | 37.50 | 3.75 | 4.50 | 38.25 |
| Tomas | 1 | 20 | 20.00 | 2.00 | 4.50 | 22.50 |
| Yuki | 0 | 8 | 0.00 | 0.00 | 4.50 | 4.50 |

The solution folder also has a file of automatic tests, `test_solution.py`. You do not need to understand it yet. To use it, put a copy beside your `solution.py` and run `python -m pytest` in that folder, if pytest is installed.

When you have finished, compare your log with the solution and give yourself points with the rubric there.

## Hints

<details><summary>Hint 1: I repaired the grammar and now there is another error</summary>

That is progress. The grammar problem hid all the others.

</details>

<details><summary>Hint 2: the program runs, but I have found only three bugs</summary>

The last two are silent. Compare each printed line with your own calculation, from the top down. The first line that differs is the place to begin.

</details>
