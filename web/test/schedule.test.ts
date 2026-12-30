import { describe, expect, it } from "vitest";
import { dueNow, GAPS, nextDue, schedule } from "../lib/schedule";

const DAY = 86_400_000;
const now = 1_000 * DAY;

describe("schedule", () => {
  it("ignores a first correct answer", () => expect(schedule(undefined, true, now)).toBeNull());
  it("brings a missed question back at once", () =>
    expect(schedule(undefined, false, now)).toEqual({ box: 0, due: now }));
  it("waits longer after each correct answer, then lets the question go", () => {
    let card = schedule(undefined, false, now);
    let time = now;
    for (const gap of GAPS) {
      card = schedule(card!, true, time);
      expect(card!.due - time).toBe(gap * DAY);
      time = card!.due;
    }
    expect(schedule(card!, true, time)).toBeNull();
  });
  it("starts again after a mistake", () =>
    expect(schedule({ box: 3, due: now }, false, now)).toEqual({ box: 0, due: now }));
  it("gives no credit for answering before the day", () => {
    const card = { box: 1, due: now + DAY };
    expect(schedule(card, true, now)).toEqual(card);
  });
  it("lists what is due, oldest first, and finds the next day", () => {
    const cards = { a: { box: 1, due: now }, b: { box: 0, due: now - DAY }, c: { box: 2, due: now + DAY } };
    expect(dueNow(cards, now)).toEqual(["b", "a"]);
    expect(nextDue(cards, now)).toBe(now + DAY);
    expect(nextDue({}, now)).toBeNull();
  });
});
