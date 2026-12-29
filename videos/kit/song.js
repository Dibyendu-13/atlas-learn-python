// Shared by every film: soft music, the voices, and the sounds listed in plan.js as [time, name, volume].
const path = require('path'), { SR, Bus, reverb } = require('./engine/audio/dsp'), I = require('./engine/audio/instruments'), MIX = require('./engine/audio/mix'), G0 = require('./engine/audio/genres');
const sc = require('./score'), { DURATION, clock, chordAt } = sc, N = Math.ceil(DURATION * SR), bus = () => new Bus(N);
const drums = bus(), bass = bus(), pad = bus(), keys = bus(), fx = bus(), voice = bus(), verb = bus();
(G0.play ? G0 : G0.Genre).play('lofi', { clock, from: 0, to: Math.floor(DURATION / clock.BAR), chordAt, buses: { drums, bass, pad, keys } });
for (const l of sc.lines) MIX.loadAudio(path.join(__dirname, 'voice', l.id + '.wav'), { at: l.t }).mixInto(voice, l.who === 'B' ? 0.8 : 1);
const put = (x, t, g, wet = 0) => { fx.addMono(x, t, g); if (wet) verb.addMono(x, t, wet); };
const NAMES = {
  pop: (t, g, i) => put(I.pop(0.85 + (i % 4) * 0.12), t, 0.4 * g), whoosh: (t, g) => put(I.noiseSweep(0.4, 500, 1600, { q: 2 }), t, 0.18 * g), thud: (t, g) => put(I.thud(85, 0.1), t, g),
  boing: (t, g) => put(I.boing(), t, 0.35 * g), tick: (t, g, i) => put(I.woodTick(0.8 + (i % 2) * 0.3), t, 0.25 * g), paper: (t, g) => put(I.paperFwip(0.8), t, 0.4 * g), ding: (t, g) => put(I.musicBox(84), t, 0.35 * g, 0.2),
  win: (t, g) => [72, 76, 79, 84].forEach((n, k) => put(I.marimba(n), t + k * 0.09, 0.4 * g, 0.2)), sad: (t, g) => [67, 64, 60].forEach((n, k) => put(I.marimba(n), t + k * 0.2, 0.4 * g, 0.15)),
  bell: (t, g) => put(I.bell(1300, 0.5, 2, 3), t, 0.2 * g), type: (t, g) => { for (let i = 0; i < 7; i++) put(I.tvClick(), t + i * 0.07, 0.12 * g); }, scribble: (t, g) => put(I.scribble(0.4, 1), t, 0.3 * g), crash: (t, g) => { put(I.thwack(), t, 0.6 * g); put(I.thud(70, 0.2), t, g); },
  note: (t, g, i, n) => put(I.marimba(n || 72), t, 0.55 * g, 0.2), click: (t, g) => put(I.tvClick(), t, 0.7 * g), horn: (t, g) => [57, 61].forEach((n) => { const b = I.brassNote(n, 0.3); fx.addStereo(b.L, b.R, t, 0.25 * g); }) };
sc.sfx.forEach(([t, name, g = 1, n], i) => { if (!NAMES[name]) throw new Error('no sound ' + name); if (t >= 0 && t < DURATION) NAMES[name](t, g, i, n); });
MIX.duck([drums, bass, pad, keys], voice, { depth: 0.6 });
const mix = MIX.mixdown({ drums, bass, pad, keys, fx, voice, verb: reverb(verb, { room: 0.7 }) }, { drums: 0.13, bass: 0.22, pad: 0.7, keys: 0.32, fx: 0.42, voice: 2.1, verb: 0.5 }, {});
MIX.highpass(mix, 30); MIX.fadeOut(mix, DURATION - 1.4, DURATION); MIX.master(mix, 0.8, undefined, { lufs: -15 }); MIX.writeWav(path.join(__dirname, 'out', 'music.wav'), mix);
