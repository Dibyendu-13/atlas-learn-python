// Serve the built site in out/ the way Netlify will: compressed, with the headers in _headers.
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { gzipSync } from "node:zlib";

const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".wasm": "application/wasm",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".py": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".mp4": "video/mp4",
  ".vtt": "text/vtt",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
};
const squeezed = new Set([".html", ".js", ".mjs", ".css", ".json", ".wasm", ".svg", ".txt", ".py", ".xml", ".vtt"]);
const cache = new Map();

/** _headers holds a path pattern, then indented "Name: value" lines. */
const rules = [];
for (const line of readFileSync("public/_headers", "utf8").split("\n")) {
  if (/^\//.test(line)) rules.push({ pattern: line.trim(), headers: {} });
  else if (/^\s+\S/.test(line) && !line.trim().startsWith("#")) {
    const at = line.indexOf(":");
    rules.at(-1).headers[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
}
const headersFor = (path) =>
  Object.assign(
    {},
    ...rules
      .filter(({ pattern }) => (pattern.endsWith("*") ? path.startsWith(pattern.slice(0, -1)) : pattern === path))
      .map((rule) => rule.headers),
  );

createServer((request, response) => {
  let path;
  try {
    path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    return response.writeHead(400).end();
  }
  let file = join("out", normalize(path));
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  const found = existsSync(file);
  if (!found) file = "out/404.html";
  const kind = extname(file);
  const headers = { "Content-Type": types[kind] ?? "application/octet-stream", ...headersFor(path) };
  if (found && squeezed.has(kind) && /gzip/.test(request.headers["accept-encoding"] ?? "")) {
    const key = `${file}:${statSync(file).mtimeMs}`;
    if (!cache.has(key)) cache.set(key, gzipSync(readFileSync(file)));
    const body = cache.get(key);
    response.writeHead(200, { ...headers, "Content-Encoding": "gzip", Vary: "Accept-Encoding", "Content-Length": body.length });
    return response.end(body);
  }
  // Browsers ask for part of a video when somebody skips ahead.
  const { size } = statSync(file);
  const range = found && /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? "");
  const start = range ? Number(range[1]) : 0;
  const end = range && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  response.writeHead(range ? 206 : found ? 200 : 404, {
    ...headers,
    "Accept-Ranges": "bytes",
    "Content-Length": end - start + 1,
    ...(range && { "Content-Range": `bytes ${start}-${end}/${size}` }),
  });
  createReadStream(file, { start, end }).pipe(response);
}).listen(port, () => console.log(`http://localhost:${port}`));
