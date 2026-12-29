# The course website

An interactive React site (Next.js, exported as plain files). Python runs in the learner's browser through [Pyodide](https://pyodide.org/), in a separate thread. There is no server, database or account.

Lessons are read from the folders beside `web/` while the site is built. A lesson appears when `curriculum/data/status.yaml` says it is `complete`.

## Run it

You need Node.js 22.18 or newer.

```bash
npm install
npm run dev       # work on the site at http://localhost:3000
npm run build     # create the finished site in out/
npm run preview   # open the finished site at http://localhost:4173
npm test          # use the finished site in Chrome, as a learner would
```

If Chrome is not found, set `CHROME` to its path. Opening `out/index.html` directly does not work; use `npm run preview`.

## Deploy to Netlify

**From Git (recommended).** Push the whole repository, not only `web/`, then import it in Netlify. `netlify.toml` in the repository root supplies every setting. Each push then rebuilds the site.

**By hand.** Run `npm run build` and drag the `out` folder onto Netlify's manual deploy page. For correct addresses in the sitemap, build with the site's address: `URL=https://your-site.netlify.app npm run build`.

`public/_headers` must be published with the site. Its two `Cross-Origin` lines let a running program pause for `input()`. Without them the site still works, but learners type their answers before running the program. Those lines also block most embedded content from other sites, such as videos, unless the other site allows it.

## How it fits together

| File | Purpose |
|---|---|
| `lib/content.ts`, `lib/markdown.ts` | Read lessons and turn code, demos and drawings into interactive parts |
| `lib/python.ts`, `public/py-worker.js` | Run, stop, record and grade programs |
| `lib/progress.ts` | Progress, saved in the browser |
| `components/Stepper.tsx` | Name tags tied to objects, one step at a time |
| `components/Practice.tsx` | Editor and grading |
| `content/hero.json` | The recorded program on the home page |
