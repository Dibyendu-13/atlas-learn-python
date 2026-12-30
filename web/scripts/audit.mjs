// Look at every kind of page at six widths in both themes: axe, overflow, errors and layout shift.
// node scripts/audit.mjs            checks, and compares with the pictures in visual/
// node scripts/audit.mjs --update   takes new pictures after an intended change
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import sharp from "sharp";

const update = process.argv.includes("--update");
const folder = process.env.SHOTS ?? "visual";
mkdirSync(folder, { recursive: true });
const port = 4188;
const server = spawn("node", ["scripts/serve.mjs"], { env: { ...process.env, PORT: port } });
await new Promise((resolve) => server.stdout.once("data", resolve));
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" });
const axe = readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const pages = {
  home: "/",
  dashboard: "/dashboard/",
  course: "/course/",
  watch: "/learn/s01-l02/",
  read: "/learn/s03-l02/",
  slides: "/learn/s03-l02/#slides",
  practice: "/learn/s03-l02/#practice",
  quiz: "/learn/s03-l02/#quiz",
  exam: "/learn/s03-quiz/",
  playground: "/playground/",
  review: "/review/",
  sheet: "/cheat-sheets/s03/",
  progress: "/progress/",
  missing: "/no-such-page/",
};
const widths = [360, 390, 768, 1024, 1440, 1920];
const problems = [];
let looked = 0;
for (const theme of ["light", "dark"]) {
  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: width < 700 ? 800 : 1000 },
      colorScheme: theme,
      reducedMotion: "reduce",
      serviceWorkers: "block",
    });
    const page = await context.newPage();
    let here = "";
    page.on("pageerror", (error) => problems.push(`${here}: ${error.message}`));
    page.on("console", (line) => {
      if (line.type() === "error" && !line.text().includes("404")) problems.push(`${here}: ${line.text().slice(0, 200)}`);
    });
    await page.addInitScript((theme) => location.protocol !== "about:" && localStorage.setItem("theme", theme), theme);
    await page.addInitScript(() => {
      window.shift = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.shift += entry.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    for (const [name, path] of Object.entries(pages)) {
      here = `${name} ${width} ${theme}`;
      await page.goto("about:blank");
      await page.goto(`http://localhost:${port}${path}`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      looked++;
      const { wide, shift, small } = await page.evaluate(() => ({
        wide: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        shift: window.shift,
        small: [...document.querySelectorAll("button, .button, .tabs button, nav a")]
          .filter((x) => x.checkVisibility() && x.getBoundingClientRect().height < 24)
          .map((x) => x.textContent.trim()),
      }));
      if (wide > 0) problems.push(`${here}: ${wide}px too wide`);
      if (shift > 0.1) problems.push(`${here}: layout shift ${shift.toFixed(3)}`);
      if (small.length) problems.push(`${here}: touch targets under 24px: ${small.join(", ")}`);
      // Two widths are kept in the repository. SHOTS=folder saves all of them.
      if (!process.env.SHOTS && width !== 360 && width !== 1440) continue;
      const file = `${folder}/${name}-${width}-${theme}.webp`;
      const shot = await page.screenshot({ animations: "disabled" });
      if (update || !existsSync(file)) await sharp(shot).webp({ quality: 82 }).toFile(file);
      else {
        // Compare half-size pictures, so that small differences in letter edges do not count.
        const pixels = (input) => sharp(input).resize(Math.round(width / 2)).greyscale().raw().toBuffer({ resolveWithObject: true });
        const [old, now] = [await pixels(file), await pixels(shot)];
        if (old.info.height !== now.info.height) problems.push(`${here}: the picture changed size`);
        else {
          let changed = 0;
          for (let i = 0; i < old.data.length; i++) if (Math.abs(old.data[i] - now.data[i]) > 40) changed++;
          const share = (changed / old.data.length) * 100;
          if (share > 0.5) problems.push(`${here}: ${share.toFixed(2)}% of the picture changed`);
        }
      }
      if (width === 360 || width === 1440) {
        await page.evaluate(axe);
        const found = await page.evaluate(() =>
          window.axe.run({ runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }),
        );
        for (const x of found.violations) problems.push(`${here}: axe ${x.id} (${x.nodes.length}) ${x.nodes[0].html.slice(0, 90)}`);
      }
    }
    await context.close();
  }
}
await browser.close();
server.kill();
console.log(problems.join("\n"));
console.log(`${looked} views checked, ${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
