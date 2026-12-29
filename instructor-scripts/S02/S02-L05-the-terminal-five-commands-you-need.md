# S02-L05 · The terminal: five commands you need

| | |
|---|---|
| Length | 8 minutes (about 800 spoken words) |
| Type | live-coding |
| Prerequisites | S02-L01 Your first line of Python, before installing anything |

## Learning objectives

- Move between folders and run a script from a terminal

## Slides and narration

### The terminal: five commands you need

:::slide
"The file is right there. Why can't it find it?"
:::

You've got a program called main dot py. You can see it, right there on your screen. You open a terminal, you ask Python to run it, and it says: no such file.

It's infuriating. And it happens to everybody. The strange thing is that you're both right. The file exists, and the terminal can't see it. By the end of this lesson, you'll know why, and you'll be able to fix it in about ten seconds.

### You're always standing somewhere

:::slide
![](V1)
:::

Here's the idea that makes terminals make sense. A terminal is always standing in one folder.

Picture a building, with rooms inside rooms. Your home folder's a big room. Inside it there's a room called trips, and inside that there's one called Lisbon. The terminal is a person standing in one of those rooms. When you say "run main dot py", that person looks around the room they're in. Only that room. They don't go searching the building.

So two questions solve most problems. Where am I standing? And what's in here with me?

### Where am I? What's here?

:::slide
```text
$ pwd
/home/mateo
$ ls
music  notes.txt  trips
```
:::

Each question has a command. Where am I? Type p, w, d. It stands for print working directory, and directory is an older word for folder. It answers with an address, called a path. Yours will look different from this one, and on Windows it'll start with C and a colon.

What's here? Type l, s, short for list. Mateo has a music folder, a text file and a folder called trips.

Try both of those now, on your own machine. Neither of them changes anything, so you can type them as often as you like. When I'm lost, those are always the first two questions.

### Move

:::slide
```text
$ cd trips
$ ls
lisbon  packing.py
```

`cd ..` goes back up

`cd ~` goes home
:::

To walk into another room, type c, d, a space, and the name. Change directory. So, c d trips.

And what did it say? Nothing at all. That feels odd at first, but in a terminal, silence is good news. It means it worked. If you'd like proof, ask again what's here. Same command as before, different answer, because we've moved.

To go back out, it's c d, space, dot dot. Two dots mean "the folder that this one's inside". And if you get completely lost, c d and a tilde, that little wave, takes you home.

### Make a folder

:::slide
```text
$ cd ~
$ mkdir python-course
$ cd python-course
```

A hyphen, not a space
:::

You'll want somewhere to keep your work. So go home, and type m k dir, for make directory, and a name. Now there's a new empty folder, and you can walk into it.

Did you notice the hyphen? I could've put a space there, but the terminal uses spaces to separate one thing from the next. It would've seen two names instead of one. You can get around that with quotes, but it's nicer never to have the problem.

### Run a program

:::slide
![](V2)
:::

And now the fifth command, the one we came for. Mateo's program is called packing dot py. Before you look at the output, think. What has to be true for this to work?

He has to be standing in the same folder as the file. He is, because he checked. So he types python three, then the name of the file. On Windows, that's py, and then the name.

Python opens the file, runs every line from top to bottom, and hands you back your terminal. This is different from the three arrows, where you typed one line at a time. This time the program's saved. He can run it again tomorrow, or a thousand times.

### The message everyone meets

:::slide
![](V3)
:::

So let's go back to that infuriating message, and make it happen. Mateo's in his home folder, and he forgets to move first.

Can't open file. No such file or directory. But read the middle of it. There's a path in there, and that's Python telling you exactly where it looked. It looked in his home folder. The program is in trips.

Now you know what to do. Where am I? What's here? Then c d into the right place, and run it again. If you're sure you're in the right folder, check the spelling, because a wrong letter gives you the very same message.

### Two keys worth learning today

:::slide
**Tab** finishes the name for you

**Up arrow** brings back your last command
:::

You'd be right to think that this is a lot of typing. So here are two keys that people who live in terminals use constantly.

Start typing a name, and press Tab. The terminal finishes it for you. And if it doesn't? Then there's probably nothing here with that name, and you've caught a mistake before making it.

The up arrow brings back whatever you typed last. Fix the program, go back to the terminal, up arrow, Enter. You'll do that hundreds of times.

### Your turn

:::slide
**A word hunt**

- Four folders
- One clue in each
- No mouse
:::

For the practice, there's a small treasure hunt waiting in the course files. There are folders inside folders, and in each one there's a tiny Python program that gives you a word and tells you where to go next. You'll need all the moves from today. Do it without touching your mouse.

After that, we'll put this terminal inside a proper editor, so you can write programs and run them in the same window.

## Production notes

Type every command live, and leave a one-second pause before each reply so viewers can predict it. Spell out p-w-d, l-s and c-d. Show the Windows version of the path once, in PowerShell.
