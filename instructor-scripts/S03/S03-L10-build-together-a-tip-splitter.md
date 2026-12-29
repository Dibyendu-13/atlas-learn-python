# S03-L10 · Build together: a tip splitter

| | |
|---|---|
| Length | 10 minutes (about 1000 spoken words) |
| Type | live-coding |
| Prerequisites | S03-L09 Reading your first error messages |

## Learning objectives

- Combine input, conversion and output in one program

## Slides and narration

### Build together: a tip splitter

:::slide
**84.60** for dinner

**15%** tip

**4** friends

Who pays what?
:::

Four friends have finished dinner. The bill is eighty-four sixty. They'd like to add fifteen percent for the tip, and split it evenly. How much does each of them pay?

You already have everything you need to build this. Input, conversions, arithmetic and f-strings. What's new today is putting them together without getting lost. And there's a trap hiding in this little sum. See if you spot it before I point it out.

### Plan before typing

:::slide
![](V1)
:::

Keep your hands off the keyboard for one minute. What comes in? The bill, the tip as a percentage, and the number of people. What comes out? The tip, the total, and what each person pays. And in the middle, a few small calculations.

Now let's work out one example by hand, with friendly numbers. A bill of fifty, ten percent, two people. The tip is five. The total's fifty-five. Each person pays twenty-seven fifty. Write that down. In a moment, it'll tell us whether our program is telling the truth.

### Stage 1: only the arithmetic

:::slide
```python
bill = 50
tip_percent = 10
people = 2

tip = bill * tip_percent / 100
total = bill + tip
share = total / people
print(tip, total, share)
```
```output
5.0 55.0 27.5
```
:::

Type this with me. Three fixed values, no questions yet. Why not start with input? Because we're going to run this several times, and typing three answers each time gets old quickly.

The tip is the bill times the percentage, divided by a hundred, because percent means out of a hundred. Then the total, then the share. We print all three, and it doesn't have to be pretty.

Run it. Five, fifty-five, twenty-seven and a half. The same as on paper. So now we trust the arithmetic, and we can stop thinking about it.

### Stage 2: ask the questions

:::slide
```python
bill = float(input("Bill total: "))
tip_percent = float(input("Tip in percent: "))
people = int(input("Number of people: "))
```

Then run it with **the same test values**
:::

Next, we swap the three fixed values for three questions. Pause and decide: which converter does each one need?

The bill has decimals, so float. The tip? Somebody might want twelve and a half percent, so float again. People are counted, and half a friend isn't coming to dinner. That's int.

Run it, and answer fifty, ten and two. Yes, the same numbers as before. We changed how the values arrive, so the result shouldn't change at all. If it does, we know precisely which three lines to look at. That's the whole point of working in stages.

### Stage 3: make it readable

:::slide
```python
tip = 12.69
total = 97.29
share = total / 4
print(f"Tip:         {tip:.2f}")
print(f"Total:       {total:.2f}")
print(f"Each person: {share:.2f}")
```
```output
Tip:         12.69
Total:       97.29
Each person: 24.32
```
:::

Now for the real dinner. The raw output has long tails of digits, so we use our f-strings, with two decimals everywhere. On the slide I've filled in the tip and the total, to keep it short.

A tip of twelve sixty-nine. A total of ninety-seven twenty-nine. Each person pays twenty-four thirty-two. It looks done. Shall we go home?

Not yet. Be the suspicious friend for a second. Four people each put down twenty-four thirty-two. How much money is on the table?

Ninety-seven twenty-eight. And the restaurant wants ninety-seven twenty-nine. We're a cent short, and our program never mentioned it.

### Nobody can pay a quarter of a cent

:::slide
Exact share: **24.3225**

- Hide the difference?
- Round to the nearest cent, and **show** what's collected?
- Round everyone **up**?
:::

That's the trap. The exact share has a quarter of a cent in it, and there's no such coin. No clever formatting will fix this, because it isn't a mistake in the code. It's a decision that somebody has to make.

We could hide it. We could round everyone up, so the bill's always covered, but then people pay a little too much. Or we round to the nearest cent, and say openly what the group will collect.

I'd like us to take the last one. It's fair, and it's honest. And if you'd choose differently, that's fine too. What matters is that you choose, and that you write it down.

### Stage 4: write the decision down

:::slide
```python
# Round amounts that are really paid to whole cents.
tip = round(bill * tip_percent / 100, 2)
total = bill + tip
share = round(total / people, 2)
collected = share * people
```
:::

So here's the decision, in code. The comment says what our rule is. Then we round the tip and the share, because those are amounts that real people pay.

Notice that we're using round, and not only a format. Remember, a format changes what you see and never what you have. This time we do want to change what we have, because the next line has to use the amount that people really put on the table.

### The whole thing, step by step

:::slide
![](V2)
:::

Let's run the finished calculation and watch the names. The bill. The percentage. The people. The tip comes out at twelve sixty-nine. Then the total. Then the share, and look at it: no long tail this time. It's a real amount of money.

And what's collected? Ninety-seven twenty-eight. Now everybody can see that a cent is missing, and somebody can throw it in.

### What it can't do yet

:::slide
```text
Number of people: four
ValueError: invalid literal for int()
with base 10: 'four'
```

- `0` people: it stops
- `-4` people: **a silly answer**
:::

Let's be honest about our program, though. If someone types the word four, it stops with a value error. You know how to read that now. With zero people, it can't divide, so it stops as well. And with minus four people, it doesn't stop at all. It cheerfully gives you nonsense, which is worse.

Can we fix that today? Not yet. We need a way for the program to make decisions and to ask again, and you'll learn both in the coming sections. Knowing where your program fails isn't embarrassing. It's part of the job.

### Your turn

:::slide
Make it add up **exactly**

The last person pays the rest
:::

In the practice, you'll go one better. Everyone pays the rounded share, except the last person, who pays whatever's left. Then the money on the table always matches the bill.

And look at what you've done in this section. You started with a single statement, and you've finished with a program that asks, thinks and answers. After the section assessment, we'll look closely at text, because names, addresses and messages need the same care that we've given to numbers.

## Production notes

Film the stages as live typing, with a run after each. Show the hand calculation (5, 55, 27.50) in a corner of the screen until the end of stage 2. Pause two seconds after "How much money is on the table?"
