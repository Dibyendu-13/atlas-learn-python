GAUGE_COUNT = 3
PARK_AREA_M2 = 1_250_000

north_mm = 0.44
lake_mm = 0.44
gate_mm = 0.44

total_mm = north_mm + lake_mm + gate_mm
average_mm = total_mm / GAUGE_COUNT
early_total_mm = round(north_mm, 1) + round(lake_mm, 1) + round(gate_mm, 1)

print("Gauges:", GAUGE_COUNT)
print("Park area:", PARK_AREA_M2)
print("Total, all digits:", total_mm)
print("Total for the sign:", round(total_mm, 1))
print("Average for the sign:", round(average_mm, 1))
print("Total if rounded too early:", early_total_mm)
