# S03-L02 · Variables are name tags, not boxes

# Two names, one object: moving high_score leaves score_to_beat alone.
high_score = 120
score_to_beat = high_score
high_score = 150
print("Score to beat:", score_to_beat)
print("High score:", high_score)

# The right side is worked out first, then the name moves.
visitors = 40
visitors = visitors + 1
print("Visitors:", visitors)

# A name refers to a result, not to a formula.
hours = 3
hourly_rate = 20
pay = hours * hourly_rate
hourly_rate = 25
print("Not calculated again:", pay)
pay = hours * hourly_rate
print("Calculated again:", pay)
