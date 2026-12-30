"use client";

import Link from "next/link";
import { type ChangeEvent, useRef, useState } from "react";
import { clean, empty, merge, passed, update, useProgress } from "@/lib/progress";
import type { SectionLink } from "@/lib/types";

export const PrintButton = () => (
  <button type="button" className="primary" onClick={() => window.print()}>
    Print or save as PDF
  </button>
);

export default function ProgressPage({ sections }: { sections: SectionLink[] }) {
  const progress = useProgress();
  const [message, setMessage] = useState("");
  const picker = useRef<HTMLInputElement>(null);
  const notes = Object.entries(progress.notes).filter(([, text]) => text.trim());
  const titles = Object.fromEntries(sections.flatMap((s) => s.lessons.map((x) => [x.id, x.title])));

  const save = () => {
    const file = new Blob([JSON.stringify(progress, null, 1)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = `python-bootcamp-progress-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
    setMessage("Saved. Keep the file somewhere safe, such as your email or cloud storage.");
  };
  const restore = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      if (file.size > 5_000_000) throw new Error("too large");
      const raw = JSON.parse(await file.text());
      if (typeof raw !== "object" || !raw || !("quiz" in raw)) throw new Error("another kind of file");
      update((mine) => merge(mine, clean(raw)));
      setMessage("Your saved progress is back. Better results in this browser were kept.");
    } catch {
      setMessage("That file is not a saved copy from this site. Choose the .json file you saved here.");
    }
  };
  const forget = () => {
    if (!confirm("Delete all progress, saved code and notes from this browser? This cannot be undone.")) return;
    update(() => empty);
    setMessage("Everything has been deleted from this browser.");
  };

  return (
    <>
      <table className="scores">
        <thead>
          <tr>
            <th scope="col">Section</th>
            <th scope="col">Lessons done</th>
            <th scope="col">Exercises solved</th>
            <th scope="col">Assessment</th>
          </tr>
        </thead>
        <tbody>
          {sections.map((section) => {
            const lessons = section.lessons.filter((x) => x.ready);
            const best = progress.quiz[`${section.id}-quiz`];
            return (
              <tr key={section.id}>
                <th scope="row">
                  <Link href={`/course/#${section.id.toLowerCase()}`}>{section.title}</Link>
                </th>
                <td>{lessons.filter((x) => passed(progress, x.id)).length} of {lessons.length}</td>
                <td>{lessons.filter((x) => progress.practice[x.id]).length}</td>
                <td>{best === undefined ? "Not taken" : `${best}%`}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <h2>Keep a copy</h2>
      <p>
        Your progress lives in this browser and nowhere else. Clearing browser data deletes it, so
        save a copy now and then. You can also use the copy to move to another device.
      </p>
      <p className="actions">
        <button type="button" className="primary" onClick={save}>Save a copy</button>
        <button type="button" onClick={() => picker.current?.click()}>Restore from a copy</button>
        <input ref={picker} type="file" accept=".json,application/json" hidden onChange={restore} aria-label="Saved progress file" />
        <button type="button" onClick={forget}>Delete everything</button>
      </p>
      <p role="status">{message}</p>
      <h2>Your notes</h2>
      {notes.length ? (
        notes.map(([id, text]) => (
          <section key={id} className="note">
            <h3><Link href={`/learn/${id.toLowerCase()}/`}>{titles[id] ?? id}</Link></h3>
            <p>{text}</p>
          </section>
        ))
      ) : (
        <p>Notes you write at the end of a lesson are collected here.</p>
      )}
    </>
  );
}

/** A place to write next to the lesson. It saves itself. */
export function Notes({ id }: { id: string }) {
  const text = useProgress().notes[id] ?? "";
  const write = (value: string) =>
    update((old) => {
      const { [id]: _, ...others } = old.notes;
      return { ...old, notes: value ? { ...others, [id]: value } : others };
    });
  return (
    <div className="notes">
      <label htmlFor={`notes-${id}`}>Your notes</label>
      <p className="hint">
        Explain the idea in your own words. It saves as you type, and <Link href="/progress/">your progress page</Link> collects every note.
      </p>
      <textarea id={`notes-${id}`} rows={4} value={text} onChange={(event) => write(event.target.value)} />
    </div>
  );
}
