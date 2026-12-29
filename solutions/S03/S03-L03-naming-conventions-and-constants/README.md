# Solutions: Naming conventions and constants

## Warm-up

1. **Python rejects it.** The hyphen is read as a minus sign. Use `room_number`.
2. **Only people object.** It runs, but PEP 8 recommends `room_number`.
3. **Python rejects it.** A name cannot start with a digit. Use `floor_4_rooms`.
4. **Python rejects it.** `import` is a keyword. Name the thing itself, for example `imported_goods`.
5. **Only people object.** It says neither what nor in which unit. Use `freezer_temperature_c`.
6. **Fine.**

## Main exercise

Take the baker's sentence apart. The box size and the price are rules of the business, so they are constants. The number of boxes and the samples are facts about this morning, so they are ordinary variables.

```python
ROLLS_PER_BOX = 12
PRICE_PER_ROLL = 2

boxes_filled = 14
rolls_given_away = 9

rolls_baked = boxes_filled * ROLLS_PER_BOX
rolls_sold = rolls_baked - rolls_given_away
print(rolls_sold)
print(rolls_sold * PRICE_PER_ROLL)
```
```output
159
318
```

With `ROLLS_PER_BOX = 10`, the output becomes `131` and `262`, and no other line changes.

It is reasonable to argue that the price is not constant, because it may rise next year. "Constant" means fixed *during one run of the program*, not fixed forever.

## Stretch

`total_with_delivery` is lying: its right side never adds `DELIVERY_FEE`. The customer is asked for 24 when the shop expects 30. A second clue is that `DELIVERY_FEE` is created and never used.

- **Change only the name:** call it `goods_total`. The program is honest, but it does not charge for delivery.
- **Change only the calculation:** `total_with_delivery = flour_price + yeast_price + DELIVERY_FEE`.

Which repair is right? The code cannot tell you. Someone has to ask whether delivery should be charged. A misleading name often hides a question that nobody asked.

## Other valid approaches

Your names may differ. `rolls_sold` and `sold_rolls` are equally clear. You could also name the final result, `income = rolls_sold * PRICE_PER_ROLL`, and print that. The extra line costs little and gives the last number a meaning.
