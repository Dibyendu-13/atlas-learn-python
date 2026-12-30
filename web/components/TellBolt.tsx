"use client";

import { type ComponentType, type FormEvent, useEffect, useRef, useState } from "react";
import { canAsk, engine, reply, run, stop, warmUp } from "@/lib/python";
import { Bolt, type Mood } from "./Bolt";
import Icon from "./Icon";

export type Sample = { label: string; code: string; html: string; says: string };
type EditorProps = { code: string; label: string; onChange: (code: string) => void; onRun?: () => void };

/** The learner writes real Python, and Bolt says whatever the program prints. */
export default function TellBolt({ samples }: { samples: Sample[] }) {
  const [picked, setPicked] = useState(0);
  const [code, setCode] = useState(samples[0].code);
  const [Editor, setEditor] = useState<ComponentType<EditorProps> | null>(null);
  const [said, setSaid] = useState(samples[0].says);
  const [trouble, setTrouble] = useState("");
  const [state, setState] = useState<"rest" | "loading" | "running" | "asking" | "done">("rest");
  const [look, setLook] = useState(0);
  const alive = useRef(true);
  const answer = useRef<HTMLInputElement>(null);
  const bubble = useRef<HTMLDivElement>(null);

  useEffect(() => {
    alive.current = true;
    void import("./Editor").then((module) => alive.current && setEditor(() => module.default));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => void (alive.current = false);
    const follow = (event: PointerEvent) =>
      setLook(Math.round(((event.clientX / innerWidth) * 2 - 1) * 10) / 10);
    window.addEventListener("pointermove", follow, { passive: true });
    return () => {
      alive.current = false;
      window.removeEventListener("pointermove", follow);
    };
  }, []);
  useEffect(() => {
    if (state === "asking") answer.current?.focus({ preventScroll: true });
  }, [state]);
  useEffect(() => {
    bubble.current?.scrollTo({ top: bubble.current.scrollHeight });
  }, [said, trouble]);

  const start = async (program = code) => {
    setSaid("");
    setTrouble("");
    setState(engine.state() === "ready" ? "running" : "loading");
    let error = "";
    const result = await run(program, {
      answers: canAsk() ? null : ["friend"],
      write: (text, stream) => {
        if (!alive.current) return;
        if (stream === "error") error += text;
        else {
          setState("running");
          setSaid((old) => (old + text).slice(-2000));
        }
      },
      ask: () => alive.current && setState("asking"),
    });
    if (!alive.current) return;
    // The last line of an error message says what went wrong.
    if (error) setTrouble(error.trim().split("\n").at(-1)!);
    else if (!result.ok && !result.stopped) setTrouble("The program stopped early.");
    setState("done");
  };
  const pick = (index: number) => {
    if (busy) stop("");
    setPicked(index);
    setCode(samples[index].code);
    void start(samples[index].code);
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const text = answer.current!.value;
    setSaid((old) => `${old}${text}\n`);
    setState("running");
    reply(text);
  };

  const busy = state === "loading" || state === "running" || state === "asking";
  const mood: Mood = trouble
    ? "puzzled"
    : state === "loading"
      ? "thinking"
      : state === "running"
        ? "talking"
        : state === "done"
          ? "happy"
          : "calm";

  return (
    <div className="tell">
      <div className="scene">
        <div className="bubble" ref={bubble} role="status">
          {trouble ? (
            <>
              <p>{said && <span className="said">{said}</span>}I can’t do that. Python told me:</p>
              <code>{trouble}</code>
            </>
          ) : state === "loading" && !said ? (
            <p>Waking up Python. The first time takes a few seconds.</p>
          ) : (
            <span className="said">{said || (state === "done" ? "Your program finished, but it did not print anything." : "")}</span>
          )}
          {state === "asking" && (
            <form onSubmit={submit}>
              <input ref={answer} aria-label="Answer Bolt, then press Enter" autoComplete="off" />
              <button type="submit" className="primary">Answer</button>
            </form>
          )}
        </div>
        <svg className="tail" viewBox="0 0 28 32" aria-hidden="true">
          <path d="M-4 4L24 16L-4 28" />
        </svg>
        <Bolt mood={mood} look={look} up={state === "done" && !trouble} />
      </div>
      <div className="desk night" onFocusCapture={warmUp} onPointerEnter={warmUp}>
        {Editor ? (
          <Editor code={code} label="Your Python program for Bolt" onChange={setCode} onRun={() => void start()} />
        ) : (
          <div className="waiting" dangerouslySetInnerHTML={{ __html: samples[picked].html }} />
        )}
        <div className="controls">
          {busy && state !== "loading" ? (
            <button type="button" onClick={() => stop("")}>Stop</button>
          ) : (
            <button type="button" className="primary" onClick={() => void start()} disabled={state === "loading"}>
              <Icon name="play" /> Run
            </button>
          )}
          <span className="status">or try</span>
          {samples.map((sample, index) => (
            <button key={sample.label} type="button" className="quiet" aria-pressed={index === picked} onClick={() => pick(index)}>
              {sample.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
