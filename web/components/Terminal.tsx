"use client";

import { type FormEvent, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { canAsk, engine, reply, run, stop, type Stream } from "@/lib/python";

import { BoltHead } from "./Bolt";

export type Line = { text: string; stream: Stream };

export const useEngine = () =>
  useSyncExternalStore(engine.watch, engine.state, () => "idle" as const);

/** Runs one program at a time and keeps what it printed. */
export function useProgram(name = "main.py") {
  const [lines, setLines] = useState<Line[] | null>(null);
  const [running, setRunning] = useState(false);
  const [asking, setAsking] = useState(false);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => void (alive.current = false);
  }, []);

  // A program can print thousands of times a second. Draw at most once for each frame.
  const pending = useRef<Line[]>([]);
  const draw = useCallback(() => {
    const fresh = pending.current;
    if (!fresh.length) return;
    pending.current = [];
    setLines((old) => {
      const all = [...(old ?? [])];
      for (const line of fresh) {
        const last = all.at(-1);
        if (last?.stream === line.stream) all[all.length - 1] = { ...last, text: last.text + line.text };
        else all.push(line);
      }
      return all;
    });
  }, []);
  const write = useCallback(
    (text: string, stream: Stream) => {
      const last = pending.current.at(-1);
      if (last?.stream === stream) last.text += text;
      else if (pending.current.push({ text, stream }) === 1) setTimeout(draw, 16);
    },
    [draw],
  );

  const start = useCallback(
    async (code: string, answers: string[] | null) => {
      pending.current = [];
      setLines([]);
      setRunning(true);
      const result = await run(code, { name, answers, write, ask: () => setAsking(true) });
      if (!alive.current) return result;
      draw();
      setAsking(false);
      setRunning(false);
      return result;
    },
    [name, write, draw],
  );

  const send = useCallback(
    (text: string) => {
      setAsking(false);
      write(`${text}\n`, "typed");
      reply(text);
    },
    [write],
  );

  return { lines, running, asking, start, send, clear: () => {
    pending.current = [];
    setLines(null);
  } };
}

type Props = ReturnType<typeof useProgram> & { empty?: string };

export default function Terminal({ lines, running, asking, send, empty }: Props) {
  const state = useEngine();
  const field = useRef<HTMLInputElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (asking) field.current?.focus({ preventScroll: true });
  }, [asking]);
  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [lines, asking]);

  if (!lines) return empty ? (
    <div className="terminal quiet">
      <BoltHead />
      {empty}
    </div>
  ) : null;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    send(field.current!.value);
  };
  const silent = !running && lines.every((line) => !line.text);
  return (
    <div className="terminal" ref={screen} role="log" aria-label="Program output">
      {lines.map((line, index) => (
        <span key={index} className={line.stream}>
          {line.text}
        </span>
      ))}
      {asking && (
        <form onSubmit={submit}>
          <input ref={field} aria-label="Type your answer, then press Enter" autoComplete="off" />
          <button type="submit">Enter</button>
        </form>
      )}
      {running && !asking && state !== "ready" && (
        <span className="note">Loading Python. The first time can take a few seconds.</span>
      )}
      {silent && <span className="note">The program finished without printing anything.</span>}
    </div>
  );
}

export function StopButton() {
  return (
    <button type="button" onClick={() => stop()}>
      Stop
    </button>
  );
}

/** Some browsers cannot pause a program for an answer, so answers are typed beforehand. */
export function useMustAnswerFirst(code: string) {
  const able = useSyncExternalStore(engine.watch, canAsk, () => true);
  return !able && /\binput\s*\(/.test(code);
}
