export type Value = [type: string, text: string, changeable: number, identity: number];
export type Step = {
  line: number;
  stack: [label: string, names: Record<string, Value>][];
  output: string;
  note: string;
};
export type Trace = { code: string[]; steps: Step[] };

export type Segment =
  | { kind: "html"; html: string }
  | {
      kind: "code";
      code: string;
      html: string;
      inputs: string[] | null;
      output: string | null;
    }
  | { kind: "demo"; title: string; trace: Trace }
  | { kind: "figure"; svg: string }
  | { kind: "details"; summary: string; body: Segment[] };

export type Slide = { title: string; screen: Segment[]; speech: string };
export type Option = { text: string; why: string; correct: boolean };
export type Question = { prompt: string; options: Option[] };
export type Checks = {
  cases: string[][];
  replace: Record<string, string>[];
  lines: number | null;
  require: { pattern: string; message: string }[];
};
export type Task = {
  id: string;
  folder: string; // where it is in the course files
  title: string;
  body: Segment[];
  starter: string | null;
  solution: string | null;
  answer: Segment[];
  checks: Checks | null;
};
export type LessonLink = { id: string; title: string; minutes: number; ready: boolean };
/** A sentence of a film and the second at which it starts. */
export type Line = { at: number; text: string };
export type SectionLink = {
  id: string;
  title: string;
  outcome: string;
  lessons: LessonLink[];
  quiz: boolean;
};
export type LessonCard = { id: string; title: string; minutes: number; thumb: string | null; code: string | null };
export type SectionCards = Omit<SectionLink, "lessons"> & { lessons: LessonCard[]; sheet: boolean };
