"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { recordSolved, update, useProgress } from "@/lib/progress";
import { check, type Verdict } from "@/lib/python";
import type { Task } from "@/lib/types";
import { BoltHead } from "./Bolt";
import Icon from "./Icon";
import Segments from "./Segments";
import Stepper from "./Stepper";
import { useTrace } from "./useTrace";
import Terminal, { StopButton, useMustAnswerFirst, useProgram } from "./Terminal";

const Editor = dynamic(() => import("./Editor"), { ssr: false });

export type Sample = { label: string; code: string };

export function Workbench({ id, starter, task, samples }: {
  id: string;
  starter: string;
  task?: Task;
  samples?: Sample[];
}) {
  const progress = useProgress();
  const code = progress.code[id] ?? starter;
  const program = useProgram();
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [checking, setChecking] = useState(false);
  const { trace, problem, recording, ...recorder } = useTrace();
  const [answers, setAnswers] = useState(task?.checks?.cases[0]?.join("\n") ?? "");
  const supplied = () => (answers === "" ? [] : answers.split("\n"));
  const answerFirst = useMustAnswerFirst(code);
  const asks = /\binput\s*\(/.test(code);

  const save = (next: string) =>
    update((old) => {
      const saved = { ...old.code };
      if (next === starter) delete saved[id];
      else saved[id] = next;
      return { ...old, code: saved };
    });
  const clear = () => {
    setVerdict(null);
    recorder.clear();
  };
  const start = () => {
    clear();
    void program.start(code, answerFirst ? supplied() : null);
  };
  const step = () => {
    setVerdict(null);
    program.clear();
    void recorder.step(code, supplied());
  };
  const grade = async () => {
    clear();
    program.clear();
    setChecking(true);
    const result = await check(code, task!.solution!, task!.checks!);
    setChecking(false);
    setVerdict(result);
    if (result.ok) recordSolved(id);
  };

  return (
    <div className="workbench night">
      <div className="write">
      {samples && (
        <div className="samples" role="group" aria-label="Programs to start from">
          {samples.map((sample) => (
            <button
              key={sample.label}
              type="button"
              className="quiet"
              aria-pressed={code === sample.code}
              disabled={program.running}
              onClick={() => {
                const own = code !== starter && !samples.some((x) => x.code === code);
                if (own && !confirm("Replace your code with this program?")) return;
                save(sample.code);
                clear();
                program.clear();
              }}
            >
              {sample.label}
            </button>
          ))}
        </div>
      )}
      <div className="slot">
        <Editor code={code} label="Your program" onChange={save} onRun={start} />
      </div>
      <div className="controls">
        {program.running || recording ? (
          <StopButton />
        ) : (
          <button type="button" className={task?.checks ? "" : "primary"} onClick={start} disabled={checking}>
            <Icon name="play" /> Run
          </button>
        )}
        {task?.checks && (
          <button type="button" className="primary" onClick={grade} disabled={checking || program.running || recording}>
            {checking ? "Checking" : "Check my answer"}
          </button>
        )}
        <button type="button" onClick={step} disabled={checking || program.running || recording}>
          {recording ? "Recording" : "Step through"}
        </button>
        <button
          type="button"
          disabled={code === starter}
          onClick={() => {
            if (confirm("Replace your code with the starting code?")) {
              save(starter);
              clear();
              program.clear();
            }
          }}
        >
          Start over
        </button>
      </div>
      {asks && (trace || problem || answerFirst) && (
        <label className="answers">
          Answers to give the program, one on each line
          <textarea value={answers} rows={3} onChange={(event) => setAnswers(event.target.value)} />
        </label>
      )}
      </div>
      <div className="result">
      <div aria-live="polite">
        {problem && <p className="problem">{problem}</p>}
        {verdict && <Result verdict={verdict} />}
      </div>
      {trace && <Stepper key={trace.steps.length + code} trace={trace} />}
      {!trace && !verdict && <Terminal {...program} empty="Run your program to see its output here." />}
      </div>
    </div>
  );
}

function Result({ verdict }: { verdict: Verdict }) {
  if (verdict.ok) return (
      <div className="verdict right">
        <BoltHead mood="happy" />
        <p>{verdict.message}</p>
      </div>
    );
  return (
    <div className="verdict wrong">
      <BoltHead mood="puzzled" />
      <p>{verdict.message}</p>
      {!!verdict.answers?.length && (
        <p className="hint">
          Tested with the answers <code>{verdict.answers.join(", ")}</code>
        </p>
      )}
      <div className="versus">
        {verdict.expected !== undefined && (
          <div>
            <h4>Expected</h4>
            <pre>{verdict.expected || "(nothing)"}</pre>
          </div>
        )}
        {verdict.actual !== undefined && (
          <div>
            <h4>Yours</h4>
            <pre>
              {verdict.actual
                ? verdict.actual.split("\n").map((line, index) => {
                    const same =
                      verdict.expected === undefined || verdict.expected.split("\n")[index] === line;
                    return (
                      <span key={index} className={same ? undefined : "differs"}>
                        {line}
                        {"\n"}
                      </span>
                    );
                  })
                : "(nothing)"}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

/** For exercises that are done in words or on the learner's own computer. */
function Answer({ id }: { id: string }) {
  const { code, practice } = useProgress();
  const text = code[id] ?? "";
  const write = (value: string) =>
    update((old) => {
      const { [id]: _, ...others } = old.code;
      return { ...old, code: value ? { ...others, [id]: value } : others };
    });
  return (
    <div className="answer">
      <label htmlFor={`answer-${id}`}>Your answer</label>
      <textarea id={`answer-${id}`} value={text} onChange={(event) => write(event.target.value)} placeholder="Write here. It saves as you type." />
      <div className="controls" role="status">
        {practice[id] ? (
          <span className="done"><Icon name="tick" /> You marked this as done</span>
        ) : (
          <button type="button" onClick={() => recordSolved(id)}>I have done this exercise</button>
        )}
      </div>
    </div>
  );
}

export default function Practice({ task }: { task: Task }) {
  const [shown, setShown] = useState(false);
  return (
    <div className={task.starter === null ? "practice text" : "practice"}>
      <div className="brief">
        <Segments items={task.body} />
        <details className="files">
          <summary>Do this on your own computer</summary>
          <p>
            Download the <a href="/downloads/course-files.zip" download>course files</a> and unzip
            them. This exercise is in <code>{task.folder}</code>.
          </p>
        </details>
        <div className="solution">
          <button type="button" aria-expanded={shown} onClick={() => setShown(!shown)}>
            {shown ? "Hide the solution" : "Show the solution"}
          </button>
          {!shown && <p className="hint">Try it for 15 minutes first. The struggle is the useful part.</p>}
          {shown && <Segments items={task.answer} />}
        </div>
      </div>
      {task.starter !== null ? <Workbench id={task.id} starter={task.starter} task={task} /> : <Answer id={task.id} />}
    </div>
  );
}
