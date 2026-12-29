# Practice: Reading your first error messages

## Warm-up

Name the error type you expect for each line. Do not run anything yet.

1. `print("Total: " + 12)`
2. `int("ten")`
3. `print("Hello)`
4. `print(Hello)`
5. `"5" / 2`

Then run each one alone and check.

## Main exercise

This program should print `Food for Reef: 24.0 g`. It has five problems, one of each type from the lesson. Copy it exactly as it is into a new file, with the two spaces at the start of line 2.

```python broken
tank = "Reef
  fish = 48
food_each = "0.5 g"
total_food = fish * float(food_each)
print("Food for " + tank + ": " + totl_food + " g")
```

Run it, read the message, fix **one** problem, and run it again until it works. `starter.py` has a table to fill in as you go. For each error, write down:

- its type
- the line Python reported
- the line you changed
- the cause, in your own words

In which case was the reported line not the line you changed?

## Stretch

This program gives no error at all. The café sold 40 drinks at 2.50 and 10 cakes at 4.00, so the average price of an item should be 2.80.

```python
drinks_income = 40 * 2.50
cakes_income = 10 * 4.00
average = drinks_income + cakes_income / 50
print(f"Average price: {average:.2f}")
```

What does it print, and what is wrong? How could you have noticed without being told the right answer?

## Hints

<details><summary>Hint 1: which errors come first?</summary>

Python reads the whole file before it runs anything, so grammar problems always appear first.

</details>

<details><summary>Hint 2: line 4 looks fine</summary>

Read the text at the very end of the message. Where in the program was that text typed?

</details>

<details><summary>Hint 3: the stretch</summary>

As in arithmetic at school, division happens before addition unless you use parentheses. Could an average be larger than every single price?

</details>
