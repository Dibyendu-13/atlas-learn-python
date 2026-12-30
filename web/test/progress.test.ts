import { describe, expect, it } from "vitest";
import { clean, dayKey, empty, merge, passed } from "../lib/progress";

describe("clean", () => {
  it("survives anything", () => {
    for (const raw of [null, 5, "x", [], { quiz: 3, review: [], code: null }]) expect(clean(raw)).toEqual(empty);
  });
  it("drops values of the wrong type and unknown keys", () => {
    const got = clean({ quiz: { a: 80, b: "90", c: 400 }, practice: { a: true, b: 1 }, notes: { a: "hi", b: {} }, evil: 1 });
    expect(got).toEqual({ ...empty, quiz: { a: 80 }, practice: { a: true }, notes: { a: "hi" } });
  });
  it("keeps questions that were missed before review had a schedule", () =>
    expect(clean({ missed: { "S01-L02:0": true } }).review).toEqual({ "S01-L02:0": { box: 0, due: 0 } }));
});

describe("merge", () => {
  it("keeps the better score and the work in this browser", () => {
    const mine = { ...empty, quiz: { a: 50, b: 90 }, code: { a: "mine" } };
    const saved = { ...empty, quiz: { a: 70, b: 10 }, code: { a: "old", c: "saved" }, last: "S01-L02" };
    expect(merge(mine, saved)).toMatchObject({
      quiz: { a: 70, b: 90 },
      code: { a: "mine", c: "saved" },
      last: "S01-L02",
    });
  });
});

it("passes at 70", () => {
  expect(passed({ ...empty, quiz: { a: 70 } }, "a")).toBe(true);
  expect(passed({ ...empty, quiz: { a: 69 } }, "a")).toBe(false);
});

it("counts work by the learner's own date", () => {
  expect(dayKey(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
  const [mine, saved] = [{ ...empty, days: { a: 2 } }, { ...empty, days: { a: 5, b: 1 } }];
  expect(merge(mine, saved).days).toEqual({ a: 5, b: 1 });
});
