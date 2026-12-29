# Jupyter Notebook: code in cells

## In one minute

A **notebook** is a document made of **cells**. Code cells run one at a time, and each result appears directly below its cell. That is excellent for exploring. It has one trap: Python remembers what you *ran*, in the order you ran it, not what the page *shows*. The number beside a cell tells you that order. Before you trust or share a notebook, restart it and run every cell from top to bottom.

## The problem

Aisha manages the stock of a small coffee roastery in a notebook. She starts with 10 kilograms, and each order takes away 3. Her page looks like this:

```text
[1]:  kilograms = 10

[3]:  kilograms = kilograms - 3

[4]:  print("Kilograms left:", kilograms)

      Kilograms left: 4
```

Ten minus three is seven. The page says four. Nothing crashed, no line is wrong, and a colleague who runs the same notebook gets 7.

Look at the numbers in square brackets. They go 1, 3, 4. What happened to 2?

## The idea

Behind every notebook there is a running Python called the **kernel**. A cell is a message to it: "run this now". The kernel does so, keeps the results in its memory, and waits.

![The page shows cells; the kernel remembers what was run](../../diagrams/S02/S02-L08-V1.svg)

So a notebook has two separate parts:

- **The page:** the cells you see, from top to bottom.
- **The memory:** every name and value created since the kernel started, in the order in which you ran things.

Think of a whiteboard in a shared kitchen that says how much coffee is left. The recipe card on the wall says "take 3 kilograms, and update the board". If you follow the card twice, the board changes twice, but the card looks exactly the same. The page is the card, and the kernel's memory is the board. The comparison breaks when you restart: that wipes the *whole* board at once, and nobody in a kitchen would do that.

The number in brackets, such as `[3]`, counts the runs. Aisha ran the subtraction as number 2, was not sure that it had worked, and ran it again as number 3. The second run replaced the 2 with a 3. The missing number is the evidence.

## See it work

### Open a notebook

You can try one without installing anything. The Jupyter project offers a [notebook that runs in your browser](https://jupyter.org/try-jupyter/tree/). Choose **New**, then **Python (Pyodide)**. The project calls this version experimental, and your work is kept only in that browser, so use it for practice and download anything you want to keep.

Three things to know:

- Type code in a cell and press `Shift+Enter`. It runs, and you move to the next cell.
- The last line of a cell shows its value even without `print`, as at the `>>>` prompt.
- A cell can hold text instead of code, so you can explain your steps beside them.

Notebook files end in `.ipynb`. VS Code and PyCharm can open them too. They may ask you to install a few extra packages first, and S14 teaches packages properly, so the browser version is enough for now.

### Replay Aisha's mistake

A plain script always runs from top to bottom, so it can replay exactly what the kernel did, in the order it did it:

```python
# Cell 1, run as [1]
kilograms = 10

# Cell 2, run as [2]
kilograms = kilograms - 3

# Cell 2 again, run as [3]
kilograms = kilograms - 3

# Cell 3, run as [4]
print("Kilograms left:", kilograms)
```
```output
Kilograms left: 4
```

Now the mystery is gone. `kilograms - 3` was calculated twice, starting from whatever was in memory at that moment.

This is the notebook as the page *suggests* it ran:

```python
kilograms = 10
kilograms = kilograms - 3
print("Kilograms left:", kilograms)
```
```output
Kilograms left: 7
```

### The other version of the trap

A notebook can also depend on a cell that no longer exists. Aisha creates `price = 18` in a cell, uses it further down, and then deletes that cell while tidying up. Everything still works, because deleting a cell does not delete the value from memory. The next morning the kernel starts empty:

```python
kilograms = 7
print("Value of stock:", kilograms * price)
```
```output
Traceback (most recent call last):
  File "example.py", line 2, in <module>
    print("Value of stock:", kilograms * price)
                                         ^^^^^
NameError: name 'price' is not defined. Did you mean: 'print'?
```

Python's suggestion is only a guess based on spelling, and this time the guess is wrong. The first half of the line is the useful part.

"It worked yesterday" is the classic sign. In a notebook the message looks a little different and may leave out the suggestion, but it names the same missing name.

### The cure

Choose **Restart Kernel and Run All Cells** from the **Run** menu. It empties the memory and runs every cell from top to bottom, as a stranger would.

![Restart and run all before you trust a result](../../diagrams/S02/S02-L08-V2.svg)

If the results are the same afterwards, the page tells the truth. If they change or a cell fails, you have found the problem before anyone else did.

You can also avoid the first trap by the way you write cells. Give the result a new name, such as `after_order = kilograms - 3`. Then it does not matter how often you run the cell, because the starting value never changes.

## Try it interactively

Step through the double run. Lines 2 and 3 are the *same cell*, run twice. Watch `kilograms` in the memory panel, and predict its value before each step.

[Step through a cell that was run twice](../../diagrams/S02/S02-L08-V3.html)

Then open the browser notebook and type Aisha's three cells:

1. **Predict**, then run them in order. You should see 7.
2. **Change** nothing. Run the second cell twice more, and then the third. What does it show now?
3. **Observe** the numbers in brackets. Can you work out the history from them?
4. Restart and run all. The 7 returns.

The finished notebook is `demo.ipynb`, in this lesson's folder under `source-code`.

## Common mistakes

**Running a cell twice when it changes its own value.** Any line such as `x = x - 3` or `total = total + 5` gives a new result each time. Use a new name for the result.

**Skipping a cell.** You open yesterday's notebook and run only the last cell. The kernel is new, so you get `NameError: name '...' is not defined`. The old output is still on the page, which makes it look as if everything has been run. Use **Run All Cells**.

**Fixing a cell and trusting the ones below.** Results further down were calculated with the old value. They do not update by themselves. Run them again.

**Using a notebook for everything.** Notebooks are awkward for programs that ask questions, for code that other programs use, and for testing. When the exploring is over, move the code into a `.py` file.

## In industry

A data analyst sends a notebook with a sales forecast to a manager. A colleague runs it to check, and gets a different number. Nobody knows which one is right, and the meeting is postponed. To prevent this, many teams accept a notebook only if it runs from an empty kernel, top to bottom, without errors, and some let a machine check that automatically. Notebooks remain popular in data work because text, code, tables and charts sit side by side. You will use them a great deal in Phase 8.

## Interview questions

<details><summary>What does "hidden state" mean in a notebook, and how do you deal with it?</summary>

The kernel keeps every value from every cell that was run, including cells that were edited, run twice or deleted. The page does not show that history, so its results may be impossible to reproduce. Restart and run all before sharing, avoid cells that change their own input, keep cells in reading order, and move finished logic into modules. A strong answer includes a concrete example, such as a cell that was run twice.

</details>

<details><summary>When would you choose a notebook, and when a script?</summary>

A notebook suits exploration, teaching and reports, where intermediate results and explanations matter. A script suits anything that must run unattended, be tested, be reused or be reviewed carefully. Many projects use both: explore in a notebook, then move the parts worth keeping into files. The interviewer wants the reason, not a loyalty.

</details>

## Quick reference

| To do this | In Jupyter |
|---|---|
| Run a cell and move on | `Shift+Enter` |
| See the order of runs | The number in brackets, such as `[3]` |
| Empty the memory | **Restart Kernel**, in the **Kernel** menu |
| Check that the page is true | **Run**, then **Restart Kernel and Run All Cells** |

- The page is not the memory.
- Missing or jumbled numbers mean an unusual history.
- Restart and run all before you trust it or share it.

## Sources

- [Try Jupyter in the browser](https://jupyter.org/try-jupyter/tree/): opened to confirm the menus and labels used here. Checked 2026-12-29.
- [Jupyter Notebook documentation](https://jupyter-notebook.readthedocs.io/en/stable/notebook.html), version 7.7, for running cells and restarting the kernel. Checked 2026-12-29.
- [JupyterLite documentation](https://jupyterlite.readthedocs.io/en/stable/), for where the browser version stores your work. Checked 2026-12-29.
