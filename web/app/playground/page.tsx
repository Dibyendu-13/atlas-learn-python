import type { Metadata } from "next";
import { Workbench } from "@/components/Practice";

export const metadata: Metadata = {
  title: "Playground",
  description: "Write and run Python in your browser, or step through your program line by line.",
};

const starter = `name = input("What is your name? ")
print(f"Hello, {name}!")
`;

export default function Playground() {
  return (
    <div className="page">
      <h1>Playground</h1>
      <p>
        Write any program and run it. Your code is saved in this browser. Press Escape and then Tab
        to move out of the editor with the keyboard.
      </p>
      <Workbench id="playground" starter={starter} />
    </div>
  );
}
