"use client";

import { type ReactNode, useState } from "react";
import { PASS, recordAnswer, recordScore, useProgress } from "@/lib/progress";
import { BoltHead } from "./Bolt";
import Icon from "./Icon";
import type { Question } from "@/lib/types";

const Html = ({ html }: { html: string }) => <span dangerouslySetInnerHTML={{ __html: html }} />;

export function QuestionCard({ question, name, legend, choice, revealed, onChoose }: {
  question: Question;
  name: string;
  legend: string;
  choice: number | null;
  revealed: boolean;
  onChoose: (option: number) => void;
}) {
  return (
    <fieldset className="question">
      <legend>{legend}</legend>
      <div className="prose" dangerouslySetInnerHTML={{ __html: question.prompt }} />
      {question.options.map((option, index) => {
        const state = !revealed ? "" : option.correct ? "right" : choice === index ? "wrong" : "";
        return (
          <label key={index} className={state}>
            <input
              type="radio"
              name={name}
              checked={choice === index}
              disabled={revealed}
              onChange={() => onChoose(index)}
            />
            <span>
              <Html html={option.text} />
              {revealed && (
                <small>
                  {option.correct ? "Correct. " : choice === index ? "Not quite. " : ""}
                  <Html html={option.why} />
                </small>
              )}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}

/** With `exam`, answers are checked together at the end. Otherwise each is checked at once. */
export default function Quiz({ id, questions, exam, children }: {
  id: string;
  questions: Question[];
  exam?: boolean;
  children?: ReactNode;
}) {
  const [choices, setChoices] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const best = useProgress().quiz[id];
  const answered = Object.keys(choices).length;
  const left = questions.length - answered;
  const finished = exam ? submitted : left === 0;
  const correct = (given: Record<number, number>) =>
    questions.filter((question, index) => question.options[given[index]]?.correct).length;
  const score = Math.round((correct(choices) / questions.length) * 100);

  const settle = (given: Record<number, number>) =>
    recordScore(id, Math.round((correct(given) / questions.length) * 100));
  const choose = (question: number, option: number) => {
    const next = { ...choices, [question]: option };
    setChoices(next);
    if (exam) return;
    recordAnswer(id, question, questions[question].options[option].correct);
    if (Object.keys(next).length === questions.length) settle(next);
  };
  const submit = () => {
    questions.forEach((question, index) =>
      recordAnswer(id, index, question.options[choices[index]].correct),
    );
    settle(choices);
    setSubmitted(true);
    document.getElementById(`${id}-top`)?.scrollIntoView();
  };

  // An exam opens its result at the top. A lesson quiz shows it after the last answer.
  const result = (
      <div role="status">
        {finished ? (
          <div className={score >= PASS ? "verdict right" : "verdict wrong"}>
            <BoltHead mood={score >= PASS ? "happy" : "puzzled"} />
            <p>
              You got {correct(choices)} of {questions.length} right.{" "}
              {score >= PASS
                ? "You are ready to move on."
                : "Read the explanations, look at the lesson again, then retry."}
            </p>
            <div className="controls">
              {score >= PASS && children}
              <button
                type="button"
                onClick={() => {
                  setChoices({});
                  setSubmitted(false);
                }}
              >
                Try again
              </button>
            </div>
          </div>
        ) : (
          best !== undefined && <p className="hint">Your best score so far is {best}%.</p>
        )}
      </div>
  );

  return (
    <div className="quiz" id={`${id}-top`}>
      <aside className="tracker">
        <h2>{answered} of {questions.length} answered</h2>
        <ol>
          {questions.map((question, index) => {
            const given = index in choices;
            const shown = given && (!exam || submitted);
            const right = shown && question.options[choices[index]].correct;
            const state = !given ? "open" : !shown ? "given" : right ? "right" : "wrong";
            const words = { open: "not answered", given: "answered", right: "correct", wrong: "not correct" }[state];
            return (
              <li key={index}>
                <button
                  type="button"
                  className={state}
                  aria-label={`Question ${index + 1}, ${words}`}
                  onClick={() => {
                    const card = document.getElementsByName(`${id}-${index}`)[0]?.closest("fieldset");
                    card?.scrollIntoView();
                    card?.querySelector<HTMLInputElement>("input:enabled")?.focus({ preventScroll: true });
                  }}
                >
                  {right ? <Icon name="tick" /> : index + 1}
                </button>
              </li>
            );
          })}
        </ol>
        <p className="hint">{exam ? `You need ${PASS}% to pass.` : "Each answer explains itself."}</p>
      </aside>
      <div className="questions">
      {exam && result}
      {questions.map((question, index) => (
        <QuestionCard
          key={index}
          question={question}
          name={`${id}-${index}`}
          legend={`Question ${index + 1} of ${questions.length}`}
          choice={choices[index] ?? null}
          revealed={exam ? submitted : index in choices}
          onChoose={(option) => choose(index, option)}
        />
      ))}
      {!exam && result}
      {exam && !submitted && (
        <div className="controls">
          <button type="button" className="primary" disabled={left > 0} onClick={submit}>
            Check my answers
          </button>
          {left > 0 && <span className="status">{left} still to answer</span>}
        </div>
      )}
      </div>
    </div>
  );
}
