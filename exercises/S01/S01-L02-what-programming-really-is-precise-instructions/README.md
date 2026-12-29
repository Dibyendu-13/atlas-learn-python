# Practice: What programming really is: precise instructions

## Warm-up

For each of these, name one input, the processing and one output:

1. A cash machine giving you money
2. A phone alarm
3. A search engine

## Main exercise

Write numbered instructions for **making a cup of tea** for someone who does exactly what they are told and has never seen a kitchen.

Rules:

- Use at least one **decision** ("If …, then …").
- Use at least one **repetition** ("Repeat … until …").
- Avoid vague words such as "some", "a bit" and "until ready".

Then try to break your own instructions. Read each line as unhelpfully as you can, find at least three gaps, and fix them.

## Stretch

Read this program and predict its output for `age = 11`, `age = 12` and `age = 65`. Which rule has the author probably forgotten to think about?

```python
age = 12
price = 10
if age < 12:
    price = 5
print(price)
```

## Hints

<details><summary>Hint 1: finding gaps</summary>

Look for things you assumed already exist. Where did the water come from? Is the kettle switched on? How does the reader know when to stop?

</details>

<details><summary>Hint 2: the stretch</summary>

`<` means "is less than". Is 12 less than 12?

</details>
