# Solutions: Reading your first error messages

## Warm-up

1. `TypeError`: text and a number with `+`.
2. `ValueError`: text is the right type for `int`, but "ten" cannot be read as digits.
3. `SyntaxError`: the quote is never closed.
4. `NameError`: without quotes, `Hello` is a name, and it does not exist.
5. `TypeError`: text cannot be divided.

## Main exercise

| Order | Type | Reported line | Changed line | Cause |
|---|---|---:|---:|---|
| 1 | `SyntaxError` | 1 | 1 | The quote after `Reef` is missing |
| 2 | `IndentationError` | 2 | 2 | Two spaces that do not belong there |
| 3 | `ValueError` | 4 | 3 | The text `"0.5 g"` contains a unit |
| 4 | `NameError` | 5 | 5 | `totl_food` is misspelled |
| 5 | `TypeError` | 5 | 5 | A number is joined to text with `+` |

The third one is the case where the lines differ. Line 4 tried to convert the text, but line 3 created it.

Notice the order too. The two grammar errors came first, although the `NameError` had been in the file all along. Python could not reach it yet. Also, line 5 had two problems, and Python reported them one at a time.

The repaired program:

```python
tank = "Reef"
fish = 48
food_each = "0.5"
total_food = fish * float(food_each)
print(f"Food for {tank}: {total_food} g")
```
```output
Food for Reef: 24.0 g
```

## Stretch

It prints 100.80. The division belongs only to `cakes_income`, so the program adds 100 to 40 / 50. Parentheses make the sum happen first:

```python
drinks_income = 40 * 2.50
cakes_income = 10 * 4.00
average = (drinks_income + cakes_income) / 50
print(f"Average price: {average:.2f}")
```
```output
Average price: 2.80
```

You could notice it without knowing the answer. An average must lie between the smallest and the largest value, here 2.50 and 4.00, and 100.80 does not. This is a logic error, so there is no traceback to read. A rough estimate is your best tool.

## Other valid approaches

For the `TypeError`, `str(total_food)` also works, and it is the smaller change. For the `ValueError`, writing `food_each = 0.5` without quotes is even cleaner, and then `float()` is not needed.
