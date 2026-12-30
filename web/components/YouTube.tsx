"use client";

import { useEffect, useRef, useState } from "react";

const YOUTUBE = "https://www.youtube-nocookie.com";

/** Shows our own picture first. Nothing is loaded from YouTube until the learner presses play. */
export default function YouTube({ id, poster, title, first }: {
  id: string;
  poster: string; // without its ending: there are two sizes
  title: string;
  first?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const tell = (message: object) =>
    frame.current?.contentWindow?.postMessage(JSON.stringify({ ...message, id, channel: "widget" }), YOUTUBE);

  // The words are drawn into our videos, so YouTube's own captions would cover them.
  // They go off as the video starts. After that, YouTube's CC button works as usual.
  useEffect(() => {
    if (!playing) return;
    let until = Infinity;
    const listen = (event: MessageEvent) => {
      if (event.origin !== YOUTUBE || event.source !== frame.current?.contentWindow) return;
      let data: { event?: string; info?: { playerState?: number } | null };
      try {
        data = JSON.parse(event.data);
      } catch {
        return;
      }
      if (data.info?.playerState === 1 && until === Infinity) until = Date.now() + 3000;
      if (until !== Infinity && Date.now() < until) tell({ event: "command", func: "unloadModule", args: ["captions"] });
    };
    window.addEventListener("message", listen);
    return () => window.removeEventListener("message", listen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);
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
      ref={frame}
      className="film-frame"
      src={`${YOUTUBE}/embed/${id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`}
      onLoad={() => tell({ event: "listening" })}
      title={title}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
    />
  );
}
