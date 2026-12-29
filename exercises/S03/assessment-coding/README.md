# Assessment: a trip-cost planner

Write a program that asks about a group trip and prints a clear cost summary.

**Time:** about 60 minutes. **Pass mark:** 70 points out of 100. You may use your notes and the lessons.

## The questions

Ask these six questions, in this order, with exactly these prompts. Each prompt ends with one space.

| Order | Prompt | Example answer | Kind of value |
|---:|---|---|---|
| 1 | `Destination: ` | `Lisbon` | text |
| 2 | `Travelers: ` | `3` | whole number |
| 3 | `Nights: ` | `4` | whole number |
| 4 | `Ticket per person: ` | `125.50` | decimal number |
| 5 | `Room per night: ` | `96` | decimal number |
| 6 | `Food per person per day: ` | `32.50` | decimal number |

## The rules

- **Tickets:** every traveler needs one ticket.
- **Room:** the whole group shares one room, so its price does not depend on the number of travelers.
- **Food:** everyone eats on every day of the trip. A trip has **one more day than it has nights**: 4 nights are 5 days.
- **Total:** tickets, room and food together.
- **Per person:** the total divided equally among the travelers.
- Calculate with the full values. Round only when you print.

## The output

After the last answer, print an empty line and then exactly these eight lines. Every amount has two decimals and a comma between thousands. There is one space after each colon and no space at the end of a line.

```text
Trip to Lisbon
Travelers: 3
Days: 5
Tickets: 376.50
Room: 384.00
Food: 487.50
Total: 1,248.00
Per person: 416.00
```

A complete run in the terminal begins like this:

```text
Destination: Lisbon
Travelers: 3
Nights: 4
Ticket per person: 125.50
Room per night: 96
Food per person per day: 32.50

Trip to Lisbon
Travelers: 3
```

## What you can assume

The answers are always suitable: whole numbers where whole numbers are needed, a dot in decimal numbers, and at least one traveler. Your program does not have to handle anything else. It will stop with an error if someone types "three", and that is acceptable here.

## How to work

1. Work out the Lisbon example by hand and compare it with the output above.
2. Build the calculation with fixed values first.
3. Add the questions, then the formatted output. Run the program after each stage.
4. Save the finished program as `solution.py`.
5. Add at least one comment that explains a *reason*, not what a line does.

## Check your work

| Destination | Travelers | Nights | Ticket | Room | Food | Total | Per person |
|---|---:|---:|---:|---:|---:|---:|---:|
| Lisbon | 3 | 4 | 125.50 | 96 | 32.50 | 1,248.00 | 416.00 |
| Kyoto | 1 | 0 | 40 | 80 | 25 | 65.00 | 65.00 |
| Cusco | 7 | 2 | 10 | 50 | 10 | 380.00 | 54.29 |

Kyoto is a day trip: no nights, but one day of food.

The solution folder has automatic tests in `test_solution.py`. You do not need to understand them yet. To use them, put a copy beside your `solution.py` and run `python -m pytest` in that folder, if pytest is installed. They compare every character, so check spaces and capital letters first if a test fails.

When you have finished, give yourself points with the rubric in the solution.

## Hints

<details><summary>Hint 1: the food is too low</summary>

Did you use the nights or the days?

</details>

<details><summary>Hint 2: the room is too high</summary>

Read the rule about the room again. Who pays for it, and how many rooms are there?

</details>
