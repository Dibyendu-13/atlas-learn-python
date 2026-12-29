# Practice: The terminal: five commands you need

## Warm-up

Priya starts in `/home/priya`. Inside it is a folder `photos`, and inside that are two folders, `goa` and `oslo`. Predict what the last command shows:

```text
$ cd photos
$ cd goa
$ cd ..
$ cd oslo
$ pwd
```

## Main exercise

**A word hunt, without the mouse.** In the course files, this exercise has a folder called `hunt`. It contains more folders, and four of them hold a program called `clue.py`. Each one gives you a word and tells you where to go next.

1. Open a terminal and use `cd` to reach this exercise's folder: `exercises`, then `S02`, then the folder whose name starts with `S02-L05`. Use **Tab** to complete the long name.
2. Run `starter.py`. It tells you where to begin.
3. Follow the clues. Write down each word, and the command you used to get to it.
4. When you have all four words, start Python and `print` them in one line, in the order you found them.

Use only `pwd`, `ls`, `cd` and the command that runs Python.

## Stretch

You are standing in the last folder, `spice-stall`.

1. Return to `harbor` with a **single** `cd` command.
2. From `harbor`, run the clue in `market` *without moving*. (A path can stand in front of a file name.)
3. Without running it, predict what `python3 harbor/clue.py` does when you are already in `harbor`. Which path will the message show?

## Hints

<details><summary>Hint 1: lost?</summary>

Two commands always help: `pwd`, then `ls`. If you want to begin again, close the terminal and open a new one.

</details>

<details><summary>Hint 2: the single command</summary>

`..` can be used more than once, with a `/` between steps. From `spice-stall`, one `..` is `market`. What do you get with two? Then add the folder you want.

</details>
