"use client";

import { useState } from "react";
import type { Question, Trace } from "@/lib/types";
import { BoltHead } from "./Bolt";
import { QuestionCard } from "./Quiz";
import Stepper from "./Stepper";

/** Guess the output, then watch the program run to find out. */
export function Guess({ trace }: { trace: Trace }) {
  const [guess, setGuess] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  return (
    <div className="guess">
      <div className="controls" role="group" aria-label="What will it print?">
        {["120", "150"].map((value) => (
          <button key={value} type="button" className="big" aria-pressed={guess === value} onClick={() => setGuess(value)}>
            {value}
          </button>
        ))}
        <p role="status">
          {!guess
            ? "Choose one first."
            : !finished
              ? `You said ${guess}. Step through it and see.`
              : `${guess === "120" ? "Yes, 120." : "It printed 120."} score_to_beat stayed on the old number when high_score moved.`}
        </p>
      </div>
      <Stepper trace={trace} onEnd={setFinished} />
    </div>
  );
}

export function OneQuestion({ question }: { question: Question }) {
  const [choice, setChoice] = useState<number | null>(null);
  const right = choice !== null && question.options[choice].correct;
  return (
    <div className="one-question">
      <QuestionCard question={question} name="home" legend="From the lesson “What programming really is”" choice={choice} revealed={choice !== null} onChoose={setChoice} />
      {choice !== null && (
        <div className="controls">
          <BoltHead mood={right ? "happy" : "puzzled"} />
          <span>{right ? "That’s right." : "Read why, then try it once more."}</span>
          <button type="button" onClick={() => setChoice(null)}>Try again</button>
        </div>
      )}
    </div>
  );
}
