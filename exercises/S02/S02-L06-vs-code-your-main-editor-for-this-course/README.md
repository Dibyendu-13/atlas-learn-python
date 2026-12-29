# Practice: VS Code: your main editor for this course

## Warm-up

Answer without opening VS Code:

1. Which of the three parts runs your code: the editor, the extension or the interpreter?
2. A program pauses at a breakpoint on line 4. Has line 4 run?
3. You change a number, run the file in the terminal and get the old answer. What do you check first?

## Main exercise

A bicycle shop rents a bicycle for 6 an hour, plus a helmet for 3. The helmet is paid for **once**, however long the rental lasts. A customer rents both for 4 hours, so the bill should be 27.

The file `starter.py` in this folder runs without any error and shows a different number.

1. Copy `starter.py` into your `python-course` folder and open it in VS Code.
2. Check the interpreter, then run the file. Write down what it shows.
3. Put a breakpoint on the first line and start the debugger.
4. Move forward one line at a time. Before each step, say what the new value *should* be. Stop at the first value that surprises you.
5. Fix that one line and run the file again.

Write down which line was wrong and how you knew. "I looked at it" does not count: name the value you expected and the value you saw.

## Stretch

The shop now sells a rental for 1 hour. Before you fix anything, predict what the **original** `starter.py` shows for `hours = 1`, and what the correct bill is. What does this tell you about testing a program with only one example?

## Hints

<details><summary>Hint 1: what to expect</summary>

Work out the bill on paper in two parts: the bicycle alone, then the bicycle and the helmet. Compare each part with the values in the debugger.

</details>

<details><summary>Hint 2: the line</summary>

One of the two calculations is right. The other uses `hours` where hours should not matter.

</details>
