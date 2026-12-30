// Reads the course from the folders beside web/. Runs only while the site is being built.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { highlight, inline, parse, toHtml } from "./markdown";
import type { KeyInfo } from "./keyboard";
import type { Checks, Line, Question, SectionCards, SectionLink, Slide, Task } from "./types";

const ROOT = path.resolve(process.cwd(), "..");
const at = (...parts: string[]) => path.join(ROOT, ...parts);
const read = (file: string) => readFileSync(file, "utf8");
const list = (folder: string) => (existsSync(folder) ? readdirSync(folder).sort() : []);

const withoutTitle = (text: string) => text.replace(/^# .+\n/, "");

type Lecture = { id: string; title: string; minutes: number; kind: string; outcome: string };
type Section = { id: string; title: string; outcome: string; lectures: Lecture[] };
type Phase = { id: string; title: string; goal: string; sections: Section[] };

export const phases: Phase[] = list(at("curriculum/data"))
  .filter((name) => /^\d\d-/.test(name))
  .map((name) => parseYaml(read(at("curriculum/data", name))));

const status: Record<string, string> = parseYaml(read(at("curriculum/data/status.yaml"))) ?? {};
export const isReady = (id: string) => status[id] === "complete";
const hasQuiz = (section: string) =>
  existsSync(at("quizzes", section, "section-quiz.yaml")) &&
  sectionOf(section).lectures.every((lecture) => isReady(lecture.id));

const sections = phases.flatMap((phase) => phase.sections);
export function sectionOf(id: string): Section {
  const found = sections.find((section) => section.id === id.slice(0, 3).toUpperCase());
  if (!found) throw new Error(`Unknown section ${id}`);
  return found;
}

export const hours = (minutes: number) =>
  minutes < 60 ? `${minutes} min` :
  `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")} min`;
export const minutesIn = (phase: Phase) =>
  phase.sections.flatMap((s) => s.lectures).reduce((sum, x) => sum + x.minutes, 0);

export function linksFor(section: Section): SectionLink {
  return {
    id: section.id,
    title: section.title,
    outcome: section.outcome,
    quiz: hasQuiz(section.id),
    lessons: section.lectures.map((x) => ({
      id: x.id,
      title: x.title,
      minutes: x.minutes,
      ready: isReady(x.id),
    })),
  };
}

/** Open lessons with a picture: the film's poster, or the first lines of code in the lesson. */
/** Every section with at least one open lesson, for the sidebar. */
export const openSections = () =>
  sections.map(linksFor).filter((section) => section.lessons.some((x) => x.ready));

export function cardsFor(section: Section): SectionCards {
  const link = linksFor(section);
  const lessons = section.lectures.filter((x) => isReady(x.id)).map(({ id, title, minutes }) => {
    const film = existsSync(path.join(process.cwd(), "public/videos", `${id}.jpg`));
    const code = film ? null : /^```python\b.*\n([\s\S]*?)^```/m.exec(read(fileFor("modules", id)))?.[1];
    return {
      id,
      title,
      minutes,
      thumb: film ? `/thumbs/${id}.webp` : null,
      code: code ? highlight(code.split("\n").slice(0, 5).join("\n"), "python").replace(' tabindex="0"', "") : null,
    };
  });
  return { ...link, lessons, sheet: hasSheet(section.id) };
}

const sheets = list(at("cheat-sheets")).filter((name) => /^S\d\d-/.test(name));
export const hasSheet = (id: string) => sheets.some((name) => name.startsWith(id.toUpperCase()));
export const sheetPages = sections.filter((x) => hasSheet(x.id) && x.lectures.some((y) => isReady(y.id)));
export function sheetFor(id: string) {
  const file = at("cheat-sheets", sheets.find((name) => name.startsWith(id.toUpperCase()))!);
  return parse(withoutTitle(read(file)), file);
}

export const openLessons = () =>
  sections.flatMap((section) => section.lectures).filter((x) => isReady(x.id));

/** Open lessons as keys, each section ending with a wide key for its assessment. */
export const openKeys = (): KeyInfo[] =>
  sections.flatMap((section) => {
    const about = { section: section.id, sectionTitle: section.title };
    const lessons = section.lectures.filter((x) => isReady(x.id));
    const page = `${section.id.toLowerCase()}-quiz`;
    return [
      ...lessons.map((x, at) => ({
        ...about,
        id: x.id,
        title: x.title,
        legend: String(at + 1),
        minutes: x.minutes,
        href: `/learn/${x.id.toLowerCase()}/`,
      })),
      ...(pages.includes(page)
        ? [{ ...about, id: `${section.id}-quiz`, title: "Section assessment", legend: "Quiz", minutes: 20, href: `/learn/${page}/` }]
        : []),
    ];
  });

/** Every page under /learn/ in teaching order: lessons, then the section assessment. */
export const pages: string[] = sections.flatMap((section) => [
  ...section.lectures.filter((x) => isReady(x.id)).map((x) => x.id.toLowerCase()),
  ...(hasQuiz(section.id) ? [`${section.id.toLowerCase()}-quiz`] : []),
]);

function fileFor(folder: string, id: string): string {
  const name = list(at(folder, id.slice(0, 3))).find((x) => x.startsWith(id));
  if (!name) throw new Error(`${folder} has nothing for ${id}`);
  return at(folder, id.slice(0, 3), name);
}


function questionsIn(file: string): Question[] {
  return parseYaml(read(file)).questions.map((question: Question) => ({
    prompt: toHtml(question.prompt),
    options: question.options.map((option) => ({
      text: inline(String(option.text)),
      why: inline(String(option.why)),
      correct: option.correct === true,
    })),
  }));
}

function taskIn(exercise: string, solution: string, id: string): Task {
  const text = read(path.join(exercise, "README.md"));
  const file = ["starter.py", "broken.py"]
    .map((name) => path.join(exercise, name))
    .find((name) => existsSync(name));
  const answer = path.join(solution, "solution.py");
  const rules = path.join(exercise, "checks.yaml");
  const spec = existsSync(rules) ? (parseYaml(read(rules)) ?? {}) : null;
  const checks: Checks | null = spec && {
    cases: spec.cases ?? [[]],
    replace: spec.replace ?? [{}],
    lines: spec.lines ?? null,
    require: spec.require ?? [],
  };
  return {
    id,
    folder: path.relative(ROOT, exercise).replaceAll("\\", "/"),
    title: /^# (.+)$/m.exec(text)![1],
    body: parse(withoutTitle(text), path.join(exercise, "README.md")),
    starter: spec?.start ?? (file ? read(file) : null),
    solution: existsSync(answer) ? read(answer) : null,
    answer: parse(withoutTitle(read(path.join(solution, "README.md"))), path.join(solution, "x")),
    checks,
  };
}

function slidesIn(id: string): Slide[] {
  const file = fileFor("instructor-scripts", id);
  const script = read(file).split("## Slides and narration\n")[1].split(/^## /m)[0];
  const folder = at("diagrams", id.slice(0, 3));
  const place = (screen: string) =>
    screen.replace(/!\[\]\((V\d+)\)/g, (_, visual) => {
      const base = `../../diagrams/${id.slice(0, 3)}/${id}-${visual}`;
      return existsSync(path.join(folder, `${id}-${visual}.svg`))
        ? `![visual](${base}.svg)`
        : `[Step through it](${base}.html)`;
    });
  return [...script.matchAll(/^### (.+?)\n+:::slide\n(.*?)^:::\n(.*?)(?=^### |$(?![\s\S]))/gms)].map(
    (match) => ({
      title: match[1],
      screen: parse(place(match[2]), file),
      speech: toHtml(match[3].trim()),
    }),
  );
}

/** Captions come in short pieces. Join them into sentences, each with its starting time. */
function sentences(captions: string): Line[] {
  const lines: Line[] = [];
  let open = false;
  for (const cue of captions.split(/\n\n+/)) {
    const time = /(\d+):(\d+):([\d.]+) -->/.exec(cue);
    if (!time) continue;
    const at = +time[1] * 3600 + +time[2] * 60 + +time[3];
    const text = cue.split("\n").filter((line) => line && !/^\d+$|-->/.test(line)).join(" ");
    if (open) lines[lines.length - 1].text += ` ${text}`;
    else lines.push({ at, text });
    open = !/[.!?:]["”’')]*$/.test(text);
  }
  return lines;
}

/** The explainer video for a lesson: on YouTube when it is listed, otherwise our own file. */
function videoFor(id: string) {
  const file = path.join(process.cwd(), "public/videos", `${id}.mp4`);
  const listed = JSON.parse(read(path.join(process.cwd(), "content/youtube.json")));
  const youtube = listed[id] ? /(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/.exec(listed[id])?.[1] : null;
  if (youtube === undefined) throw new Error(`content/youtube.json: ${id} is not a YouTube address`);
  if (!youtube && !existsSync(file)) return null;
  const captions = read(file.replace(".mp4", ".vtt"));
  const lines = sentences(captions);
  return { youtube, src: `/videos/${id}.mp4`, captions: `/videos/${id}.vtt`, poster: `/thumbs/${id}`, lines };
}

export function lessonFor(page: string) {
  const id = page.toUpperCase();
  const section = sectionOf(id);
  const lecture = section.lectures.find((x) => x.id === id)!;
  const lessonFile = fileFor("modules", id);
  const demo = lecture.kind === "live-coding" ? fileFor("source-code", id) : null;
  const sample = demo && path.join(demo, "sample_input.txt");
  const code = demo && read(path.join(demo, "main.py")).replace(/\n$/, "");
  return {
    lecture,
    section,
    lesson: parse(withoutTitle(read(lessonFile)), lessonFile),
    demo: code && {
      kind: "code" as const,
      code,
      html: highlight(code, "python"),
      inputs: sample && existsSync(sample) ? read(sample).trimEnd().split("\n") : null,
      output: read(path.join(demo, "expected_output.txt")).replace(/\n$/, ""),
    },
    video: videoFor(id),
    slides: slidesIn(id),
    task: taskIn(fileFor("exercises", id), fileFor("solutions", id), id),
    questions: questionsIn(fileFor("quizzes", id)),
  };
}

export function assessmentFor(page: string) {
  const section = sectionOf(page);
  const folder = at("exercises", section.id);
  return {
    section,
    questions: questionsIn(at("quizzes", section.id, "section-quiz.yaml")),
    tasks: list(folder)
      .filter((name) => name.startsWith("assessment-"))
      .map((name) =>
        taskIn(path.join(folder, name), at("solutions", section.id, name), `${section.id}-${name}`),
      ),
  };
}

export function allQuestions(): Record<string, { title: string; questions: Question[] }> {
  return Object.fromEntries(
    pages.map((page) => {
      const id = page.toUpperCase().replace("QUIZ", "quiz");
      if (page.endsWith("-quiz")) {
        const { section, questions } = assessmentFor(page);
        return [id, { title: section.title, questions }];
      }
      const lecture = sectionOf(page).lectures.find((x) => x.id === id)!;
      return [id, { title: lecture.title, questions: questionsIn(fileFor("quizzes", id)) }];
    }),
  );
}

export function searchIndex() {
  return pages
    .filter((page) => !page.endsWith("-quiz"))
    .map((page) => {
      const id = page.toUpperCase();
      const lecture = sectionOf(id).lectures.find((x) => x.id === id)!;
      const text = read(fileFor("modules", id));
      const terms = new Set(
        [...text.matchAll(/^#{2,3} (.+)$|\*\*(.+?)\*\*|`([^`\n]{2,40})`/gm)].map((m) =>
          (m[1] ?? m[2] ?? m[3]).replace(/[`*]/g, ""),
        ),
      );
      return {
        page,
        title: lecture.title,
        section: sectionOf(id).title,
        outcome: lecture.outcome,
        terms: [...terms].join(" | "),
      };
    });
}
