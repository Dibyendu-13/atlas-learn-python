"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { trace as record } from "@/lib/python";
import type { Segment, Trace } from "@/lib/types";
import Icon from "./Icon";
import Stepper from "./Stepper";
import Terminal, { StopButton, useMustAnswerFirst, useProgram } from "./Terminal";

const Editor = dynamic(() => import("./Editor"), { ssr: false });

type Props = Extract<Segment, { kind: "code" }>;

/** A program from a lesson. Learners can run it, change it and step through it. */
export default function CodeBlock({ code: original, html, inputs, output }: Props) {
  const [code, setCode] = useState(original);
  const [editing, setEditing] = useState(false);
  const [trace, setTrace] = useState<Trace | null>(null);
  const [problem, setProblem] = useState("");
  const [answers, setAnswers] = useState(inputs?.join("\n") ?? "");
  const program = useProgram("example.py");
  const answerFirst = useMustAnswerFirst(code);
  const asks = /\binput\s*\(/.test(code);
  const supplied = () => (answers === "" ? [] : answers.split("\n"));

  const start = () => {
    setTrace(null);
    setProblem("");
    void program.start(code, answerFirst ? supplied() : null);
  };
  const step = async () => {
    setProblem("");
    program.clear();
    try {
      setTrace({ code: code.split("\n"), steps: await record(code, supplied()) });
    } catch (error) {
      setProblem(String((error as Error).message));
    }
  };
  const reset = () => {
    setCode(original);
    setEditing(false);
    setTrace(null);
    setProblem("");
    program.clear();
  };

  return (
    <div className="program night">
      {editing ? (
        <Editor code={code} label="Edit this program" onChange={setCode} onRun={start} />
      ) : (
        <div dangerouslySetInnerHTML={{ __html: html }} />
      )}
      <div className="controls">
        {program.running ? (
          <StopButton />
        ) : (
          <button type="button" className="primary" onClick={start}>
            <Icon name="play" /> Run
          </button>
        )}
        <button type="button" onClick={step} disabled={program.running}>
          Step through
        </button>
        {editing || code !== original ? (
          <button type="button" onClick={reset}>
            Reset
          </button>
        ) : (
          <button type="button" onClick={() => setEditing(true)}>
            Edit
          </button>
        )}
      </div>
      {asks && (trace || (!program.lines && answerFirst)) && (
        <label className="answers">
          Answers to give the program, one on each line
          <textarea value={answers} rows={3} onChange={(event) => setAnswers(event.target.value)} />
        </label>
      )}
      {problem && <p className="problem">{problem}</p>}
      {trace && <Stepper key={trace.steps.length + code} trace={trace} />}
      {program.lines ? (
        <Terminal {...program} />
      ) : (
        !trace &&
        output !== null && (
          <pre className="expected">
            <span className="sr">Expected output: </span>
            {output}
          </pre>
        )
      )}
    </div>
  );
}
