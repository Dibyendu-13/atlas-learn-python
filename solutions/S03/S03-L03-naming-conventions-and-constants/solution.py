ROLLS_PER_BOX = 12
PRICE_PER_ROLL = 2

boxes_filled = 14
rolls_given_away = 9

rolls_baked = boxes_filled * ROLLS_PER_BOX
rolls_sold = rolls_baked - rolls_given_away
print(rolls_sold)
print(rolls_sold * PRICE_PER_ROLL)
