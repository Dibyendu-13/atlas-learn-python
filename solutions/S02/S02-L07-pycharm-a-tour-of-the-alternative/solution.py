"""Solution for S02-L07: the right name, and the right value printed."""

benches = 5
pots_per_bench = 14
broken_pots = 3
pots = benches * pots_per_bench
usable_pots = pots - broken_pots
print("Pots to water:", usable_pots)
