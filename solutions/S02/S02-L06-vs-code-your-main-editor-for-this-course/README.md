# Solutions: VS Code: your main editor for this course

## Warm-up

1. The interpreter. The editor holds the text, and the extension connects the two.
2. No. The debugger pauses *before* the line runs.
3. Whether the file is saved. The terminal runs the version on the disk.

## Main exercise

The original shows `Bicycle bill: 36`. First work out what to expect: 4 hours at 6 is 24, and 3 for the helmet makes 27. Then compare.

| After this line | Expected | Seen |
|---|---:|---:|
| `rental = …` | 24 | 24 |
| `total = …` | 27 | **36** |

`rental` is right, so everything up to there is fine. `total` is the first surprise, so its line is wrong. `helmet * hours` charges for the helmet every hour. Remove `* hours`:

```python
hours = 4
price_per_hour = 6
helmet = 3
rental = hours * price_per_hour
total = rental + helmet
print("Bicycle bill:", total)
```
```output
Bicycle bill: 27
```

This was a logic error: valid grammar, no crash, wrong answer.

## Stretch

For 1 hour, the original shows 9, and the correct bill is also 9. Multiplying the helmet by 1 changes nothing, so the bug hides. One example can agree by luck. Test at least one ordinary case, and choose numbers that would make a mistake visible.

## Other valid approaches

You could add `print(rental)` before the last line instead of using the debugger. With two calculations, that is just as quick. The debugger wins when there are many values, because you do not have to guess in advance which one to print, or remember to delete the extra lines later.
