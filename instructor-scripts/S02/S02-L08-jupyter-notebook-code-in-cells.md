# S02-L08 · Jupyter Notebook: code in cells

| | |
|---|---|
| Length | 7 minutes (about 700 spoken words) |
| Type | live-coding |
| Prerequisites | S02-L07 PyCharm: a tour of the alternative |

## Learning objectives

- Run cells and avoid out-of-order execution bugs

## Slides and narration

### Jupyter Notebook: code in cells

:::slide
```text
[1]:  kilograms = 10
[3]:  kilograms = kilograms - 3
[4]:  print("Kilograms left:", kilograms)

      Kilograms left: 4
```
:::

Ten kilograms of coffee. Take away three. How many are left?

This page says four.

There's no error, and every line is correct. This is a real kind of bug, it's fooled plenty of experienced people, and it only happens in notebooks. There's a clue on the screen, if you can spot it. We'll come back to it.

### What's a notebook?

:::slide
A document made of **cells**

- Code, with its result directly below
- Text, to explain what you're doing

Run a cell: **Shift + Enter**
:::

A notebook is a document that can run. It's made of cells. You type some code in a cell, press Shift and Enter, and the result appears right underneath it. Then you write the next one.

People who work with data love this. You can try something, look at it, change your mind, and write a note about what you found, all on one page. And you can try it in your browser today, with nothing to install. The link's in the lesson.

### The page and the memory

:::slide
![](V1)
:::

Now here's the part that explains our mystery. Behind the page, there's a running Python, and it's called the kernel. When you run a cell, you're sending it a message: do this now. It does it, and it remembers the result.

So there are two things. There's the page, which you can see. And there's the memory, which you can't.

Think of a whiteboard in a coffee roastery, showing how much is left. Next to it there's a card that says: take three kilograms, and update the board. If you follow that card twice, the board changes twice. But the card looks exactly the same as before. The page is the card. The memory is the board.

### Solving the mystery

:::slide
```python
kilograms = 10
kilograms = kilograms - 3
kilograms = kilograms - 3
print("Kilograms left:", kilograms)
```
:::

Did you spot the clue? Look at the numbers in the brackets. One, three, four. There's no two.

Those numbers count the runs. Aisha ran the middle cell, and that was number two. Then she wasn't sure it had worked, so she ran it again. Now it says three.

Here's what the kernel really did, written as an ordinary script. Ten. Take away three. Take away three again. So what's left? Four. The computer was right all along. It was the page that gave us the wrong story.

### Watch the memory

:::slide
![](V3)
:::

Step through it, and keep your eye on the memory panel. Ten. Then seven. And now the same instruction arrives for a second time, but it doesn't start from ten. It starts from whatever's there. So seven becomes four.

Any line that changes its own value has this problem. Run it once more, and you get one more change. So here's a neat way around it. Give the result a new name. If the starting amount never changes, you can run that cell all day, and you'll get the same answer.

### It worked yesterday

:::slide
```text
NameError: name 'price' is not defined
```

The cell was **deleted**

The value stayed in **memory**, until today
:::

The same trap has a second form. You create a price in one cell, and use it in another. Then you tidy up, and you delete the first cell. Everything still works! Deleting a cell from the page doesn't remove its value from the memory.

You go home. The next morning you open the notebook, the kernel starts with an empty memory, and suddenly price isn't defined. It worked yesterday. When you hear yourself say those words, think about the cells you deleted.

### The cure

:::slide
![](V2)
:::

Luckily, one habit fixes both. In the Run menu, there's a command to restart the kernel and run all the cells. It wipes the memory, and then it goes down the page from top to bottom, exactly as a stranger would.

If you get the same results, the page is telling the truth. If something changes, or something breaks, be glad. You found it before your colleague did.

So do that before you trust a result, and always before you share one.

### Your turn, and what's next

:::slide
Page order is not run order

**Restart and run all** before you trust it

Next: your own first programs
:::

In the practice, you'll get a notebook with its numbers out of order, and you'll work out what its author really did. It's detective work, and all the evidence is in the brackets.

And look at how far you've come. You've got Python on your own machine, a terminal that you can find your way around, and an editor that runs your code. The tools are ready. In the next section, we start writing programs of our own.

## Production notes

Show the opening page for four seconds after "This page says four". Highlight the bracket numbers only when they are mentioned. Say "eye-pie-en-bee" if the file ending is read aloud.
