(function () { const P = { title: 'Your first Python', bpm: 100, make(L, at) {
  const ev = { ask: at('a', 'nobody'), ar: at('d', 'arrows'), type: at('e', 'print'), enter: at('e', 'enter'), show: L.f.t, r1: at('h', 'reads'), r2: at('h', 'runs'), r3: at('h', 'shows'), r4: at('h', 'waits'), seven: at('k', 'seven'), words: at('l', 'shows'), lunch: L.o.t };
  return { ev, cuts: [['st', 0], ['web', L.c.t - 0.3], ['board', L.f.t - 0.35], ['loop', L.h.t - 0.3], ['quiz', L.i.t - 0.3], ['end', L.p.t - 0.3]],
    sfx: [[ev.ask, 'sad'], [L.b.t, 'boing'], [L.c.t, 'pop'], [ev.ar, 'ding'], [ev.type, 'type'], [ev.type + 0.8, 'type'], [ev.enter, 'click', 3], [L.f.t, 'win'], [L.g.t, 'pop'], ...['r1', 'r2', 'r3', 'r4'].map((k) => [ev[k], 'pop']), [L.i.t + 0.5, 'type'], [L.i.t + 1.4, 'type'], [ev.seven, 'ding'], [ev.words, 'ding'], [L.m.t, 'paper'], [L.p.t + 0.6, 'win'], [ev.lunch, 'boing']] }; } };
  if (typeof module === 'object') module.exports = P; else globalThis.PLAN = P; })();
