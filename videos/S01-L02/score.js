// Every sound and movement is timed from the spoken lines in lines.js.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const LN = node ? require('./lines') : globalThis.LINES;
  const FPS = 30, FORMAT = U.pickFormat('16:9');
  const [W, H] = U.formatSize(FORMAT), SAFE = U.safeArea(W, H);
  const clock = MU.makeClock({ bpm: 92, offset: 0.2 });
  const { T, BEAT } = clock, DURATION = LN.duration;
  const L = Object.fromEntries(LN.lines.map((l) => [l.id, l]));
  // words with estimated times (longer words and punctuation take longer)
  for (const l of LN.lines) {
    const ws = l.text.split(' ');
    const cost = ws.map((w) => w.replace(/\W/g, '').length + 1.6 + (/[.!?]$/.test(w) ? 4.5 : /,$/.test(w) ? 2.5 : 0));
    cost[ws.length - 1] -= /[.!?]$/.test(ws.at(-1)) ? 4.5 : 0;
    const sum = cost.reduce((a, b) => a + b, 0); let t = l.t;
    l.words = ws.map((w, i) => { const d = (cost[i] / sum) * (l.end - l.t); const o = { w, t, end: t + d }; t += d; return o; });
  }
  const at = (id, word, n = 0) => { const f = L[id].words.filter((x) => x.w.toLowerCase().replace(/\W/g, '') === word); if (!f[n]) throw new Error(id + ':' + word); return f[n].t; };
  const rows = [], prog = ['C', 'Am', 'F', 'G'];
  for (let b = 0; T(b) < DURATION; b++) rows.push([b, 0, 4, prog[b % 4]]);
  const { chords, chordAt } = MU.makeChords(clock, {
    C: { notes: ['G3', 'C4', 'E4', 'B4'], bass: 'C2' }, Am: { notes: ['G3', 'C4', 'E4'], bass: 'A1' },
    F: { notes: ['A3', 'C4', 'E4'], bass: 'F1' }, G: { notes: ['G3', 'B3', 'D4'], bass: 'G1' } }, rows);
  const ev = {
    grab: at('so', 'picks'), land: L.so.end - 0.05, back: L.clear.t, lid: L.s1.end - 0.15,
    knife: at('s2', 'take'), dip: at('s2', 'jam'), out: L.s2.end + 0.1,
    spread: at('s3', 'spread'), spreadEnd: at('s3', 'put'), top: L.s3.end + 0.05,
    program: L.name.end - 0.45, machine: L.shape.t - 0.35, goIn: at('shape', 'goes'), run: at('shape', 'steps'), goOut: at('shape', 'out'),
    city: at('weather', 'city'), forecast: at('weather', 'forecast'),
    kinds: L.kinds.t - 0.3, order: L.order.t, choice: L.choice.t, repeat: L.repeat.t,
    code: L.real.t - 0.3, c1: L.c1.t, c2: L.c2.t, c3: L.c3.t, c4: L.c4.t, answer: L.c4.end - 0.85,
    silly: L.silly.t - 0.35, ask: L.askme.t, jam: L.jam.t, end: L.end.t };
  const pops = [ev.machine, ev.order, ev.choice, ev.repeat, ev.c1 + 0.5, ev.c1 + 0.75, ev.c1 + 1, ev.c2 + 0.5, ev.city, ev.forecast];
  const markers = { land: { t: ev.land, sync: 'av' }, lid: ev.lid, top: ev.top, program: ev.program, run: ev.run, out: ev.goOut, umbrella: at('choice', 'umbrella'), repeat: ev.repeat + 2, answer: ev.answer, ask: ev.ask, jam: ev.jam, end: ev.end + 2 };
  const S = { kitchen: [0, ev.machine], machine: [ev.machine, ev.kinds], kinds: [ev.kinds, ev.code], code: [ev.code, ev.silly], close: [ev.silly, DURATION] };
  // captions: at most 8 words, broken at punctuation
  const subtitles = [];
  for (const l of LN.lines) { let c = []; l.words.forEach((w, i) => { c.push(w); const last = i === l.words.length - 1; if (last || (/[.!?,]$/.test(w.w) && c.length >= 4) || (c.length >= 8 && l.words.length - i > 3)) { subtitles.push({ t: c[0].t, end: last ? w.end + 0.25 : w.end, text: c.map((x) => x.w).join(' '), words: c }); c = []; } }); }
  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, chords, chordAt, ev, pops, markers, subtitles, L, lines: LN.lines, at };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
