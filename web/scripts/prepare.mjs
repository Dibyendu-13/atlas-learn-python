// Copy the files that run Python in the browser into public/.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import sharp from "sharp";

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
  const to = `public/thumbs/${name.replace(".jpg", ".webp")}`;
  if (existsSync(to) && statSync(to).mtimeMs > statSync(from).mtimeMs) continue;
  await sharp(from).resize(640).webp({ quality: 80 }).toFile(to);
}
