# Solutions: Jupyter Notebook: code in cells

## Warm-up

1. The third cell, `[6]`. The highest number is the most recent run.
2. The second cell, `[2]`.
3. Three: runs 1, 3 and 4. They were earlier runs of these cells, or runs of cells that have since been deleted.

## Main exercise

**1.** Follow the numbers, not the page:

| Run | Code | `price` afterwards |
|---|---|---:|
| `[1]` | `price = 40` | 40 |
| `[2]` | `price = price * 2` | 80 |
| `[3]` | `print("Price:", price)` | 80, and 80 is shown |
| `[4]` | `price = price + 5` | 85 |

**2.** 85. If the author ran the `print` cell again now, it would show 85, although no code had changed.

**3 and 4.** From top to bottom: 40, then 45, then 90. The page would show `Price: 90`. A colleague who opened this notebook would get a different price from its author.

**5.** Put the steps in the order in which they should happen, and give each result its own name:

```python
price = 40
pair_price = price * 2
print("Price:", pair_price)
with_delivery = pair_price + 5
```
```output
Price: 80
```

Now nothing changes its own value. As a notebook, these cells give the same answer however many times you run each one, as long as the cells above have been run.

## Stretch

Runs 2 to 7 are six runs, and all of them were the subtraction. 10 − 6 × 3 is −8, so the cell shows `Kilograms left: -8`.

A roastery cannot hold minus eight kilograms. An impossible value is a useful alarm: it proves that something is wrong, even when there is no error message. Four kilograms was more dangerous, because it looked reasonable.

## Other valid approaches

You could keep the single name `price` and only move the delivery cell to the bottom. **Restart Kernel and Run All Cells** would then show 80 every time. The weakness remains, though: running the doubling cell twice still gives 160. Separate names remove the risk altogether.
