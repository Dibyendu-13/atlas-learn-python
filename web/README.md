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

A running program can pause for `input()` with the help of a service worker (`public/input-worker.js`). It needs `https://` or `localhost`. Where a browser refuses it, such as in some private windows, learners type their answers before running the program.

## Videos

A lesson shows a Watch tab when `public/videos/` holds its captions (`S01-L01.vtt`), its poster (`S01-L01.jpg`), and one of these:

- a YouTube address in `content/youtube.json`, such as `"S01-L01": "https://youtu.be/..."`. YouTube loads only after the learner presses play.
- otherwise, the file `S01-L01.mp4` in the same folder.

## How it fits together

| File | Purpose |
|---|---|
| `lib/content.ts`, `lib/markdown.ts` | Read lessons and turn code, demos and drawings into interactive parts |
| `lib/python.ts`, `public/py-worker.js`, `public/input-worker.js` | Run, stop, record and grade programs |
| `lib/progress.ts` | Progress, saved in the browser |
| `components/Stepper.tsx` | Name tags tied to objects, one step at a time |
| `components/Practice.tsx` | Editor and grading |
| `content/hero.json` | The recorded program on the home page |

## Design

- The site is Leo and Bolt's world. Colors are at the top of `app/globals.css`. Paper is where people write, and `.night` is Bolt's screen, where the computer answers.
- `components/Bolt.tsx` draws Bolt with a live face. The other pictures of Leo and Bolt come from the video drawings: `node scripts/art.mjs` draws them again into `public/art`.
- The theme follows the device until somebody presses the light and dark button.
- `npm run assets` makes the small lesson pictures in `public/thumbs` from the video posters. A lesson without a video shows its first lines of code.
- `npm test` runs unit and browser tests. `npm run audit:pages` checks 13 page types at six widths, and `npm run audit:speed` runs Lighthouse. See `../TESTING_STRATEGY.md`.
