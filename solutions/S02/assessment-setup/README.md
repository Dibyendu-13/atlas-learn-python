# Solution: five broken setups

One method works for all five cases:

1. **Who was listening?** Look at the prompt before you read anything else.
2. **What does the message say, word for word?** Read the last line first, then any path or number.
3. **What is already proved to work?** Do not repair that part.
4. **Make the smallest change** that would explain and fix the evidence.
5. **Prove it** with a command whose answer you can predict.

## Case 1: Nadia's new Mac

- **Evidence:** `command not found: python`, and directly after it, `Python 3.15.3`. The second line proves that Python is installed and is the right version.
- **Cause:** on macOS the command is `python3`. There is no command called exactly `python`.
- **Fix:** type `python3` wherever the tutorial says `python`. She should delete nothing.
- **Proof:** `python3 --version` prints `Python 3.15.3`, as it already does. Starting `python3` shows `>>>`.

Study again: S02-L03, or the table of commands in the installation lesson for your system.

## Case 2: Emre's missing report

- **Evidence:** the path inside the message, `/home/emre/report.py`. That is where Python looked. `pwd` gives the same folder, and `ls` shows no `report.py` in it.
- **Cause:** the terminal is standing in the home folder, and the file is in `accounts`.
- **Fix:** `cd accounts`, then `python3 report.py`. Using the path, `python3 accounts/report.py`, also finds the file.
- **Proof:** after `cd accounts`, `ls` lists `report.py`, and the program runs.

Study again: S02-L05.

## Case 3: Grace gets two answers

- **Evidence:** the same file prints `True` in one place and `False` in the other. In the terminal she named `python3.15` herself. In VS Code she did not choose.
- **Cause:** VS Code is using a different, older interpreter. The file is fine, and saving it again changes nothing.
- **Fix:** open the Command Palette (`Ctrl+Shift+P`, or `Cmd+Shift+P` on a Mac), run **Python: Select Interpreter** and choose 3.15. Then run the file again.
- **Proof:** the run button now gives `Version is 3.14 or newer: True`, and the bar at the bottom shows 3.15.

Study again: S02-L06.

## Case 4: Kofi's syntax error

- **Evidence:** the prompt is `>>>`, and the message says `File "<stdin>"`, not `File "invoice.py"`. The error is in the line he typed, and Python never opened his file.
- **Cause:** he started Python first, and then typed a terminal command inside it.
- **Fix:** type `quit()` and press Enter. At the `PS C:\Users\Kofi\shop>` prompt, type `py invoice.py`.
- **Proof:** the prompt has a single `>` again, and the program runs as it did yesterday.

Study again: S02-L02 (count the arrows) and S02-L05.

## Case 5: Ines and the shrinking budget

- **Evidence:** the numbers `[1]`, `[4]` and `[5]`. Runs 2 and 3 are missing. If she ran only these cells, the possible history that fits the output is: the first cell once, the middle cell three times (runs 2, 3 and 4), and the last cell once. 500 − 120 − 120 − 120 is 140, exactly what the page shows.
- **Cause:** the middle cell changes its own value, so each run takes away another 120. The kernel remembers all three.
- **Fix:** now, choose **Restart Kernel and Run All Cells**. For the future, give the result a new name, so that running the cell again changes nothing.
- **Proof:** the last cell shows 380, and still shows 380 after the middle cell has been run several more times.

What the kernel did, written as a script:

```python
budget = 500
budget = budget - 120
budget = budget - 120
budget = budget - 120
print("Left after the hall:", budget)
```
```output
Left after the hall: 140
```

The safer version:

```python
budget = 500
after_hall = budget - 120
print("Left after the hall:", after_hall)
```
```output
Left after the hall: 380
```

Study again: S02-L08.

## Rubric

Give 1 point for each cell that matches your answer in meaning. The words can differ.

| Case | Evidence (1) | Cause (1) | Fix (1) | Proof (1) |
|---|---|---|---|---|
| 1. Nadia | Uses the version line to show that Python is installed | The name `python` does not exist on this Mac | Uses `python3`, and does not reinstall | A version, or a `>>>` prompt, from `python3` |
| 2. Emre | Names the path in the message or the output of `pwd` | Wrong current folder | `cd accounts`, or a path to the file | `ls` shows the file, or the program runs |
| 3. Grace | Same file, two answers | VS Code uses another interpreter | **Python: Select Interpreter**, then 3.15 | `True` from the run button |
| 4. Kofi | `>>>` or `<stdin>` | A terminal command typed inside Python | `quit()`, then `py invoice.py` | The Windows prompt returns and the program runs |
| 5. Ines | Middle cell run three times | A cell that changes its own value was repeated | Restart and run all, *and* a new name | 380, however often the cell is run |

**Total: 20 points. Pass: 14 points (70%).**

| Points | What to do next |
|---|---|
| 18 to 20 | Go on to S03. You can already help other people with their setup. |
| 14 to 17 | Go on to S03, and read the lesson for each point you missed. |
| 9 to 13 | Repeat the lessons for the cases below 3 points, then try those cases again tomorrow. |
| 0 to 8 | Do S02-L05 and S02-L06 again with your own computer in front of you, and then repeat the challenge. |

Take away 1 point from any case in which you suggested reinstalling Python or deleting the system's copy. In none of them would it have helped, and in one it could do real harm.
