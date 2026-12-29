# S03-L05 · Booleans, None and checking a type

# No reading has arrived yet, and None says so honestly.
last_reading = None
print(last_reading, type(last_reading))

# The name moves to a number, so type() now reports a float.
last_reading = -18.5
print(last_reading, type(last_reading))

# A question gives a Boolean.
too_warm = last_reading > -18
print(too_warm, type(too_warm))

# These look alike when printed, but they are different objects.
answer = True
label = "True"
print(answer, type(answer))
print(label, type(label))
