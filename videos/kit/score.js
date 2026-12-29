// Shared by every film. Word times come from the voice; plan.js names this film's moments.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U, MU = node ? require('./engine/music') : globalThis.MUSIC;
  const LN = node ? require('./lines') : globalThis.LINES, plan = node ? require('./plan') : globalThis.PLAN;
  const FPS = 30, FORMAT = U.pickFormat('16:9'), [W, H] = U.formatSize(FORMAT), SAFE = U.safeArea(W, H);
  const clock = MU.makeClock({ bpm: plan.bpm || 92, offset: 0.2 }), { T, BEAT } = clock, DURATION = LN.duration;
  const L = Object.fromEntries(LN.lines.map((l) => [l.id, l]));
  for (const l of LN.lines) {
    const ws = l.text.split(' '), cost = ws.map((w) => w.replace(/\W/g, '').length + 1.6 + (/[.!?]$/.test(w) ? 4.5 : /,$/.test(w) ? 2.5 : 0));
    if (/[.!?]$/.test(ws.at(-1))) cost[ws.length - 1] -= 4.5;
    const sum = cost.reduce((a, b) => a + b, 0); let t = l.t;
    l.words = ws.map((w, i) => { const d = (cost[i] / sum) * (l.end - l.t), o = { w, t, end: t + d }; t += d; return o; });
  }
  const at = (id, word, n = 0) => { const f = L[id].words.filter((x) => x.w.toLowerCase().replace(/\W/g, '') === word); if (!f[n]) throw new Error(`${id} has no word ${word}`); return f[n].t; };
  const { ev, sfx = [], cuts, markers } = plan.make(L, at);
  const rows = [], prog = ['C', 'Am', 'F', 'G']; for (let b = 0; T(b) < DURATION; b++) rows.push([b, 0, 4, prog[b % 4]]);
  const { chords, chordAt } = MU.makeChords(clock, { C: { notes: ['G3', 'C4', 'E4', 'B4'], bass: 'C2' }, Am: { notes: ['G3', 'C4', 'E4'], bass: 'A1' }, F: { notes: ['A3', 'C4', 'E4'], bass: 'F1' }, G: { notes: ['G3', 'B3', 'D4'], bass: 'G1' } }, rows);
  const subtitles = [];
  for (const l of LN.lines) { let c = []; l.words.forEach((w, i) => { c.push(w); const last = i === l.words.length - 1; if (last || (/[.!?,]$/.test(w.w) && c.length >= 4) || (c.length >= 8 && l.words.length - i > 3)) { subtitles.push({ t: c[0].t, end: last ? w.end + 0.25 : w.end, text: c.map((x) => x.w).join(' '), words: c }); c = []; } }); }
  const S = {}; cuts.forEach(([name, t], i) => { S[name] = [t, cuts[i + 1] ? cuts[i + 1][1] : DURATION]; });
  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, cuts, chords, chordAt, ev, sfx, markers: markers || ev, subtitles, L, lines: LN.lines, at, title: plan.title };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
