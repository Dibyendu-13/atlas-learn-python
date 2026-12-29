# S03-L04 · Numbers: int, float and why 0.1 + 0.2 surprises you

# Counting gives an int, and measuring gives a float.
passengers = 48
distance_km = 12.5
city_population = 8_100_000  # underscores are only for the reader
print(passengers, distance_km, city_population)

# Some floats are exact, and others are the nearest value available.
print(0.5 + 0.25)
print(0.1 + 0.2)

# Division with / always gives a float.
print(10 / 2)

# Round for the reader, once, at the end.
gauge_mm = 0.44
print("Rounded late:", round(gauge_mm + gauge_mm + gauge_mm, 1))
rounded_mm = round(gauge_mm, 1)
print("Rounded early:", rounded_mm + rounded_mm + rounded_mm)

# An exact half goes to the even neighbor.
print(round(2.5), round(3.5))
