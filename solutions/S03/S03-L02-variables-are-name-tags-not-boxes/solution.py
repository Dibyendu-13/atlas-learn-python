left_seat = "Bruno"
right_seat = "Hana"

waiting = left_seat  # a second tag, so that nobody is lost
left_seat = right_seat
right_seat = waiting

print(left_seat, right_seat)
