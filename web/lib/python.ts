"use client";

import type { Checks, Step } from "./types";

export type Stream = "out" | "error" | "typed" | "note";
type Job = {
  id: number;
  write: (text: string, stream: Stream) => void;
  ask?: () => void;
  finish: (result: { ok: boolean; stopped?: boolean; steps?: Step[] }) => void;
};

/** True when a running program can pause and wait for a typed answer. */
export const canAsk = () => asks ?? "serviceWorker" in navigator;

let worker: Worker | null = null;
let asks: boolean | null = null;
let question = "";
let job: Job | null = null;
let count = 0;
let failure = "";
let ready = false;
const TRACE_LIMIT = 10_000;
const watchers = new Set<() => void>();

export const engine = {
  watch: (listener: () => void) => {
    watchers.add(listener);
    return () => void watchers.delete(listener);
  },
  state: () => (failure ? "failed" : ready ? "ready" : worker ? "loading" : "idle"),
};
const changed = () => watchers.forEach((listener) => listener());

/** Start the helper that carries typed answers. Without it, programs still run. */
async function connect() {
  if (!("serviceWorker" in navigator)) return;
  try {
    await navigator.serviceWorker.register("/input-worker.js");
    const { active } = await navigator.serviceWorker.ready;
    if (navigator.serviceWorker.controller) return;
    await new Promise<void>((done) => {
      navigator.serviceWorker.addEventListener("controllerchange", () => done(), { once: true });
      setTimeout(done, 3000);
      active?.postMessage("claim");
    });
  } catch {
    // Private windows can refuse. Learners then type their answers before running.
  }
}
let connected: Promise<void> | null = null;

/** Python must start after the helper, or the helper cannot see its questions. */
async function send(message: object) {
  const id = job?.id;
  await (connected ??= connect());
  if (job?.id === id) start().postMessage(message);
}

function start(): Worker {
  if (worker) return worker;
  worker = new Worker(`/py-worker.js?v=${process.env.NEXT_PUBLIC_PYODIDE}`, { type: "module" });
  worker.onmessage = ({ data }) => {
    if (data.type === "ready") {
      ready = true;
      asks = data.asks;
      failure = "";
      changed();
    } else if (data.type === "failed") {
      failure = data.message;
      job?.write("Python could not load. Check your connection, then run it again.\n", "error");
      end({ ok: false });
      reset();
    } else if (data.type === "write") job?.write(data.text, data.stream);
    else if (data.type === "ask") {
      question = data.id;
      job?.ask?.();
    }
    else if (data.type === "flood") stop("Stopped: the program printed too much text.");
    else if (data.type === "done" && data.id === job?.id) end(data);
  };
  changed();
  return worker;
}

function end(result: { ok: boolean; stopped?: boolean; steps?: Step[] }) {
  const finished = job;
  job = null;
  finished?.finish(result);
}

function reset() {
  worker?.terminate();
  worker = null;
  ready = false;
  changed();
}

/** Load Python early, so that the first run starts quickly. */
export const warmUp = () => void (connected ??= connect()).then(start);

export function stop(message = "Stopped.") {
  if (!job) return;
  job.write(`${message}\n`, "note");
  reset();
  end({ ok: false, stopped: true });
}

export function reply(text: string) {
  void fetch(`/__input/answer?id=${question}`, { method: "POST", body: text });
}

function submit(
  message: { type: "run" | "trace"; code: string; name?: string; answers: string[] | null },
  handlers: Omit<Job, "id" | "finish">,
) {
  stop("Stopped, because another program was started.");
  return new Promise<{ ok: boolean; stopped?: boolean; steps?: Step[] }>((finish) => {
    job = { id: ++count, finish, ...handlers };
    void send({ ...message, id: job.id });
  });
}

export const run = (
  code: string,
  options: {
    name?: string;
    answers?: string[] | null;
    write: (text: string, stream: Stream) => void;
    ask?: () => void;
  },
) =>
  submit(
    { type: "run", code, name: options.name ?? "main.py", answers: options.answers ?? null },
    { write: options.write, ask: options.ask },
  );

export async function trace(code: string, answers: string[]): Promise<Step[]> {
  let problem = "";
  await loaded();
  const timer = setTimeout(
    () => stop("Stopped: one of the lines takes too long to step through."),
    TRACE_LIMIT,
  );
  const result = await submit(
    { type: "trace", code, answers },
    { write: (text, stream) => void (stream !== "typed" && (problem += text)) },
  );
  clearTimeout(timer);
  if (!result.steps) throw new Error(problem || "The program could not be recorded.");
  return result.steps;
}

// --- Checking an exercise --------------------------------------------------------------

export type Verdict =
  | { ok: true; message: string }
  | { ok: false; message: string; answers?: string[]; expected?: string; actual?: string };

/** Wait until Python has loaded, so a slow connection does not use up a program's time. */
async function loaded() {
  await (connected ??= connect());
  failure = "";
  start();
  await new Promise<void>((done) => {
    const look = () => {
      if (!ready && !failure) return;
      forget();
      done();
    };
    const forget = engine.watch(look);
    look();
  });
}

async function capture(code: string, answers: string[]) {
  let text = "";
  await loaded();
  const timer = setTimeout(() => stop("Stopped: the program ran for more than 10 seconds."), 10_000);
  const result = await run(code, { answers, write: (part) => (text += part) });
  clearTimeout(timer);
  return { ok: result.ok, text };
}

const tidy = (text: string, lines: number | null) =>
  text
    .trimEnd()
    .split("\n")
    .map((line) => line.trimEnd())
    .slice(0, lines ?? undefined)
    .join("\n");

/** Compare a program with the reference solution, using the same answers for both. */
export async function check(code: string, solution: string, checks: Checks): Promise<Verdict> {
  for (const variant of checks.replace) {
    const change = (source: string) =>
      Object.entries(variant).reduce((text, [from, to]) => text.replaceAll(from, to), source);
    for (const answers of checks.cases) {
      const wanted = await capture(change(solution), [...answers]);
      const got = await capture(change(code), [...answers]);
      const expected = tidy(wanted.text, checks.lines);
      const actual = tidy(got.text, checks.lines);
      const changedValues = Object.values(variant);
      if (!got.ok) {
        return { ok: false, message: "Your program stopped with an error.", answers, actual };
      }
      if (expected !== actual) {
        const message = changedValues.length
          ? `The output is wrong when the program starts with ${changedValues.join(" and ")}.`
          : "The output does not match yet.";
        return { ok: false, message, answers, expected, actual };
      }
    }
  }
  for (const rule of checks.require) {
    if (!new RegExp(rule.pattern, "m").test(code)) return { ok: false, message: rule.message };
  }
  const tested = checks.cases.length * checks.replace.length;
  return {
    ok: true,
    message: tested > 1 ? `Correct for all ${tested} tests.` : "Correct. The output matches.",
  };
}
