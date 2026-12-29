# S02-L08: a script that replays what a notebook's kernel did
# The number in each comment is the number in brackets beside the cell.

# Cell 1, run as [1]
kilograms = 10

# Cell 2, run as [2]
kilograms = kilograms - 3

# Cell 2 again, run as [3]: the page looks the same, but the memory changes
kilograms = kilograms - 3

# Cell 3, run as [4]
print("After running cell 2 twice:", kilograms)

# Restart and run all: start again, and run each cell once
kilograms = 10
kilograms = kilograms - 3
print("After restart and run all:", kilograms)

# Safer: a new name, so running the line again changes nothing
start = 10
after_order = start - 3
after_order = start - 3
print("With a new name, run twice:", after_order)
