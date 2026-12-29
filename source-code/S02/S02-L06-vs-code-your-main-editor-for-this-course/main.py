# S02-L06: a guesthouse bill, and a check of the selected interpreter
import sys

nights = 3
rate = 85
cleaning_fee = 40
total = nights * rate + cleaning_fee  # put a breakpoint on this line
print("Total to pay:", total)

# False here means: Command Palette, then "Python: Select Interpreter"
print("Version is 3.14 or newer:", sys.version_info >= (3, 14))
