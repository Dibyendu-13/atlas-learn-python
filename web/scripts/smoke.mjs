// Open the built site in a real browser and use it as a learner would.
// Needs `npm run build` first, and Google Chrome (set CHROME if it is not found).
import { spawn } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import * as playwright from "playwright-core";

const port = 4199;
const site = `http://localhost:${port}`;
const server = spawn("node", ["scripts/serve.mjs"], { env: { ...process.env, PORT: port } });
await new Promise((resolve) => server.stdout.once("data", resolve));
// BROWSER=firefox or webkit (Safari's engine) needs: npx playwright install firefox webkit
const kind = process.env.BROWSER ?? "chromium";
const browser = await playwright[kind].launch(
  kind !== "chromium" ? {} : process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" },
);
const context = await browser.newContext({ viewport: { width: 1360, height: 900 } });
const page = await context.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(`${page.url()}: ${error.message}`));
page.on("console", (line) => {
  if (line.type() === "error" && !line.text().includes("404")) errors.push(line.text());
});

let failures = 0;
async function test(name, body) {
  try {
    await body();
    console.log(`ok    ${name}`);
  } catch (error) {
    failures++;
    console.log(`FAIL  ${name}\n      ${String(error.message).split("\n").slice(0, 6).join("\n      ")}`);
  }
}
const expect = (value, message) => {
  if (!value) throw new Error(message);
};
const button = (scope, name) => scope.getByRole("button", { name, exact: true });
async function write(text) {
  await page.locator(".workbench .cm-content").click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("Delete");
  // Insert at once: typing would trigger automatic indentation.
  await page.keyboard.insertText(text);
}
const bench = page.locator(".workbench");
const source = (folder, id) => {
  const base = `../${folder}/${id.slice(0, 3)}`;
  const name = readdirSync(base).find((entry) => entry.startsWith(id));
  return `${base}/${name}`;
};

await test("the landing page runs what a visitor types, and remembers it", async () => {
  await page.goto(site);
  const line = page.getByLabel("A line of Python");
  const log = page.locator(".log");
  await line.fill("price = 21");
  await page.keyboard.press("Enter");
  await log.getByText("price = 21").waitFor({ timeout: 60_000 });
  await line.fill("price * 2");
  await page.keyboard.press("Enter");
  await log.locator(".out", { hasText: "42" }).waitFor({ timeout: 20_000 });
  await button(page, "1 / 0").click();
  await log.locator(".error", { hasText: "ZeroDivisionError: division by zero" }).waitFor({ timeout: 20_000 });
  expect(!(await line.inputValue()), "the line was not cleared");
});

await test("another film can be chosen", async () => {
  await button(page, "Why Python, and where it is used").click();
  await page.getByLabel("Play video: Why Python, and where it is used").waitFor();
});

await test("the light and dark choice is remembered", async () => {
  const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
  await page.getByLabel("Switch between light and dark").click();
  const chosen = await theme();
  await page.reload();
  expect(chosen && (await theme()) === chosen, "the theme changed after a reload");
});

await test("the home page steps through its program", async () => {
  await page.goto(site);
  for (let i = 0; i < 4; i++) await button(page, "Next step").click();
  const hidden = await page.locator(".memory").evaluate((box) => box.scrollWidth - box.clientWidth);
  expect(hidden <= 0, `${hidden}px of the objects are cut off`);
  expect((await page.locator(".printed").innerText()).includes("120"), "120 was not printed");
});

await test("a lesson example runs and matches the lesson", async () => {
  await page.goto(`${site}/learn/s03-l04/`);
  const example = page.locator(".program").first();
  await button(example, "Run").click();
  await example.locator(".terminal .out").waitFor({ timeout: 60_000 });
  expect((await example.locator(".terminal").innerText()).trim() === "0.30000000000000004", "wrong output");
});

await test("an error shows a clean traceback", async () => {
  await page.goto(`${site}/learn/s03-l02/`);
  const example = page.locator(".program", { hasText: "NameError" }).first();
  const wanted = (await example.locator(".expected").innerText()).replace("Expected output: ", "");
  await button(example, "Run").click();
  await example.locator(".terminal .error").waitFor({ timeout: 60_000 });
  const got = await example.locator(".terminal").innerText();
  expect(got.trim() === wanted.trim(), `got:\n${got}`);
});

await test("an edited example can be stepped through and reset", async () => {
  const example = page.locator(".program").first();
  await button(example, "Edit").click();
  await example.locator(".cm-content").click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.insertText("cups = 2\ncups = cups + 5\nprint(cups)");
  await button(example, "Step through").click();
  await button(example, "Next step").click({ timeout: 60_000 });
  await button(example, "Next step").click();
  expect((await example.locator(".object code").first().innerText()) === "7", "cups is not 7");
  await button(example, "Reset").click();
  expect(!(await example.innerText()).includes("cups"), "the original did not return");
});

await test("the playground asks for typed answers", async () => {
  await page.goto(`${site}/playground/`);
  await button(bench, "Run").click();
  const field = bench.getByLabel("Type your answer, then press Enter");
  await field.waitFor({ timeout: 60_000 });
  await field.fill("Zoë");
  await field.press("Enter");
  await bench.getByText("Hello, Zoë!").waitFor({ timeout: 10_000 });
});

await test("an endless program can be stopped, and Python recovers", async () => {
  await write("while True:\n    pass");
  await button(bench, "Run").click();
  await page.waitForTimeout(500);
  await button(bench, "Stop").click();
  await write("print('back again')");
  await button(bench, "Run").click();
  await bench.locator(".terminal .out", { hasText: "back again" }).waitFor({ timeout: 60_000 });
});

await test("one program cannot break the next one", async () => {
  await write("import builtins, sys\nbuiltins.print = None\nsys.stdout = None\nopen('random.py', 'w').write('oops')");
  await button(bench, "Run").click();
  await button(bench, "Run").waitFor();
  await page.waitForTimeout(500);
  await write("import random\nprint(random.randint(3, 3), 'still works')");
  await button(bench, "Run").click();
  await bench.locator(".terminal .out", { hasText: "3 still works" }).waitFor({ timeout: 20_000 });
});

await test("a program cannot reach another website", async () => {
  await write("from pyodide.http import open_url\nprint(open_url('https://pypi.org/pypi/pip/json').read()[:20])");
  await button(bench, "Run").click();
  await bench.locator(".terminal .error", { hasText: "NetworkError" }).waitFor({ timeout: 20_000 });
  errors.length = 0; // the browser reports the refusal, as it should
});

await test("a line that never ends stops being recorded", async () => {
  await write("x = 10 ** 10 ** 8");
  await button(bench, "Step through").click();
  await bench.getByText("takes too long").waitFor({ timeout: 40_000 });
});

await test("too much output is cut off", async () => {
  await write("while True:\n    print('spam')");
  await button(bench, "Run").click();
  await bench.getByText("printed too much").waitFor({ timeout: 60_000 });
});

const exercises = [];
for (const section of readdirSync("../exercises").filter((name) => /^S\d\d$/.test(name))) {
  for (const name of readdirSync(`../exercises/${section}`)) {
    if (readdirSync(`../exercises/${section}/${name}`).includes("checks.yaml")) {
      exercises.push(name.startsWith("S") ? name.slice(0, 7) : `${section}-${name}`);
    }
  }
}
for (const id of exercises) {
  await test(`${id}: the starter fails and the solution passes`, async () => {
    const lesson = /^S\d\d-L\d\d$/.test(id);
    const section = id.slice(0, 3);
    if (lesson) await page.goto(`${site}/learn/${id.toLowerCase()}/#practice`);
    else {
      await page.goto(`${site}/learn/${section.toLowerCase()}-quiz/`);
      const names = readdirSync(`../exercises/${section}`).filter((x) => x.startsWith("assess"));
      await page.getByRole("tab").nth(1 + names.sort().indexOf(id.slice(4))).click();
    }
    const panel = page.locator('[role="tabpanel"]:not([hidden]) .workbench');
    await panel.locator(".cm-content").waitFor();
    await button(panel, "Check my answer").click();
    await panel.locator(".verdict.wrong").waitFor({ timeout: 90_000 });
    await panel.locator(".cm-content").click();
    await page.keyboard.press("ControlOrMeta+a");
    await page.keyboard.press("Delete");
    const folder = lesson ? source("solutions", id) : `../solutions/${section}/${id.slice(4)}`;
    await page.keyboard.insertText(readFileSync(`${folder}/solution.py`, "utf8"));
    await button(panel, "Check my answer").click();
    await panel.locator(".verdict").waitFor({ timeout: 90_000 });
    const verdict = await panel.locator(".verdict").innerText();
    expect(verdict.startsWith("Correct"), verdict);
  });
}

await test("a missed question appears in Review and leaves when it is answered", async () => {
  await page.goto(`${site}/learn/s01-l02/#quiz`);
  const quiz = page.locator(".quiz");
  expect((await quiz.locator("small").count()) === 0, "explanations are visible before answering");
  await quiz.locator("fieldset").first().locator("label").first().click();
  await quiz.locator("label.wrong").waitFor();
  await page.goto(`${site}/review/`);
  await page.getByLabel("The room temperature").click();
  await button(page, "Finish").click();
  await page.getByText("Nothing to review today").waitFor();
  // Two days later it is back. A separate visitor, because the clock stays changed.
  const later = await browser.newContext({ storageState: await context.storageState() });
  const other = await later.newPage();
  await other.clock.setFixedTime(Date.now() + 2 * 86_400_000);
  await other.goto(`${site}/review/`);
  await other.getByLabel("The room temperature").waitFor();
  await later.close();
});

await test("progress can be saved, deleted and restored", async () => {
  await page.goto(`${site}/learn/s01-l03/`);
  await page.getByRole("tab", { name: "Read" }).click();
  await page.getByLabel("Your notes").fill("Python glues other tools together.");
  await page.goto(`${site}/progress/`);
  await page.getByText("Python glues other tools together.").waitFor();
  const [saved] = await Promise.all([page.waitForEvent("download"), button(page, "Save a copy").click()]);
  const file = await saved.path();
  page.once("dialog", (dialog) => dialog.accept());
  await button(page, "Delete everything").click();
  await page.getByText("Everything has been deleted").waitFor();
  expect(!(await page.getByText("Python glues").count()), "the note is still there");
  await page.locator("input[type=file]").setInputFiles(file);
  await page.getByText("Python glues other tools together.").waitFor();
  await page.locator("input[type=file]").setInputFiles({ name: "x.json", mimeType: "application/json", buffer: Buffer.from("[1]") });
  await page.getByText("not a saved copy").waitFor();
});

await test("the course files hold what the lessons mention", async () => {
  const { unzipSync } = await import("fflate");
  const answer = await page.request.get(`${site}/downloads/course-files.zip`);
  const names = Object.keys(unzipSync(new Uint8Array(await answer.body())));
  for (const wanted of ["exercises/S02/S02-L05-the-terminal-five-commands-you-need/hunt/harbor/clue.py", "source-code/S02/", "solutions/S02/assessment-setup/README.md"]) {
    expect(names.some((x) => x.startsWith(`course-files/${wanted}`)), `no ${wanted}`);
  }
  expect(!names.some((x) => /checks\.yaml|test_/.test(x)), "internal files are included");
});

await test("a finished quiz is remembered after a reload", async () => {
  await page.goto(`${site}/learn/s01-l03/#quiz`);
  const sets = page.locator(".quiz fieldset");
  for (const [question, option] of [0, 1, 2].entries()) {
    await sets.nth(question).locator("label").nth(option).click();
  }
  await page.getByText("You got 3 of 3 right").waitFor();
  await page.goto(`${site}/course/`);
  await page.getByText("1 of 5 lessons done").waitFor();
});

await test("search finds a lesson", async () => {
  await page.keyboard.press("ControlOrMeta+k");
  await page.getByLabel("Search the lessons").last().fill("traceback");
  await page.keyboard.press("Enter");
  await page.waitForURL(/\/learn\//);
});

await test("a lesson opens with its video, which plays with captions", async () => {
  await page.goto(`${site}/learn/s01-l02/`);
  const poster = page.locator(".play");
  if (await poster.count()) {
    await poster.click();
    const frame = page.frameLocator(".watch iframe");
    await frame.locator("video").waitFor({ state: "attached", timeout: 30_000 });
    return;
  }
  const video = page.locator("video");
  await video.evaluate((v) => ((v.muted = true), v.play()));
  await page.waitForFunction(() => document.querySelector("video").currentTime > 0.5);
  await video.evaluate((v) => void (v.currentTime = 60));
  await page.waitForFunction(() => document.querySelector("video").currentTime > 60.2);
  const cues = await video.evaluate((v) => {
    v.textTracks[0].mode = "showing";
    return new Promise((done) => setTimeout(() => done(v.textTracks[0].cues?.length ?? 0), 800));
  });
  expect(cues > 10, "the captions did not load");
});

await test("a line of the transcript starts the film there", async () => {
  await page.goto(`${site}/learn/s01-l02/`);
  const line = page.locator(".transcript li").nth(6).getByRole("button");
  await line.click();
  expect((await line.getAttribute("aria-current")) === "true", "the line is not marked");
  const address = await page.locator(".watch iframe").getAttribute("src");
  expect(/[?&]start=[1-9]/.test(address), `the film starts at the beginning: ${address}`);
});

await test("an exercise without code keeps its answer and can be marked as done", async () => {
  await page.goto(`${site}/learn/s01-l02/#practice`);
  await page.getByLabel("Your answer").fill("1. Fill the kettle.");
  await button(page, "I have done this exercise").click();
  await page.reload();
  await page.getByText("You marked this as done").waitFor();
  expect((await page.getByLabel("Your answer").inputValue()) === "1. Fill the kettle.", "the answer is gone");
});

await test("the quiz panel follows the answers", async () => {
  await page.goto(`${site}/learn/s01-l04/#quiz`);
  await page.locator(".quiz fieldset").first().locator("label").first().click();
  await page.getByRole("heading", { name: /^1 of \d+ answered$/ }).waitFor();
  await page.getByRole("button", { name: /^Question 1, (not )?correct$/ }).waitFor();
});

await test("the sidebar shows only the current lesson until a section is pressed", async () => {
  await page.goto(`${site}/learn/s01-l04/`);
  const rows = page.locator(".outline li");
  expect((await rows.count()) === 1, `${await rows.count()} lessons are listed`);
  const section = page.locator(".outline h2 button").nth(1);
  await section.click();
  expect((await rows.count()) > 5, "the section did not open");
  await section.click();
  expect((await rows.count()) === 1, "the section did not close");
});

await test("a review question has room to be read", async () => {
  await page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem("python-bootcamp") ?? "{}");
    localStorage.setItem("python-bootcamp", JSON.stringify({ ...saved, review: { "S01-L02:1": { box: 0, due: 1 } } }));
  });
  await page.goto(`${site}/review/`);
  const box = await page.locator(".question").first().boundingBox();
  expect(box.width > 300, `the question is ${box.width}px wide`);
});

await test("a lesson fills a very large window", async () => {
  const size = page.viewportSize();
  await page.setViewportSize({ width: 2880, height: 1620 });
  await page.goto(`${site}/learn/s01-l01/`);
  const right = await page.locator(".watch").evaluate((x) => x.getBoundingClientRect().right);
  const foot = await page.locator("footer").evaluate((x) => x.getBoundingClientRect().bottom);
  await page.setViewportSize(size);
  expect(right > 2600, `the lesson ends at ${right}px`);
  expect(foot >= 1619, `the page ends at ${foot}px`);
});

await test("every page except Home has a way back", async () => {
  for (const path of ["course/", "playground/", "review/", "progress/", "cheat-sheets/s02/", "learn/s02-l04/", "learn/s02-quiz/", "no-such-page/"]) {
    await page.goto(`${site}/${path}`);
    expect(await page.locator("main .back").isVisible(), `${path} has no way back`);
  }
  await page.goto(`${site}/learn/s02-l04/`);
  await page.getByLabel("Next lesson").click();
  await page.waitForURL(/s02-l05/);
  await page.getByLabel("Previous lesson").click();
  await page.waitForURL(/s02-l04/);
  await page.locator("main .back").click();
  await page.waitForURL(/course\/#s02$/);
});

await test("slides move with the buttons", async () => {
  await page.goto(`${site}/learn/s03-l02/#slides`);
  await button(page, "Next slide").click();
  await page.getByText("Slide 2 of").waitFor();
  expect(!(await page.getByText("That was the last idea").isVisible()), "the ending shows too early");
  while (await button(page, "Next slide").isEnabled()) await button(page, "Next slide").click();
  await page.getByText("That was the last idea").waitFor();
});

await test("every page loads, fits a phone, and has only working links", async () => {
  const map = await (await page.request.get(`${site}/sitemap.xml`)).text();
  const paths = [...map.matchAll(/<loc>[^<]*?:\/\/[^/<]+(\/[^<]*)<\/loc>/g)].map((x) => x[1]);
  expect(paths.length > 20, "the sitemap is too short");
  await page.setViewportSize({ width: 375, height: 800 });
  const links = new Set();
  for (const path of paths) {
    await page.goto(site + path);
    const wide = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(wide <= 0, `${path} is ${wide}px too wide on a phone`);
    for (const link of await page.locator('a[href^="/"]').evaluateAll((all) => all.map((a) => a.pathname))) {
      links.add(link);
    }
  }
  for (const link of links) {
    expect((await page.request.get(site + link)).ok(), `broken link: ${link}`);
  }
});

await test("a browser that refuses the helper asks for answers first", async () => {
  const strict = await browser.newContext({ serviceWorkers: "block" });
  const other = await strict.newPage();
  await other.addInitScript(() => delete Navigator.prototype.serviceWorker);
  await other.goto(`${site}/playground/`);
  const box = other.locator(".workbench textarea");
  await box.waitFor({ timeout: 60_000 });
  await box.fill("Ana");
  await button(other.locator(".workbench"), "Run").click();
  await other.getByText("Hello, Ana!").waitFor({ timeout: 60_000 });
  await strict.close();
});

await test("no page reported an error", async () => expect(!errors.length, errors.join("\n")));

await browser.close();
server.kill();
console.log(failures ? `${failures} failed` : "Everything works");
process.exit(failures ? 1 : 0);
