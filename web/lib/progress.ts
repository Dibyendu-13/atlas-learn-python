"use client";

import { useSyncExternalStore } from "react";
import { type Card, schedule } from "./schedule";

export type Progress = {
  quiz: Record<string, number>; // best score, 0 to 100
  practice: Record<string, true>;
  review: Record<string, Card>; // "S03-L02:1" is the second question of that quiz
  code: Record<string, string>;
  notes: Record<string, string>;
  days: Record<string, number>; // "2026-12-30": answers given and exercises solved that day
  last: string | null;
};

const KEY = "python-bootcamp";
export const empty: Progress = { quiz: {}, practice: {}, review: {}, code: {}, notes: {}, days: {}, last: null };
let current: Progress | null = null;
const listeners = new Set<() => void>();

const isRecord = (x: unknown): x is Record<string, unknown> =>
  typeof x === "object" && x !== null && !Array.isArray(x);

/** Keep only what this site wrote. A damaged or hand-made file cannot break the pages. */
export function clean(raw: unknown): Progress {
  if (!isRecord(raw)) return empty;
  const pick = <T>(value: unknown, good: (x: unknown) => x is T): Record<string, T> =>
    isRecord(value)
      ? (Object.fromEntries(Object.entries(value).filter(([, x]) => good(x))) as Record<string, T>)
      : {};
  const isText = (x: unknown): x is string => typeof x === "string";
  const review = pick(
    raw.review,
    (x): x is Card => isRecord(x) && Number.isFinite(x.box) && Number.isFinite(x.due),
  );
  // Before review had a schedule, missed questions were stored as { "S03-L02:1": true }.
  for (const key of Object.keys(isRecord(raw.missed) ? raw.missed : {})) review[key] ??= { box: 0, due: 0 };
  return {
    quiz: pick(raw.quiz, (x): x is number => typeof x === "number" && x >= 0 && x <= 100),
    practice: pick(raw.practice, (x): x is true => x === true),
    review,
    code: pick(raw.code, isText),
    notes: pick(raw.notes, isText),
    days: pick(raw.days, (x): x is number => typeof x === "number" && x > 0),
    last: isText(raw.last) ? raw.last : null,
  };
}

function load(): Progress {
  if (current) return current;
  try {
    current = clean(JSON.parse(localStorage.getItem(KEY) ?? "{}"));
  } catch {
    current = empty;
  }
  return current;
}

export function update(change: (progress: Progress) => Progress) {
  current = change(load());
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // Private browsing can refuse storage. Progress then lasts until the page closes.
  }
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  const other = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    current = null;
    listener();
  };
  window.addEventListener("storage", other);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", other);
  };
};

export const useProgress = () => useSyncExternalStore(subscribe, load, () => empty);
export const PASS = 70;
export const passed = (progress: Progress, id: string) => (progress.quiz[id] ?? 0) >= PASS;

/** The learner's own date, so that late evening counts as today. */
export const dayKey = (when = new Date()) =>
  `${when.getFullYear()}-${String(when.getMonth() + 1).padStart(2, "0")}-${String(when.getDate()).padStart(2, "0")}`;
const counted = (progress: Progress): Progress => ({
  ...progress,
  days: { ...progress.days, [dayKey()]: (progress.days[dayKey()] ?? 0) + 1 },
});
export const recordSolved = (id: string) =>
  update((old) => counted({ ...old, practice: { ...old.practice, [id]: true } }));

export function recordAnswer(quiz: string, question: number, right: boolean) {
  update((progress) => {
    const { [`${quiz}:${question}`]: card, ...others } = progress.review;
    const next = schedule(card, right, Date.now());
    return counted({ ...progress, review: next ? { ...others, [`${quiz}:${question}`]: next } : others });
  });
}

export const recordScore = (quiz: string, score: number) =>
  update((progress) => ({
    ...progress,
    quiz: { ...progress.quiz, [quiz]: Math.max(score, progress.quiz[quiz] ?? 0) },
  }));

/** Put a saved copy together with what is here, keeping the better result of each. */
export function merge(mine: Progress, saved: Progress): Progress {
  const quiz = { ...mine.quiz };
  const days = { ...saved.days };
  for (const [day, count] of Object.entries(mine.days)) days[day] = Math.max(count, days[day] ?? 0);
  for (const [id, score] of Object.entries(saved.quiz)) quiz[id] = Math.max(score, quiz[id] ?? 0);
  return {
    quiz,
    practice: { ...saved.practice, ...mine.practice },
    review: { ...saved.review, ...mine.review },
    code: { ...saved.code, ...mine.code },
    notes: { ...saved.notes, ...mine.notes },
    days,
    last: mine.last ?? saved.last,
  };
}
