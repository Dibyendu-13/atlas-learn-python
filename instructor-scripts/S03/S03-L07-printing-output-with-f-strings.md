# S03-L07 · Printing output with f-strings

| | |
|---|---|
| Length | 9 minutes (about 900 spoken words) |
| Type | live-coding |
| Prerequisites | S03-L06 Converting between types |

## Learning objectives

- Format readable output with f-strings

## Slides and narration

### Printing output with f-strings

:::slide
```text
Our 24 panels made 31.746 kWh ( 1.3227499999999999 each ).
```

What's wrong with this sentence?
:::

A school puts solar panels on its roof, and wants a sentence on the screen in the entrance hall. Here's a first attempt. Every number in it is correct. And it still looks careless.

There are odd gaps inside the parentheses. And one point three two two seven four, then a whole row of nines? Nobody walking past with a coffee needs that. So the program is right, and the output is wrong. Let's fix the output.

### What we've been doing

:::slide
```python
panels = 24
energy = 31.746
print("Our " + str(panels) + " panels made "
      + str(energy) + " kWh.")
```
:::

We already have two ways to do this. Give print several things with commas between them, and it adds a space at every comma, whether you want one or not. That's where the gaps came from.

Or join the pieces with plus. Now you control the spaces, but look what happens to the sentence. It's in there somewhere, hiding among the quotes and the plus signs. Miss one call to str, and it stops with an error.

### Mark the gaps

:::slide
```python
panels = 24
energy = 31.746
print(f"Our {panels} panels made {energy} kWh.")
```
```output
Our 24 panels made 31.746 kWh.
```
:::

Here's the better way. Write the sentence as you'd like to read it. Wherever a value belongs, leave a gap in curly braces, and put the name inside. Then put one letter, f, before the opening quote. F for formatted.

It's like a printed certificate. "Awarded to", blank. "On", blank. The wording stays and the blanks change. And notice what we didn't need. No plus signs, and no converting to text. Python does that as it fills each gap.

Where does the certificate comparison run out? A blank on paper holds whatever somebody writes there. A gap in an f-string can also do a calculation.

### What, then how

:::slide
![](V1)
:::

There's a second half to each gap, and it's optional. After the value, you can add a colon, and then say how it should look.

So before the colon: what to show. After the colon: how to show it.

The one you'll use most is point two f. It means two digits after the decimal point, always two, even if they're zeros. That's what you want for money. Four point five looks unfinished on a price tag. Four point five zero looks like a price.

And yes, there's an f again. This one stands for fixed-point. It's unrelated to the f in front of the quote. Two jobs, one letter.

### The finished sentence

:::slide
```python
panels = 24
energy = 31.746
each = energy / panels
print(f"Our {panels} panels made {energy:.1f} kWh")
print(f"({each:.2f} each).")
```
```output
Our 24 panels made 31.7 kWh
(1.32 each).
```
:::

Let's use that on our school. One decimal is plenty for the energy, so we ask for point one f. For the average, two.

Now the parentheses sit where they should, because we typed every space ourselves. And I've given the average its own name. We could have done that division inside the braces, and for something short, that's fine. But when a sentence fills up with arithmetic, it gets hard to read again, and readability was the whole reason we came here.

### Large numbers

:::slide
```python
yearly_energy = 11587.3
price = 0.24
saved = yearly_energy * price
print(f"Energy this year: {yearly_energy:,} kWh")
print(f"Money saved: {saved:,.2f}")
```
```output
Energy this year: 11,587.3 kWh
Money saved: 2,780.95
```
:::

Over a whole year, the numbers get bigger, and long rows of digits are hard on the eyes. Put a comma after the colon, and Python separates the thousands.

Can you have both? You can. Comma first, then point two f. So our savings come out as two thousand, seven hundred and eighty, point nine five. That's a line you could put in a report.

### Showing is not changing

:::slide
![](V2)
:::

Now, the most important idea in this lesson. Pause here and predict something for me. We divide ten by three, and print the result with two decimals. It shows three point three three. Then we print three times the share. Do we get ten, or nine point nine nine?

Watch the names on the right. We've printed three point three three, but look at share. It's still that long number, with all its digits. The format changed what we saw, and nothing else. So three shares make ten.

If you ever want to calculate with the short number, that's a job for round, and it's a separate decision. Keep the two apart in your mind. You'll be making that choice at the end of this section, with real money on the table.

### Two ways it goes wrong

:::slide
```python
energy = "31.746"
print("Made {energy} kWh")
```
```output
Made {energy} kWh
```

With `f` and `:.2f` added:

```text
ValueError: Unknown format code 'f'
for object of type 'str'
```
:::

There are two mistakes you're likely to meet. The first is quiet. Forget the f before the quote, and Python prints your curly braces as ordinary text. No error at all. So if you ever see braces in your output, check for the missing f.

The second is louder. We add the f, we ask for two decimals, and we get a value error. Read it slowly. Unknown format code f, for an object of type str. In other words, "you asked for decimals, but this is text."

Look up at line one. There are the quote marks. The format was never the problem. The type was. Convert to a float first, and then format.

### Your turn

:::slide
**Before** the colon: what

**After** the colon: how

The value itself **never changes**
:::

In the practice, you'll turn two meter readings into an electricity bill that somebody might be happy to receive. And the stretch has a small puzzle: a bill where every line is right, and the total still looks wrong.

So far, all our values have been typed into the program by us. Next time, we'll let the person using it answer instead.

## Production notes

Highlight the two different letters f in separate colors on "What, then how". Pause three seconds after "ten, or nine point nine nine?" before stepping the trace. Say "kilowatt hours" for kWh if it is read out.
