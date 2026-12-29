# Practice: Booleans, None and checking a type

## Warm-up

Write down the type of each object, then check yourself with `print(type(...))`.

1. `40`
2. `"40"`
3. `40.0`
4. `False`
5. `"False"`
6. `None`
7. `7 > 9`

## Main exercise

A hiking club keeps a record for each member. Complete `starter.py` so that every name refers to the object that tells the truth. The secretary's notes say:

> **Ines Duarte** joined today. She has not been on a hike yet. Boot size 38.5. She has not paid the fee. For "medical notes" she handed the form back with that line left empty, because there is nothing to write. She will be given a guide next week, but we do not know who.

Your program should print each value and its type, one pair per line:

```text
Ines Duarte <class 'str'>
0 <class 'int'>
38.5 <class 'float'>
False <class 'bool'>
 <class 'str'>
None <class 'NoneType'>
```

The fifth line starts with a space. Work out why before you move on.

Then a week passes. Below your prints, record that her guide is Kofi, and print the guide and its type once more. Do not change the lines above.

```text
Kofi <class 'str'>
```

## Stretch

1. Predict both lines of output, then explain the second one:

   ```python
   result = print("Hello")
   print(result, type(result))
   ```

2. Three members were asked how many hikes they did last year. One answered 6, one answered 0, and one did not reply. Someone stored the answers as 6, 0 and 0. Calculate the average of those three numbers. Then calculate the average of the answers the club really received. What would have happened in Python if the missing answer had been stored as `None`, and why might that be better?

## Hints

<details><summary>Hint 1: choosing the object</summary>

For each fact, ask: do we know it? If we do, is it a quantity, a yes-or-no answer or text? If we do not, there is one right choice.

</details>

<details><summary>Hint 2: the strange space</summary>

`print` puts a space between the items you separate with commas, even when the first item has no characters to show.

</details>
