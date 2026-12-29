# S03-L06 · Converting between types

| | |
|---|---|
| Length | 8 minutes (about 800 spoken words) |
| Type | live-coding |
| Prerequisites | S03-L05 Booleans, None and checking a type |

## Learning objectives

- Convert values safely and predict when conversion fails

## Slides and narration

### Converting between types

:::slide
Is `"128"` a number?
:::

A small museum counts its visitors twice a day. A hundred and twenty-eight in the morning. Ninety-four in the afternoon. You write a tiny program to add them up, and it proudly reports twelve thousand, eight hundred and ninety-four visitors.

That's a busy day for a small museum. So what went wrong?

### Text that looks like a number

:::slide
```python
morning = "128"
afternoon = "94"
print(morning + afternoon)
```
```output
12894
```
:::

Look at the quote marks. The counting machine saved its numbers as text, so these are two strings. And plus, between two strings, means join them together. One-two-eight, followed by nine-four.

Notice there's no error. Nothing crashed. Joining text is a reasonable thing to want, so Python did it. The type decided the meaning, and the type was wrong for the job.

You'll meet this often, because text is how most data arrives. From files, from web pages, and soon, from the keyboard.

### Three converters

:::slide
| Write | You get |
|---|---|
| `int("128")` | `128` |
| `float("4.5")` | `4.5` |
| `str(128)` | `"128"` |
:::

Python gives you a converter for each type. Int builds a whole number. Float builds a number with a decimal point. And str, short for string, builds text.

I say "builds" on purpose. Think of a translator. You hand over a letter, and they write a new letter in another language. Your original hasn't changed. Now there are two.

Here's where that comparison ends. A translator who can't read a word might have a guess. Python won't. If it can't read the value, it stops.

### Keep the result

:::slide
![](V2)
:::

Let's watch that happen. Price is a string. You can see the quote marks. On the next line we convert it... and look at price. Still a string! We built a number, and then nobody put a name tag on it, so it was gone.

Now the third line. This time we convert, and we move the name price to the new number. The quote marks disappear. From here on, arithmetic works.

So a conversion on its own does nothing useful. Convert, and keep it.

### Fixing the museum

:::slide
```python
morning = int("128")
afternoon = int("94")
total = morning + afternoon
print("Visitors today: " + str(total))
```
```output
Visitors today: 222
```
:::

Back to the museum. We convert each count as soon as we have it, so everything after that is ordinary arithmetic. Two hundred and twenty-two. Much more believable.

Then on the last line, we go the other way. Why? Because we're joining the number to a sentence, and plus refuses to mix text with numbers. It'll add, or it'll join, but you have to choose. Turning the total into text makes our choice clear.

### Cutting is not rounding

:::slide
```python
tour_minutes = 47.9
print(int(tour_minutes))
print(round(tour_minutes))
```
:::

Here's one to predict. A tour takes forty-seven point nine minutes. What does int make of that? And what does round make of it? Decide on both before I tell you.

Int gives forty-seven. Round gives forty-eight.

Int doesn't look for the nearest whole number. It cuts off everything after the point, even when it's point nine. The word for that is truncation. Sometimes that's what you want. If you're asking how many full minutes have passed, forty-seven is the honest answer. But choose it. Don't let it happen to you.

### When Python refuses

:::slide
```python
ticket_price = "4.5"
print(int(ticket_price))
```
```text
ValueError: invalid literal for int()
with base 10: '4.5'
```
:::

Now for a real mistake. We've got a ticket price, four point five, stored as text. We need a number, so we reach for int. And we get a value error.

Hang on. Int was happy to shorten forty-seven point nine a moment ago. Why not this?

Because that was already a number. This is text, and int will only read text that's written as a whole number. It won't quietly throw away part of what you gave it.

Read the end of the message. It shows you the exact text that failed, and that's usually all you need. The fix here is float.

### Will it convert?

:::slide
![](V1)
:::

So before you convert, ask: does this text look like the type I'm asking for? Digits only? Int is fine, and spaces around them don't matter. A decimal point? Use float. A unit, a comma, or nothing at all? Expect an error.

And sometimes the right answer is not to convert. A postal code like oh-one-nine-five-oh looks like a number, but turn it into one and the zero at the front disappears. If you'd never do arithmetic with it, leave it as text.

### Your turn

:::slide
Convert **once**, when the value arrives

**Name** the result

Text to add up: a delivery van
:::

In the practice, a delivery company gives you three numbers, all stored as text. You'll decide which converter each one needs, and see what cutting and rounding do to the same weight.

Next, we'll deal with something untidy: all those plus signs and calls to str, needed for one short sentence. There's a much nicer way.

## Production notes

On the trace, pause on step two for two seconds so viewers can see that `price` still has quote marks. Say "int" to rhyme with "hint" and "str" as "stir" or "string"; stay with one throughout.
