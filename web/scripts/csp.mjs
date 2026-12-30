// Give every built page a Content-Security-Policy that allows only the scripts it was built with.
// An injected script then does not run, because its hash is not on the list.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const pages = readdirSync("out", { recursive: true }).filter((name) => name.endsWith(".html"));
for (const name of pages) {
  const html = readFileSync(`out/${name}`, "utf8");
  if (html.includes("http-equiv=\"Content-Security-Policy\"")) continue;
  const hashes = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(
    ([, code]) => `'sha256-${createHash("sha256").update(code).digest("base64")}'`,
  );
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${[...new Set(hashes)].join(" ")}`,
    "style-src 'self' 'unsafe-inline'", // React and the code editor set styles on elements
    "img-src 'self' data:",
    "connect-src 'self'",
    "worker-src 'self'",
    "frame-src https://www.youtube-nocookie.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
  const head = html.replace(/<head>/, `<head><meta http-equiv="Content-Security-Policy" content="${policy}"/>`);
  if (head === html) throw new Error(`${name} has no <head>`);
  writeFileSync(`out/${name}`, head);
}
console.log(`Script policy written for ${pages.length} pages`);
