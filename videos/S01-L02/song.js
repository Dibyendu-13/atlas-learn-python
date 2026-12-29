const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments'), MIX = require('./engine/audio/mix'), { Genre } = { Genre: require('./engine/audio/genres') };
const sc = require('./score'); const { DURATION, clock, ev, chordAt, L } = sc;
const N = Math.ceil(DURATION * SR), bus = () => new Bus(N);
const drums = bus(), bass = bus(), pad = bus(), keys = bus(), fx = bus(), voice = bus(), verb = bus();
(Genre.play || Genre.Genre.play)('lofi', { clock, from: 0, to: Math.floor(DURATION / clock.BAR), chordAt, buses: { drums, bass, pad, keys } });
for (const l of sc.lines) MIX.loadAudio(path.join(__dirname, 'voice', l.id + '.wav'), { at: l.t }).mixInto(voice, l.who === 'B' ? 0.8 : 1);
const f = (x, t, g, p) => { if (t >= 0) fx.addMono(x, t, g, p); };
// Bolt's movements
for (const t of [ev.grab, ev.back, ev.knife, ev.spread]) f(I.noiseSweep(0.35, 500, 1400, { q: 3 }), t, 0.12);
f(I.thud(85, 0.1), ev.land, 1); f(I.boing(), ev.land + 0.03, 0.3);
f(I.pop(1.2), ev.lid, 0.6); f(I.paperFwip(1), ev.dip, 0.3); f(I.thud(140, 0.05), ev.top, 0.6);
for (let i = 0; i < 3; i++) f(I.scribble(0.4, i), ev.spread + i * 0.55, 0.25);
for (const t of [ev.lid + 0.1, ev.out, ev.top + 0.1]) { const b = I.musicBox(84); f(b, t, 0.3); verb.addMono(b, t, 0.2); }
[72, 76, 79, 84].forEach((n, i) => { for (const t0 of [ev.program, ev.answer, ev.end + 1.6]) { const b = I.marimba(n); f(b, t0 + i * 0.09, 0.4); verb.addMono(b, t0 + i * 0.09, 0.2); } });
sc.pops.forEach((t, i) => f(I.pop(0.8 + (i % 4) * 0.12), t, 0.4));
for (let t = ev.run; t < ev.goOut - 0.1; t += 0.17) f(I.woodTick(0.8 + (Math.round(t * 6) % 2) * 0.3), t, 0.25);
f(I.bell(1300, 0.5, 2, 3), ev.goOut, 0.2); f(I.boing(), ev.silly + 0.5, 0.25);
f(I.noiseSweep(2.4, 2500, 2200, { q: 0.4, pink: true, shape: (x) => Math.sin(Math.PI * x) }), sc.at('choice', 'raining') - 0.2, 0.16);
f(I.paperFwip(0.6), sc.at('choice', 'umbrella'), 0.5);
for (let i = 0; i < 6; i++) f(I.bell(2100 + (i % 2) * 180, 0.12, 1, 2.4), ev.repeat + 0.7 + i * 0.4, 0.07);
for (const id of ['c1', 'c2', 'c3', 'c4']) for (let i = 0; i < 7; i++) f(I.tvClick(), L[id].t - 0.25 + i * 0.07, 0.12);
MIX.duck([drums, bass, pad, keys], voice, { depth: 0.6 });
const mix = MIX.mixdown({ drums, bass, pad, keys, fx, voice, verb: reverb(verb, { room: 0.7 }) }, { drums: 0.13, bass: 0.22, pad: 0.7, keys: 0.32, fx: 0.42, voice: 2.1, verb: 0.5 }, { stemDir: process.env.STEMS ? path.join(__dirname, 'out') : null });
MIX.highpass(mix, 30); MIX.fadeOut(mix, DURATION - 1.4, DURATION);
MIX.master(mix, 0.8, undefined, { lufs: -15 });
MIX.writeWav(path.join(__dirname, 'out', 'music.wav'), mix);
