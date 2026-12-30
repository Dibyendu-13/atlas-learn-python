# How to learn to code without getting stuck

## In one minute

Being stuck is a normal part of programming, not a sign that you are bad at it. What separates people who continue from people who quit is having a routine. Yours has five steps: read the message, say what you expected, make the problem smaller, change one thing at a time, and then ask a precise question. Use a time limit so that effort does not turn into suffering.

## The problem

You have been on the same exercise for forty minutes. You changed six things at once, and now there is a *different* error. You are no longer sure what the original code said. A voice in your head says that other people find this easy.

They do not. Every developer spends time stuck, including those with twenty years of experience. They are simply stuck on harder things, and they have a routine.

## The idea

When a lamp does not work, you do not rewire the house. You check whether it is plugged in, try another bulb, then try another socket. Each test rules something out. Debugging is the same: a series of small, cheap tests.

The comparison breaks because a lamp has a handful of parts and a program may have thousands of lines. That is why the third step, making the problem smaller, matters so much.

![The get-unstuck routine in five steps](../../diagrams/S01/S01-L05-V1.svg)

### Step 1: Read the message

Read the last line of the error first, slowly, as if it were written by someone trying to help. It usually names the problem and the line.

### Step 2: Say what you expected

Complete two sentences: "I expected …" and "Instead, I got …". If you cannot complete the first one, you have found the real problem: you need to go back to the idea, not the code.

### Step 3: Make it smaller

Remove everything that is not needed to show the problem. If ten lines fail, do the first five work? Half the time, you will find the answer while cutting.

### Step 4: Change one thing at a time

If you change three things and it works, you do not know why. If it still fails, you do not know which change made it worse. Change one thing, run it, and look.

### Step 5: Ask a precise question

By now you can explain the problem clearly, and that alone often solves it. Some developers explain their code to a rubber duck on the desk for exactly this reason.

## See it work

Sofia writes a program to average three test scores, 70, 80 and 90. She expects 80.

```python
total = 70 + 80 + 90
average = total / 2
print(average)
```
```output
120.0
```

She follows the routine:

1. **Message:** there is no error, so this is a logic error.
2. **Expected:** "I expected 80. Instead, I got 120." An average higher than every score is impossible, which is a strong clue.
3. **Smaller:** is `total` right? 70 + 80 + 90 is 240. Yes. So the problem must be after that line.
4. **One change:** there are three scores, but line 2 divides by 2. She changes 2 to 3.

```python
total = 70 + 80 + 90
average = total / 3
print(average)
```
```output
80.0
```

She never needed step 5. Notice that she did not stare at the whole program. She proved that one half was fine and looked at the other.

### Asking well

Compare two questions.

> My code doesn't work. Can someone help?

> I'm averaging 70, 80 and 90. I expected 80 but I get 120.0. The total is 240, which is right. Here are my three lines. What is wrong with the division?

The second one can be answered in ten seconds.

### Using an AI assistant

AI assistants can explain an error message well, and they can also be confidently wrong. While you are learning, ask for a *hint* or an *explanation* instead of the finished code. If you do see a full solution, close it and write your own from memory. If you cannot, you have not learned it yet.

## Try it interactively

Use the time-limit rule on your next difficult exercise.

1. **Set a timer for 15 minutes** and work through steps 1 to 4.
2. **When it rings,** open one hint. Work for 10 more minutes.
3. **Still stuck?** Read the solution until you find the *first* thing you did not know. Close it, and finish on your own.
4. **Tomorrow,** do the exercise again from an empty file.

Write one line in a study log: what you were stuck on, and what the cause was. After a month, you will see the same three or four causes again and again.

## Common mistakes

**Changing things at random until it works.** You may get past this exercise, but you will meet the same problem next week.

**Reading the solution after two minutes.** The struggle is where learning happens. Give it a fair try.

**Refusing to look after two hours.** That is not discipline; it is a slow way to become discouraged. Use the timer.

**Working while exhausted.** Many bugs solve themselves during a walk or a night's sleep.

## In industry

Teams have written rules about being stuck. A common one: try alone for a fixed time, such as 30 minutes, then ask. Not asking wastes days. Asking immediately interrupts others and leaves you no wiser. Bug reports at work contain the same three things as Sofia's question: what was expected, what happened, and the smallest example that shows it.

## Interview questions

<details><summary>How do you approach a bug you do not understand?</summary>

Describe a method: reproduce it reliably, state expected and actual behavior, narrow it down by halves, change one thing at a time, confirm the cause, then fix it and add a test so that it cannot return. A short true example makes the answer convincing.

</details>

<details><summary>When do you ask for help?</summary>

After a fixed amount of focused effort, and with evidence. Say what you tried and what you ruled out. Interviewers want to hear that you will neither struggle silently for days nor interrupt at the first obstacle.

</details>

## Quick reference

**The get-unstuck routine**

1. Read the message, last line first.
2. "I expected … Instead, I got …"
3. Make the problem smaller.
4. Change one thing at a time.
5. Ask a precise question.

**Timer:** 15 minutes alone, one hint, 10 more minutes, then the solution up to the first surprise. Repeat the exercise tomorrow.

## Sources

- [Python tutorial: errors and exceptions](https://docs.python.org/3/tutorial/errors.html), which explains why the last line of an error message matters most. Checked 2026-12-30.
- The time limits are practical suggestions, not research findings. Adjust them to suit you.
