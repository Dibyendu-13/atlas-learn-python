import type { Metadata } from "next";
import Back from "@/components/Back";
import { Workbench } from "@/components/Practice";

export const metadata: Metadata = {
  title: "Playground",
  description: "Write and run Python in your browser, or step through your program line by line.",
};

const starter = `name = input("What is your name? ")
print(f"Hello, {name}!")
`;
const samples = [
  { label: "Say hello", code: starter },
  {
    label: "Times table",
    code: `number = 7

for i in range(1, 11):
    print(f"{number} x {i} = {number * i}")
`,
  },
  {
    label: "Split the bill",
    code: `bill = float(input("Bill: "))
people = int(input("How many people? "))

print(f"Each person pays {bill / people:.2f}")
`,
  },
  {
    label: "Guess the number",
    code: `import random

secret = random.randint(1, 20)
guess = 0

while guess != secret:
    guess = int(input("Guess a number from 1 to 20: "))
    if guess < secret:
        print("Too low.")
    elif guess > secret:
        print("Too high.")

print("You found it!")
`,
  },
];

export default function Playground() {
  return (
    <div className="playground">
      <Back href="/">Home</Back>
      <header>
        <h1>Playground</h1>
        <p>
          Write any program and run it. Your code is saved in this browser. Press Escape and then
          Tab to move out of the editor with the keyboard.
        </p>
      </header>
      <Workbench id="playground" starter={starter} samples={samples} />
    </div>
  );
}
