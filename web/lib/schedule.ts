// When a missed question comes back. Pure functions, so that they are easy to test.
export type Card = { box: number; due: number };

const DAY = 86_400_000;
/** Days to wait after each correct answer. After the last one the question is learned. */
export const GAPS = [1, 3, 7, 21];

/** The card after an answer. Null means that the question needs no more review. */
export function schedule(card: Card | undefined, right: boolean, now: number): Card | null {
  if (!right) return { box: 0, due: now };
  if (!card) return null;
  if (card.due > now) return card; // answered early, so it proves little
  const gap = GAPS[card.box];
  return gap === undefined ? null : { box: card.box + 1, due: now + gap * DAY };
}

export const dueNow = (cards: Record<string, Card>, now: number) =>
  Object.keys(cards)
    .filter((key) => cards[key].due <= now)
    .sort((a, b) => cards[a].due - cards[b].due);

export const nextDue = (cards: Record<string, Card>, now: number) =>
  Object.values(cards)
    .map((card) => card.due)
    .filter((due) => due > now)
    .sort((a, b) => a - b)[0] ?? null;
