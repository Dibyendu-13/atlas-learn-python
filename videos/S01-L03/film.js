(function () {
  const { U, G, Kit: K, SCORE: S } = globalThis, { clamp, lerp, ease } = U, { ev, L, at } = S;
  const drive = (t, a, b) => (t < a ? 2700 : t < b ? lerp(2500, 1320, ease.outCubic(K.u(t, a, 0.8))) : lerp(1320, 2700, ease.inCubic(K.u(t, b, 0.6))));
  const toss = (t, t0, top) => { const u = K.u(t, t0, 0.45), v = K.u(t, t0 + 1.1, 0.4); const A = [690, 950], B = [1300, top]; const p = v > 0 ? [lerp(B[0], A[0], v), lerp(B[1], A[1], v) - 200 * v * (1 - v) * 2] : [lerp(A[0], B[0], u), lerp(A[1], B[1], u) - 330 * u * (1 - u) * 2]; return [...p, v > 0 ? -6.283 * v * 0 : 0.12 * Math.sin(t * 30) * (u >= 1 && v <= 0 ? 1 : 0)]; };
  function street(ctx, t) {
    K.park(ctx, t); const r = drive(t, ev.race, ev.bike - 0.5), b = drive(t, ev.bike, ev.van - 0.5), v = t < ev.van ? 2700 : lerp(2600, 1390, ease.outCubic(K.u(t, ev.van, 0.9)));
    const sq = (t0) => (t > t0 + 0.45 && t < t0 + 1.1 ? 0.82 : 1), roll = -t * 6; let s = [690, 950, 0];
    if (t > ev.no1 && t < ev.no1 + 1.6) s = toss(t, ev.no1, 790); if (t > ev.no2 && t < ev.no2 + 1.6) s = toss(t, ev.no2, 690);
    if (r < 2600) { ctx.save(); ctx.translate(r, 960); ctx.scale(-1.15, 1.15 * sq(ev.no1)); K.racer(ctx, 0, 0, 1, r > 1330 ? roll : 0); ctx.restore(); }
    if (b < 2600) { ctx.save(); ctx.translate(b, 960); ctx.scale(-1.1, 1.1 * sq(ev.no2)); K.bike(ctx, 0, 0, 1, 0, b > 1330 ? roll : 0); ctx.restore(); }
    const lu = K.u(t, ev.load, 0.8), shut = t > ev.load + 1; if (v < 2600) { K.van(ctx, v, 960, 1.25, v > 1400 ? roll : 0, { open: t > ev.load - 0.5 && !shut ? 1 : 0 }); }
    if (t >= ev.load && !shut) s = [lerp(690, 1240, lu), lerp(950, 840, lu) - 200 * lu * (1 - lu) * 2, 0];
    if (!(t >= ev.load && shut)) K.sofa(ctx, s[0], s[1], 1.05, s[2]);
    const happy = t > L.take.t - 0.2; K.leo(ctx, { x: 260, y: 975, s: 1.25, look: 1, eyes: happy ? 'happy' : r < 2000 && t < ev.no1 ? 'wide' : 'normal', brows: (t > ev.no1 + 0.4 && t < ev.bike) || (t > ev.no2 + 0.4 && t < ev.van) ? 'worried' : 'neutral', mouth: K.mouth(t, 'L', happy ? 'grin' : (t > ev.no1 + 0.4 && t < ev.bike) || (t > ev.no2 + 0.4 && t < ev.van) ? 'wavy' : 'smile'), gesture: happy ? 'cheer' : t > ev.no1 + 1 && t < ev.bike ? 'shrug' : undefined });
    K.sign(ctx, t, ev.race + 0.6, 1320, 220, 'very fast', { size: 84, color: '#B3263F', out: ev.bike - 0.4 }); K.sign(ctx, t, ev.bike + 0.6, 1320, 220, 'small and light', { size: 84, color: '#B87900', out: ev.van - 0.4 }); K.sign(ctx, t, at('van', 'easy'), 1320, 200, 'easy, and carries anything', { size: 84, color: '#1E6FB0' });
  }
  function lang(ctx, t) {
    K.paper(ctx, '#CDE9E2'); K.head(ctx, t, at('lang', 'no'), 'No language is best at everything'); const z = ease.inOutCubic(K.u(t, ev.py - 0.3, 0.5));
    K.at(ctx, 330, 780, 0.85 * (1 - z), () => K.racer(ctx, 0, 0)); K.at(ctx, 1610, 780, 0.9 * (1 - z), () => K.bike(ctx, 0, 0)); K.at(ctx, 960, lerp(790, 860, z), lerp(0.8, 1.5, z) * (1 + 0.06 * Math.exp(-Math.max(0, t - ev.py) * 6) * (t > ev.py)), () => K.van(ctx, 0, 0, 1, t * 2 * z, { label: t > ev.py ? 'Python' : '' }));
  }
  function read(ctx, t) {
    K.paper(ctx, '#FCE9B8'); const a = L.read.t; K.head(ctx, t, a, 'Easy to read');
    K.code(ctx, t, 110, 240, 1180, 500, a + 0.3, [['names = ["Mia", "Leo", "Bolt"]', a + 0.9], ['for name in names:', a + 1.5, { hi: [[at('guess', 'for'), at('guess', 'print')]] }], ['    print("Hello", name)', a + 2.1, { hi: [[at('guess', 'print'), ev.out + 1]] }]], { size: 56, gap: 2.0 });
    ['Hello Mia', 'Hello Leo', 'Hello Bolt'].forEach((s, i) => K.screen(ctx, t, ev.out + i * 0.3 - 0.2, 1590, 300 + i * 190, s, { size: 58, w: 470, h: 150 }));
    const arms = K.bolt(ctx, { x: 1590, y: 1110, s: 0.8, t, eyes: t > ev.out ? 'happy' : 'normal', look: -0.6 }); void arms;
  }
  const card = (ctx, t, t0, x, name, c, fn, w = 400, early = 0) => { if (early && t < t0) K.at(ctx, x, 540, K.pop(t, early), () => { G.rrect(ctx, -w / 2, -290, w, 600, 30, { fill: 'rgba(255,255,255,0.45)', stroke: '#B9AEB8', lw: 6, seed: Math.round(x) }); G.text(ctx, '?', 0, 70, { size: 220, align: 'center', color: '#C9BCC6' }); }); K.at(ctx, x, 540, K.pop(t, t0), () => { G.rrect(ctx, -w / 2, -290, w, 600, 30, { fill: '#FFFCF3', lw: 8, stroke: c, seed: Math.round(x) }); fn(); G.text(ctx, name, 0, 250, { size: 62, align: 'center', color: c }); }); };
  function jobs(ctx, t) {
    K.paper(ctx, '#F3D9E4'); K.head(ctx, t, L.jobs.t, 'It can do many jobs');
    card(ctx, t, L.j1.t, 280, 'files', '#B87900', () => { const u = (t - L.j1.t) % 1.4 / 1.4; G.poly(ctx, [[-140, -80], [-40, -80], [-15, -45], [140, -45], [140, 130], [-140, 130]], { fill: '#FFD343', lw: 7, seed: 1 }); G.rrect(ctx, -60, -220 + 190 * ease.inOutQuad(u), 120, 130 * (1 - u * 0.5), 8, { fill: '#fff', lw: 6, seed: 2, alpha: 1 - u * u }); }, 400, L.jobs.t + 0.2 + 0 * 0.12);
    card(ctx, t, L.j2.t, 733, 'websites', '#1E6FB0', () => { G.rrect(ctx, -150, -170, 300, 280, 16, { fill: '#fff', lw: 7, seed: 3 }); G.rrect(ctx, -150, -170, 300, 48, 16, { fill: '#5AA9E6', lw: 7, seed: 4 }); G.rrect(ctx, -125, -95, 110, 110, 8, { fill: '#BFE6F5', lw: 5, seed: 5 }); for (let i = 0; i < 3; i++) G.line(ctx, [[10, -80 + i * 40], [125 - i * 20, -80 + i * 40]], { color: '#9FB2C6', lw: 11, seed: 6 + i }); G.rrect(ctx, -125, 42, 130, 44, 20, { fill: '#5FD38D', lw: 5, seed: 9 }); }, 400, L.jobs.t + 0.2 + 1 * 0.12);
    card(ctx, t, L.j3.t, 1186, 'numbers', '#23804D', () => { [90, 150, 120, 230].forEach((h, i) => { const k = ease.outBack(K.u(t, L.j3.t + 0.2 + i * 0.12, 0.4), 1.5) * h; G.rrect(ctx, -140 + i * 74, 110 - k, 56, Math.max(4, k), 6, { fill: ['#5AA9E6', '#FFD343', '#E8663D', '#5FD38D'][i], lw: 6, seed: 10 + i }); }); G.line(ctx, [[-155, 112], [155, 112]], { color: K.INK, lw: 8, seed: 15 }); }, 400, L.jobs.t + 0.2 + 2 * 0.12);
    card(ctx, t, L.j4.t, 1640, 'AI', '#6C5BB0', () => { ctx.save(); ctx.beginPath(); ctx.rect(-190, -280, 380, 430); ctx.clip(); K.bolt(ctx, { x: 0, y: 330, s: 1.05, t, eyes: 'happy', talk: 0 }); ctx.restore(); for (let i = 0; i < 3; i++) G.star(ctx, -120 + i * 120, -215 + 10 * Math.sin(t * 5 + i), 22, { fill: '#FFD343', seed: 16 + i }); }, 400, L.jobs.t + 0.2 + 3 * 0.12);
  }
  function other(ctx, t) {
    K.paper(ctx, '#DCE3F5'); K.head(ctx, t, L.butnot.t, 'Some jobs need another tool');
    card(ctx, t, L.js.t, 560, 'JavaScript', '#B87900', () => { const x = 70 * Math.sin(t * 3); G.rrect(ctx, -230, -200, 460, 340, 18, { fill: '#fff', lw: 8, seed: 20 }); G.rrect(ctx, -230, -200, 460, 52, 18, { fill: '#9FB2C6', lw: 8, seed: 21 }); G.rrect(ctx, x - 100, -60, 200, 90, 42, { fill: '#E8663D', lw: 7, seed: 22 }); G.text(ctx, 'click me', x, 4, { size: 48, align: 'center', color: '#fff' }); }, 600, L.butnot.t + 0.3);
    card(ctx, t, L.c.t, 1360, 'C', '#23804D', () => { G.rrect(ctx, -90, -150, 180, 180, 14, { fill: '#3B3A45', lw: 8, seed: 23 }); for (let i = 0; i < 4; i++) for (const k of [-1, 1]) { G.line(ctx, [[k * 92, -125 + i * 43], [k * 130, -125 + i * 43]], { color: '#9FB2C6', lw: 11, seed: 24 + i }); } G.text(ctx, 'chip', 0, -44, { size: 56, align: 'center', color: '#fff' }); G.rrect(ctx, -80, 80, 150, 64, 10, { fill: '#fff', lw: 7, seed: 30 }); G.rrect(ctx, -68, 92, 26, 40, 4, { fill: '#D8315B', lw: 0, stroke: null, seed: 31 }); G.rrect(ctx, 72, 98, 14, 28, 3, { fill: '#3B3A45', lw: 4, seed: 32 }); }, 600, L.butnot.t + 0.3);
  }
  function slow(ctx, t) {
    K.park(ctx, t); const go = t > L.light.end + 0.2, d = go ? 900 * (t - L.light.end - 0.2) ** 2 : 0, bob = go ? 0 : 3 * Math.sin(t * 20);
    G.rrect(ctx, 1590, 420, 26, 460, 6, { fill: '#5B6B7D', lw: 6, seed: 40 }); G.rrect(ctx, 1530, 160, 146, 350, 26, { fill: '#3B3A45', lw: 8, seed: 41 }); [['#FF5A5A', !go], ['#FFD343', false], ['#5FD38D', go]].forEach(([c, on], i) => { if (on) { ctx.fillStyle = c + '55'; ctx.beginPath(); ctx.arc(1603, 222 + i * 112, 86, 0, 7); ctx.fill(); } G.ellipse(ctx, 1603, 222 + i * 112, 43, 43, { fill: on ? c : '#5A5964', lw: 6, seed: 42 + i }); });
    K.van(ctx, 480 + d, 900 + bob * 0.4, 0.95, d / 60, { label: 'Python' }); K.racer(ctx, 1110 + d * 1.05, 985 + bob, 1.15, d / 50);
    K.sign(ctx, t, at('slow', 'waiting'), 740, 210, go ? 'Go!' : 'Waiting...', { size: 104, color: go ? '#23804D' : '#B3263F' });
  }
  function ask(ctx, t) {
    K.park(ctx, t); const sofa = t > ev.sofa - 0.3, end = t > L.end.t; K.van(ctx, 1000, 930, 1.2, 0, { label: 'Python' });
    const y = lerp(-300, 600, ease.inQuad(K.u(t, ev.sofa - 0.3, 0.3))); const hold = [1560, 540];
    K.bolt.legs(ctx, 1640, 870, 0.9); const a = K.bolt(ctx, { x: 1640, y: 870, s: 0.9, t, eyes: end ? 'happy' : sofa ? 'wide' : 'normal', talk: K.say(t, 'B'), look: -0.5, handL: sofa ? [1500, 520] : [1470, 760], handR: sofa ? [1790, 520] : [1810, 760] }); if (sofa) K.sofa(ctx, 1640, Math.min(500, y), 0.95, 0.03 * Math.sin(t * 6)); a(); void hold;
    K.leo(ctx, { x: 330, y: 985, s: 1.3, look: 1, eyes: end ? 'happy' : 'normal', mouth: end ? 'grin' : 'smile', gesture: end ? 'cheer' : 'think' });
    const q = at('ask', 'ask', 1); K.sign(ctx, t, ev.ask + 0.2, 860, 180, 'Which one is the best?', { size: 88, color: '#6B6877', out: q - 0.1 }); if (t < q) K.cross(ctx, 860, 180, K.u(t, q - 0.6, 0.3), 2); K.sign(ctx, t, q, 800, 190, 'What do I want to build?', { size: 100, out: L.end.t }); if (end) { K.sign(ctx, t, L.end.t + 0.3, 800, 190, 'Start with Python', { size: 124 }); if (t > L.end.t + 1.8) G.confetti(ctx, t, L.end.t + 1.8, { n: 90, seed: 5, spawn: 0.8 }); }
  }
  K.film([street, lang, read, jobs, other, slow, ask]);
})();
