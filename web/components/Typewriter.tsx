"use client";

import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import type { createKeyboard } from "@/lib/keyboard3d";
import { engine, run, stop, warmUp } from "@/lib/python";
import { hasWebGL } from "@/lib/webgl";
import { isDark } from "./Theme";

type Entry = { code: string; text: string; ok: boolean };
const FIRST = 'print("Hello, world")';
const IDEAS = ["2 ** 10", 'for n in range(3): print("Atlas", n)', "len(\"keyboard\")", "1 / 0"];

/** Runs one line the way Python's own prompt does, remembering the lines before it. */
const session = (before: string[], line: string) => `import io, sys
names = {}
screen, sys.stdout = sys.stdout, io.StringIO()
for old in ${JSON.stringify(before)}:
    exec(compile(old, "<prompt>", "single"), names)
sys.stdout = screen
exec(compile(${JSON.stringify(line)}, "<prompt>", "single"), names)
`;

/** The first screen: a line of Python, and a keyboard that types it. */
export default function Typewriter({ children }: { children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const board = useRef<ReturnType<typeof createKeyboard> | null>(null);
  const typing = useRef(0);
  const [line, setLine] = useState("");
  const [past, setPast] = useState<Entry[]>([]);
  const [state, setState] = useState<"rest" | "loading" | "running">("rest");
  const latest = useRef(line);
  latest.current = line;

  /** Type a line key by key, then hand it over or run it. */
  const type = (text: string, then?: () => void) => {
    clearTimeout(typing.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !board.current) {
      setLine(text);
      then?.();
      return;
    }
    setLine("");
    let at = 0;
    const next = async () => {
      const { keysFor } = await import("@/lib/keyboard3d");
      board.current?.press(keysFor(text[at]));
      at += 1;
      setLine(text.slice(0, at));
      if (at < text.length) typing.current = window.setTimeout(next, 45 + ((at * 37) % 50));
      else typing.current = window.setTimeout(() => then?.(), 220);
    };
    void next();
  };

  const go = async (code = latest.current) => {
    if (!code.trim() || state !== "rest") return;
    clearTimeout(typing.current);
    board.current?.press(["Enter"], 160);
    setState(engine.state() === "ready" ? "running" : "loading");
    let out = "";
    let error = "";
    const limit = window.setTimeout(() => engine.state() === "ready" && stop(""), 20_000);
    const result = await run(session(past.filter((x) => x.ok).map((x) => x.code), code), {
      answers: [],
      write: (text, stream) => {
        if (stream === "error") error += text;
        else out = (out + text).slice(-4000);
      },
    });
    clearTimeout(limit);
    if (!canvas.current) return;
    // The last line of an error message says what went wrong.
    const text = out + (error ? error.trim().split("\n").at(-1) : result.stopped ? "Stopped." : "");
    setPast((old) => [...old, { code, text: text.trimEnd(), ok: result.ok }].slice(-30));
    setLine("");
    setState("rest");
  };
  const actions = useRef({ go });
  actions.current = { go };

  useEffect(() => {
    let left = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = async () => {
      try {
        if (!hasWebGL()) throw new Error("no WebGL");
        const { createKeyboard } = await import("@/lib/keyboard3d");
        await document.fonts.ready;
        if (left || !canvas.current) return;
        board.current = createKeyboard(canvas.current, {
          dark: isDark(),
          still,
          font: getComputedStyle(document.documentElement).getPropertyValue("--font-sans"),
          onType: (key) => {
            clearTimeout(typing.current);
            if (key === "Enter") void actions.current.go();
            else setLine((old) => (key === "Backspace" ? old.slice(0, -1) : old + key));
          },
        });
        canvas.current.classList.add("ready");
      } catch {
        // No 3D on this device. The line of Python still works.
      }
      typing.current = window.setTimeout(() => !latest.current && type(FIRST), still ? 0 : 1300);
    };
    // The words come first. The keyboard follows when the page is quiet.
    const idle = window.setTimeout(start, 60);
    const theme = new MutationObserver(() => board.current?.theme(isDark()));
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => {
      left = true;
      clearTimeout(idle);
      clearTimeout(typing.current);
      theme.disconnect();
      board.current?.dispose();
      board.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [past, state]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void go();
  };
  return (
    <section className="typewriter">
      <div className="wrap">
        {children}
        <div className="prompt night">
          <div className="log" ref={log} role="log" aria-label="What Python answered" tabIndex={0}>
            <p className="hint">Python 3.14, running in your browser</p>
            {past.map((entry, index) => (
              <div key={index}>
                <p><b aria-hidden="true">&gt;&gt;&gt; </b>{entry.code}</p>
                {entry.text && <pre className={entry.ok ? "out" : "error"}>{entry.text}</pre>}
              </div>
            ))}
            {state === "loading" && <p className="hint">Starting Python. The first time takes a few seconds.</p>}
          </div>
          <form onSubmit={submit}>
            <b aria-hidden="true">&gt;&gt;&gt;</b>
            <input
              ref={input}
              value={line}
              onChange={(event) => {
                clearTimeout(typing.current);
                setLine(event.target.value);
              }}
              onFocus={warmUp}
              aria-label="A line of Python"
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
            />
            <button type="submit" className="primary" disabled={state !== "rest" || !line.trim()}>
              {state === "rest" ? "Run" : "Running"}
            </button>
          </form>
          <div className="ideas" role="group" aria-label="Lines to try">
            {IDEAS.map((idea) => (
              <button key={idea} type="button" disabled={state !== "rest"} onClick={() => type(idea, () => void actions.current.go(idea))}>
                {idea}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="desk" aria-hidden="true">
        {/* The same view as a picture: at once, and on devices that cannot show the 3D one. */}
        <div className="still" />
        <canvas ref={canvas} />
      </div>
    </section>
  );
}
