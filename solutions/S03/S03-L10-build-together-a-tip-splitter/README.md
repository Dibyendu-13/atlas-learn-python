# Solutions: Build together: a tip splitter

## Warm-up

1. Each share is 33.33, so 99.99 is collected. One cent is missing.
2. Each share is 6.67, because 6.666… rounds up. 20.01 is collected, which is one cent too *much*. Rounding to the nearest cent can miss in both directions.
3. The tip is 10.00 and the total 90.00. One person pays the whole total, so nothing is divided and nothing is lost.

## Main exercise

Plan the new part in words first: all the others pay the normal share, and the last person pays the total minus what the others have paid. The number of others is `people - 1`.

```python
bill = float(input("Bill total: "))
tip_percent = float(input("Tip in percent: "))
people = int(input("Number of people: "))

# Amounts that are really paid are rounded to whole cents.
# The last person pays the rest, so the group always collects the exact total.
tip = round(bill * tip_percent / 100, 2)
total = bill + tip
share = round(total / people, 2)
last_share = total - share * (people - 1)

print()
print(f"Tip: {tip:.2f}")
print(f"Total: {total:.2f}")
print(f"Each person: {share:.2f}")
print(f"Last person: {last_share:.2f}")
```
```input
84.60
15
4
```
```output
Bill total: Tip in percent: Number of people: 
Tip: 12.69
Total: 97.29
Each person: 24.32
Last person: 24.33
```

Check: 3 × 24.32 is 72.96, and 72.96 + 24.33 is 97.29. It matches.

The parentheses in `(people - 1)` matter. Without them, Python would multiply first and then subtract 1, so the last person's bill would be wrong by a large amount.

With one person, "Each person" and "Last person" are the same. The wording is odd, but the amount is right. Choosing different words for one person needs a decision, which comes in Section 5.

## Stretch

```python
total = 97.29
people = 4
each = int(total / people) + 1
extra = each * people - total
print(f"Each person: {each}")
print(f"Extra tip: {extra:.2f}")
```
```output
Each person: 25
Extra tip: 2.71
```

For a total of 100.00 and 4 people, this gives 26 each and an extra of 4.00, although 25 each was enough. The `+ 1` is right only when something was cut off. To repair it, you would need to say "*if* there is a remainder, add 1", and `if` is coming soon.

## Other valid approaches

The first person could pay the difference instead of the last, which gives the same amounts. In a large group, one person may pay several cents more or less than the others. A fairer rule gives one extra cent each to some of the people, but that needs repetition.
