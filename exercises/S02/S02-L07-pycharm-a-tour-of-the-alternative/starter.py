"""Practice for S02-L07: two mistakes, one loud and one quiet."""

benches = 5
pots_per_bench = 14
broken_pots = 3
pots = benches * pots_per_bench
usable_pots = pots - broken_pot  # noqa: F821
print("Pots to water:", pots)
