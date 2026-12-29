# Practice: Printing output with f-strings

## Warm-up

`distance = 1482.5` and `runner = "Mei"`. Predict what each line prints. One of them stops with an error. Which one, and why?

1. `print(f"{runner} ran {distance} m")`
2. `print("{runner} ran far")`
3. `print(f"{distance:,.2f}")`
4. `print(f"{runner:.2f}")`
5. `print(f"{distance / 1000:.1f} km")`

## Main exercise

Turn meter readings into an electricity bill. Start from `starter.py`, which contains these values:

```python
customer = "Amara Osei"
previous_reading = 17112
current_reading = 18350
price_per_kwh = 0.2874
standing_charge = 9.5
days = 30
```

The energy used is the difference between the two readings. The standing charge is a fixed amount added to every bill. Use f-strings to print exactly this:

```text
Electricity bill for Amara Osei
Used: 1,238 kWh at 0.2874 per kWh
Energy: 355.80
Standing charge: 9.50
Total: 365.30
Average per day: 12.18
```

Rules:

- Do not type any result into the text yourself. If someone changes a reading, every line must still be right.
- Round only for display, not in the calculations.

## Stretch

A customer sends a complaint about this bill: "You charged me 1.25 and 2.25. That is 3.50, not 3.51!"

```python
first = 1.254
second = 2.254
print(f"First: {first:.2f}")
print(f"Second: {second:.2f}")
print(f"Total: {first + second:.2f}")
```

Explain in two sentences why nobody made an arithmetic mistake. Then change the program so that the printed lines always add up. What did you have to give up?

## Hints

<details><summary>Hint 1: where to start</summary>

Work out `energy_used`, `energy_cost` and `total` as named values first. Only then write the `print` lines.

</details>

<details><summary>Hint 2: the price per kWh</summary>

It is shown with four digits because that is its value. It needs no format.

</details>

<details><summary>Hint 3: the stretch</summary>

What would happen if you rounded each amount before adding, instead of after?

</details>
