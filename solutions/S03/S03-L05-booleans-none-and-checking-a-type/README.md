# Solutions: Booleans, None and checking a type

## Warm-up

1. `int`
2. `str`, because of the quotation marks
3. `float`, because of the decimal point
4. `bool`
5. `str`: it is a five-letter piece of text
6. `NoneType`
7. `bool`: the question produces the answer `False`, and that answer is what `type` receives

## Main exercise

Take the notes one fact at a time:

- **Hikes:** we know the number, and it is zero. So `0`, not `None`.
- **Fee:** a yes-or-no question with a known answer. So `False`.
- **Medical notes:** she answered, and the answer is that there is nothing to write. So empty text, `""`.
- **Guide:** nobody knows yet. So `None`.

```python
name = "Ines Duarte"
hikes_completed = 0
boot_size = 38.5
has_paid = False
medical_notes = ""
guide = None

print(name, type(name))
print(hikes_completed, type(hikes_completed))
print(boot_size, type(boot_size))
print(has_paid, type(has_paid))
print(medical_notes, type(medical_notes))
print(guide, type(guide))

guide = "Kofi"
print(guide, type(guide))
```
```output
Ines Duarte <class 'str'>
0 <class 'int'>
38.5 <class 'float'>
False <class 'bool'>
 <class 'str'>
None <class 'NoneType'>
Kofi <class 'str'>
```

The fifth line shows empty text, then the space that `print` puts between its items, then the type. This is why empty text is hard to notice on screen, and why `type` is worth asking.

If the form had never been handed back, `None` would be the honest choice for `medical_notes`. "There is nothing" and "we have not heard" are different facts, and in a medical record the difference matters.

## Stretch

1. The output is:

   ```text
   Hello
   None <class 'NoneType'>
   ```

   `print` shows its text, then has no result to hand back. The name `result` therefore refers to `None`.

2. The stored numbers give (6 + 0 + 0) / 3 = 2. The answers really received give (6 + 0) / 2 = 3. With `None`, the addition would have stopped with a `TypeError`. That is better than a believable wrong number, because someone has to decide what to do about the missing answer.

## Other valid approaches

Some programs store `"unknown"` as text in place of `None`. It reads well when printed. The cost is that every other part of the program must know that this particular text is special, and a misspelled `"unknwon"` would pass unnoticed. `None` has one spelling, and Python complains if you misspell it.
