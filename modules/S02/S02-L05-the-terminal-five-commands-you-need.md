# The terminal: five commands you need

## In one minute

A terminal is always "standing" in one folder, called the **current folder**. Four commands help you move: `pwd` says where you are, `ls` lists what is there, `cd` takes you somewhere else and `mkdir` makes a new folder. The fifth starts Python on a file: `python3 main.py`, or `py main.py` on Windows. Most beginner problems with running a program come down to one thing: the terminal is standing in the wrong folder.

## The problem

You have a program called `main.py`. You can see it on your screen. You open a terminal, type the command to run it, and get this:

```text
$ python3 main.py
python3: can't open file '/home/mateo/main.py': [Errno 2] No such file or directory
```

But the file *exists*. You are looking at it!

Both statements are true. The file exists, and it is not where the terminal is looking. To fix this, you need to know where the terminal is, and how to move it.

## The idea

Your files live in folders, and folders can contain other folders. Drawn from the top down, they look like a building with rooms inside rooms. A terminal is a person standing in one of those rooms.

![The current folder, its parent and a folder inside it](../../diagrams/S02/S02-L05-V1.svg)

- The **current folder** is the room you are in. (*Directory* is another word for folder. The two mean the same.)
- `..` means the folder one level up, the one that contains the room you are in.
- A **path** is a written address, such as `/home/mateo/trips/lisbon`.

When you type a file name with nothing else, the terminal looks *only in the current room*. It does not search the building. The comparison breaks at the size of a step: a person walks through every room on the way, while `cd` can jump across the whole building in one go.

### The five commands

| Command | Read it as | What it does |
|---|---|---|
| `pwd` | print working directory | Shows the path of the current folder |
| `ls` | list | Shows what is in the current folder |
| `cd folder` | change directory | Moves you into a folder |
| `mkdir name` | make directory | Creates a new, empty folder |
| `python3 file.py` | run | Starts Python on a file |

**On Windows**, use PowerShell, where the first four work as shown. For the fifth, type `py file.py`. The older Command Prompt does not know `pwd` or `ls`.

**On Linux**, if you added a second Python in S02-L04, type `python3.15` where this course says `python3`.

This course writes `$` for the terminal's prompt. Yours may end in `%` or `>`. Do not type it.

## See it work

Mateo has a folder called `trips` with a program in it. Here is his session. Before you read each reply, predict it.

```text
$ pwd
/home/mateo
$ ls
music  notes.txt  trips
$ cd trips
$ ls
lisbon  packing.py
```

- `pwd` told him where he started. On Windows the path would look like `C:\Users\Mateo`, and on a Mac like `/Users/mateo`.
- `ls` showed three things: two folders and a file.
- `cd trips` printed nothing. In a terminal, silence usually means success.
- The second `ls` gave a different answer to the same command, because he had moved.

Now he can run the program, since it is in the room with him:

```text
$ python3 packing.py
Pack: passport
Pack: charger
Bags: 1
```

![Moving into a folder and running a program](../../diagrams/S02/S02-L05-V2.svg)

This is what the file contains. You met `print` in the browser. The difference is that these lines are saved, so he can run them again tomorrow.

```python
print("Pack: passport")
print("Pack: charger")
print("Bags:", 3 - 2)
```
```output
Pack: passport
Pack: charger
Bags: 1
```

### Going back up

```text
$ cd lisbon
$ pwd
/home/mateo/trips/lisbon
$ cd ..
$ pwd
/home/mateo/trips
```

`cd ..` has a space before the two dots. To go up two levels at once, write `cd ../..`. If you get lost, `cd ~` takes you back to your **home folder**, where you started.

### Making a place for your work

Create a folder for this course and go into it:

```text
$ cd ~
$ mkdir python-course
$ cd python-course
```

Leave spaces out of folder names, and you avoid a whole family of problems. A hyphen does the job.

### Two keys that save typing

- **Tab** completes a name. Type `cd pyt` and press Tab, and the terminal fills in the rest. It also proves that the name exists, so it catches spelling mistakes.
- **Up arrow** brings back your previous command. Press it again for the one before.

## Try it interactively

1. **Change:** open a terminal and use `cd ~`, then `ls`. Choose any folder in the list and go into it with `cd`.
2. **Predict:** what will `ls` show? Open the same folder in your normal file window and compare.
3. **Observe:** run `cd ..`, then `pwd`. Which part of the path disappeared?
4. **Run something:** go to the folder `source-code/S02` in the course files, move into the one for this lesson, and run `main.py`.

There is a shortcut for reaching a deep folder. In many terminals you can type `cd` and a space, drag a folder from your file window onto the terminal, and press Enter.

## Common mistakes

**Standing in the wrong folder.** The message to recognize:

![The file exists, but not in the current folder](../../diagrams/S02/S02-L05-V3.svg)

Look at the path *inside the message*. It shows exactly where Python looked. Compare it with where the file really is, then use `cd`. A misspelled file name gives the same message, so run `ls` and compare letter by letter.

**A space in a folder name.** The terminal uses spaces to separate the parts of a command, so `cd my trips` looks like two folders:

```text
$ cd my trips
bash: cd: too many arguments
```

Put quotes around the name: `cd "my trips"`.

**Running a program from inside Python.** If the prompt is `>>>`, Python is already running and treats your command as code:

```text
>>> python3 packing.py
  File "<stdin>", line 1
    python3 packing.py
            ^^^^^^^
SyntaxError: invalid syntax
```

Type `quit()` first. Commands belong at the terminal's prompt, and Python code belongs at `>>>`.

**Expecting `cd` to say something.** It says nothing when it works. Use `pwd` if you want to be sure.

**A hidden file ending.** Windows may show `main.py.txt` as `main.py` in a file window. `ls` shows the full name.

## In industry

Many programs run on servers that have no screen, no mouse and no file window. A developer connects from a laptop, gets a terminal, and has to find the right log file at two in the morning. The first commands typed are nearly always the ones you learned today: where am I, and what is here? The same five also appear in automated build scripts and in the setup instructions of almost every project you will ever download.

## Interview questions

<details><summary>What is the difference between an absolute path and a relative path?</summary>

An absolute path begins at the top of the file system, such as `/home/mateo/trips` or `C:\Users\Mateo\trips`, and means the same thing wherever you are. A relative path, such as `trips` or `../music`, is read from the current folder, so its meaning changes when you move. Relative paths keep a project portable between computers. Absolute paths are clear but tie you to one machine.

</details>

<details><summary>A script works on your computer, but a colleague sees "No such file or directory". What do you suspect?</summary>

The current folder. The script, or a file it opens, is probably named by a relative path, and the colleague started it from somewhere else. Ask for the output of `pwd` and `ls`, and read the path in the error message. Then either run it from the right folder or make the program find its files independently of the current folder. Another possibility is a difference in capital letters: Linux treats `Data` and `data` as different names.

</details>

## Quick reference

| Question | Command |
|---|---|
| Where am I? | `pwd` |
| What is here? | `ls` |
| Go into a folder | `cd name` |
| Go up one level | `cd ..` |
| Go home | `cd ~` |
| Make a folder | `mkdir name` |
| Run a program | `python3 file.py` (Windows: `py file.py`) |

- "No such file or directory"? Run `pwd`, then `ls`.
- Names with spaces need quotes: `cd "my trips"`.
- **Tab** completes names. **Up arrow** repeats commands.

## Sources

- [PowerShell: Get-ChildItem](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem?view=powershell-7.5) and [Get-Location](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-location?view=powershell-5.1), which confirm that `ls` and `pwd` work in PowerShell on Windows. Checked 2026-12-29.
- [Using Python on Windows](https://docs.python.org/3/using/windows.html), for running a script with `py`. Checked 2026-12-29.
- The error messages come from real runs of Bash and Python, with the paths changed to fit the example.
