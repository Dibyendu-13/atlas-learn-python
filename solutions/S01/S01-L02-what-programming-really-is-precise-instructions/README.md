# Solutions: What programming really is: precise instructions

## Warm-up

1. **Cash machine:** input is your card, PIN and amount; processing checks the PIN and your balance; output is cash and an updated balance.
2. **Phone alarm:** input is the alarm time you set and the current time; processing compares them again and again; output is a sound.
3. **Search engine:** input is your words; processing finds and ranks matching pages; output is a list of results.

Many answers are possible. Check that yours separates what *arrives* from what *happens*.

## Main exercise

One good answer:

1. Pick up the empty kettle and take off its lid.
2. Hold the kettle under the cold tap. Turn the tap on.
3. **Repeat:** look at the water level, **until** it reaches the line marked 1 cup. Then turn the tap off.
4. Put the lid on, put the kettle on its base, and press the switch down.
5. Put one tea bag in an empty cup.
6. **Repeat:** wait 5 seconds and look at the switch, **until** it has moved up by itself.
7. Pour water from the kettle into the cup until it is 2 cm below the rim.
8. Wait 3 minutes. Lift the tea bag out and put it in the bin.
9. Ask the person, "Do you want milk?" **If** the answer is yes, add 20 ml of milk.

Gaps people commonly find: the kettle was never filled, the tap was never turned off, the tea bag is still in the cup, and "add milk" has no amount.

## Stretch

| `age` | Is it less than 12? | Output |
|---|---|---|
| 11 | Yes | `5` |
| 12 | No | `10` |
| 65 | No | `10` |

A 12-year-old pays the full price, because 12 is not *less than* 12. The author should check whether "children up to 12" was meant to include 12. They may also have forgotten a price for older people. Boundaries like this cause many real bugs.

## Other valid approaches

You could write the tea instructions as a flowchart instead of a list. Flowcharts make decisions easy to see, but become hard to read once there are many steps.
