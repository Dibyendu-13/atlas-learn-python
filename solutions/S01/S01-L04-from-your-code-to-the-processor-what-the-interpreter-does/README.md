# Solutions: From your code to the processor: what the interpreter does

## Warm-up

You save a `.py` file, the grammar is checked, bytecode is created, bytecode is executed.

## Main exercise

**Program A is a logic error.** The grammar is valid and it finishes, but it adds 3 instead of multiplying by 3:

```python
print("Book prices")
price = 8
print(price + 3)
```
```output
Book prices
11
```

**Program B is a syntax error.** The last bracket is missing. The whole file is checked first, so *nothing* is printed, not even "Book prices".

**Program C is a runtime error.** `prices` is not the same name as `price`. The grammar is fine, so the first line runs before the problem appears:

```python
print("Book prices")
price = 8
print(prices * 3)
```
```output
Book prices
Traceback (most recent call last):
  File "example.py", line 3, in <module>
    print(prices * 3)
          ^^^^^^
NameError: name 'prices' is not defined. Did you mean: 'price'?
```

Python even suggests the fix.

## Stretch

Nothing would appear before the error. The file would still pass the grammar check and be translated to bytecode, but the very first instruction executed would fail, so no `print` would get its turn. From the outside it looks like a syntax error. The *type* named in the message tells them apart: `NameError`, not `SyntaxError`.

## Other valid approaches

You can also classify by asking "What would fix it?" If you must repair punctuation, it is probably a syntax error. If you must change a value or a name, it is probably a runtime error. If you must change your *thinking*, it is a logic error.
