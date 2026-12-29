"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import { passed, update, useProgress } from "@/lib/progress";
import { warmUp } from "@/lib/python";
import type { SectionLink } from "@/lib/types";

export function Outline({ section, here }: { section: SectionLink; here: string }) {
  const progress = useProgress();
  const [open, setOpen] = useState(false);
  const row = (id: string, title: string) => (
    <li key={id}>
      <Link href={`/learn/${id.toLowerCase()}/`} aria-current={id === here ? "page" : undefined}>
        <span>{title}</span>
        {passed(progress, id) && <span className="done">Done</span>}
      </Link>
    </li>
  );
  return (
    <nav className="outline" aria-label={section.title}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Hide the lessons" : "Lessons in this section"}
      </button>
      <div className={open ? "open" : ""}>
        <h2>{section.title}</h2>
        <ol>
          {section.lessons.filter((x) => x.ready).map((x) => row(x.id, x.title))}
          {section.quiz && row(`${section.id}-quiz`, "Section assessment")}
        </ol>
      </div>
    </nav>
  );
}

type Tab = { key: string; label: string; content: ReactNode };

/** Tabs keep their content alive, so a half-finished quiz survives a look at the lesson. */
export function Tabs({ id, tabs }: { id: string; tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].key);
  useEffect(() => {
    update((old) => (old.last === id ? old : { ...old, last: id }));
    const read = () => {
      const key = location.hash.slice(1);
      if (tabs.some((tab) => tab.key === key)) setActive(key);
    };
    read();
    window.addEventListener("hashchange", read);
    const idle = setTimeout(warmUp, 1500);
    return () => {
      window.removeEventListener("hashchange", read);
      clearTimeout(idle);
    };
  }, [id, tabs]);

  const show = (key: string) => {
    setActive(key);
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
