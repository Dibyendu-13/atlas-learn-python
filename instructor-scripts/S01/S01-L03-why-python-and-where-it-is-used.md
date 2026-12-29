# S01-L03 · Why Python, and where it is used

| | |
|---|---|
| Length | 6 minutes (about 780 spoken words) |
| Type | concept |
| Prerequisites | S01-L02 What programming really is: precise instructions |

## Learning objectives

- Name real uses of Python and cases where it is a poor fit

## Slides and narration

### Why Python, and where it is used

:::slide
Choosing a tool, not a winner
:::

If you ask the internet which programming language to learn first, you won't get an answer. You'll get an argument. People feel strongly about this. And beginners can lose weeks choosing a language when they could have been learning one.

So let's skip the argument and ask a better question. What does Python make easy, and what does it make hard?

### Python is a van

:::slide
- **Bicycle:** small, light, goes anywhere
- **Racing car:** as fast as possible
- **Van:** easy to drive, carries almost anything
:::

Think about vehicles. A bicycle, a racing car and a van are all good. None of them is the best. It depends what you're carrying and where you're going.

Python's the van. It's comfortable, it carries nearly anything, and it gets most jobs done without fuss. It won't win a race. But here's where the comparison breaks down. Python can borrow parts from faster languages. So quite often there's a racing engine hidden inside the van, and you never have to touch it.

### You can already read it

:::slide
```python
names = ["Lena", "Omar", "Yuki"]
for name in names:
    print("Hello", name)
```
:::

Here's a complete Python program. Have a guess at what it does.

There's a list of three names. For each name in that list, it prints "Hello", and then the name. So we get hello Lena, hello Omar, hello Yuki. You could read that before anyone taught you how. That's a big part of why Python is such a good first language. There's very little decoration, so your attention goes to the idea and not the punctuation.

It also comes with a huge toolbox, called the standard library, for things like dates, files and email. And beyond that, other people share thousands more tools. By the way, the name comes from Monty Python, the comedy group. Not the snake.

### Where it fits, and where it doesn't

:::slide
![](V1)
:::

So where does Python shine? Automating boring work with files and reports. Running the part of a website you don't see, behind the scenes. Analyzing data. Machine learning and AI. And acting as the glue between other systems.

Where would you choose something else? If the code has to run inside a web page, that's JavaScript's home. If it's a tiny sensor with hardly any memory, you'd probably use C or Rust. If it's controlling the brakes in a car, you need guaranteed timing, and that's a very different kind of engineering.

And sometimes you don't need a program at all. If you want to add up forty numbers once, open a spreadsheet and get on with your day.

### "But isn't Python slow?"

:::slide
- Many programs mostly **wait**
- Fast libraries do the **heavy lifting**
- When speed matters: **measure**, don't guess
:::

You'll hear this one a lot, so let's deal with it fairly. For raw calculation, yes, Python is usually slower than something like C.

But think about what most programs actually do. They wait. They wait for a website to answer, or a database, or a person to click a button. A faster language doesn't make the website answer sooner. And when there really is heavy calculation, Python usually hands it to a library that was written in one of those faster languages.

So speed is sometimes a real problem, and later in the course you'll learn to measure it. It just isn't a reason to avoid starting.

### Your ideas will travel

:::slide
Decisions · Repetition · Functions · Data

**Learn them once, use them in any language**
:::

One last worry to put to rest. What if you choose Python, and later you need something different?

Then you'll be fine. Decisions, repetition, functions, organizing data: those ideas exist in almost every language. The first language teaches you to program. The second mostly teaches you new spelling. The only real mistake is switching every three weeks and never getting past the beginning.

In the exercise you'll match some jobs to tools and defend your choices. After that, we'll follow a line of Python on its journey from your screen all the way down to the machine.

## Production notes

On V1, reveal the left column first, then the right. Pause for two seconds after "Have a guess at what it does".
