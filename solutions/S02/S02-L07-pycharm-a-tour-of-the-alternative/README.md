# Solutions: PyCharm: a tour of the alternative

## Warm-up

1. The Run window. Its first line shows the command, including the file.
2. The bar at the bottom shows the interpreter.
3. The project panel.

## Main exercise

On paper: 5 × 14 = 70, and 70 − 3 = **67**.

**The loud mistake.** The first run stops with this last line:

```text
NameError: name 'broken_pot' is not defined. Did you mean: 'broken_pots'?
```

It is a runtime error: the grammar is valid, and Python found the problem when it reached that line. Add the missing `s`.

**The quiet mistake.** Now the program prints `Pots to water: 70` and ends normally. That is not 67, so this is a logic error. The value 67 *is* calculated, in `usable_pots`, but the last line prints `pots`. Only your answer on paper could reveal it.

```python
benches = 5
pots_per_bench = 14
broken_pots = 3
pots = benches * pots_per_bench
usable_pots = pots - broken_pots
print("Pots to water:", usable_pots)
```
```output
Pots to water: 67
```

(The words after `#` on one line of the starter file are a note for the course's checking tools. Python ignores them.)

## Stretch

The rule catches programs that crash, because they end with a code other than 0. It misses every logic error: the report with 70 pots would have been sent. Add a check against a result you already know, such as a small example worked out by hand, before you trust the program with real data.

## Other valid approaches

You could find the quiet mistake with a breakpoint on the last line. The debugger shows `pots` as 70 and `usable_pots` as 67, side by side, and the wrong name in the `print` line stands out. For a program this short, reading it slowly is just as good.
