"""Record the state of a small program before every line it runs.

The diagram tool runs this file in a separate interpreter. The website loads the same file
into Python in the browser, so both show exactly the same thing.
"""

import io
import json
import sys
import types

MAXIMUM_STEPS = 400


def describe(value) -> list:
    """Return [type, text, identity if changeable, identity]."""
    text = repr(value)
    changeable = isinstance(value, list | dict | set)
    short = text if len(text) <= 60 else text[:57] + "..."
    return [type(value).__name__, short, id(value) if changeable else 0, id(value)]


def visible(scope: dict) -> dict:
    return {
        name: describe(value)
        for name, value in scope.items()
        if not name.startswith("__") and name != "input" and not isinstance(value, types.ModuleType)
    }


def number_identities(steps: list[dict]) -> None:
    """Replace memory addresses, which change on every run, with 1, 2, 3 and so on."""
    for position in (2, 3):
        numbers: dict[int, int] = {}
        for step in steps:
            for _, names in step["stack"]:
                for value in names.values():
                    if value[position]:
                        value[position] = numbers.setdefault(value[position], len(numbers) + 1)


def record(source: str, inputs: list[str]) -> list[dict]:
    steps: list[dict] = []
    output = io.StringIO()
    answers = iter(inputs)

    def ask(prompt=""):
        try:
            answer = next(answers)
        except StopIteration:
            raise EOFError("the program asked for more answers than it was given") from None
        output.write(f"{prompt}{answer}\n")
        return answer

    def snapshot(frame):
        stack = []
        while frame:
            if frame.f_code.co_filename == "demo.py":
                name = frame.f_code.co_name
                label = "main program" if name == "<module>" else f"{name}()"
                stack.append([label, visible(frame.f_locals)])
            frame = frame.f_back
        return stack[::-1]

    def add(line, stack, note=""):
        steps.append({"line": line, "stack": stack, "output": output.getvalue(), "note": note})

    def tracer(frame, event, _argument):
        if frame.f_code.co_filename != "demo.py":
            return None
        if event == "line":
            if len(steps) >= MAXIMUM_STEPS:
                raise RuntimeError(f"stopped after {MAXIMUM_STEPS} steps")
            add(frame.f_lineno, snapshot(frame))
        return tracer

    scope = {"__name__": "__main__", "input": ask}
    real, note = sys.stdout, "Finished"
    sys.stdout = output
    try:
        code = compile(source, "demo.py", "exec")
        sys.settrace(tracer)
        exec(code, scope)
    except SystemExit:
        pass
    except BaseException as error:
        note = f"{type(error).__name__}: {error}"
    finally:
        sys.settrace(None)
        sys.stdout = real
    add(0, [["main program", visible(scope)]], note)
    number_identities(steps)
    return steps


if __name__ == "__main__":
    print(json.dumps(record(*json.loads(sys.stdin.read()))))
