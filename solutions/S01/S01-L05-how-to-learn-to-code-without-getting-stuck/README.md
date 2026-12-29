# Solutions: How to learn to code without getting stuck

## Warm-up

Read the message; say what you expected; make it smaller; change one thing; ask precisely.

## Main exercise

1. There is no message, and the program finishes. It is a logic error.
2. He expected 17. Instead, he got 32.
3. `coffees * price` is 12, which is right. `coffees * delivery` is 20, but there is only one delivery, so it should add 5.
4. Remove `coffees *` from the second part:

```python
coffees = 4
price = 3
delivery = 5
total = coffees * price + delivery
print(total)
```
```output
17
```

A precise question: "I'm adding one delivery charge of 5 to 4 coffees at 3 each. I expected 17 but got 32. The coffees alone give 12, which is right. Why is the delivery part adding 20?" Written that way, the question nearly answers itself.

## Stretch

One good version:

> I'm writing a program that adds up a shopping list. When I run it, I get `NameError: name 'totl' is not defined` on line 6. I expected it to print 42. Lines 1 to 5 work when I run them alone. Here is the code: … What should I check?

It names the goal, the exact message, the line, the expected result and what was ruled out. It drops "urgent" and "I've tried everything", because neither helps anyone answer.

## Other valid approaches

Raj could also have worked backwards: 32 is 15 more than 17, and 15 is three extra deliveries of 5. Asking "How big is the error, and what else is that size?" is a useful trick with numbers.
