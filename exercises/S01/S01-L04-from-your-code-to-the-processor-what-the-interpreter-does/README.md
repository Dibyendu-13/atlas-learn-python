# Practice: From your code to the processor: what the interpreter does

## Warm-up

Put these in the order they happen: *bytecode is executed*, *you save a `.py` file*, *the grammar is checked*, *bytecode is created*.

## Main exercise

Each program should show the price of 3 books at 8 each, which is 24. For each one, decide whether the mistake is a **syntax error**, a **runtime error** or a **logic error**, and write down exactly what appears on the screen *before* any error message.

**Program A**

```python
print("Book prices")
price = 8
print(price + 3)
```

**Program B**

```text
print("Book prices")
price = 8
print(price * 3
```

**Program C**

```python
print("Book prices")
price = 8
print(prices * 3)
```

## Stretch

Program C fails on its last line. Imagine that line came first. What would appear on the screen then? Explain your answer using the four stages.

## Hints

<details><summary>Hint 1</summary>

Read each program as Python does: first look over the whole page for grammar, and only then start at line 1.

</details>

<details><summary>Hint 2: Program C</summary>

Compare the name on line 2 with the name on line 3, letter by letter.

</details>
