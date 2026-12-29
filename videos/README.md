# Explainer videos

One short animated video per topic, with a voiceover and captions. Everything is drawn and mixed in code, so any line, scene or color can be changed and rendered again.

| Path | Holds |
|---|---|
| `S01-L02/script.json` | The spoken lines, who says them, and the pause after each |
| `S01-L02/lines.js` | Start and end time of each line, made from the voice recordings |
| `S01-L02/score.js`, `film.js`, `song.js` | Timing, pictures, and sound for this video |
| `cast.js` | Bolt the robot, Leo, and props. Shared by every video |
| `engine/` | Drawing, sound and rendering toolkit |
| `voice/speak.mjs` | Turns a script into speech with the open Kokoro voices |

Finished videos go to `web/public/videos/S01-L02.mp4`, with a `.vtt` caption file and a `.jpg` poster. A lesson shows a Watch tab as soon as its video exists there.

To render: copy the video's folder somewhere outside the repository, add `engine/` and `cast.js` to it, run `voice/speak.mjs` on it (needs `npm install kokoro-js`), then `node song.js`, `node engine/render.js video` and `node engine/render.js mux`.
