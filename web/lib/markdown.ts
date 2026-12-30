import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import MarkdownIt from "markdown-it";
import { createCssVariablesTheme, createHighlighter } from "shiki";
import type { Segment, Trace } from "./types";

const theme = createCssVariablesTheme({ name: "course", variablePrefix: "--code-" });
const highlighter = await createHighlighter({
  themes: [theme],
  langs: ["python", "powershell", "toml", "bash"],
});

export function highlight(code: string, language: string): string {
  const known = highlighter.getLoadedLanguages().includes(language) ? language : "text";
  return highlighter.codeToHtml(code.replace(/\n$/, ""), { lang: known, theme: "course" });
}

const md = new MarkdownIt("commonmark", {
  html: true,
  highlight: (code, language) => highlight(code, language === "pycon" ? "python" : language),
}).enable("table");

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/<[^>]+>|[^a-z0-9 ]/g, "")
    .trim()
    .replace(/ +/g, "-");

/** Point links written for source files at pages of this site. */
function siteLinks(html: string): string {
  return html
    .replaceAll("<table>", '<table tabindex="0">') // wide tables scroll, so the keyboard must reach them
    .replace(/<h([23])>(.*?)<\/h\1>/g, (_, level, text) => {
      return `<h${level} id="${slug(text)}">${text}</h${level}>`;
    })
    .replace(/<a href="([^"#]+)(#[^"]*)?">/g, (whole, link: string) => {
      if (/^https?:/.test(link)) return `<a href="${link}" target="_blank" rel="noreferrer">`;
      const lesson = /(S\d\d-L\d\d)[^/]*\.md$/.exec(link);
      if (lesson) return `<a href="/learn/${lesson[1].toLowerCase()}/">`;
      if (/curriculum|COURSE_PLAN/.test(link)) return '<a href="/course/">';
      if (/^\//.test(link)) return whole;
      throw new Error(`A lesson links to ${link}, which has no page on the site`);
    });
}

export const inline = (text: string) => siteLinks(md.renderInline(text));
export const toHtml = (text: string) => siteLinks(md.render(text));

export function readTrace(file: string): Trace {
  const page = readFileSync(file, "utf8");
  const data = /<script type="application\/json" id="data">(.*?)<\/script>/s.exec(page);
  if (!data) throw new Error(`No recorded steps in ${file}`);
  return JSON.parse(data[1]);
}

let figures = 0;
/** The drawings were made in earlier colours. On the site they wear the Atlas ones. */
const ATLAS: Record<string, string> = {
  "#0F1724": "#16181c", "#182235": "#24272d", "#33425C": "#3a3e46", "#F4F7FB": "#f5f3ee", "#A9B6C9": "#a5a7ae",
  "#5AA9E6": "#b8a7f9", "#FFD343": "#c8f56b", "#5FD38D": "#8fd3f4", "#FF7B7B": "#ff8f8f",
};
function readFigure(file: string): string {
  // Several drawings share a page, so their internal IDs must differ.
  const key = `f${++figures}`;
  return readFileSync(file, "utf8")
    .replace(/id="(t|d|head)"/g, `id="${key}$1"`)
    .replace('aria-labelledby="t d"', `aria-labelledby="${key}t ${key}d"`)
    .replaceAll("url(#head)", `url(#${key}head)`)
    .replace(/font-family="[^"]*(mono|Consolas)[^"]*"/gi, 'class="mono"')
    .replace(/ font-family="[^"]*"/g, "")
    .replace(/#[0-9A-F]{6}/gi, (colour) => ATLAS[colour.toUpperCase()] ?? colour);
}

/** Split a document into ordinary text and the parts that learners can use. */
export function parse(source: string, file: string): Segment[] {
  return split(md.parse(source, {}), path.dirname(file));
}

function split(tokens: ReturnType<typeof md.parse>, folder: string): Segment[] {
  const segments: Segment[] = [];
  let plain: typeof tokens = [];
  const flush = () => {
    if (plain.length) {
      const html = siteLinks(md.renderer.render(plain, md.options, {}));
      segments.push({ kind: "html", html });
    }
    plain = [];
  };

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token.type === "fence" && /^python\b/.test(token.info)) {
      flush();
      let inputs: string[] | null = null;
      let output: string | null = null;
      if (tokens[i + 1]?.info === "input") {
        inputs = tokens[++i].content.replace(/\n$/, "").split("\n");
      }
      if (tokens[i + 1]?.info === "output") output = tokens[++i].content.replace(/\n$/, "");
      const code = token.content.replace(/\n$/, "");
      segments.push({ kind: "code", code, html: highlight(code, "python"), inputs, output });
      continue;
    }
    if (token.type === "html_block" && token.content.startsWith("<details>")) {
      flush();
      const end = tokens.findIndex((t, at) => at >= i && t.content.includes("</details>"));
      if (end < 0) throw new Error("A <details> block is never closed");
      const summary = /<summary>(.*?)<\/summary>/s.exec(token.content)?.[1] ?? "Show more";
      segments.push({
        kind: "details",
        summary,
        body: split(tokens.slice(i + 1, end), folder),
      });
      i = end;
      continue;
    }
    if (token.type === "paragraph_open") {
      const text = tokens[i + 1].content.trim();
      const image = /^!\[[^\]]*\]\(([^)]+\.svg)\)$/.exec(text);
      const demo = /^\[([^\]]+)\]\(([^)]+-V\d+\.html)\)$/.exec(text);
      if (image || demo) {
        flush();
        const target = path.join(folder, image ? image[1] : demo![2]);
        if (!existsSync(target)) throw new Error(`Missing visual ${target}`);
        if (image) segments.push({ kind: "figure", svg: readFigure(target) });
        else segments.push({ kind: "demo", title: demo![1], trace: readTrace(target) });
        i += 2;
        continue;
      }
    }
    plain.push(token);
  }
  flush();
  return segments;
}
