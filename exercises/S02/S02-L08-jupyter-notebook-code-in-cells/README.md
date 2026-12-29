# Practice: Jupyter Notebook: code in cells

## Warm-up

A notebook has three cells. These are the numbers beside them, from top to bottom:

```text
[5]
[2]
[6]
```

1. Which cell was run last?
2. Which cell was run first, among the runs you can still see?
3. How many runs have left no visible number?

## Main exercise

A lamp shop's notebook looks like this. Read the numbers carefully.

```text
[1]:  price = 40

[4]:  price = price + 5

[2]:  price = price * 2

[3]:  print("Price:", price)

      Price: 80
```

The author wants the notebook to show the price of two lamps, which is 80. The delivery charge of 5 was added later, for another purpose.

1. Write down what the kernel did, one run per line, in the order of the numbers. Beside each run, write the value of `price` afterwards.
2. What is `price` in memory now? The page does not show it.
3. Predict what appears after **Restart Kernel and Run All Cells**. Work it out on paper first.
4. The file `starter.py` has the four cells in *page* order. Run it to check your answer to question 3.
5. Change the script so that it shows `Price: 80` when it runs from top to bottom, and still calculates the price with delivery at the end. Use a new name for that last value.

## Stretch

Aisha's notebook shows the numbers `[1]`, `[7]` and `[8]` beside her three cells: `kilograms = 10`, `kilograms = kilograms - 3`, and the `print` line. She is certain that she ran nothing except these three cells, and that she ran the first and the last only once each.

What does the last cell show? What does the answer tell you about the real roastery?

## Hints

<details><summary>Hint 1: question 1</summary>

Ignore the position on the page. Find `[1]`, then `[2]`, then `[3]`, then `[4]`.

</details>

<details><summary>Hint 2: the stretch</summary>

Runs 2 to 7 must all have been the same cell. How many runs is that?

</details>
