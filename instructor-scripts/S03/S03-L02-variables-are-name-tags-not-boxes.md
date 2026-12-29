# S03-L02 · Variables are name tags, not boxes

| | |
|---|---|
| Length | 9 minutes (about 900 spoken words) |
| Type | live-coding |
| Prerequisites | S03-L01 Statements, comments and indentation |

## Learning objectives

- Predict what a name refers to after reassignment

## Slides and narration

### Variables are name tags, not boxes

:::slide
```python
high_score = 120
score_to_beat = high_score
high_score = 150
print(score_to_beat)
```

120 or 150?
:::

A game stores its high score: one hundred and twenty. Before the next match starts, it makes a note of the score to beat. Then someone plays brilliantly, and the high score goes up to one fifty.

So what's the score to beat? Is it still one twenty? Or did it follow the high score upwards?

Pick an answer, and be honest about how sure you are. If you're a little unsure, good. Let's get you a picture that settles it every time.

### Forget the box

:::slide
**Not** a box with a value inside

A **name tag** tied to an **object**

- One object can have several tags
- A tag can be moved
:::

You may have heard that a variable is a box, and you put a value in it. It's a friendly picture, and for one variable it's fine. With two, it starts giving you wrong answers.

Try this instead. Out in the computer's memory there are objects. A number is an object. A piece of text is an object. A variable is a name tag, tied to one of them with a bit of string.

That gives you two facts the box never could. One object can wear several tags. And you can untie a tag and tie it onto something else.

### Three lines, one picture

:::slide
![](V1)
:::

Let's follow three small lines of code from top to bottom.

First, a equals four. Python makes a tag called a, and ties it to four.

Second, b equals a. Here's the important moment. Python asks, what does a refer to? Four. So it ties a new tag, b, to that same four. Now there's one object wearing two tags. And notice that b isn't tied to a. There's no string between the tags themselves.

Third, a equals ten. The tag a comes off the four and goes onto the ten. And b? Nobody mentioned b. It's exactly where we left it, on the four.

That's called reassignment, and it only ever moves the name you write on the left.

### Right first, then left

:::slide
`name = something`

1. Work out the **right** side
2. Tie the name on the **left** to the result

Say: "a **now refers to** 10"
:::

So what does that equals sign really do? In math class, it states a fact: these two sides are the same. In Python, it's an action, and it has two steps.

Step one, work out the right side until there's a single object. Step two, tie the name on the left to it. Right first, then left.

It helps to change what you say in your head. Don't say "a equals ten". Say "a now refers to ten". The word "now" does a lot of work there. It reminds you that this happens at one moment, and later lines can change it.

### Back to the game

:::slide
```python
high_score = 120
score_to_beat = high_score
high_score = 150
print(score_to_beat)
```
```output
120
```
:::

With that picture, let's try our game again.

High score goes onto one twenty. On line two, the right side is worked out, and we get one twenty, so score to beat is tied to that same object. On line three, high score moves away to one fifty.

Nobody moved score to beat. So it's one twenty. When we run it, that's what we get.

If you said one fifty at the start, you were imagining a permanent link between the two names. There isn't one, and now you know where to look.

### Adding one to itself

:::slide
![](V3)
:::

Here's a line that upsets anyone who enjoyed algebra. Visitors equals visitors plus one. As an equation, it's nonsense. No number is one bigger than itself.

But you know it's not an equation. Right side first. Look up visitors, and we find forty. Add one, and we've got forty-one. Now the left side: move the visitors tag over to forty-one.

And please notice what didn't happen. The forty didn't grow. Numbers never change. We found a different number, and the tag moved to it. The old forty is left with no tag, and Python can tidy it away when it likes.

### A result isn't a formula

:::slide
![](V2)
:::

Now a trap for anyone who uses spreadsheets. We've worked three hours, at twenty an hour, so pay is sixty. Then the hourly rate rises to twenty-five.

Before we step on, what do you think happens to pay?

Watch the highlight. The rate moves to twenty-five. Pay stays at sixty. In a spreadsheet, that cell would remember its formula and update. A Python name remembers nothing about where its object came from. It was tied to a result, and the result was sixty.

If we want the new pay, we have to ask again. That's what the last calculation does, and there it is: seventy-five.

When a total looks out of date in your own programs, this is the first thing to check.

### Too early

:::slide
```python
print(high_score)
high_score = 120
```

`NameError: name 'high_score' is not defined`
:::

Let's make a mistake on purpose. I'm printing the high score, and on the line below, I'm creating it.

Python stops with a name error: high score is not defined. You might want to argue, because the name's right there on line two! But Python works from top to bottom. When it reached line one, no such tag existed yet.

So a name error means one of two things. Either you're too early, or you've spelled the name differently in two places. Check the order, then check the spelling.

### Your turn

:::slide
**Exercise:** swap two seats

`left_seat = right_seat`

`right_seat = left_seat`

Why does this lose someone?
:::

Here's your puzzle. Bruno's in the left seat and Hana's in the right one, and they'd like to swap. The two lines on screen look reasonable, and yet you end up with two Hanas and no Bruno.

Draw the tags on paper and find the moment he disappears. Then fix it. There's a tidy solution, and you already know everything you need.

You've also noticed that our names have been fairly long. That's on purpose. Next, we'll look at what makes a name good, and which names Python won't accept.

## Production notes

Animate V1 as three moves; the tag `a` must visibly leave the 4 while `b` stays still. In V2, pause for three seconds on the line that changes `hourly_rate`. Say the names `a` and `b` as letters. Read `high_score` as "high score", without mentioning the underscore.
