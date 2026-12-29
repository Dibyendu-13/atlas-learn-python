// Copy the files that run Python in the browser into public/.
import { cpSync, mkdirSync, readFileSync } from "node:fs";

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
