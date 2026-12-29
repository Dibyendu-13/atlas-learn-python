# Solution: a trip-cost planner

## How to think about it

Start with the example, on paper:

- Tickets: 3 × 125.50 = 376.50
- Room: 4 × 96 = 384.00. The travelers do not appear here.
- Days: 4 + 1 = 5
- Food: 3 × 5 × 32.50 = 487.50
- Total: 376.50 + 384.00 + 487.50 = 1,248.00
- Per person: 1,248.00 / 3 = 416.00

Two details in the rules are there to be noticed. The room is shared, so it is multiplied by the nights only. The food uses days, not nights. If your total for Lisbon was 1,150.50, you used the nights for the food. If it was 2,016.00, you gave each person a room.

## The program

```python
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
```
```input
Lisbon
3
4
125.50
96
32.50
```
```output
Destination: Travelers: Nights: Ticket per person: Room per night: Food per person per day: 
Trip to Lisbon
Travelers: 3
Days: 5
Tickets: 376.50
Room: 384.00
Food: 487.50
Total: 1,248.00
Per person: 416.00
```

In the terminal, each question is on its own line, because you press Enter after every answer.

**About the rounding:** seven people going to Cusco pay 54.29 each, which makes 380.03, although the trip costs 380.00. That is acceptable for a *plan*, and the task asks for display rounding only. For collecting real money, you would add a rule, as in the tip splitter.

## Rubric

Give yourself the points only when the statement is true for your program. The pass mark is **70 of 100**.

| Skill | What earns the points | Points |
|---|---|---:|
| Input | All six questions, in the right order, with the exact prompts | 15 |
| Conversion | `int` for travelers and nights, `float` for prices, text for the destination | 15 |
| Tickets and room | Both are right for all three test trips | 15 |
| Food | Uses days, and is right for the day trip to Kyoto | 15 |
| Total and per person | Both are right for all three test trips | 10 |
| Formatting | Eight lines, exact wording, two decimals, commas between thousands | 15 |
| Names | Someone else could understand each name without asking you | 10 |
| Comment | At least one comment explains a reason | 5 |
| **Total** | | **100** |

**70 or more:** you are ready for Section 4. **Below 70:** find the row where you lost most points. For conversion and input, repeat S03-L06 and S03-L08; for formatting, S03-L07; for the calculations, S03-L10. Then write the program again from an empty file.

## Other valid approaches

- You could give the amount per person its own name. That is a good habit if you want to use it again.
- You could put the calculations inside the braces. The program gets shorter, but a wrong number is then harder to find.
