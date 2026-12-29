# S03-L06 · Converting between types

# The counting machine saves its numbers as text.
morning_text = "128"
afternoon_text = "94"
print(morning_text + afternoon_text)  # joins the text: not what we want

# Convert once, as soon as the values arrive.
morning = int(morning_text)
afternoon = int(afternoon_text)
total = morning + afternoon
print("Visitors today: " + str(total))

# int() cuts off the decimals. round() finds the nearest whole number.
tour_minutes = 47.9
print(int(tour_minutes))
print(round(tour_minutes))

# Text with a decimal point needs float().
ticket_price = float("4.5")
print(total * ticket_price)
