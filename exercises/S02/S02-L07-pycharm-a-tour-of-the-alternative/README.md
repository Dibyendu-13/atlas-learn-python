# Practice: PyCharm: a tour of the alternative

## Warm-up

Match each question to the place in PyCharm that answers it: *the project panel*, *the Run window*, *the bar at the bottom*.

1. Which file did the last run use?
2. Which Python is this project using?
3. Which files belong to this project?

## Main exercise

A greenhouse has 5 benches with 14 pots on each. Three pots are broken and need no water. The program should report the number of pots to water.

1. Work out the right answer on paper.
2. Create a PyCharm project called `greenhouse`. (If you are staying with VS Code, use a new folder with that name.)
3. Add a Python file, and copy in the contents of `starter.py` from the course files.
4. Run it. Read the last line of the message and fix the cause.
5. Run it again. The message has gone. Is the answer right? If not, find out why and fix that too.

For each of the two mistakes, write down its kind (syntax, runtime or logic) and what told you that it was there.

## Stretch

After your first fix, the program ended with exit code 0 and was still wrong. A colleague suggests a rule: "If the exit code is 0, we can send the report to the customer." Write two or three sentences explaining what the rule catches, what it misses, and what you would add.

## Hints

<details><summary>Hint 1: the loud mistake</summary>

The message names the line and suggests a name. Compare the two spellings letter by letter.

</details>

<details><summary>Hint 2: the quiet mistake</summary>

The program calculates the number you need. Is that the number it prints?

</details>
