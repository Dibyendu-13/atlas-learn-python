"use client";

import { useEffect, useState } from "react";

/** The headings of a lesson. The one being read is marked. */
export default function Contents({ heads }: { heads: { id: string; title: string }[] }) {
  const [here, setHere] = useState(heads[0]?.id);
  useEffect(() => {
    let frame = 0;
    const look = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const passed = heads.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 220);
        setHere((passed.at(-1) ?? heads[0])?.id);
      });
    };
    addEventListener("scroll", look, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", look);
    };
  }, [heads]);
  if (heads.length < 2) return null;
  return (
    <nav className="contents" aria-label="On this page">
      <h2>On this page</h2>
      <ul>
        {heads.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={id === here ? "true" : undefined} dangerouslySetInnerHTML={{ __html: title }} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
