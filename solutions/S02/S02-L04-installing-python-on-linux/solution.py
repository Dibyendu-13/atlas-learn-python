"""Solution for S02-L04: a setup card and the version-number trap."""

import sys

print("MY SETUP CARD")
print("Command that starts Python: python3")
print("New enough for this course:", sys.version_info >= (3, 14))
print("As version numbers, is 3.9 newer than 3.14?", (3, 9) > (3, 14))
print("As ordinary decimals, is 3.9 bigger than 3.14?", 3.9 > 3.14)
