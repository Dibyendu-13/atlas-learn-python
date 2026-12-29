"use client";

import { useSyncExternalStore } from "react";

export type Progress = {
  quiz: Record<string, number>; // best score, 0 to 100
  practice: Record<string, true>;
  missed: Record<string, true>; // "S03-L02:1" is the second question of that quiz
  code: Record<string, string>;
  last: string | null;
};

const KEY = "python-bootcamp";
const empty: Progress = { quiz: {}, practice: {}, missed: {}, code: {}, last: null };
let current: Progress | null = null;
const listeners = new Set<() => void>();

function load(): Progress {
  if (current) return current;
  try {
    current = { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    current = empty;
  }
  return current!;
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

export function recordAnswer(quiz: string, question: number, right: boolean) {
  update((progress) => {
    const missed = { ...progress.missed };
    if (right) delete missed[`${quiz}:${question}`];
    else missed[`${quiz}:${question}`] = true;
    return { ...progress, missed };
  });
}

export const recordScore = (quiz: string, score: number) =>
  update((progress) => ({
    ...progress,
    quiz: { ...progress.quiz, [quiz]: Math.max(score, progress.quiz[quiz] ?? 0) },
  }));
