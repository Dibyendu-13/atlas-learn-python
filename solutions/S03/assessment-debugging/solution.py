"""Solution for the S03 debugging assessment: a receipt for a plant shop."""

DISCOUNT_PERCENT = 10
DELIVERY = 4.5

customer = input("Customer: ")
plants = int(input("Number of plants: "))
price = float(input("Price per plant: "))

subtotal = plants * price
discount = subtotal * DISCOUNT_PERCENT / 100
total = subtotal - discount + DELIVERY

print()
print(f"Receipt for {customer}")
print(f"Subtotal: {subtotal:.2f}")
print(f"Discount: {discount:.2f}")
print(f"Delivery: {DELIVERY:.2f}")
print(f"Total: {total:.2f}")
