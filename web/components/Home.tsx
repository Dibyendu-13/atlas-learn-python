"use client";

import Link from "next/link";
import { passed, useProgress } from "@/lib/progress";
import type { SectionLink } from "@/lib/types";

/** Offers the first lesson to newcomers and the last one opened to everybody else. */
export function Continue({ titles, first }: { titles: Record<string, string>; first: string }) {
  const { last } = useProgress();
  const target = last && titles[last] ? last : null;
  return (
    <p className="actions">
      <Link className="button primary" href={`/learn/${(target ?? first).toLowerCase()}/`}>
        {target ? `Continue: ${titles[target]}` : "Start the first lesson"}
      </Link>
      <Link className="button" href="/playground/">
        Open the playground
      </Link>
    </p>
  );
}

export function SectionList({ sections }: { sections: SectionLink[] }) {
  const progress = useProgress();
  return sections.map((section) => {
    const lessons = section.lessons.filter((lesson) => lesson.ready);
    const done = lessons.filter((lesson) => passed(progress, lesson.id)).length;
    return (
      <section key={section.id} className="section">
        <div>
          <h3>{section.title}</h3>
          <p>{section.outcome}.</p>
          <p className="hint">
            {done === lessons.length
              ? "All lessons done"
              : `${done} of ${lessons.length} lessons done`}
          </p>
        </div>
        <ol>
          {lessons.map((lesson) => (
            <li key={lesson.id}>
              <Link href={`/learn/${lesson.id.toLowerCase()}/`}>
                <span>{lesson.title}</span>
                {passed(progress, lesson.id) ? (
                  <span className="done">Done</span>
                ) : (
                  <span className="hint">{lesson.minutes} min</span>
                )}
              </Link>
            </li>
          ))}
          {section.quiz && (
            <li>
              <Link href={`/learn/${section.id.toLowerCase()}-quiz/`}>
                <span>Section assessment</span>
                {passed(progress, `${section.id}-quiz`) && <span className="done">Done</span>}
              </Link>
            </li>
          )}
        </ol>
      </section>
    );
  });
}
