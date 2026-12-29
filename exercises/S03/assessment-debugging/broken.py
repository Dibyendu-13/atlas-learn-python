# Prints a receipt for a plant shop. It contains five bugs.

DISCOUNT_PERCENT = 10
DELIVERY = 4.5

customer = input("Customer: ")
plants = input("Number of plants: ")
price = float(input("Price per plant: ")

subtotal = plants * price
discount = subtotal * DISCOUNT_PERCENT / 100
total = subtotal - discount - DELIVERY

print()
print(f"Receipt for {custmer}")
print(f"Subtotal: {subtotal:.2f}")
print(f"Discount: {discount:.2f}")
print(f"Delivery: {DELIVERY}")
print(f"Total: {total:.2f}")
