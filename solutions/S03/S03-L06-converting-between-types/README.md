# Solutions: Converting between types

## Warm-up

1. `19`.
2. `19`. `int()` cuts off the decimals of a float.
3. Error: `ValueError`. The text is not written as a whole number.
4. `19.0`.
5. `'191'`. Two strings are joined.
6. `'191'`. Both numbers became text first, so this is a join as well.

## Main exercise

First choose the types. Parcels are counted, so `int` fits. Weights are measured, so both use `float`, even though the van's weight happens to have no decimals today. If you choose `int` for the van, a value of `"1480.5"` would stop the program.

Then calculate with the numbers, and convert back to text only for printing:

```python
parcels_text = "14"
parcel_kg_text = "2.9"
empty_van_kg_text = "1480"

parcels = int(parcels_text)
parcel_kg = float(parcel_kg_text)
empty_van_kg = float(empty_van_kg_text)

loaded_kg = empty_van_kg + parcels * parcel_kg

print("Loaded weight in kg: " + str(loaded_kg))
print("Full kilograms: " + str(int(loaded_kg)))
print("Nearest kilogram: " + str(round(loaded_kg)))
```
```output
Loaded weight in kg: 1520.6
Full kilograms: 1520
Nearest kilogram: 1521
```

**The bridge:** "Full kilograms: 1520" is the dangerous line. The van is over the limit by 0.6 kg, but cutting off the decimals makes it look acceptable. When a limit is involved, compare the full value, and do not shorten it first.

## Stretch

```python
parcels_text = "14.0"
parcels = int(float(parcels_text))
print(parcels)
```
```output
14
```

`float` reads both forms, and `int` then makes a whole number. With `"14.7"` the line quietly gives 14. That is bad: nobody can deliver 0.7 of a parcel, so the value is probably a mistake, and this version hides it. The stricter `int(parcels_text)` would have stopped and told you. A more forgiving program is not always a better one.

## Other valid approaches

You could print with commas, as in `print("Loaded weight in kg:", loaded_kg)`, and skip `str()`. That is shorter. Using `+` gives you full control of the spaces, but every number must be converted.
