"""Solution for the S03 coding assessment: a trip-cost planner."""

destination = input("Destination: ")
travelers = int(input("Travelers: "))
nights = int(input("Nights: "))
ticket_price = float(input("Ticket per person: "))
room_price = float(input("Room per night: "))
food_price = float(input("Food per person per day: "))

# People eat on the day they arrive and on the day they leave.
days = nights + 1

tickets_cost = travelers * ticket_price
room_cost = nights * room_price
food_cost = travelers * days * food_price
total = tickets_cost + room_cost + food_cost

print()
print(f"Trip to {destination}")
print(f"Travelers: {travelers}")
print(f"Days: {days}")
print(f"Tickets: {tickets_cost:,.2f}")
print(f"Room: {room_cost:,.2f}")
print(f"Food: {food_cost:,.2f}")
print(f"Total: {total:,.2f}")
print(f"Per person: {total / travelers:,.2f}")
