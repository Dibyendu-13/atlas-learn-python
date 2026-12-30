"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { passed, update, useProgress } from "@/lib/progress";
import { warmUp } from "@/lib/python";
import type { SectionLink } from "@/lib/types";
import Icon, { type IconName } from "./Icon";

/** The whole open course beside the page. `here` is the lesson on show, or null on the course page. */
export function Outline({ sections, here }: { sections: SectionLink[]; here: string | null }) {
  const progress = useProgress();
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const lessons = sections.flatMap((section) => section.lessons.filter((x) => x.ready));
  const count = (list: { id: string }[]) => list.filter((x) => passed(progress, x.id)).length;
  const next = lessons.find((x) => !passed(progress, x.id))?.id;
  useEffect(() => {
    // Bring the current lesson into view inside the sidebar, without moving the page.
    const row = panel.current?.querySelector<HTMLElement>("[aria-current]");
    if (row && panel.current) panel.current.scrollTop = row.offsetTop - panel.current.clientHeight / 2;
  }, [here]);
  const row = (id: string, title: string) => {
    const done = passed(progress, id);
    return (
      <li key={id}>
        <Link href={`/learn/${id.toLowerCase()}/`} aria-current={id === here ? "page" : undefined} onClick={() => setOpen(false)}>
          <span className={done ? "dot finished" : "dot"}>{done && <Icon name="tick" />}</span>
          <span>
            {title}
            {id === next && id !== here && <small>Up next</small>}
          </span>
          {done && <span className="sr">Done</span>}
        </Link>
      </li>
    );
  };
  return (
    <nav className="outline" aria-label="Course lessons">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Hide the lessons" : "All lessons"}
      </button>
      <div ref={panel} className={open ? "open" : ""}>
        <p className="tally">
          <span>{count(lessons)} of {lessons.length} lessons done</span>
          <progress max={lessons.length} value={count(lessons)} aria-hidden="true" />
        </p>
        {sections.map((section) => {
          const ready = section.lessons.filter((x) => x.ready);
          return (
            <details key={section.id} open={!here || here.startsWith(section.id)}>
              <summary>
                <Icon name="later" />
                <span>{section.title}</span>
                <small aria-label={`${count(ready)} of ${ready.length} done`}>{count(ready)}/{ready.length}</small>
              </summary>
              <ol>
                {ready.map((x) => row(x.id, x.title))}
                {section.quiz && row(`${section.id}-quiz`, "Section assessment")}
              </ol>
            </details>
          );
        })}
        <p className="after">
          <Link href="/course/#later" onClick={() => setOpen(false)}>Later phases</Link>
        </p>
      </div>
    </nav>
  );
}

type Tab = { key: string; label: string; content: ReactNode };

/** Tabs keep their content alive, so a half-finished quiz survives a look at the lesson. */
export function Tabs({ id, tabs }: { id: string; tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].key);
  const progress = useProgress();
  const top = useRef<HTMLDivElement>(null);
  const icons = ["watch", "learn", "slides", "practice", "quiz"];
  const finished = (key: string) =>
    key === "practice" ? progress.practice[id] : key === "quiz" ? passed(progress, id) : false;
  /** A new part starts at its beginning, wherever the last one was scrolled to. */
  const toTop = () => {
    const start = (top.current?.offsetTop ?? 0) - 64;
    if (scrollY > start) scrollTo({ top: start });
  };
  useEffect(() => {
    update((old) => (old.last === id ? old : { ...old, last: id }));
    const read = () => {
      const key = location.hash.slice(1);
      const inside = document.getElementById(key)?.closest("[role=tabpanel]")?.id.slice(6);
      if (tabs.some((tab) => tab.key === key)) setActive(key);
      else if (inside) {
        setActive(inside);
        requestAnimationFrame(() => document.getElementById(key)?.scrollIntoView());
      }
      return tabs.some((tab) => tab.key === key);
    };
    const follow = () => {
      if (read()) toTop();
    };
    read();
    window.addEventListener("hashchange", follow);
    const idle = setTimeout(warmUp, 1500);
    return () => {
      window.removeEventListener("hashchange", follow);
      clearTimeout(idle);
    };
  }, [id, tabs]);

  const show = (key: string) => {
    setActive(key);
    toTop();
    history.replaceState(null, "", key === tabs[0].key ? location.pathname : `#${key}`);
  };
  const move = (by: number) => {
    const index = tabs.findIndex((tab) => tab.key === active);
    const next = tabs[(index + by + tabs.length) % tabs.length].key;
    show(next);
    document.getElementById(`tab-${next}`)?.focus();
  };
  return (
    <>
      <div ref={top} />
      <div className="tabs" role="tablist" aria-label="Parts of this lesson">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            id={`tab-${tab.key}`}
            type="button"
            role="tab"
            aria-selected={tab.key === active}
            aria-controls={`panel-${tab.key}`}
            tabIndex={tab.key === active ? 0 : -1}
            onClick={() => show(tab.key)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") move(1);
              if (event.key === "ArrowLeft") move(-1);
            }}
          >
            {finished(tab.key) ? (
              <Icon name="tick" />
            ) : (
              icons.includes(tab.key) && <Icon name={tab.key as IconName} />
            )}
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.key}
          id={`panel-${tab.key}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.key}`}
          hidden={tab.key !== active}
        >
          {tab.content}
        </div>
      ))}
    </>
  );
}
