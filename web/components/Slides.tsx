"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import type { Slide } from "@/lib/types";
import Segments from "./Segments";

export default function Slides({ slides, title, children }: {
  slides: Slide[];
  title: string;
  children?: ReactNode; // shown with the last slide
}) {
  const [at, setAt] = useState(0);
  const [reading, setReading] = useState(false);
  const [canRead, setCanRead] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const last = slides.length - 1;

  useEffect(() => {
    setCanRead("speechSynthesis" in window);
    return () => window.speechSynthesis?.cancel();
  }, []);

  useEffect(() => {
    if (!canRead) return;
    let current = true;
    speechSynthesis.cancel();
    if (reading) {
      // Short pieces avoid a browser limit that silently cuts off long speech.
      const text = words.current?.textContent ?? "";
      const parts = text.match(/[^.!?]+[.!?]*\s*/g) ?? [];
      parts.forEach((part, index) => {
        const speech = new SpeechSynthesisUtterance(part);
        speech.lang = "en-US";
        if (index === parts.length - 1) {
          speech.onend = () => {
            if (!current) return;
            if (at < last) setAt(at + 1);
            else setReading(false);
          };
        }
        speechSynthesis.speak(speech);
      });
    }
    return () => {
      current = false;
      speechSynthesis.cancel();
    };
  }, [reading, at, last, canRead]);

  const slide = slides[at];
  return (
    <div
      className="deck"
      ref={stage}
      onKeyDown={(event) => {
        if ((event.target as HTMLElement).closest(".stepper")) return;
        if (event.key === "ArrowRight") setAt(Math.min(last, at + 1));
        if (event.key === "ArrowLeft") setAt(Math.max(0, at - 1));
      }}
    >
      <div>
      <section className={at === 0 ? "slide cover" : "slide"} aria-label={`Slide ${at + 1}: ${slide.title}`}>
        <h2>{slide.title}</h2>
        <div className="screen" key={at}>
          <Segments items={slide.screen} still />
        </div>
      </section>
      <progress max={slides.length} value={at + 1} aria-hidden="true" />
      <div className="controls">
        <button type="button" onClick={() => setAt(at - 1)} disabled={at === 0}>
          Back
        </button>
        <button type="button" className="primary" onClick={() => setAt(at + 1)} disabled={at === last}>
          Next slide
        </button>
        {canRead && (
          <button type="button" aria-pressed={reading} onClick={() => setReading(!reading)}>
            {reading ? "Stop reading" : "Read aloud"}
          </button>
        )}
        <button
          type="button"
          onClick={() =>
            document.fullscreenElement
              ? document.exitFullscreen()
              : stage.current?.requestFullscreen?.()
          }
        >
          Full screen
        </button>
        <span className="status">
          Slide {at + 1} of {slides.length}
        </span>
      </div>
      {at === last && children}
      </div>
      <section className="speech" aria-label={`Narration for ${title}`}>
        <h2>What to know</h2>
        <div className="prose" ref={words} dangerouslySetInnerHTML={{ __html: slide.speech }} />
      </section>
    </div>
  );
}
