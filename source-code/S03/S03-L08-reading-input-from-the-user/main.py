# S03-L08 · Reading input from the user

# The answer to this question should stay text.
name = input("Whose garden is it? ")

# input() always returns text, so convert before calculating.
plants = int(input("How many plants? "))
liters_each = float(input("Liters per plant each week? "))

total = plants * liters_each
print(f"{name} needs {total:.1f} liters a week.")
