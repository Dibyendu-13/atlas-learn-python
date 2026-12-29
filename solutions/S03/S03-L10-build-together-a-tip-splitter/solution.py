"""Solution for S03-L10: a tip splitter where the last person pays the rest."""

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
