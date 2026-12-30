"use client";

import { useState } from "react";
import { trace as record } from "@/lib/python";
import type { Trace } from "@/lib/types";

/** Records a program line by line, so that a Stepper can replay it. */
export function useTrace() {
  const [trace, setTrace] = useState<Trace | null>(null);
  const [problem, setProblem] = useState("");
  const [recording, setRecording] = useState(false);
  const clear = () => {
    setTrace(null);
    setProblem("");
  };
  const step = async (code: string, answers: string[]) => {
    clear();
    setRecording(true);
    try {
      setTrace({ code: code.split("\n"), steps: await record(code, answers) });
    } catch (error) {
      setProblem(String((error as Error).message));
    }
    setRecording(false);
  };
  return { trace, problem, recording, step, clear };
}
