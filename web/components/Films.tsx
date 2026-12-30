"use client";

import Link from "next/link";
import { useState } from "react";
import YouTube from "./YouTube";

export type Film = { id: string; title: string; outcome: string; youtube: string; poster: string };

/** Section 1 as a small cinema: one large screen and the list of films. */
export default function Films({ films }: { films: Film[] }) {
  const [at, setAt] = useState(1);
  const film = films[at];
  return (
    <div className="cinema">
      <div>
        <YouTube key={film.id} id={film.youtube} poster={film.poster} title={film.title} />
        <p>
          After this lesson you can {film.outcome[0].toLowerCase() + film.outcome.slice(1)}.{" "}
          <Link href={`/learn/${film.id.toLowerCase()}/`}>Open the lesson</Link>
        </p>
      </div>
      <ol>
        {films.map((x, index) => (
          <li key={x.id}>
            <button type="button" aria-pressed={index === at} onClick={() => setAt(index)}>
              {x.title}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
