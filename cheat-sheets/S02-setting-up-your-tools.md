# Setting Up Your Tools: cheat sheet

## Your first line of Python, before installing anything

| You type after `>>>` | Python shows | Why |
|---|---|---|
| `print("Hello")` | `Hello` | Text needs quotes |
| `print(6 + 2)` | `8` | No quotes, so it is calculated |
| `print("6 + 2")` | `6 + 2` | Quotes, so it is copied |
| `print("Total:", 6 + 2)` | `Total: 8` | A comma separates items |

- `>>>` means Python is waiting. Do not type it.
- When there is an error, read the last line first.
- Refreshing the page erases your work.

## Installing Python on Windows

| To do this | Type in a Windows terminal |
|---|---|
| Install Python 3.15 | `py install 3.15` |
| See installed versions | `py list` |
| See the default version | `py --version` |
| Start Python | `py` |
| Leave Python | `quit()` |
| Start one version | `py -V:3.15` |

`>` is Windows waiting. `>>>` is Python waiting.

## Installing Python on macOS

| To do this | Type in Terminal |
|---|---|
| Check the version | `python3 --version` |
| Find which copy answers | `which python3` |
| Start Python | `python3` |
| Start exactly 3.15 | `python3.15` |
| Leave Python | `quit()` |

- After installing, run **Install Certificates.command** once.
- `%` is macOS waiting. `>>>` is Python waiting.
- Never change or delete `/usr/bin/python3`.

## Installing Python on Linux

| To do this | Type in a terminal |
|---|---|
| Check the system's version | `python3 --version` |
| Add 3.15 on Fedora | `sudo dnf install python3.15` |
| Add 3.15 with uv | `uv python install 3.15` |
| Start your copy | `python3.15` |
| Find where a command lives | `which python3.15` |
| Leave Python | `quit()` |

- Is `python3` 3.14 or newer? Then install nothing.
- Add beside the system's Python. Never remove or replace it.

## The terminal: five commands you need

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

## VS Code: your main editor for this course

| To do this | In VS Code |
|---|---|
| Find any command | `Ctrl+Shift+P` (Mac: `Cmd+Shift+P`) |
| Choose which Python runs | **Python: Select Interpreter** |
| Save | `Ctrl+S` (Mac: `Cmd+S`) |
| Run the file | The triangle at the top right |
| Open a terminal | **Terminal > New Terminal** |
| Set a breakpoint | Click left of a line number, or `F9` |
| Start the debugger, or continue | `F5` |
| Run one line | `F10` |

**Open the folder. Select the interpreter. Save. Run.**

## PyCharm: a tour of the alternative

| To do this | In PyCharm |
|---|---|
| Start something new | **New Project**, then **Pure Python** |
| Add a file | Right-click the folder, **New**, **Python File** |
| Run the file you see | Right-click in the editor, **Run** |
| Set a breakpoint | Click the line number |
| Change the interpreter | Click its name in the bottom bar |

- Exit code 0: it ended normally. The answer can still be wrong.
- No output? Check *which file* ran.

## Jupyter Notebook: code in cells

| To do this | In Jupyter |
|---|---|
| Run a cell and move on | `Shift+Enter` |
| See the order of runs | The number in brackets, such as `[3]` |
| Empty the memory | **Restart Kernel**, in the **Kernel** menu |
| Check that the page is true | **Run**, then **Restart Kernel and Run All Cells** |

- The page is not the memory.
- Missing or jumbled numbers mean an unusual history.
- Restart and run all before you trust it or share it.
