"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { recordAnswer, useProgress } from "@/lib/progress";
import { dueNow, nextDue } from "@/lib/schedule";
import type { Question } from "@/lib/types";
import { QuestionCard } from "./Quiz";

type Quizzes = Record<string, { title: string; questions: Question[] }>;

export default function Review() {
  const progress = useProgress();
  const [quizzes, setQuizzes] = useState<Quizzes | null>(null);
  const [failed, setFailed] = useState(false);
  const [queue, setQueue] = useState<string[] | null>(null);
  const [choice, setChoice] = useState<number | null>(null);

  useEffect(() => {
    fetch("/data/quizzes.json")
      .then((response) => response.json())
      .then(setQuizzes, () => setFailed(true));
  }, []);
  useEffect(() => {
    if (quizzes && !queue) {
      setQueue(
        dueNow(progress.review, Date.now()).filter((key) => {
          const [id, index] = key.split(":");
          return quizzes[id]?.questions[Number(index)];
        }),
      );
    }
  }, [quizzes, queue, progress]);

  if (failed) return <p className="problem">The questions did not load. Check your connection.</p>;
  if (!quizzes || !queue?.length) {
    const next = nextDue(progress.review, Date.now());
    const waiting = Object.keys(progress.review).length;
    const day = next && new Date(next).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
    return (
      <div className="empty">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/leo-wave.webp" alt="" width={482} height={792} fetchPriority="high" />
        <div aria-live="polite">
          <p>
            {!quizzes || !queue
              ? "Looking for questions that are ready."
              : day
                ? `Nothing to review today. ${waiting === 1 ? "1 question comes" : `${waiting} questions come`} back from ${day}.`
                : "Nothing to review. When you miss a quiz question, it waits for you here."}
          </p>
          <p>
            A question you miss returns after 1, 3, 7 and 21 days. Recalling something after a
            gap fixes it in memory better than reading it again.
          </p>
          <p>
            <Link className="button primary" href="/course/">Choose a lesson</Link>
          </p>
        </div>
      </div>
    );
  }
  const [id, position] = queue[0].split(":");
  const index = Number(position);
  const { title, questions } = quizzes[id];
  const question = questions[index];
  const next = () => {
    const right = question.options[choice!].correct;
    setQueue(right ? queue.slice(1) : [...queue.slice(1), queue[0]]);
    setChoice(null);
  };
  return (
    <div className="quiz">
      <p className="hint">
        {queue.length === 1 ? "1 question" : `${queue.length} questions`} to review. This one is
        from <Link href={`/learn/${id.toLowerCase()}/`}>{title}</Link>.
      </p>
      <QuestionCard
        key={queue[0] + queue.length}
        question={question}
        name="review"
        legend="Try this one again"
        choice={choice}
        revealed={choice !== null}
        onChoose={(option) => {
          setChoice(option);
          recordAnswer(id, index, question.options[option].correct);
        }}
      />
      {choice !== null && (
        <button type="button" className="primary" onClick={next}>
          {queue.length === 1 && question.options[choice].correct ? "Finish" : "Next question"}
        </button>
      )}
    </div>
  );
}
