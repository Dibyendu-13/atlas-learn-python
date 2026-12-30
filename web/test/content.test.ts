import { describe, expect, it } from "vitest";
import { allQuestions, lessonFor, pages, searchIndex, sheetFor, sheetPages } from "../lib/content";

const lessons = pages.filter((page) => !page.endsWith("-quiz"));

describe("every open lesson", () => {
  it.each(lessons)("%s has what a learner needs", (page) => {
    const { lesson, slides, task, questions, lecture } = lessonFor(page);
    expect(lecture.outcome).not.toBe("");
    expect(lesson.length).toBeGreaterThan(1);
    expect(slides.length).toBeGreaterThan(3);
    expect(task.answer.length).toBeGreaterThan(0);
    expect(task.body.some((x) => x.kind === "details")).toBe(true); // hints
    expect(questions.length).toBeGreaterThanOrEqual(3);
    for (const { options } of questions) expect(options.filter((x) => x.correct)).toHaveLength(1);
    if (task.checks) expect(task.solution).toBeTruthy();
  });
  it("can be found by its own title", () => expect(searchIndex().map((x) => x.page)).toEqual(lessons));
});

it("has questions for each page", () => expect(Object.keys(allQuestions())).toHaveLength(pages.length));
it("has a cheat sheet for each open section", () => {
  expect(sheetPages.length).toBe(new Set(lessons.map((x) => x.slice(0, 3))).size);
  for (const { id } of sheetPages) expect(sheetFor(id).length).toBeGreaterThan(0);
});
