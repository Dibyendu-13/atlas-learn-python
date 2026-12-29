# S02-L07 · PyCharm: a tour of the alternative

| | |
|---|---|
| Length | 6 minutes (about 600 spoken words) |
| Type | live-coding |
| Prerequisites | S02-L06 VS Code: your main editor for this course |

## Learning objectives

- Create and run a project in PyCharm

## Slides and narration

### PyCharm: a tour of the alternative

:::slide
Same Python, different window
:::

Imagine your first day at a new job. You open the laptop, and the whole team uses PyCharm. Did you waste your time learning VS Code?

Not at all. The ideas are the same, and only the buttons move. So let's take a short tour, and then you can choose. If you already know you're staying with VS Code, watch this one anyway, and skip the installation.

### Two kinds of kitchen

:::slide
![](V1)
:::

VS Code is like an empty kitchen. You bring in the tools you want. PyCharm is a professional kitchen that's already fully equipped. People call it an IDE, an integrated development environment, which means that all the Python tools come built in.

What's the price? Not money, because the core of PyCharm is free. It's weight. It wants a fairly strong computer, with at least eight gigabytes of memory. If yours is older, VS Code will feel a lot better.

And the dish is the same in both. Your Python file doesn't know or care which kitchen it was made in.

### Start with a project

:::slide
1. *New Project*
2. *Pure Python*
3. A new folder: `greenhouse`
4. *Create*
:::

PyCharm thinks in projects. A project is a folder, together with the Python that belongs to it.

So choose New Project, then the plain Python type, and give it a folder of its own. We're looking after some plants today, so let's call it greenhouse.

It'll suggest an interpreter, and set up a private copy for this project. That's called a virtual environment, and there's a whole section about those later on. For now, accept the suggestion, and check that the version's new enough.

### Add a file and run it

:::slide
```python
trays = 6
per_tray = 8
seedlings = trays * per_tray
print("Seedlings to water:", seedlings)
```
:::

Right-click the folder, choose New, then Python File, and call it seedlings. We've got six trays with eight seedlings in each. How many need water? Work it out before you run it.

Now right-click inside the editor, and choose Run. A window opens at the bottom. Forty-eight seedlings. And below that there's a line saying the process finished with exit code zero.

Zero sounds bad, doesn't it? Here it's good. It means that the program ended normally. It doesn't mean the answer's right. Only you can judge that.

### Break it

:::slide
![](V2)
:::

Let's do some damage. On line three, type tray where it should say trays. One missing letter.

Watch the steps. Six trays, fine. Eight in each, fine. And then line three asks for a name that nobody's ever created, and everything stops. It's a name error, and it even suggests the word you meant.

Look closely, and you'll see that it's the same message you'd get in the terminal. That's because the same interpreter wrote it. PyCharm only gave it a nicer frame. It probably warned you as well, by marking the word before you'd even pressed Run.

### The run button trap

:::slide
```text
Process finished with exit code 0
```

No error. No output. **Which file ran?**
:::

This one catches almost every new PyCharm user. You write a program, you press the big green button, and nothing appears. No error, no output. Only exit code zero.

Your code isn't broken. It never ran! That button repeats the last thing it was asked to run, and that may be a different file. The top line of the Run window tells you which one.

The cure is a habit. Right-click inside the file you're looking at, and run that one.

### Choose one, then stop

:::slide
**Strong computer, only Python?** PyCharm

**Lighter, many kinds of file?** VS Code

Either way: **pick one and stay**
:::

So which should you use? If your computer's powerful and you'll mostly write Python, PyCharm's lovely. If you'd like something lighter that handles everything, stay with VS Code. That's what you'll see on screen in this course.

What I'd avoid is changing every week. Your fingers need time to learn. In the practice, there's a greenhouse program with two different mistakes. One of them shouts, and the other one keeps quiet.

## Production notes

Keep the Run window visible throughout. On the trap slide, pause for two seconds before "It never ran". The layout changes between releases, so check the labels against the current documentation before recording.
