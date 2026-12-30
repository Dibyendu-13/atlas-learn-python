// Lighthouse on representative pages, as a mid-range phone on slow 4G. These are laboratory numbers.
// node scripts/lighthouse.mjs [runs]   Exits 1 when a page misses its budget.
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import lighthouse from "lighthouse";
import { chromium } from "playwright-core";

const runs = Number(process.argv[2] ?? 1);
const port = 4187;
const server = spawn("node", ["scripts/serve.mjs"], { env: { ...process.env, PORT: port } });
await new Promise((resolve) => server.stdout.once("data", resolve));
const browser = await chromium.launch({
  ...(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" }),
  args: ["--remote-debugging-port=9333"],
});
const pages = ["/", "/course/", "/learn/s01-l02/", "/learn/s03-l02/", "/playground/", "/review/"];
const budget = { performance: 95, accessibility: 100, "best-practices": 95, seo: 95 };
const rows = [];
let missed = 0;
for (const path of pages) {
  const results = [];
  for (let i = 0; i < runs; i++) {
    const { lhr } = await lighthouse(`http://localhost:${port}${path}`, { port: 9333, logLevel: "error" });
    results.push(lhr);
  }
  results.sort((a, b) => a.categories.performance.score - b.categories.performance.score);
  const lhr = results[Math.floor(results.length / 2)];
  const row = { path };
  for (const [name, least] of Object.entries(budget)) {
    row[name] = Math.round(lhr.categories[name].score * 100);
    if (row[name] < least) missed++;
  }
  const number = (id) => lhr.audits[id].numericValue;
  row.LCP = Math.round(number("largest-contentful-paint"));
  row.TBT = Math.round(number("total-blocking-time"));
  row.CLS = Number(number("cumulative-layout-shift").toFixed(3));
  row.KB = Math.round(number("total-byte-weight") / 1024);
  row.failed = Object.values(lhr.audits)
    .filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== "informative" && x.scoreDisplayMode !== "notApplicable")
    .map((x) => x.id);
  rows.push(row);
}
console.table(rows.map(({ failed, ...row }) => row));
for (const row of rows) console.log(row.path, row.failed.join(" "));
writeFileSync(process.env.REPORT ?? "/dev/null", JSON.stringify(rows, null, 1));
await browser.close();
server.kill();
process.exit(missed ? 1 : 0);
