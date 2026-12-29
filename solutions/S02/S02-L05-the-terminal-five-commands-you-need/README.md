# Solutions: The terminal: five commands you need

## Warm-up

`/home/priya/photos/oslo`. The third command left `goa` and went back up to `photos`, so `oslo` is reached from there.

## Main exercise

One complete route, starting in the exercise's folder. On Windows, type `py` in place of `python3`.

```text
$ python3 starter.py
$ cd hunt
$ python3 clue.py
Word 1: lantern
$ cd harbor
$ python3 clue.py
Word 2: rope
$ cd ..
$ cd market
$ python3 clue.py
Word 3: compass
$ ls
clue.py  spice-stall
$ cd spice-stall
$ python3 clue.py
Word 4: saffron
$ pwd
```

(The "Next" lines are left out here.) The third clue does not name the folder, so you need `ls` to find it. The last clue's question is answered by `pwd`.

The four words, in one line:

```python
print("lantern rope compass saffron")
```
```output
lantern rope compass saffron
```

If you saw "No such file or directory" along the way, look at the path in the message and compare it with `pwd`. The usual cause is one `cd ..` too many or too few.

## Stretch

1. `cd ../../harbor`. The first `..` is `market`, the second is `hunt`, and `harbor` is inside `hunt`.
2. `python3 ../market/clue.py`. The path tells Python where the file is, so you do not have to move.
3. It fails. A path without a leading `/` is read from the current folder, so Python looks for a `harbor` folder *inside* `harbor`. The path in the message ends in `hunt/harbor/harbor/clue.py`. The doubled name is the clue that you were already there.

## Other valid approaches

You could stay in `hunt` for the whole exercise and run each file by its path, such as `python3 market/spice-stall/clue.py`. That means less moving and more typing. Developers do both: they move when they will work in a folder for a while, and use a path for a single command.
