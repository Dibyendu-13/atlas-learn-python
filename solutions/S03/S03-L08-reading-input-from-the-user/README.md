# Solutions: Reading input from the user

## Warm-up

1. `444`. The text `"4"` is repeated three times.
2. `12`.
3. `12.0`. A float stays a float when it is multiplied.
4. This one stops with a `TypeError`: text and a number cannot be joined or added.

## Main exercise

Follow the shape from the first section: input, processing, output. Width and height are measured, so they are floats. Coats are counted, so `int` is right, and it has a useful side effect: an answer of `1.5` coats is refused.

```python
SQUARE_METERS_PER_LITER = 10

width = float(input("Wall width in meters? "))
height = float(input("Wall height in meters? "))
coats = int(input("How many coats? "))

area = width * height * coats
liters = area / SQUARE_METERS_PER_LITER

print(f"Area to paint: {area:.1f} square meters")
print(f"Paint needed: {liters:.2f} liters")
```
```input
4.2
2.5
2
```
```output
Wall width in meters? Wall height in meters? How many coats? Area to paint: 21.0 square meters
Paint needed: 2.10 liters
```

The recorded output has no typed answers in it, so the prompts run together. In your terminal, each question is on its own line.

If you got `TypeError: can't multiply sequence by non-int of type 'float'` or something similar, one answer was still text. A *sequence* is Python's general word for things in order, such as the characters of a string.

## Stretch

The openings belong to the wall, so subtract them before you count the coats:

```python
SQUARE_METERS_PER_LITER = 10

width = float(input("Wall width in meters? "))
height = float(input("Wall height in meters? "))
coats = int(input("How many coats? "))
openings = float(input("Area of doors and windows in square meters? "))

area = (width * height - openings) * coats
liters = area / SQUARE_METERS_PER_LITER
print(f"Paint needed: {liters:.2f} liters")
```
```input
4.2
2.5
2
1.5
```
```output
Wall width in meters? Wall height in meters? How many coats? Area of doors and windows in square meters? Paint needed: 1.80 liters
```

With openings larger than the wall, the program reports a negative amount of paint. A painter would say that a measurement must be wrong. The arithmetic is valid, so Python does not complain. Your program needs to *decide* something to catch this, and decisions come in Section 5.

## Other valid approaches

You could read each answer into a name such as `width_text` and convert it on the next line. It is longer, but it helps when you want to print the raw text to see what someone really typed.
