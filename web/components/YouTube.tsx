"use client";

import { useState } from "react";

/** Shows our own picture first. Nothing is loaded from YouTube until the learner presses play. */
export default function YouTube({ id, poster, title, first }: {
  id: string;
  poster: string; // without its ending: there are two sizes
  title: string;
  first?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  if (!playing) {
    return (
      <button type="button" className="play" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${poster}-large.webp`}
          srcSet={`${poster}.webp 640w, ${poster}-large.webp 1280w`}
          sizes="(max-width: 64rem) 94vw, 62rem"
          width={1280}
          height={720}
          fetchPriority={first ? "high" : undefined}
          loading={first ? undefined : "lazy"}
          alt=""
        />
        <span />
      </button>
    );
  }
  return (
    <iframe
      className="film-frame"
      src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
      title={title}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
    />
  );
}
