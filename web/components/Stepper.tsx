"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Step, Trace, Value } from "@/lib/types";

const ROW = 46;
const GAP = 56;

type Thing = { key: number; value: Value; loose: boolean };

/** One group of names (the main program or a function call) and the objects they refer to. */
function Frame({ label, names, before, showLabel }: {
  label: string;
  names: Record<string, Value>;
  before: Record<string, Value>;
  showLabel: boolean;
}) {
  const things: Thing[] = [];
  const add = (value: Value, loose: boolean) => {
    if (!things.some((thing) => thing.key === value[3])) things.push({ key: value[3], value, loose });
  };
  Object.values(names).forEach((value) => add(value, false));
  // Keep an object on screen for one more step after its last name leaves it.
  Object.values(before).forEach((value) => add(value, true));
  const entries = Object.entries(names);
  const height = Math.max(entries.length, things.length, 1) * ROW;
  const middle = (row: number) => row * ROW + ROW / 2;

  return (
    <div className="frame">
      {showLabel && <h4>{label}</h4>}
      {entries.length === 0 && <p className="hint">No names yet.</p>}
      <div className="tags" style={{ height }}>
        <ul>
          {entries.map(([name, value]) => {
            const old = before[name];
            const moved = !old || old[3] !== value[3] || old[1] !== value[1];
            return (
              <li key={name} style={{ height: ROW }}>
                <span className={moved ? "tag moved" : "tag"}>{name}</span>
              </li>
            );
          })}
        </ul>
        <svg width={GAP} height={height} viewBox={`0 0 ${GAP} ${height}`} aria-hidden="true">
          {entries.map(([name, value], row) => {
            const target = things.findIndex((thing) => thing.key === value[3]);
            const old = before[name];
            const moved = !old || old[3] !== value[3];
            const path = `M0 ${middle(row)}C${GAP * 0.55} ${middle(row)} ${GAP * 0.45} ${middle(target)} ${GAP} ${middle(target)}`;
            return <path key={name} className={moved ? "moved" : ""} d={path} style={{ d: `path("${path}")` } as object} />;
          })}
        </svg>
        <ul>
          {things.map(({ key, value, loose }) => (
            <li key={key} style={{ height: ROW }}>
              <span className={loose ? "object loose" : "object"} title={value[1]}>
                <code>{value[1]}</code>
                <small>{loose ? "no name" : value[0]}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Stepper({ trace, title, onEnd }: {
  trace: Trace;
  title?: string;
  onEnd?: (finished: boolean) => void;
}) {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const code = useRef<HTMLOListElement>(null);
  const { steps } = trace;
  const last = steps.length - 1;
  const step: Step = steps[Math.min(at, last)];
  const previous = at > 0 ? steps[at - 1] : null;
  const failed = at === last && step.note !== "Finished";

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (at >= last) setPlaying(false);
      else setAt(at + 1);
    }, 1100);
    return () => clearTimeout(timer);
  }, [playing, at, last]);

  useEffect(() => {
    const line = code.current?.querySelector<HTMLElement>(".now");
    const box = code.current;
    if (line && box) box.scrollTop = line.offsetTop - box.clientHeight / 2;
  }, [at]);

  useEffect(() => onEnd?.(at === last), [at, last, onEnd]);

  const spoken = useMemo(() => {
    if (at === last) return failed ? step.note : "The program has finished.";
    return `Line ${step.line} is about to run.`;
  }, [at, last, failed, step]);

  const go = (to: number) => {
    setPlaying(false);
    setAt(Math.max(0, Math.min(last, to)));
  };
  return (
    <section
      className="stepper night"
      aria-label={title ?? "Step through the program"}
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(at + 1);
        else if (event.key === "ArrowLeft") go(at - 1);
        else return;
        event.preventDefault();
      }}
    >
      {title && <h3>{title}</h3>}
      <div className="panes">
        <ol className="lines" ref={code}>
          {trace.code.map((line, index) => (
            <li
              key={index}
              className={index + 1 === step.line ? "now" : undefined}
              aria-current={index + 1 === step.line ? "step" : undefined}
            >
              {line || " "}
            </li>
          ))}
        </ol>
        <div className="memory">
          {step.stack.map(([label, names], depth) => {
            const old = previous?.stack[depth];
            return (
              <Frame
                key={`${depth}-${label}`}
                label={label}
                names={names}
                before={old && old[0] === label ? old[1] : {}}
                showLabel={step.stack.length > 1}
              />
            );
          })}
        </div>
      </div>
      <pre className="printed" aria-label="Output so far">
        {step.output || <span className="hint">Nothing printed yet.</span>}
      </pre>
      <div className="controls">
        <button type="button" className="primary" onClick={() => go(at === last ? 0 : at + 1)}>
          {at === last ? "Start again" : "Next step"}
        </button>
        <button type="button" onClick={() => go(at - 1)} disabled={at === 0}>
          Back
        </button>
        <button
          type="button"
          onClick={() => {
            if (!playing && at === last) setAt(0);
            setPlaying(!playing);
          }}
        >
          {playing ? "Pause" : "Play"}
        </button>
        <span className={failed ? "status error" : "status"} role="status">
          {spoken}
        </span>
        <progress max={last} value={at} aria-hidden="true" />
      </div>
    </section>
  );
}
