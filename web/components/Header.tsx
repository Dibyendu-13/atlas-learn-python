"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useProgress } from "@/lib/progress";

type Entry = { page: string; title: string; section: string; outcome: string; terms: string };

export default function Header() {
  const path = usePathname();
  const missed = Object.keys(useProgress().missed).length;
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const open = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        dialog.current?.showModal();
      }
    };
    document.addEventListener("keydown", open);
    return () => document.removeEventListener("keydown", open);
  }, []);
  const link = (href: string, label: string) => (
    <Link href={href} aria-current={path.startsWith(href) ? "page" : undefined}>
      {label}
    </Link>
  );
  return (
    <header className="top">
      <Link href="/" className="brand">
        Python Developer Bootcamp
      </Link>
      <nav aria-label="Main">
        {link("/course/", "Course")}
        {link("/playground/", "Playground")}
        {link("/review/", missed ? `Review (${missed})` : "Review")}
        <button type="button" onClick={() => dialog.current?.showModal()}>
          Search
        </button>
      </nav>
      <dialog ref={dialog} aria-label="Search the lessons">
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
  const load = () => {
    if (entries.length) return;
    fetch("/data/search.json")
      .then((response) => response.json())
      .then(setEntries, () => setFailed(true));
  };
  const found = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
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

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!found.length) return;
        router.push(`/learn/${found[0].entry.page}/`);
        close();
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
        onChange={(event) => setQuery(event.target.value)}
      />
      <ul>
        {found.map(({ entry }) => (
          <li key={entry.page}>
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
      <button type="button" onClick={close}>
        Close
      </button>
    </form>
  );
}
