# S03-L04 · Numbers: int, float and why 0.1 + 0.2 surprises you

| | |
|---|---|
| Length | 10 minutes (about 1000 spoken words) |
| Type | live-coding |
| Prerequisites | S03-L03 Naming conventions and constants |

## Learning objectives

- Choose int or float and explain rounding surprises

## Slides and narration

### Numbers: int, float and a surprise

:::slide
```python
print(0.1 + 0.2)
```

Your prediction?
:::

Here's a sum for you. Zero point one, plus zero point two. Say your answer out loud.

Now let's ask Python.

### That's not 0.3

:::slide
```python
print(0.1 + 0.2)
```
```output
0.30000000000000004
```
:::

Look at that. It's nearly zero point three, and then, a long way down the line, there's a four that nobody invited.

Is Python broken? Is your computer? Neither. You'd see the same thing in most other languages. It's very tempting to decide you've found a bug. By the end of this lesson, you'll know why it happens. And you'll know what to do about it, which matters more.

### Counting or measuring?

:::slide
![](V1)
:::

Let's meet the two kinds of number first. An int, short for integer, is a whole number. Five passengers. Zero complaints. Ints are always exact, however large they get.

A float has a decimal point. Seven point five kilos. Even three point zero is a float. It's the point that decides, not the value.

How do you choose? Ask whether you're counting or measuring. You count people, and you'll never have four and a half of them. You measure distance, and no measurement is perfect anyway.

And there's a third case hiding here. A phone number isn't a number at all. You'd never add two of them together. It's text that happens to be made of digits.

### The trouble with a third

:::slide
One third in decimals: **0.3333333…**

One tenth in binary: the same problem

- Exact: a half, a quarter, an eighth
- Not exact: 0.1, 0.2, 0.3
:::

So where did that four come from? Try writing one third as a decimal. Zero point three three three three. At some point you run out of paper, and you stop. What you've got is very close to a third, but it isn't a third.

There's nothing wrong with thirds. It's our way of writing them. We build fractions out of tenths and hundredths, and those pieces don't fit.

Your computer builds fractions out of other pieces: halves, quarters, eighths. With those, a half is perfect. But a tenth? It doesn't fit. A tenth is to your computer what a third is to you.

### What really gets stored

:::slide
![](V2)
:::

So when you type zero point one, the computer keeps the closest value it has. It's off by a truly tiny amount. No ruler could ever find it.

When you print it, Python is considerate. It shows you the shortest number that leads back to what's stored, so you see zero point one, and you never suspect a thing.

Then you add two of these near misses. The result lands right beside the value that's stored for zero point three, but not on it. This time the short version won't do, and Python shows you the extra digits. The error didn't appear when we added. It was there all along.

### Watch it appear

:::slide
![](V3)
:::

A tap leaks a tenth of a liter every hour. Let's watch.

After one hour, zero point one. After two, zero point two. All good. What'll the third hour say? Take a guess before I go on.

There it is again. Nothing special happened in hour three. It's only that we've landed on a number whose nearest neighbor isn't the one we hoped for.

And that's the annoying part. Some sums look perfect and others don't, so you can't rely on how the first few turned out.

### Rounding for people

:::slide
```python
average_rain_mm = 10 / 3
print(average_rain_mm)
print(round(average_rain_mm, 2))
```
```output
3.3333333333333335
3.33
```
:::

What do we do about it? When a person's going to read the number, round it. Round takes a number, and how many decimal places you'd like. Here, ten millimeters of rain over three days becomes three point three three.

Did average rain change? No. Round gives you a new number, and the old name stays where it was. It's the same name-tag idea as before.

You can also see that division with a slash gave us a float. It always does, even for ten divided by two.

### Don't round too soon

:::slide
Three gauges, **0.44 mm** each

- Add, then round: **1.3**
- Round, then add: **1.2**

Round **once**, at the **end**
:::

There's one way to turn this harmless thing into a real mistake, and that's rounding too early.

Three rain gauges, each showing zero point four four. Add them up and then round, and you get one point three. Now round each of them first. Zero point four, three times. That makes one point two. We've lost rain!

Float errors live a very long way after the decimal point. This mistake is in the first place after it. So keep every digit while you're calculating, and round once, at the end, when somebody's about to read it.

And round has a habit you should know about. An exact half goes to the nearest even number. So two point five rounds to two, and three point five rounds to four. That's a rule, not an accident.

### Commas don't group digits

:::slide
```python
city_population = 8,100,000
print(city_population)
```
```output
(8, 100, 0)
```

Write `8_100_000`
:::

Time for a mistake. We want a population of eight million, one hundred thousand, and we've typed it the way we'd write it in a letter, with commas.

There's no error. But look at the output: eight, one hundred, and zero, as three separate things. To Python, a comma separates.

If you want the digits grouped, use underscores. Python skips over them, and your eyes will thank you.

What about money? An invoice has to be right to the last cent, and floats can't promise that. Later on you'll learn to handle money exactly. For now, small practice amounts are fine.

### Your turn

:::slide
**Exercise:** a rain report

- Count or measure?
- Where should you round?
:::

In the exercise, you'll write a short rain report. You'll choose the right kind of number for each fact, and see for yourself what early rounding costs.

After that, there are a few objects that aren't numbers or text at all. One of them stands for "nothing here", and it's more useful than it sounds.

## Production notes

Hold the first slide for three seconds before showing the output. On "What really gets stored", highlight the stage being described. In V3, stop before the third addition. Read long decimals as described in the narration, not digit by digit.
