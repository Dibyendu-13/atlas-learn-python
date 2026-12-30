# What programming really is: precise instructions

## In one minute

A program is a list of exact instructions that turns some **input** into some **output**. The computer follows those instructions literally. It has no common sense, never guesses what you meant and never gets bored. Programming is therefore less about mathematics than about saying precisely what you want, in small enough steps.

## The problem

Try writing instructions for making a jam sandwich. Most people start like this:

1. Take two slices of bread.
2. Put jam on the bread.
3. Put the slices together.

Now imagine something that follows those words exactly, with no experience of sandwiches. "Put jam on the bread" could mean placing the closed jar on the loaf. Nobody said to open the jar, use a knife or face the jam inward.

A person fills those gaps without noticing. A computer cannot. Learning to notice the gaps is the first real programming skill.

## The idea

Almost every program, from a calculator to a banking system, has the same shape.

![Input goes into processing, which produces output](../../diagrams/S01/S01-L02-V1.svg)

- **Input** is what the program receives: a key press, a file, a tap on a screen, a temperature reading.
- **Processing** is what it does with the input: calculate, compare, sort, decide, remember.
- **Output** is what comes out: text on screen, a sound, a saved file, a message to another computer.

A washing machine is a good comparison. You put in clothes and choose a setting. It follows a fixed sequence and gives you clean clothes. The comparison stops working because a washing machine does one job, while a computer does whatever job its current program describes.

### Three kinds of instruction

You can describe a surprising amount with three building blocks:

| Building block | Meaning | Everyday example |
|---|---|---|
| **Sequence** | Do this, then that | Boil water, then add the tea |
| **Decision** | If something is true, do this; otherwise do that | If it is raining, take an umbrella |
| **Repetition** | Do this again until something changes | Stir until the sugar dissolves |

Everything you build in this course combines these three.

An exact set of steps for solving a problem is called an **algorithm**. An algorithm written in a language a computer can run is a **program**. The written text of the program is called **code**.

## See it work

You do not need to understand Python yet. Just notice the shape. This program works out the total for some cinema tickets.

```python
tickets = 3
price = 12
total = tickets * price
print(total)
```
```output
36
```

The first two lines are the input, written directly into the program. The third is the processing; `*` means multiply. The last is the output; `print` shows something on the screen.

Now add a decision. Groups of four or more get 10 off:

```python
tickets = 5
price = 12
total = tickets * price
if tickets >= 4:
    total = total - 10
print(total)
```
```output
50
```

You can nearly read it aloud: *if tickets is at least four, total becomes total minus ten*. Five tickets cost 60, and the discount makes it 50.

What if `tickets` were 4? And 3? For 4, the total is 48 and the discount makes it 38. For 3, the condition is not true, so the discount line is skipped and the answer is 36.

## Try it interactively

Step through the ticket program one line at a time. Before each press of **Next step**, predict two things: which line runs next, and whether `total` will change.

[Step through the ticket program](../../diagrams/S01/S01-L02-V2.html)

The highlighted line is the one *about to* run. Watch `total` appear, then change.

## Common mistakes

**Leaving out a step because it is obvious.** It is obvious to you. Ask: what would someone do who had never seen this before?

**Using vague words.** "A few", "soon", "a big number" and "sort it properly" all need exact meanings. How many? In which order?

**Forgetting the unusual cases.** What if there are no tickets? What if someone types "three" rather than 3? Most real bugs live in cases nobody thought about.

**Blaming the computer.** When a program does something strange, it nearly always did exactly what it was told. The useful question is "What did I actually say?"

## In industry

Much of a developer's day is spent on precision rather than typing. A manager asks for "a discount for big orders". Before writing code, a developer asks: How big? Before or after tax? Can it combine with a voucher? What about an order that is partly returned? Those questions save far more time than fast typing.

## Interview questions

<details><summary>What is an algorithm?</summary>

A finite, ordered set of unambiguous steps that solves a problem or produces a result. A recipe is a useful comparison, but a recipe can say "season to taste" and an algorithm cannot. A program is an algorithm expressed in a language a computer can execute.

</details>

<details><summary>A client says: "Show the best customers at the top." What do you ask?</summary>

What "best" means (total spent, number of orders, most recent order?), over what period, how many to show, what to do about ties, and whether refunds count. The interviewer is checking that you clarify before coding.

</details>

## Quick reference

| Term | Meaning |
|---|---|
| Program | Exact instructions a computer can follow |
| Code | The written text of a program |
| Algorithm | The exact steps that solve a problem |
| Input → processing → output | The shape of almost every program |
| Sequence, decision, repetition | The three building blocks |

**When stuck, ask:** What comes in? What should come out? What steps turn one into the other?

## Sources

- [Python tutorial: an informal introduction](https://docs.python.org/3/tutorial/introduction.html), with more small programs that calculate and print. Checked 2026-12-30.
- The examples were run on Python 3.14 when this lesson was validated. General definitions follow common computer-science usage.
