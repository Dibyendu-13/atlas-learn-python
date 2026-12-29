# Solutions: Variables are name tags, not boxes

## Warm-up

```python
morning = 18
noon = morning
morning = 15
evening = noon + morning
noon = 26
print(morning, noon, evening)
```
```output
15 26 33
```

| After line | `morning` | `noon` | `evening` |
|---|---|---|---|
| 1 | 18 | | |
| 2 | 18 | 18 | |
| 3 | 15 | 18 | |
| 4 | 15 | 18 | 33 |
| 5 | 15 | 26 | 33 |

`evening` was worked out on line 4 as 18 + 15. Moving `noon` on line 5 does not change it.

## Main exercise

In the failing version, "Bruno" has only one tag, `left_seat`. Line 3 moves that tag to "Hana", so after line 3 no name refers to "Bruno". Line 4 then follows `left_seat` and finds "Hana" again.

The fix is to give "Bruno" a second tag *before* moving the first.

```python
left_seat = "Bruno"
right_seat = "Hana"

waiting = left_seat
left_seat = right_seat
right_seat = waiting

print(left_seat, right_seat)
```
```output
Hana Bruno
```

- `waiting = left_seat`: "Bruno" now has two tags.
- `left_seat = right_seat`: one tag leaves, but `waiting` still refers to him.
- `right_seat = waiting`: "Hana" is safe, because `left_seat` refers to her.

## Stretch

```python
seat_1 = "Ada"
seat_2 = "Ben"
seat_3 = "Chloe"

waiting = seat_3
seat_3 = seat_2
seat_2 = seat_1
seat_1 = waiting

print(seat_1, seat_2, seat_3)
```
```output
Chloe Ada Ben
```

Start by protecting the person at the end, then fill each free seat from its neighbor. If you began with `seat_2 = seat_1`, "Ben" would lose his only tag and could not be recovered.

## Other valid approaches

You could protect "Hana" first instead: `waiting = right_seat`, then `right_seat = left_seat`, then `left_seat = waiting`. It is equally good.

Python also has a one-line swap, `left_seat, right_seat = right_seat, left_seat`. It works because the whole right side is worked out before any name moves: right first, then left. You will learn exactly how it works with tuples in section 7. The longer version is worth understanding first, because many bugs come from moving a name too early.
