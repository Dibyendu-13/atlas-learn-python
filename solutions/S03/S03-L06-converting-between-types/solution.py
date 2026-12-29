"""Solution for S03-L06: work out the weight of a loaded van."""

parcels_text = "14"
parcel_kg_text = "2.9"
empty_van_kg_text = "1480"

# Parcels are counted, so int. Weights are measured, so float.
parcels = int(parcels_text)
parcel_kg = float(parcel_kg_text)
empty_van_kg = float(empty_van_kg_text)

loaded_kg = empty_van_kg + parcels * parcel_kg

print("Loaded weight in kg: " + str(loaded_kg))
# Dangerous near a limit of 1520 kg: cutting off the decimals hides the extra 0.6 kg.
print("Full kilograms: " + str(int(loaded_kg)))
print("Nearest kilogram: " + str(round(loaded_kg)))
