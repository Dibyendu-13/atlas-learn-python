# S03-L08 · Reading input from the user

| | |
|---|---|
| Length | 7 minutes (about 700 spoken words) |
| Type | live-coding |
| Prerequisites | S03-L07 Printing output with f-strings |

## Learning objectives

- Read keyboard input and convert it to the right type

## Slides and narration

### Reading input from the user

:::slide
```python
plants = 6
liters_each = 1.5
print(f"{plants * liters_each:.1f} liters")
```

Correct for exactly **one** balcony
:::

This program tells you how much water a balcony garden needs for a week. Six plants, a liter and a half each, nine liters. It works.

Then Leila wants to use it, and she has eleven plants. What does she do? Open your code and edit line one? Most people who use a program will never see its code. So the program has to ask.

### Asking a question

:::slide
```python
name = input("What is your name? ")
print(f"Hello, {name}!")
```

In the terminal:

```text
What is your name? Leila
Hello, Leila!
```
:::

That's what input is for. Print sends text out. Input brings text in.

The words in the brackets are called the prompt. That's the question people see. Then the program stops and waits. It'll wait all day. When Leila types her name and presses Enter, whatever she typed becomes the value, and we name it.

One small thing about the prompt: there's a space before the closing quote. Without it, her answer would be squashed against the question mark.

### It always gives you text

:::slide
```python
plants = input("How many plants? ")
print(plants * 2)
```

Leila types `6`. What appears?
:::

Now for the surprise. We ask how many plants. Leila types six. We print twice that. What appears on the screen? Decide before I tell you.

Not twelve. Sixty-six.

Input always gives you text. Always. She pressed the six key, and we received the character six, in quotes. And in Python, text times two means repeat it. So we got six, six, and no warning whatsoever.

Why doesn't Python work out that it's a number? Because it can't know what you meant. It might be a quantity. It might be a house number, or part of a password. So you get exactly what was typed, and you decide.

### From keys to a number

:::slide
![](V1)
:::

And you already know how to decide. That's why we did conversions first. Keys go in, input hands you text, and int or float turns that text into a number. Only then do you calculate.

### Ask and convert

:::slide
```python
# In two steps
plants_text = input("How many plants? ")
plants = int(plants_text)

# In one line
plants = int(input("How many plants? "))
```
:::

You can write that as two steps, with a name for the text and a name for the number. While you're learning, that's a good way to do it, because you can look at each one.

But you'll see the one-line version everywhere, so let's read it. Start in the middle and work outward. First, input asks the question and gets the text. That text goes straight into int. And the number that comes out gets the name plants.

### Watch the types

:::slide
![](V2)
:::

Here's the finished garden program, with Leila's answers already typed. Follow the names.

Her name arrives, and it's text. Good, we want text. Next, the plants. No quote marks this time, so int has done its work. Then the liters. Those are measured, not counted, so we used float, and one and a half survives.

Eleven plants, one and a half liters each. Sixteen and a half liters a week. And if her neighbor has forty plants, nobody has to touch the code.

### When you forget

:::slide
```python
plants = input("How many plants? ")
print(plants + 1)
```
```text
TypeError: can only concatenate str
(not "int") to str
```
:::

Let's forget the conversion on purpose. This time we add one, and Python does complain. Can only concatenate str. Concatenate is a long word for join end to end. So Python's saying: "you've given me text on the left, so I can only join more text to it."

Which line is the error on? Line two. And which line needs fixing? Line one. That's where int is missing. Keep hold of that idea, because the next lesson depends on it.

### Someone types "six"

:::slide
`int("six")` stops with a **ValueError**

For now, that's **expected**
:::

You might be wondering what happens if Leila types the word six. The conversion fails, and the program stops. That's not very polite, but it's honest, and we don't have the tools to do better yet. Checking an answer and asking again comes later in the course. Until then, a clear prompt is your best defense.

### Your turn

:::slide
**Ask** with a clear prompt

**Convert** with `int` or `float`

**Then** calculate
:::

In the practice, you'll build a paint calculator that asks for the size of a wall and tells you how much to buy.

Then we'll look at something you've already met a few times today: error messages. They're far more helpful than they look.

## Production notes

Show a real terminal for the first run and leave the cursor blinking for two seconds before typing. Pause three seconds after "Decide before I tell you."
