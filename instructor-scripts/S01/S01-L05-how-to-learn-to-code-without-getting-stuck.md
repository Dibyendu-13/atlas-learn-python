# S01-L05 · How to learn to code without getting stuck

| | |
|---|---|
| Length | 6 minutes (about 780 spoken words) |
| Type | concept |
| Prerequisites | S01-L04 From your code to the processor: what the interpreter does |

## Learning objectives

- Apply a get-unstuck routine when an exercise resists you

## Slides and narration

### How to learn to code without getting stuck

:::slide
Or rather: how to get **unstuck**
:::

It's going to happen, so let's talk about it now. You'll be forty minutes into an exercise. You've changed six things, and now there's a completely different error. You can't remember what the original code said. And a little voice tells you that everyone else finds this easy.

That voice is wrong. Everybody who writes code gets stuck. People with twenty years of experience get stuck. They're just stuck on harder problems, and they've got a routine. So let's give you one.

### Think about a broken lamp

:::slide
- Is it plugged in?
- Does another bulb work?
- Does another socket work?

**Each test rules something out**
:::

If a lamp stops working, you don't rewire the house. You check the plug. You try another bulb. You try a different socket. Each little test rules something out, until there's only one explanation left.

That's all debugging is. Small, cheap tests. The difference is that a lamp has about four parts, and a program can have thousands of lines. So we need a way to make the problem lamp-sized.

### The routine

:::slide
![](V1)
:::

Five steps. One, read the message. Start with the last line, and read it as though somebody's trying to help you, because they are.

Two, say what you expected. "I expected this. Instead, I got that." If you can't finish the first sentence, you've learned something important. The problem isn't the code. You need to go back to the idea.

Three, make it smaller. If ten lines fail, do the first five work? Cut away everything you don't need.

Four, change one thing at a time. If you change three things and it works, you won't know why.

And five, ask a precise question. By then you can explain the problem so clearly that you'll often answer it yourself, halfway through the sentence.

### Watch the routine work

:::slide
```python
total = 70 + 80 + 90
average = total / 2
print(average)
```

Expected **80** · Got **120.0**
:::

Let's try it. Sofia's averaging three test scores: seventy, eighty and ninety. She expects eighty. She gets a hundred and twenty.

There's no error message, so it's a logic error. And look at the number. The average is higher than every single score. That can't be right, and it's a useful clue.

Now make it smaller. Is the total right? Seventy, eighty and ninety make two hundred and forty. Good. So the first line's innocent, and the trouble must come after it. That leaves one line. And there it is: three scores, divided by two. She changes that two to a three, runs it, and gets eighty.

She didn't stare at the whole program and hope. She proved half of it was fine, and looked at the other half.

### Ask a question people can answer

:::slide
> My code doesn't work. Help?

> I'm averaging 70, 80 and 90. I expected 80 and got 120.0. The total is right. What's wrong with the division?
:::

Sometimes you'll still need help. Compare these two questions. "My code doesn't work." Nobody can answer that. The second says what you're doing, what you expected, what you got, and what you've already checked. Somebody can answer that in ten seconds.

The same goes for AI assistants. They're good at explaining errors, and sometimes they're confidently wrong. While you're learning, ask for a hint or an explanation, and not the finished answer.

### Use a timer

:::slide
1. **15 minutes** alone, using the routine
2. One hint, then **10 more**
3. Solution, up to the **first surprise**
4. Again **tomorrow**, from an empty file
:::

How long should you struggle? Long enough to learn, and not so long that you hate it. Try this. Fifteen minutes on your own, with the routine. Then open one hint, and take ten more. If you're still stuck, read the solution, but only until you hit the first thing you didn't know. Then close it and finish by yourself.

And the part that makes it stick: do the same exercise again tomorrow, starting from nothing.

That's the end of section one. You know what a program is, how Python runs it, and what to do when it fights back. Next, we write some real Python, and you won't even need to install anything for the first one.

## Production notes

Light up the steps on V1 as each is spoken. On the example slide, circle the total first, then the 2 in the second line.
