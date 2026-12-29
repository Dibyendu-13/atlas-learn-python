"""Solution for S03-L08: work out how much paint a wall needs."""

SQUARE_METERS_PER_LITER = 10

width = float(input("Wall width in meters? "))
height = float(input("Wall height in meters? "))
coats = int(input("How many coats? "))

# Each coat covers the whole wall again.
area = width * height * coats
liters = area / SQUARE_METERS_PER_LITER

print(f"Area to paint: {area:.1f} square meters")
print(f"Paint needed: {liters:.2f} liters")
