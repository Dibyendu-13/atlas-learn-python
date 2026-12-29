# S03-L03 · Naming conventions and constants

# Constants: fixed while the program runs, so they are in capitals at the top.
BAG_LIMIT_KG = 23
FEE_PER_EXTRA_KG = 12

# Variables: facts about this one passenger.
bag_weight_kg = 31

extra_kg = bag_weight_kg - BAG_LIMIT_KG
fee = extra_kg * FEE_PER_EXTRA_KG
print("Extra weight:", extra_kg)
print("Fee:", fee)
