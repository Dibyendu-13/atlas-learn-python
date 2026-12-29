# Solutions: Statements, comments and indentation

## Warm-up

1. **Three comments:** the title line, the note after `temperature = 12`, and the note about seedlings. The `#` in `"Turn on heater #2"` is inside quotation marks, so it is text.
2. **Two statements** belong to the `if`: the heater line and the "Check again" line. The comment between them is skipped.
3. **Four lines** are printed at 12 degrees. At 20 degrees, the block is skipped and two remain: `Greenhouse 4` and `Water the tomatoes`.

## Main exercise

Compare the wanted output with the shape of the file.

- "Open until 17:00" never appears, because its line starts with `#`. Python treats it as a comment. Remove the `#` and the space after it.
- "Thank you for visiting" appears only on busy days, because it is indented under the `if`. The museum always wants it. Move it back to the left edge, and it leaves the block.

```python
# More than 100 people breaks the fire safety limit
visitors = 80

print("Riverside Museum")
print("Open until 17:00")
if visitors > 100:
    print("The gallery is full")
    print("Please wait at the desk")
print("Thank you for visiting")
```
```output
Riverside Museum
Open until 17:00
Thank you for visiting
```

Your comment will be different. Check that it answers "why?" or "in what unit?" A comment such as `# print the name` adds nothing.

Testing with 130 matters. With 80 visitors, you would not notice if you had moved the wrong line out of the block. Testing both sides of a condition is a habit worth starting now.

## Stretch

| `rain` | `wind` | Output |
|---|---|---|
| 5 | 30 | Balloon flights, Flights delayed, Call before you travel, Office open all day |
| 15 | 30 | Balloon flights, Flights delayed, Field closed, Call before you travel, Office open all day |
| 15 | 10 | Balloon flights, Office open all day |

In the third row, the wind is 10, so the outer block is skipped. The question about rain is *inside* that block, so Python never asks it. If heavy rain should close the field on calm days too, that inner `if` must move back to the left edge.

Notice "Call before you travel" as well. It is level with the inner `if`, not inside it, so it depends only on the wind.

## Other valid approaches

In the main exercise you could delete the commented-out line and type it again. The result is the same, but you risk a spelling change in a message you did not mean to touch. Small edits are safer to make and quicker for someone else to check.
