# S03-L03 · Naming conventions and constants

| | |
|---|---|
| Length | 6 minutes (about 600 spoken words) |
| Type | live-coding |
| Prerequisites | S03-L02 Variables are name tags, not boxes |

## Learning objectives

- Choose clear names that follow PEP 8

## Slides and narration

### Naming conventions and constants

:::slide
```python
x = 31
y = 23
z = 12
q = (x - y) * z
print(q)
```

What is this for?
:::

This program works. It prints ninety-six. Now tell me what it's for.

You can follow the arithmetic, no problem. But is twenty-three a price? Somebody's age? If your manager says "the limit's going up next month", which number do you touch?

Python's perfectly happy with this code. The person who has to change it on a Monday morning won't be.

### The same program, awake

:::slide
```python
BAG_LIMIT_KG = 23
FEE_PER_EXTRA_KG = 12

bag_weight_kg = 31
extra_kg = bag_weight_kg - BAG_LIMIT_KG
fee = extra_kg * FEE_PER_EXTRA_KG
print(fee)
```
:::

Here it is again, with better names. Same numbers, same answer. And now you know everything. It's an airline, there's a weight limit, and you pay for each extra kilogram.

You could even check whether it's correct, and that's the real prize. You can't check code if you don't know what it's trying to do.

### Rules and manners

:::slide
![](V1)
:::

There are two kinds of advice about names, and it's worth keeping them apart.

On the left are Python's rules. No spaces, no hyphens, no starting with a digit, and you can't borrow a word that's part of the language. Capitals count too. Break a rule, and Python complains.

On the right are manners. They come from a style guide called pep eight. Use lowercase words, joined by underscores. Python won't object if you ignore that, but people will, because nearly all the Python they read looks this way.

### Three questions for a name

:::slide
1. What does it **represent**?
2. In what **unit**?
3. Is any word doing **no work**?

`n` → `delay` → `delay_minutes`
:::

So how do you find a good one? Ask what the thing represents. The letter n tells me nothing. Delay is better.

Then ask about the unit. A delay of thirty what? Seconds? Minutes? Call it delay minutes, and nobody has to wonder.

And then stop. If you add "the" at the front and "number" at the end, the name's longer but it isn't clearer.

### Why capitals?

:::slide
![](V2)
:::

You'll have spotted two names in capitals. Those are constants. They're values that stay put for the whole run, like a limit or a fee.

Let's step through. The two constants are set first, at the top, where they're quick to find. Then the bag arrives, thirty-one kilos. Eight over. Ninety-six to pay.

If the airline changes its fee, you edit one line. You don't go hunting for every twelve in the file, wondering which of them means money.

Is a constant locked? No. Python will let you reassign it without a word. The capitals are a sign on the door for other people. Please don't move this.

### The name that bites back

:::slide
```python
print = 5
print("Boarding closes at 18:40")
```

`TypeError: 'int' object is not callable`
:::

Now for a mistake that catches people out. I've used print as the name of a variable. It's not a reserved word, so Python allows it. But look at line two.

"Int object is not callable." That sounds dreadful. What it means is that print is a name tag like any other, and I've moved it. It used to be tied to the thing that shows text. Now it's tied to the number five, and five can't show you anything.

So if something that always worked suddenly isn't callable, ask yourself whether you've taken its name.

### Your turn

:::slide
**Exercise:** rescue a program full of single letters

The output must not change. Only the names do.
:::

In the exercise, there's a small program for a bakery that nobody can read. Rename everything, pull out the constants, and keep the output exactly the same. Changing how code reads without changing what it does is a skill you'll use for years.

Next, we'll look at the numbers themselves. Python has two main kinds, and one of them has a surprise for you.

## Production notes

Say "P E P eight" or "pep eight" consistently; this script uses "pep eight". Show slides 1 and 2 side by side for a moment. In V2, circle the two constants when they first appear.
