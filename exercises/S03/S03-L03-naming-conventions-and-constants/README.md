# Practice: Naming conventions and constants

## Warm-up

For each name, decide: does **Python** reject it, would only **people** object, or is it fine? Suggest a better name where one is needed.

1. `room-number`
2. `roomNumber`
3. `4th_floor_rooms`
4. `import`
5. `t`, for the temperature of a freezer
6. `checkout_time`

## Main exercise

The program in `starter.py` works for a bakery that packs bread rolls into boxes. Nobody can tell what it does:

```python
a = 14
b = a * 12
c = b - 9
print(c)
print(c * 2)
```

The baker explains it: "We filled 14 boxes this morning. A box holds 12 rolls. We gave 9 rolls away as samples and sold the rest. A roll costs 2."

Rewrite the program so that a stranger could check it.

- The output must stay exactly the same: `159`, then `318`.
- Use PEP 8 style for every name.
- Decide which numbers are constants, and put those at the top. One number changes every morning; is it a constant?
- After the assignments, no bare numbers should be left in the calculations.

Then test your work: the baker buys boxes that hold 10 rolls. You should have to edit **one** line, and the output should become `131` and `262`.

## Stretch

This program runs without an error, and its names look tidy. One of them is lying. Find it, explain what could go wrong, and repair the program in two different ways: once by changing only a name, and once by changing only a calculation.

```python
DELIVERY_FEE = 6

flour_price = 20
yeast_price = 4
total_with_delivery = flour_price + yeast_price
print("Please pay:", total_with_delivery)
```

## Hints

<details><summary>Hint 1: constants or not?</summary>

Ask: "Is this a rule of the business, or a fact about today?" Rules make good constants.

</details>

<details><summary>Hint 2: the stretch</summary>

Compare each name with the line that creates it. Which name promises something that its right side does not do?

</details>
