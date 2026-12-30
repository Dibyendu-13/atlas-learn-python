// Copy the files that run Python in the browser into public/.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { strToU8, zipSync } from "fflate";
import sharp from "sharp";
import { parse } from "yaml";

const source = "node_modules/pyodide";
const { version } = JSON.parse(readFileSync(`${source}/package.json`, "utf8"));
const target = `public/pyodide/${version}`;
mkdirSync(target, { recursive: true });
for (const file of [
  "pyodide.mjs",
  "pyodide.asm.mjs",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
]) {
  cpSync(`${source}/${file}`, `${target}/${file}`);
}
cpSync("../tools/recorder.py", "public/recorder.py");
console.log(`Python for the browser: Pyodide ${version}`);

// Small pictures for the lesson lists.
mkdirSync("public/thumbs", { recursive: true });
for (const name of readdirSync("public/videos").filter((x) => x.endsWith(".jpg"))) {
  const from = `public/videos/${name}`;
  for (const [width, ending] of [[640, ".webp"], [1280, "-large.webp"]]) {
    const to = `public/thumbs/${name.replace(".jpg", ending)}`;
    if (existsSync(to) && statSync(to).mtimeMs > statSync(from).mtimeMs) continue;
    await sharp(from).resize(width).webp({ quality: 80 }).toFile(to);
  }
}

// The course files that lessons mention, for learners who work on their own computer.
const status = parse(readFileSync("../curriculum/data/status.yaml", "utf8"));
const ready = new Set(Object.keys(status).filter((id) => status[id] === "complete").map((id) => id.slice(0, 3)));
const files = {
  "course-files/README.txt": strToU8(
    "Python Developer Bootcamp: course files\n\n" +
      "exercises/     the exercise for each lesson, with its starting program\n" +
      "solutions/     a complete answer for each exercise. Try it yourself first.\n" +
      "source-code/   the demonstration program from each lesson\n" +
      "cheat-sheets/  one page of reminders for each section\n",
  ),
};
for (const folder of ["exercises", "solutions", "source-code"]) {
  for (const section of [...ready].filter((id) => existsSync(`../${folder}/${id}`))) {
    for (const name of readdirSync(`../${folder}/${section}`, { recursive: true })) {
      const from = `../${folder}/${section}/${name}`;
      if (!statSync(from).isFile() || /__pycache__|checks\.yaml$|test_\w+\.py$/.test(from)) continue;
      files[`course-files/${folder}/${section}/${name}`] = readFileSync(from);
    }
  }
}
for (const name of readdirSync("../cheat-sheets").filter((x) => ready.has(x.slice(0, 3)))) {
  files[`course-files/cheat-sheets/${name}`] = readFileSync(`../cheat-sheets/${name}`);
}
mkdirSync("public/downloads", { recursive: true });
// A fixed date gives the same file every time that the contents are the same.
writeFileSync("public/downloads/course-files.zip", zipSync(files, { mtime: new Date(2026, 0, 1) }));
console.log(`Course files: ${Object.keys(files).length} files`);
