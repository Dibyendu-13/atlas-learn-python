# First Programs: Syntax, Variables and Input: cheat sheet

## Statements, comments and indentation

| You see | It means |
|---|---|
| One instruction | A statement |
| `#` outside quotes | Python ignores the rest of the line |
| A line ending in `:` | A header; an indented block must follow |
| Lines indented under a header | The block that belongs to it |
| First statement back at the left | The block has ended |
| `unexpected indent` | A line moved right without a header |
| `expected an indented block` | A header has nothing under it |

**Style:** four spaces per level, one statement per line, two spaces before a comment that follows code.

## Variables are name tags, not boxes

| Code | What happens |
|---|---|
| `a = 4` | The name `a` refers to 4 |
| `b = a` | `b` refers to the same object as `a` |
| `a = 10` | `a` moves to 10; `b` stays |
| `a = a + 1` | Work out the right side, then move `a` to the result |

**Right first, then left.** Work out the right side, then tie the name.

**Nothing updates itself.** A name moves only when a statement assigns to it.

## Naming conventions and constants

| Kind | Style | Example |
|---|---|---|
| Variable | lowercase with underscores | `bag_weight_kg` |
| Constant | capitals with underscores | `BAG_LIMIT_KG` |

**Python enforces:** letters, digits and underscores; no digit first; no keywords; capitals matter.

**People expect:** the meaning, the unit if it is unclear, and no wasted words.

**Avoid:** `l`, `O` and `I` as single-letter names, because they look like 1 and 0. Also avoid names that Python already uses, such as `print`.

## Numbers: int, float and why 0.1 + 0.2 surprises you

| Situation | Use | Example |
|---|---|---|
| Counting | `int` | `passengers = 48` |
| Measuring | `float` | `distance_km = 12.5` |
| A code or phone number | text | `postal_code = "04109"` |
| Money that must be exact | exact types, taught later | |

| Code | Result |
|---|---|
| `10 / 2` | `5.0`, always a float |
| `4 + 3.0` | `7.0` |
| `8_100_000` | `8100000` |
| `round(3.14159, 2)` | `3.14` |
| `round(2.5)` | `2`, the even neighbor |

**Calculate with full precision. Round once, at the end.**

## Booleans, None and checking a type

| Object | Type | Use it for |
|---|---|---|
| `7` | `int` | A count |
| `7.5` | `float` | A measurement |
| `"seven"`, `""` | `str` | Text, including empty text |
| `True`, `False` | `bool` | The answer to a yes-or-no question |
| `None` | `NoneType` | Not known, not yet, or not applicable |

**Check a type:** `print(type(name))`

**Before you write 0:** did you measure zero, or do you not know?

## Converting between types

| You have | You want | Write | Watch out |
|---|---|---|---|
| `"42"` | whole number | `int("42")` | Fails on `"4.5"`, `"42 kg"` and `""` |
| `"4.5"` | decimal number | `float("4.5")` | Needs a dot, not a comma |
| `42` | text | `str(42)` | Needed when joining with `+` |
| `4.9` | whole number, cut off | `int(4.9)` | Gives 4 |
| `4.9` | whole number, nearest | `round(4.9)` | Gives 5 |

**Rule:** convert once, when the value arrives, and give the result a name.

## Printing output with f-strings

| Write | Shows |
|---|---|
| `f"{name}"` | the value |
| `f"{price * 3}"` | the result of a calculation |
| `f"{price:.2f}"` | two digits after the point |
| `f"{people:,}"` | thousands separators |
| `f"{price:,.2f}"` | both, comma first |
| `f"{price=}"` | the name and the value, for checking |

**Remember:** a format changes what you see, never what you have.

## Reading input from the user

| Need | Write |
|---|---|
| Text | `city = input("City? ")` |
| A whole number | `plants = int(input("Plants? "))` |
| A decimal number | `liters = float(input("Liters? "))` |

- `input()` always returns text.
- End the prompt with a space.
- Read nested brackets from the inside out.

## Reading your first error messages

1. Read the **last line**: type and explanation.
2. Find the **line number**.
3. Ask where the bad value **came from**.
4. Change **one** thing.
5. Run it again. A new message is progress.

## Build together: a tip splitter

**Build order**

1. Plan: what comes in, what comes out, which steps.
2. Work out one example by hand.
3. Calculate with fixed values.
4. Add input and conversions.
5. Format the output.
6. Decide the rounding, and write it in a comment.
7. Try awkward values. Know what still fails.

**Rounding**

| Need | Use |
|---|---|
| Show fewer digits | `f"{share:.2f}"` |
| Calculate with whole cents | `round(share, 2)` |
