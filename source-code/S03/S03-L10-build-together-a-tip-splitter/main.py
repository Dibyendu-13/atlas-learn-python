# S03-L10 · Build together: a tip splitter

bill = float(input("Bill total: "))
tip_percent = float(input("Tip in percent: "))
people = int(input("Number of people: "))

# Our rule: amounts that are really paid are rounded to whole cents.
tip = round(bill * tip_percent / 100, 2)
total = bill + tip
share = round(total / people, 2)

# The shares may miss the total by a few cents, so show what is really collected.
collected = share * people

print()
print(f"Tip:         {tip:.2f}")
print(f"Total:       {total:.2f}")
print(f"Each person: {share:.2f}")
print(f"Collected:   {collected:.2f}")
