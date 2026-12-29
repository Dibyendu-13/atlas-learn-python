# Explainer videos

One short animated story per topic, with voices, music and captions. Everything is made in code, so any line, scene or color can be changed and rendered again.

## Make or change a video

1. Edit `S01-L01/script.json`: the spoken lines, who says them (N narrator, L Leo, B Bolt), and the pause after each.
2. Edit `plan.js` (when things happen, and the sounds) and `film.js` (the pictures). Moments are named by spoken words, so they stay in time when a line changes.
3. Run `videos/make.sh S01-L01`. The finished video, captions and poster go to `web/public/videos/`, and the lesson shows a Watch tab.
4. Look at the result: in a working copy of the film, `node engine/render.js sheet 0 60 24 4` draws a page of frames. `voice/check.mjs` listens to every line and reports words that are hard to understand.

`kit/` holds what every video shares: the characters (`cast.js`), things they use (`props.js`), windows, terminals and furniture (`tools.js`), backgrounds and code panels (`stage.js`), timing, music and the renderer. `S01-L02` is the first video, made before the kit, and carries its own versions of some of these files.

## Style

- One idea per video, 60 to 95 seconds, told as a small story that goes wrong first.
- A person who has never used a computer language must be able to follow it. Everyday words; a new term only after its picture.
- Show, then name. Every sentence changes something on screen.
- End with one sentence worth remembering, and a small joke.
- Nothing important below y = 960, where the captions are. Never cover a face.
- Spell a command letter by letter in the script (`C D`, `P Y`). Captions then show it as it is typed (`cd`, `py`).
