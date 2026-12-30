"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useProgress } from "@/lib/progress";
import { dueNow } from "@/lib/schedule";
import Icon from "./Icon";
import ThemeButton from "./Theme";

type Entry = { page: string; title: string; section: string; outcome: string; terms: string };

export default function Header() {
  const path = usePathname();
  const { review } = useProgress();
  const missed = dueNow(review, Date.now()).length;
  const dialog = useRef<HTMLDialogElement>(null);
  const [mac, setMac] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.live = ""; // hides the message about blocked scripts
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const open = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        dialog.current?.showModal();
      }
    };
    document.addEventListener("keydown", open);
    return () => document.removeEventListener("keydown", open);
  }, []);
  const link = (href: string, label: string, count = 0) => (
    <Link href={href} aria-current={path.startsWith(href) ? "page" : undefined}>
      {label}
      {count > 0 && <b aria-label={`${count} waiting`}>{count}</b>}
    </Link>
  );
  return (
    <header className="top">
      <Link href="/" className="brand" aria-label="Atlas, home">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <rect width="32" height="32" rx="7" />
          <path d="M9 9.5l7 6.5-7 6.5M18 23h6" />
        </svg>
        <span>Atlas</span>
      </Link>
      <nav aria-label="Main">
        {link("/dashboard/", "Dashboard")}
        {link("/course/", "Course")}
        {link("/playground/", "Playground")}
        {link("/review/", "Review", missed)}
      </nav>
      <button type="button" className="find" onClick={() => dialog.current?.showModal()}>
        <Icon name="search" />
        <span>Search lessons</span>
        <kbd aria-hidden="true">{mac ? "⌘ K" : "Ctrl K"}</kbd>
      </button>
      <ThemeButton />
      <dialog
        ref={dialog}
        aria-label="Search the lessons"
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <Search close={() => dialog.current?.close()} />
      </dialog>
    </header>
  );
}

function Search({ close }: { close: () => void }) {
  const router = useRouter();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [query, setQuery] = useState("");
  const [failed, setFailed] = useState(false);
  const [at, setAt] = useState(0);
  const [eager, setEager] = useState(false);
  const load = () => {
    if (entries.length) return;
    fetch("/data/search.json")
      .then((response) => response.json())
      .then(setEntries, () => setFailed(true));
  };
  const found = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return entries.slice(0, 5).map((entry) => ({ entry, points: 0 }));
    const score = (entry: Entry) => {
      let total = 0;
      for (const word of words) {
        const points =
          (entry.title.toLowerCase().includes(word) ? 5 : 0) +
          (entry.outcome.toLowerCase().includes(word) ? 2 : 0) +
          (entry.terms.toLowerCase().includes(word) ? 1 : 0);
        if (!points) return 0;
        total += points;
      }
      return total;
    };
    return entries
      .map((entry) => ({ entry, points: score(entry) }))
      .filter((x) => x.points)
      .sort((a, b) => b.points - a.points)
      .slice(0, 8);
  }, [entries, query]);

  const open = () => {
    setEager(false);
    router.push(`/learn/${(found[at] ?? found[0]).entry.page}/`);
    close();
  };
  useEffect(() => {
    if (eager && found.length) open();
  });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (found.length) open();
        else if (!entries.length) setEager(true); // open it as soon as the list arrives
      }}
    >
      <label htmlFor="search">Search the lessons</label>
      <input
        id="search"
        type="search"
        placeholder="round, NameError, terminal"
        autoComplete="off"
        value={query}
        onFocus={load}
        onChange={(event) => {
          setQuery(event.target.value);
          setAt(0);
        }}
        onKeyDown={(event) => {
          const by = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
          if (!by || !found.length) return;
          event.preventDefault();
          setAt((at + by + found.length) % found.length);
        }}
      />
      <ul>
        {found.map(({ entry }, index) => (
          <li key={entry.page} className={index === at ? "at" : undefined}>
            <Link href={`/learn/${entry.page}/`} onClick={close}>
              <strong>{entry.title}</strong>
              <span>{entry.section}</span>
            </Link>
          </li>
        ))}
      </ul>
      {failed && <p className="problem">The search list did not load. Check your connection.</p>}
      {query.trim() && !found.length && entries.length > 0 && (
        <p className="hint">Nothing matches. Try one word, such as “input” or “rounding”.</p>
      )}
      <p className="keys">
        <span>Move with the arrow keys and open with Enter.</span>
        <button type="button" onClick={close}>
          Close
        </button>
      </p>
    </form>
  );
}
