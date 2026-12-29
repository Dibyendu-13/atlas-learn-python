# S03-L09 · Reading your first error messages

# The repaired bike-ride program. The comments record what each error taught us.

# ValueError: could not convert string to float: '86 km'
# The error was reported at float(), but the cause was the unit in this text.
distance_text = "86"
hours = 4
distance = float(distance_text)

# NameError: name 'hors' is not defined. Did you mean: 'hours'?
speed = distance / hours

# TypeError: can only concatenate str (not "float") to str
print(f"Average speed: {speed}")

# When a value surprises you, print its name and value together.
print(f"{distance_text=}")
print(f"{distance=}")
