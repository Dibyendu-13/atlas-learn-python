(function () { const P = { title: 'What happens when you press Run?', bpm: 92, make(L, at) {
  const ev = { press: at('press', 'press'), chip: at('chip', 'chip'), nums: at('chip', 'tiny'), bolt: L.helper.t, sheet: at('music', 'sheet'), look: at('first', 'looks'), miss: at('first', 'missing'), bracket: at('syntax', 'bracket'), notes: at('fine', 'short'), play: L.fine.end + 0.1, stop: at('middle', 'impossible'), r1: at('run1', 'first'), r2: at('run1', 'divide'), halt: at('run1', 'stops'), song: at('sneaky', 'plays'), wrong: at('sneaky', 'wrong'), seven: at('apple', 'seven') };
  const tune = [72, 76, 79, 76, 74, 77, 81, 77], bad = [72, 66, 79, 70, 75, 68, 78, 61];
  const s = []; for (let i = 0; i < 8; i++) if (ev.play + i * 0.24 < L.middle.t - 0.1) s.push([ev.play + i * 0.24, 'note', 1, tune[i]]);
  for (let i = 0; i < 7; i++) { const t = at('middle', 'middle') - 0.4 + i * 0.24; if (t < ev.stop) s.push([t, 'note', 0.5, tune[i]]); }
  for (let i = 0; i < 9; i++) s.push([ev.song - 0.2 + i * 0.26, 'note', 0.5, bad[i % 8]]);
  return { ev, cuts: [['press', 0], ['score', L.music.t - 0.3], ['syntax', L.syntax.t - 0.3], ['play', L.fine.t - 0.3], ['run', L.run1.t - 0.3], ['sneaky', L.sneaky.t - 0.3], ['apple', L.apple.t - 0.3], ['ask', L.ask.t - 0.3]],
    sfx: [[1.4, 'type'], [ev.press, 'click', 2], [ev.chip, 'pop'], [ev.nums, 'type'], [ev.bolt, 'boing'], [ev.sheet, 'paper'], [L.cannot.t - 0.1, 'sad'], [ev.bracket, 'pop'], [ev.notes, 'scribble'], ...s, [ev.stop, 'crash', 0.6], [ev.r1 + 0.5, 'ding'], [ev.halt, 'crash', 0.7], [ev.wrong + 0.2, 'sad'], [ev.seven, 'pop'], ...['q1', 'q2', 'q3'].map((k) => [L[k].t, 'pop']), [L.end.t + 0.9, 'win']] }; } };
  if (typeof module === 'object') module.exports = P; else globalThis.PLAN = P; })();
