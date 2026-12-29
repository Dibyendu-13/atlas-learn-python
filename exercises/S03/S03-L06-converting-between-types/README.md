# Practice: Converting between types

## Warm-up

Predict each result, or write "error". Then check in the interactive prompt.

1. `int("19")`
2. `int(19.99)`
3. `int("19.99")`
4. `float("19")`
5. `"19" + "1"`
6. `str(19) + str(1)`

## Main exercise

A delivery company sends you these values. All three are text.

```python
parcels_text = "14"
parcel_kg_text = "2.9"
empty_van_kg_text = "1480"
```

Start from `starter.py`. Write a program that:

1. Converts each value to the most suitable number type, using new names without `_text`.
2. Works out the loaded weight: the empty van plus all the parcels, which weigh the same.
3. Prints exactly these three lines, using `+` and `str()` for the text:

```text
Loaded weight in kg: 1520.6
Full kilograms: 1520
Nearest kilogram: 1521
```

Then write a comment that answers this: the van may cross a bridge that allows at most 1520 kg. Which of the three lines would be dangerous to show the driver, and why?

## Stretch

`parcels_text` arrives one day as `"14.0"`. Your program should still treat it as 14 parcels. Change one line so that it works for both `"14"` and `"14.0"`. What would your new line do with `"14.7"`, and is that good?

## Hints

<details><summary>Hint 1: which type?</summary>

You count parcels, but you measure weight. Could the van one day weigh 1480.5?

</details>

<details><summary>Hint 2: the loaded weight prints in a strange way</summary>

If you see a very long number, or 14 copies of something, check with `type()` that every value really is a number before you multiply.

</details>

<details><summary>Hint 3: the stretch</summary>

Which converter can read `"14.0"`? Can its result be converted again?

</details>
