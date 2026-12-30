"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import type { Line } from "@/lib/types";
import YouTube, { type Jump } from "./YouTube";

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** The film with its words beside it. The words follow the film, and pressing a line goes to it. */
export default function Film({ title, youtube, src, captions, poster, lines, children }: {
  title: string;
  youtube?: string | null;
  src: string;
  captions: string;
  poster: string;
  lines: Line[];
  children: ReactNode;
}) {
  const [now, setNow] = useState(-1);
  const [jump, setJump] = useState<Jump | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const active = lines.findLastIndex((line) => line.at <= now + 0.15);

  useEffect(() => {
    const box = list.current;
    const row = box?.children[active] as HTMLElement | undefined;
    if (!box || !row || box.contains(document.activeElement)) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ top: row.offsetTop - box.clientHeight / 3, behavior: still ? "auto" : "smooth" });
  }, [active]);

  const go = (at: number) => {
    setNow(at);
    if (youtube) setJump((old) => ({ at, count: (old?.count ?? 0) + 1 }));
    else if (video.current) {
      video.current.currentTime = at;
      void video.current.play();
    }
  };

  return (
    <div className="watch">
      <div>
        {youtube ? (
          <YouTube id={youtube} poster={poster} title={title} first onTime={setNow} jump={jump} />
        ) : (
          <video
            ref={video}
            controls
            preload="metadata"
            playsInline
            poster={`${poster}-large.webp`}
            src={src}
            onTimeUpdate={(event) => setNow(event.currentTarget.currentTime)}
          >
            <track kind="captions" src={captions} srcLang="en" label="English" />
          </video>
        )}
        {children}
      </div>
      <section className="transcript" aria-label="Transcript">
        <h2>Transcript</h2>
        <ol ref={list}>
          {lines.map((line, index) => (
            <li key={line.at}>
              <button type="button" aria-current={index === active ? "true" : undefined} onClick={() => go(line.at)}>
                <time>{clock(line.at)}</time>
                <span>{line.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
