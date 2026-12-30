// Draw Leo and Bolt for the website with the same code that draws the videos.
// Run by hand after a change to the characters: node scripts/art.mjs
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright-core";

const kit = "../videos/kit";
const server = createServer((request, response) => {
  const file = kit + new URL(request.url, "http://x").pathname;
  if (!existsSync(file) || file.endsWith("/")) return response.end("<!doctype html><meta charset=utf-8><canvas id=c></canvas>");
  response.setHeader("content-type", file.endsWith(".js") ? "text/javascript; charset=utf-8" : "application/octet-stream");
  response.end(readFileSync(file));
}).listen(0);
const site = `http://localhost:${server.address().port}/`;
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" });
const page = await browser.newPage();
page.on("pageerror", (error) => console.log("page:", error.message));
await page.goto(site);
const scripts = [...readFileSync(`${kit}/index.html`, "utf8").matchAll(/src="([^"]+)"/g)].map((x) => x[1]);
for (const url of scripts.filter((x) => /engine|cast|props|stage|tools/.test(x))) {
  await page.addScriptTag({ url: site + url }).catch(() => console.log("no", url));
}
const pictures = await page.evaluate(async () => {
  const { Kit: K, G, U, Studio } = globalThis;
  await Studio?.loadFont?.("Mono", "mono.woff2", 600);
  const leo = (o) => (ctx) => K.leo(ctx, { x: 960, y: 980, s: 1.5, look: 1, eyes: "happy", mouth: "grin", ...o });
  const bolt = (hands) => (ctx) => {
    K.bolt.legs(ctx, 960, 800, 1.5);
    K.bolt(ctx, { x: 960, y: 800, s: 1.5, t: 1, eyes: "normal", talk: 0, ...hands })();
    // The website draws his face, so that it can move. Leave the screen empty.
    ctx.fillStyle = "#17263C";
    ctx.beginPath();
    ctx.roundRect(960 - 98 * 1.5, 410 - 146 * 1.5, 196 * 1.5, 110 * 1.5, 36);
    ctx.fill();
  };
  const jobs = {
    "leo-wave": leo({ gesture: "wave" }),
    "leo-cheer": leo({ gesture: "cheer" }),
    "leo-think": leo({ gesture: "think", eyes: "wide", brows: "up", mouth: "smile" }),
    "leo-shrug": leo({ gesture: "shrug", eyes: "wide", brows: "worried", mouth: "wavy" }),
    "leo-point": leo({ gesture: "point" }),
    "leo-laptop": (ctx) => {
      leo({ pose: "floor", gesture: "typing", look: 0, y: 900 })(ctx);
      K.laptop(ctx, 960, 960, 0.9);
    },
    "bolt-rest": bolt({ handL: [660, 700], handR: [1260, 700] }),
    "bolt-up": bolt({ handL: [660, 330], handR: [1260, 330] }),
  };
  const out = {};
  for (const [name, draw] of Object.entries(jobs)) {
    const canvas = Object.assign(document.createElement("canvas"), { width: 1920, height: 1200 });
    const ctx = canvas.getContext("2d");
    G.t = 1; G.seed = 1;
    draw(ctx);
    const { data } = ctx.getImageData(0, 0, 1920, 1200);
    let [l, t, r, b] = [1920, 1200, 0, 0];
    for (let y = 0; y < 1200; y++) for (let x = 0; x < 1920; x++) if (data[(y * 1920 + x) * 4 + 3] > 8) {
      if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y;
    }
    const cut = Object.assign(document.createElement("canvas"), { width: r - l + 1, height: b - t + 1 });
    cut.getContext("2d").drawImage(canvas, -l, -t);
    out[name] = { url: cut.toDataURL("image/webp", 0.9), box: [l, t, r - l + 1, b - t + 1] };
  }
  return out;
});
mkdirSync("public/art", { recursive: true });
for (const [name, { url, box }] of Object.entries(pictures)) {
  const bytes = Buffer.from(url.split(",")[1], "base64");
  writeFileSync(`public/art/${name}.webp`, bytes);
  console.log(name, box.join(" "), `${Math.round(bytes.length / 1024)} KB`);
}
await browser.close();
server.close();
