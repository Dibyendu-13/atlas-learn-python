# Solutions: Printing output with f-strings

## Warm-up

1. `Mei ran 1482.5 m`
2. `{runner} ran far`. The `f` is missing, so the braces are ordinary text.
3. `1,482.50`
4. This one stops: `ValueError: Unknown format code 'f' for object of type 'str'`. A name has no decimals.
5. `1.5 km`. 1482.5 divided by 1000 is 1.4825, shown with one digit.

## Main exercise

Calculate first, print second. With every result named, each `print` line reads like the bill itself.

```python
customer = "Amara Osei"
previous_reading = 17112
current_reading = 18350
price_per_kwh = 0.2874
standing_charge = 9.5
days = 30

energy_used = current_reading - previous_reading
energy_cost = energy_used * price_per_kwh
total = energy_cost + standing_charge

print(f"Electricity bill for {customer}")
print(f"Used: {energy_used:,} kWh at {price_per_kwh} per kWh")
print(f"Energy: {energy_cost:.2f}")
print(f"Standing charge: {standing_charge:.2f}")
print(f"Total: {total:.2f}")
print(f"Average per day: {total / days:.2f}")
```
```output
Electricity bill for Amara Osei
Used: 1,238 kWh at 0.2874 per kWh
Energy: 355.80
Standing charge: 9.50
Total: 365.30
Average per day: 12.18
```

`standing_charge` is 9.5 in the program and 9.50 on the bill. If you typed `9.5` in the text, the bill would be wrong as soon as the charge changed.

A larger bill would show `1238.40` without a comma. If your bills can pass a thousand, use `:,.2f` for the amounts.

## Stretch

The program added the full values, 1.254 and 2.254, and got 3.508, which is shown as 3.51. Each line was rounded only for display, and the small hidden parts added up to almost one cent.

To make the lines add up, round each amount first and add the rounded amounts:

```python
first = round(1.254, 2)
second = round(2.254, 2)
print(f"First: {first:.2f}")
print(f"Second: {second:.2f}")
print(f"Total: {first + second:.2f}")
```
```output
First: 1.25
Second: 2.25
Total: 3.50
```

What you gave up is a little accuracy: the true total was 3.508. Neither rule is wrong. A business has to pick one, write it down and use it everywhere.

## Other valid approaches

You could put the calculations directly inside the braces, as in `{(current_reading - previous_reading) * price_per_kwh:.2f}`. It works, but the same calculation would appear three times, and a correction in one place could be forgotten in the others.
