# S01-L02 · What programming really is: precise instructions

| | |
|---|---|
| Length | 7 minutes (about 910 spoken words) |
| Type | concept |
| Prerequisites | S01-L01 What you will build and how this course works |

## Learning objectives

- Describe a program as input, processing and output

## Slides and narration

### What programming really is: precise instructions

:::slide
Saying exactly what you mean
:::

Here's a small challenge. Tell someone how to make a jam sandwich. Easy, right? Take two slices of bread. Put jam on the bread. Put the slices together. Done.

Now imagine the listener has never seen a sandwich, and does precisely what you say. Nothing more. "Put jam on the bread." So they pick up the jar, still closed, and place it on top of the loaf.

And they're right! That's what you said.

### The listener with no common sense

:::slide
- Follows every word **literally**
- Never guesses what you meant
- Never gets tired or bored
:::

That listener is a computer. It has no common sense at all. It can't tell that you obviously meant to open the jar. But it has some wonderful qualities too. It never gets bored. It never skips a step because it's Friday afternoon. Give it good instructions, and it will follow them a million times without a complaint.

So programming isn't mainly about math, and it isn't about typing fast. It's about being precise. It's noticing the gaps that a human would fill in without thinking. And you can already do that. You just did it with the jam jar.

### Every program has this shape

:::slide
![](V1)
:::

Let's put some structure on this. Nearly every program you've ever used has the same shape. Something goes in. Something happens to it. Something comes out.

Think of a washing machine. Clothes go in, and you pick a setting. It follows a fixed series of steps. Clean clothes come out. A weather app is the same. Your location goes in, it looks up a forecast, and a little picture of a cloud comes out.

Where does the washing machine comparison fall apart? A washing machine does one job forever. A computer does whatever job its program describes. Change the instructions, and the same machine becomes a calculator, or a game, or a bank.

### Three building blocks

:::slide
- **Sequence:** boil water, then add the tea
- **Decision:** if it's raining, take an umbrella
- **Repetition:** stir until the sugar dissolves
:::

So what goes in the middle, in that processing step? Surprisingly few things. There's sequence: do this, then do that. There's decision: if something's true, do one thing, otherwise do another. And there's repetition: keep doing this until something changes.

Making tea has all three. You boil the water and then pour it, and the order matters. If someone wants milk, you add some, and if they don't, you leave it out. And you keep stirring until the sugar's gone. You've been running programs in your kitchen for years. You just never had to write one down.

That's it. Three building blocks. Everything you'll build in this course, right up to the AI projects, is a combination of those three.

### Your first look at real code

:::slide
```python
tickets = 5
price = 12
total = tickets * price
if tickets >= 4:
    total = total - 10
print(total)
```
:::

Let's look at some real Python. You're not expected to know how to write this yet. Just try to read it, as if it were slightly odd English.

There are five tickets, and each costs twelve. The total is tickets times price. Then there's a decision. If there are at least four tickets, take ten off the total. Finally, print means show it on the screen.

So before we run it, what will it show? Work it out. Go on, pause if you need to.

### Watch it run

:::slide
![](V2)
:::

Let's go one step at a time. Tickets is five. Price is twelve. The total becomes sixty. Now the question: is five at least four? Yes, it is, so we do the line underneath, and the total drops to fifty. And that's what appears.

Now change it in your head. What if there were three tickets? The total would be thirty-six. Is three at least four? No. So the discount line is skipped completely, and thirty-six is the answer.

You just traced a program. That's a real skill, and professional developers do it every day.

### When it goes wrong

:::slide
> "Give a discount for big orders."

- How big?
- How much?
- Before or after tax?
:::

One more thing, because it'll save you a lot of frustration. When a program does something strange, the computer almost certainly did exactly what it was told. So the useful question isn't "why is it broken?" It's "what did I actually say?"

It happens at work too. Someone asks for a discount on big orders. That sounds clear until you ask: how big? How much off? Before tax, or after? Asking those questions is programming, even though nobody's touched the keyboard.

### Your turn

:::slide
**In:** what comes in?

**Out:** what should come out?

**Steps:** how do you get from one to the other?
:::

In the exercise, you'll write exact instructions for an everyday task, and then try to break them. It's more fun than it sounds.

Next up: with hundreds of programming languages out there, why are we choosing Python? And when would Python be the wrong choice?

## Production notes

Play V2 in time with the walkthrough: one step per sentence. Pause for three seconds after "pause if you need to".
