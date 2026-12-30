"use client";

import Link from "next/link";
import { passed, useProgress } from "@/lib/progress";
import type { LessonCard, SectionCards } from "@/lib/types";
import Icon from "./Icon";

/** Offers the first lesson to newcomers and the last one opened to everybody else. */
export function Continue({ titles, first }: {
  titles: Record<string, string>;
  first: string;
}) {
  const { last } = useProgress();
  const target = last && titles[last] ? last : null;
  return (
    <p className="actions">
      <Link className="button primary big" href={`/learn/${(target ?? first).toLowerCase()}/`}>
        {target ? `Continue: ${titles[target]}` : "Start the first lesson"}
      </Link>
      <Link className="button big" href="/course/">
        See all lessons
      </Link>
    </p>
  );
}

/** How far the learner is, and the one lesson to open next. */
export function CourseTop({ lessons }: { lessons: LessonCard[] }) {
  const progress = useProgress();
  const done = lessons.filter((x) => passed(progress, x.id)).length;
  // An unfinished lesson that was opened last comes first, as in the sidebar.
  const next = lessons.find((x) => x.id === progress.last && !passed(progress, x.id)) ?? lessons.find((x) => !passed(progress, x.id));
  return (
    <div className="course-top">
      <div>
        <p>
          <strong>{done}</strong> of {lessons.length} open lessons finished
        </p>
        <progress max={lessons.length} value={done} aria-label="Lessons finished" />
      </div>
      {next ? (
        <Link className="button primary big" href={`/learn/${next.id.toLowerCase()}/`}>
          {done || next.id === progress.last ? "Continue" : "Start"}: {next.title}
        </Link>
      ) : (
        <p>You have finished every open lesson. New ones are on the way.</p>
      )}
    </div>
  );
}

function Card({ lesson, done, next }: { lesson: LessonCard; done: boolean; next: boolean }) {
  return (
    <li>
      <Link href={`/learn/${lesson.id.toLowerCase()}/`} className={done ? "card finished" : "card"}>
        <span className="picture">
          {lesson.thumb ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={lesson.thumb} alt="" width={640} height={360} loading="lazy" />
          ) : (
            <span className="night" dangerouslySetInnerHTML={{ __html: lesson.code ?? "" }} />
          )}
          {done && (
            <span className="stamp">
              <Icon name="tick" />
            </span>
          )}
        </span>
        <strong>{lesson.title}</strong>
        <small>
          {done ? "Done" : `${lesson.minutes} min`}
          {next && <mark>Up next</mark>}
        </small>
      </Link>
    </li>
  );
}

export function SectionList({ sections }: { sections: SectionCards[] }) {
  const progress = useProgress();
  const next = sections.flatMap((x) => x.lessons).find((x) => !passed(progress, x.id))?.id;
  return sections.map((section) => {
    const { lessons } = section;
    const done = lessons.filter((lesson) => passed(progress, lesson.id)).length;
    const tested = passed(progress, `${section.id}-quiz`);
    return (
      <section key={section.id} className="section" id={section.id.toLowerCase()}>
        <header>
          <h3>{section.title}</h3>
          <p>{section.outcome}.</p>
          <progress max={lessons.length} value={done} aria-hidden="true" />
          <p className="hint">
            {done === lessons.length ? "All lessons done" : `${done} of ${lessons.length} lessons done`}
          </p>
        </header>
        <ol>
          {lessons.map((lesson) => (
            <Card key={lesson.id} lesson={lesson} done={passed(progress, lesson.id)} next={lesson.id === next} />
          ))}
          {section.sheet && (
            <li className="exam">
              <Link href={`/cheat-sheets/${section.id.toLowerCase()}/`} className="card">
                <Icon name="learn" />
                <strong>Cheat sheet</strong>
                <small>The whole section on one page you can print</small>
              </Link>
            </li>
          )}
          {section.quiz && (
            <li className="exam">
              <Link href={`/learn/${section.id.toLowerCase()}-quiz/`} className="card">
                <Icon name={tested ? "tick" : "quiz"} />
                <strong>Section assessment</strong>
                <small>{tested ? "Passed" : "Test yourself on the whole section"}</small>
              </Link>
            </li>
          )}
        </ol>
      </section>
    );
  });
}
