# Solution: repair a broken receipt program

Try the assessment first. Reading this page is far less useful before you have fought with the bugs yourself.

## How to think about it

Work out the expected result by hand before you touch the code. Three plants at 12.50 make 37.50. Ten percent of that is 3.75, which leaves 33.75. Delivery adds 4.50, so the total is 38.25.

Then let Python lead you to the loud bugs, one at a time. Python stops at a line, you repair the cause, and you run it again. When no messages are left, the silent bugs remain, and only your hand calculation can reveal them.

## The bug log

Line numbers refer to `broken.py`.

| Order | Kind | Noticed at | Changed | Cause |
|---:|---|---:|---:|---|
| 1 | Grammar | 8 | 8 | `float(input(...)` opens two brackets and closes one |
| 2 | Conversion | 10 | 7 | `input()` returns text, so `plants` must go through `int()` |
| 3 | Name | 15 | 15 | `custmer` is a misspelling of `customer` |
| 4 | Formatting | 18 | 18 | Without `:.2f`, delivery is shown as `4.5` |
| 5 | Formula | 19 | 12 | Delivery was subtracted, but it must be added |

You may have found the last two in the other order. That is fine.

### What the messages said

After you repair nothing at all, Python reports:

```text
  File "broken.py", line 8
    price = float(input("Price per plant: ")
                 ^
SyntaxError: '(' was never closed
```

The mark points to the bracket after `float`, which has no partner. Next comes the conversion:

```text
  File "broken.py", line 10, in <module>
    subtotal = plants * price
               ~~~~~~~^~~~~~~
TypeError: can't multiply sequence by non-int of type 'float'
```

A *sequence* here is the text in `plants`. Line 10 is a correct calculation that received a bad value, so the repair belongs on line 7. Then the name:

```text
  File "broken.py", line 15, in <module>
    print(f"Receipt for {custmer}")
                         ^^^^^^^
NameError: name 'custmer' is not defined. Did you mean: 'customer'?
```

After that, the program runs to the end and shows a total of 29.25. No message will tell you that this is wrong. The difference from 38.25 is 9.00, which is exactly two times the delivery. That is a strong clue: something was subtracted that should have been added.

## The repaired program

```python
DISCOUNT_PERCENT = 10
DELIVERY = 4.5

customer = input("Customer: ")
plants = int(input("Number of plants: "))
price = float(input("Price per plant: "))

subtotal = plants * price
discount = subtotal * DISCOUNT_PERCENT / 100
total = subtotal - discount + DELIVERY

print()
print(f"Receipt for {customer}")
print(f"Subtotal: {subtotal:.2f}")
print(f"Discount: {discount:.2f}")
print(f"Delivery: {DELIVERY:.2f}")
print(f"Total: {total:.2f}")
```
```input
Noor
3
12.50
```
```output
Customer: Number of plants: Price per plant: 
Receipt for Noor
Subtotal: 37.50
Discount: 3.75
Delivery: 4.50
Total: 38.25
```

## Rubric

Give yourself the points only when the statement is true for your work. The pass mark is **70 of 100**.

| Skill | What earns the points | Points |
|---|---|---:|
| Grammar | The missing bracket is closed in the right place | 10 |
| Name | `customer` is spelled correctly where it is used | 10 |
| Conversion | `plants` is converted where it is read, with `int` | 15 |
| Formula | Delivery is added, and the total is right for all three test customers | 20 |
| Formatting | Every amount shows exactly two decimals | 10 |
| Bug log | Each of the five entries names the kind, the lines and the cause (4 points each) | 20 |
| Method | You worked out the example by hand and fixed one bug at a time | 10 |
| Care | Prompts, order and wording are unchanged | 5 |
| **Total** | | **100** |

**70 or more:** you are ready for Section 4. **Below 70:** repeat S03-L08 and S03-L09, break one of your own programs on purpose, and try this again tomorrow with fresh eyes.

## Other valid approaches

- `plants = float(...)` also gives the right amounts, but it accepts 2.5 plants. For something you count, `int` is the better choice. Give yourself 10 of the 15 points.
- Converting on line 10, as in `int(plants) * price`, works too. It is easier to forget later, because `plants` stays text for the rest of the program.
