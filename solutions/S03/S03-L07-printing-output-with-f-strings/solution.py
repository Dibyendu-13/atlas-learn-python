"""Solution for S03-L07: print an electricity bill with f-strings."""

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
