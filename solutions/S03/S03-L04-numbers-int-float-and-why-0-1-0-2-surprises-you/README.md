# Solutions: Numbers: int, float and why 0.1 + 0.2 surprises you

## Warm-up

1. `int`: you count pages.
2. `float`: you measure weight.
3. Text: it is a label, and the zero at the front matters.
4. `float`: an average comes from a division, so it is rarely whole.
5. Text: a label that happens to contain digits. There might be a line 38A next year.

`8 / 4` prints `2.0`, because `/` always gives a float. `6 + 1.0` prints `7.0`, because one of the numbers is a float. `round(4.5)` prints `4`, because an exact half goes to the even neighbor.

## Main exercise

Sort the facts first. The number of gauges is a count, so it is an int. The readings are measurements, so they are floats. The area is given as a whole number of square meters, so an int works well.

```python
GAUGE_COUNT = 3
PARK_AREA_M2 = 1_250_000

north_mm = 0.44
lake_mm = 0.44
gate_mm = 0.44

total_mm = north_mm + lake_mm + gate_mm
average_mm = total_mm / GAUGE_COUNT
early_total_mm = round(north_mm, 1) + round(lake_mm, 1) + round(gate_mm, 1)

print("Gauges:", GAUGE_COUNT)
print("Park area:", PARK_AREA_M2)
print("Total, all digits:", total_mm)
print("Total for the sign:", round(total_mm, 1))
print("Average for the sign:", round(average_mm, 1))
print("Total if rounded too early:", early_total_mm)
```
```output
Gauges: 3
Park area: 1250000
Total, all digits: 1.32
Total for the sign: 1.3
Average for the sign: 0.4
Total if rounded too early: 1.2000000000000002
```

The names `total_mm` and `average_mm` keep every digit. Rounding happens inside the `print` lines, at the last moment.

With three readings of 0.1, the total shows `0.30000000000000004`. An explanation for a friend: "The computer stores 0.1 as the closest value it can build from halves, quarters and eighths, and that is a tiny bit off. Adding three of them makes the difference visible, so we round when we show the number."

## Stretch

| Code | Output | Cause of any surprise |
|---|---|---|
| `0.5 + 0.5` | `1.0` | Neither. A half is exact in binary; the result is still a float. |
| `0.7 + 0.1` | `0.7999999999999999` | Binary storage |
| `round(6.5)` | `6` | Round half to even: 6.5 is stored exactly, and 6 is the even neighbor |
| `round(2.675, 2)` | `2.67` | Binary storage: the stored value is slightly below 2.675 |
| `3 * 0.5` | `1.5` | Neither |
| `round(7.5)` | `8` | Half to even again. This time it agrees with what you learned at school, so it may not surprise you |

`round(6.5)` and `round(2.675, 2)` look like the same effect, but they have different causes. The first is a true half. The second only looks like one.

## Other valid approaches

You can write one name, `reading_mm = 0.44`, and use `reading_mm * 3`. It is shorter, but it works only while all three gauges agree. Three names cost two extra lines and let each gauge report its own value tomorrow. Multiplying may also give different final digits from adding three times, because each operation rounds its own result to a value that can be stored.
