# S03-L07 · Printing output with f-strings

panels = 24
energy = 31.746

# print adds a space at every comma, and shows every decimal.
print("Our", panels, "panels made", energy, "kWh (", energy / panels, "each ).")

# In an f-string, you choose every space and every format.
print(f"Our {panels} panels made {energy:.1f} kWh ({energy / panels:.2f} each).")

yearly_energy = 11587.3
price = 0.24
print(f"Energy this year: {yearly_energy:,} kWh")
print(f"Money saved: {yearly_energy * price:,.2f}")

# A format changes what is shown, not the value.
share = 10 / 3
print(f"Shown: {share:.2f}")
print(f"Three shares: {share * 3:.2f}")

# The = sign shows the name too, which is useful for checking.
print(f"{share=}")
