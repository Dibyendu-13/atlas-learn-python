"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyInfo } from "@/lib/keyboard";
import { dayKey, passed, useProgress } from "@/lib/progress";
import { dueNow } from "@/lib/schedule";
import type { createScene } from "@/lib/scene";
import { hasWebGL } from "@/lib/webgl";
import Icon from "./Icon";
import { isDark } from "./Theme";

const time = (minutes: number) =>
  minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
const isLesson = (key: KeyInfo) => !key.id.endsWith("-quiz");

export default function Dashboard({ keys }: { keys: KeyInfo[] }) {
  const progress = useProgress();
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof createScene> | null>(null);
  const [view, setView] = useState<"loading" | "ready" | "flat">("loading");
  const [picked, setPicked] = useState<string | null>(null);

  const done = useMemo(
    () => new Set(keys.filter((key) => passed(progress, key.id)).map((key) => key.id)),
    [keys, progress],
  );
  const next = keys.find((key) => !done.has(key.id)) ?? null;
  const key = keys.find((x) => x.id === picked) ?? next ?? keys[0];
  const lessons = keys.filter(isLesson);
  const finished = lessons.filter((x) => done.has(x.id));
  const state = { done, next: next?.id ?? null, selected: key.id };
  const latest = useRef(state);
  latest.current = state;

  useEffect(() => {
    let left = false;
    // The 3D code is large, so it arrives after the page.
    (hasWebGL() ? import("@/lib/scene") : Promise.reject(new Error("no WebGL")))
      .then(async (module) => {
        await document.fonts.ready;
        if (left) return;
        scene.current = module.createScene(canvas.current!, {
          keys,
          state: latest.current,
          dark: isDark(),
          still: matchMedia("(prefers-reduced-motion: reduce)").matches,
          font: getComputedStyle(document.documentElement).getPropertyValue("--font-sans"),
          onSelect: setPicked,
        });
        setView("ready");
      })
      .catch(() => setView("flat")); // no 3D on this device: the sections below do the same job
    const theme = new MutationObserver(() => scene.current?.theme(isDark()));
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => {
      left = true;
      theme.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, [keys]);
  useEffect(() => {
    scene.current?.update({ done, next: next?.id ?? null, selected: key.id });
  }, [done, next, key]);

  const at = keys.indexOf(key);
  return (
    <section className={`stage ${view}`}>
      <canvas ref={canvas} aria-hidden="true" />
      <header>
        <h1>{finished.length ? `${finished.length} of ${lessons.length} lessons lit` : "Every key is a lesson"}</h1>
        <p>
          {!next
            ? "You have lit every key. New ones appear as lessons open."
            : finished.length
              ? "Bolt is standing on your next one."
              : "Finish a lesson and its key lights up. Bolt is standing on the first one."}
        </p>
      </header>
      {view === "flat" && <p className="flat">This device cannot show the 3D keyboard. Your sections are below.</p>}
      <div className="chosen">
        <div aria-live="polite">
          <p className="hint">{key.sectionTitle}</p>
          <h2>{key.title}</h2>
          <p className="hint">
            {done.has(key.id) ? "Finished" : key === next ? "Up next" : "Not started"}, {time(key.minutes)}
          </p>
        </div>
        <div className="controls">
          <Link className="button primary" href={key.href}>
            {done.has(key.id) ? "Open again" : isLesson(key) ? "Open lesson" : "Take the assessment"}
          </Link>
          <button type="button" className="round" aria-label="Previous key" disabled={at === 0} onClick={() => setPicked(keys[at - 1].id)}>
            <Icon name="earlier" />
          </button>
          <button type="button" className="round" aria-label="Next key" disabled={at === keys.length - 1} onClick={() => setPicked(keys[at + 1].id)}>
            <Icon name="later" />
          </button>
        </div>
      </div>
    </section>
  );
}

/** Everything here comes from what the learner did in this browser. */
export function Record({ keys }: { keys: KeyInfo[] }) {
  const progress = useProgress();
  const lessons = keys.filter(isLesson);
  const due = dueNow(progress.review, Date.now()).length;
  const solved = lessons.filter((x) => progress.practice[x.id]).length;
  const notes = Object.values(progress.notes).filter((x) => x.trim()).length;
  const week = Array.from({ length: 7 }, (_, index) => {
    const day = new Date();
    day.setDate(day.getDate() - 6 + index);
    return { day, count: progress.days[dayKey(day)] ?? 0 };
  });
  const most = Math.max(4, ...week.map((x) => x.count));
  const total = week.reduce((sum, x) => sum + x.count, 0);
  const sections = [...new Set(keys.map((key) => key.section))].map((id) => {
    const mine = lessons.filter((key) => key.section === id);
    const scores = mine.map((key) => progress.quiz[key.id]).filter((x) => x !== undefined);
    return {
      id,
      title: mine[0].sectionTitle,
      done: mine.filter((key) => passed(progress, key.id)).length,
      all: mine.length,
      score: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null,
    };
  });
  return (
    <div className="wrap record">
      <section>
        <h2>Sections</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Section</th>
              <th scope="col">Lessons finished</th>
              <th scope="col">Average quiz score</th>
            </tr>
          </thead>
          <tbody>
            {sections.map((x) => (
              <tr key={x.id}>
                <th scope="row"><Link href={`/course/#${x.id.toLowerCase()}`}>{x.title}</Link></th>
                <td>
                  <span>{x.done} of {x.all}</span>
                  <progress max={x.all} value={x.done} aria-hidden="true" />
                </td>
                <td>{x.score === null ? <span className="hint">No quiz yet</span> : `${x.score}%`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section>
        <h2>This week</h2>
        <p className="hint">
          {total ? `${total} ${total === 1 ? "answer or exercise" : "answers and exercises"} in seven days` : "Quiz answers and solved exercises are counted here, starting today."}
        </p>
        <ul className="week">
          {week.map(({ day, count }) => (
            <li key={+day}>
              <span className="sr">{day.toLocaleDateString(undefined, { weekday: "long" })}: {count}</span>
              <i aria-hidden="true" style={{ height: `${(count / most) * 100}%` }} />
              <small aria-hidden="true">{day.toLocaleDateString(undefined, { weekday: "short" })}</small>
            </li>
          ))}
        </ul>
      </section>
      <section className="rest">
        <h2>Pick up where you left off</h2>
        <ul>
          <li>
            <Link href="/review/">Review</Link>
            <span>{due ? `${due} ${due === 1 ? "question is" : "questions are"} ready` : "Nothing waiting today"}</span>
          </li>
          <li>
            <Link href="/course/">Exercises</Link>
            <span>{solved} of {lessons.length} solved</span>
          </li>
          <li>
            <Link href="/progress/">Notes and backup</Link>
            <span>{notes ? `${notes} ${notes === 1 ? "note" : "notes"} written` : "No notes yet"}</span>
          </li>
          <li>
            <Link href="/playground/">Playground</Link>
            <span>{progress.code.playground ? "Your program is saved" : "Write anything"}</span>
          </li>
        </ul>
      </section>
    </div>
  );
}
