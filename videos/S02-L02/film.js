(function () {
  const { U, G, Kit: K, SCORE: S } = globalThis, { lerp, ease } = U, { ev, L, at } = S;
  const CO = ['#E8663D', '#5FD38D', '#6C5BB0', '#FFD343', '#D8315B', '#5AA9E6'];
  const shelves = (ctx) => { K.paper(ctx, '#EBCFA5'); for (let r = 0; r < 2; r++) { for (let i = 0; i < 19; i++) { const h = 150 + 40 * U.hash(r, i, 4); G.rrect(ctx, 30 + i * 100, 215 + r * 260 - h, 74, h, 8, { fill: CO[(i * 5 + r) % 6], lw: 5, seed: 1 + i + r * 20 }); } G.rrect(ctx, -30, 215 + r * 260, 1980, 34, 6, { fill: '#A66B3F', lw: 7, seed: 50 + r }); } G.poly(ctx, [[-40, 870], [1960, 870], [1960, 1120], [-40, 1120]], { fill: '#C98F5F', lw: 7, seed: 53 }); };
  const desk = (ctx) => { G.rrect(ctx, 1000, 730, 800, 260, 16, { fill: '#8A4B33', lw: 9, seed: 55, hatch: { color: 'rgba(50,15,5,0.22)', gap: 13 } }); G.rrect(ctx, 970, 700, 860, 50, 12, { fill: '#C98452', lw: 8, seed: 56 }); };
  const V = [['3.13', '#D8315B'], ['3.14', '#5FD38D'], ['3.15', '#5AA9E6']];
  function lib(ctx, t) {
    shelves(ctx); const all = t > L.b.t - 0.1; V.concat([['2.7', '#9FB2C6']]).forEach(([v, c], i) => { if (all) K.book(ctx, 620, 800 - i * 118 + 10 * Math.sin(t * 9 + i), v, c, { s: 0.95, rot: 1.57 + 0.06 * Math.sin(t * 7 + i * 2) }); else K.at(ctx, 840 + i * 270, 860, K.pop(t, 1.6 + i * 0.4), () => K.book(ctx, 0, 0, v, c, { s: 1.25 })); });
    K.leo(ctx, { x: 420, y: 1010, s: 1.4, look: 1, eyes: all ? 'happy' : 'wide', brows: all ? 'neutral' : 'worried', mouth: K.mouth(t, 'L', all ? 'grin' : 'wavy'), gesture: all ? undefined : 'think', ...(all ? { handL: [50, -190], handR: [190, -150] } : {}) }); K.sign(ctx, t, at('a', 'which'), 1250, 420, 'Which one?', { size: 104, color: '#B3263F', out: L.b.t - 0.2 });
  }
  function dsk(ctx, t) {
    shelves(ctx); const br = K.u(t, ev.brings, 0.6), hx = lerp(1700, 1130, br), hy = lerp(420, 640, br); K.robot(ctx, { x: 1400, y: 740, s: 1.1, t, legs: false, eyes: t > ev.brings ? 'happy' : 'normal', look: -0.4, handL: [1160, 670], handR: t > ev.ask && t < ev.brings + 0.7 ? [hx + 60, hy] : [1640, 670] }); if (t > ev.ask) K.book(ctx, hx, hy + 60, '3.15', '#5AA9E6', { s: 0.95 }); desk(ctx);
    K.at(ctx, 1400, 860, K.pop(t, ev.py), () => { G.rrect(ctx, -130, -70, 260, 140, 14, { fill: '#FFF8E4', lw: 8, seed: 60 }); K.mono(ctx, 'py', -62, 32, 104, '#1E6FB0'); }); K.leo(ctx, { x: 480, y: 1010, s: 1.4, look: 1, eyes: t > ev.brings ? 'happy' : 'normal', mouth: 'smile', gesture: t > L.d.t && t < ev.brings ? 'point' : undefined });
    K.sign(ctx, t, at('d', 'version'), 480, 300, '3.15, please!', { size: 84, out: L.e.t }); K.sign(ctx, t, at('e', 'python'), 960, 230, 'Python install manager', { size: 108 });
  }
  function get(ctx, t) {
    K.paper(ctx, '#FCE9B8'); K.step(ctx, t, L.f.t, 1, 'Get the install manager'); const d = t > ev.get, done = at('f', 'install', 1);
    K.win(ctx, K.pop(t, L.f.t + 0.3), 330, 220, 1260, 640, 'python.org/downloads', () => { G.text(ctx, 'Download for Windows', 630, 230, { size: 92, align: 'center' }); K.button(ctx, 630, 360, 900, 'Python install manager', d && t < ev.get + 0.2, '#1E6FB0', 72); if (d) { const u = K.u(t, ev.get + 0.3, 1); G.rrect(ctx, 230, 490, 800, 60, 26, { fill: '#E6E0D0', lw: 6, seed: 64 }); if (u > 0.05) G.rrect(ctx, 230, 490, 800 * u, 60, 26, { fill: '#5FD38D', lw: 6, seed: 65 }); if (t > done) G.text(ctx, 'Installed!', 630, 612, { size: 62, align: 'center', color: '#23804D' }); } });
    K.tick(ctx, 1480, 740, K.u(t, done, 0.3), 2);
  }
  function term(ctx, t) {
    K.paper(ctx, '#CDE9E2'); if (t < L.j.t) K.step(ctx, t, L.g.t, 2, 'Ask for Python'); else K.step(ctx, t, L.j.t, 3, 'Check it');
    K.term(ctx, t, L.g.t + 0.5, 90, 230, 1180, 620, [['PS> py install 3.15', t < L.h.t ? 99 : ev.cmd], ['Installing Python 3.15...', ev.got, 'out'], ['PS> py --version', ev.chk], ['Python 3.15.2', ev.ver, 'out']], { size: 72, gap: 1.75, title: 'PowerShell' });
    if (t < L.h.t) K.sign(ctx, t, at('g', 'window'), 680, 560, 'type here!', { size: 100 }); const g = t > ev.got - 0.2; K.robot(ctx, { x: 1590, y: 830, s: 1.05, t, eyes: g ? 'happy' : 'normal', talk: K.say(t, 'B'), look: -0.5, handL: [1400, g ? 560 : 740], handR: [1780, 740] }); if (g) K.book(ctx, 1385, 610, '3.15', '#5AA9E6', { s: 0.95, rot: -0.1 }); K.tick(ctx, 860, 760, K.u(t, ev.ver + 0.4, 0.3), 1.6);
  }
  function arrows(ctx, t) {
    K.paper(ctx, '#F3D9E4'); K.head(ctx, t, L.k.t, 'Look at the arrows'); const l = t > L.l.t - 0.2;
    if (!l) [['>', 'Windows is listening', ev.a1 - 0.6, 500, '#1E6FB0'], ['>>>', 'Python is listening', ev.a3 - 0.6, 1420, '#23804D']].forEach(([s, n, w, x, c], i) => { K.screen(ctx, t, w, x, 460, s, { size: 190, w: 660, h: 330, color: '#FFD343' }); K.sign(ctx, t, w + 0.4, x, 760, n, { size: 78, color: c }); });
    else { K.term(ctx, t, L.l.t - 0.1, 260, 220, 1400, 620, [['PS> py', ev.pc], t < ev.wait + 1 ? ['>>> ', ev.wait] : ['>>> print("Hello")', ev.wait + 1], ['Hello', ev.wait + 2.4, 'out']], { size: 86, gap: 1.6, title: 'PowerShell' }); if (t > ev.wait && t < ev.wait + 1.2) G.ellipse(ctx, 385, 502, 120, 62, { fill: 'rgba(0,0,0,0)', stroke: '#5FD38D', lw: 10, seed: 66 }); }
  }
  function end(ctx, t) {
    shelves(ctx); const all = t > L.n.t, sh = t > L.o.t; K.robot(ctx, { x: 1400, y: 740, s: 1.1, t, legs: false, eyes: sh ? 'wide' : 'happy', talk: K.say(t, 'B'), look: -0.5, handL: sh ? [1385, 505] : [1160, 670], handR: [1640, 670] }); desk(ctx); if (!all) V.forEach(([v, c], i) => K.at(ctx, 1130 + i * 270, 700, K.pop(t, L.m.t + 1.2 + i * 0.25), () => K.book(ctx, 0, 0, v, c, { s: 0.8 })));
    G.text(ctx, 'py', 1400, 880, { size: 110, align: 'center', color: '#FFF8E4' }); K.leo(ctx, { x: 480, y: 1010, s: 1.4, look: 1, eyes: sh ? 'wide' : 'happy', brows: sh ? 'up' : 'neutral', mouth: K.mouth(t, 'L', sh ? 'o' : 'grin'), gesture: all && !sh ? 'cheer' : undefined }); K.sign(ctx, t, at('m', 'ask'), 900, 250, 'Just ask py', { size: 120, out: L.n.t }); K.sign(ctx, t, L.o.t, 960, 250, 'Shhh!', { size: 130, color: '#B3263F' });
  }
  K.film([lib, dsk, get, term, arrows, end]);
})();
