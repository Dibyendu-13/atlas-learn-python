(function () {
  const { U, G, Kit: K, SCORE: S } = globalThis, { lerp, ease } = U, { ev, L, at } = S;
  const board = (ctx, x, y, str, color = '#FFD343', size = 120) => { for (const k of [-1, 1]) G.line(ctx, [[x + k * 330, y - 400], [x + k * 330, y - 110]], { color: K.INK, lw: 14, seed: 1 + k }); G.rrect(ctx, x - 430, y - 120, 860, 240, 22, { fill: '#17263C', lw: 11, seed: 3 }); ctx.font = `600 ${size}px Mono`; const w = ctx.measureText(str).width; K.mono(ctx, str, x - w / 2, y + size * 0.34, size, color); };
  const station = (ctx, t, train = 0) => { K.paper(ctx, '#BFE3F0'); G.poly(ctx, [[-40, 0], [1960, 0], [1960, 90], [-40, 90]], { fill: '#B3263F', lw: 7, seed: 5 }); if (train > 0) { const x = lerp(2100, 640, ease.outCubic(train)); G.rrect(ctx, x, 470, 1500, 400, 50, { fill: '#5FD38D', lw: 9, seed: 6, hatch: { color: 'rgba(10,80,40,0.15)', gap: 13 } }); for (let i = 0; i < 5; i++) G.rrect(ctx, x + 90 + i * 270, 540, 190, 140, 18, { fill: '#E9F6FB', lw: 7, seed: 7 + i }); } G.poly(ctx, [[-40, 860], [1960, 860], [1960, 1120], [-40, 1120]], { fill: '#C9CED6', lw: 7, seed: 12 }); G.rrect(ctx, -40, 876, 2000, 26, 4, { fill: '#FFD343', lw: 5, seed: 13 }); };
  function st(ctx, t) {
    station(ctx, t); const b = t > L.b.t; board(ctx, 1000, 330, b ? '...' : t % 0.5 < 0.25 ? '? ? ?' : '# ? !', b ? '#8FF0E0' : '#FF7B7B', 130);
    K.leo(ctx, { x: 330, y: 1000, s: 1.35, look: 1, eyes: b ? 'normal' : 'wide', brows: b ? 'neutral' : 'worried', mouth: b ? 'smile' : 'wavy', gesture: b ? undefined : 'shrug' }); const x = lerp(2200, 1560, ease.outCubic(K.u(t, L.b.t - 0.3, 0.7))); if (t > L.b.t - 0.3) K.robot(ctx, { x, y: 850, s: 1, t, eyes: 'happy', handL: [x - 170, 490 + 20 * Math.sin(t * 6)] });
  }
  function web(ctx, t) {
    K.paper(ctx, '#FCE9B8'); K.win(ctx, K.pop(t, L.c.t), 130, 150, 1250, 720, 'Your web browser', () => { G.rrect(ctx, 34, 100, 1182, 580, 16, { fill: '#17263C', lw: 7, seed: 20 }); if (t > L.d.t - 0.2) { const s = 'print("Platform 4")', n = t < ev.type ? 0 : Math.floor((t - ev.type) / 0.13), p = K.mono(ctx, '>>> ', 74, 230, 73, '#FFD343'), q = K.mono(ctx, s.slice(0, n), 74 + p, 230, 73, '#F4F7FB'); if (t % 1 < 0.55) { ctx.fillStyle = '#F4F7FB'; ctx.fillRect(82 + p + q, 172, 38, 70); } } if (t > ev.ar && t < ev.type) G.ellipse(ctx, 145, 205, 115, 72, { fill: 'rgba(0,0,0,0)', stroke: '#FFD343', lw: 10, seed: 21 }); if (t > ev.ar && t < ev.type) G.text(ctx, 'your turn!', 300, 350, { size: 90, color: '#FFD343' }); });
    K.leo(ctx, { x: 1630, y: 1040, s: 1.35, look: -1, eyes: t > ev.enter ? 'happy' : 'normal', mouth: 'smile', gesture: t > ev.ar && t < ev.type ? 'think' : undefined }); if (t > ev.type) K.at(ctx, 1330, 800, K.pop(t, ev.type) * (t > ev.enter && t < ev.enter + 0.2 ? 0.88 : 1), () => { G.rrect(ctx, -130, -62, 260, 124, 22, { fill: t > ev.enter ? '#5FD38D' : '#fff', lw: 9, seed: 22 }); G.text(ctx, 'Enter', 0, 26, { size: 80, align: 'center' }); });
  }
  function result(ctx, t) {
    station(ctx, t, K.u(t, L.g.t, 1.4)); board(ctx, 960, 330, 'Platform 4'); if (t < L.f.t + 1.4) G.rays(ctx, 960, 330, { n: 16, r0: 480, r1: 560, color: '#E8A200', lw: 10 });
    K.robot(ctx, { x: 1620, y: 850, s: 1, t, eyes: 'happy', talk: K.say(t, 'B'), handL: [1440, 480], handR: [1800, 720] }); K.leo(ctx, { x: 300, y: 1000, s: 1.35, look: 1, eyes: 'happy', mouth: 'grin', gesture: t < L.g.t + 0.5 ? 'cheer' : undefined });
    K.sign(ctx, t, at('g', 'means'), 960, 620, 'print = show it', { size: 100 });
  }
  const ST = [['Read', 'r1', '#1E6FB0'], ['Run', 'r2', '#23804D'], ['Show', 'r3', '#B87900'], ['Wait', 'r4', '#B3263F']];
  function loop(ctx, t) {
    K.paper(ctx, '#CDE9E2'); K.head(ctx, t, L.h.t, 'Four steps, every time'); const C = [[960, 290], [1360, 550], [960, 810], [560, 550]];
    C.forEach((c, i) => { const n = C[(i + 1) % 4], on = i < 3 ? ev[ST[i + 1][1]] : ev.r4 + 0.9; const f = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; K.arrow(ctx, f(c, n, 0.36), f(c, n, 0.64), K.u(t, on - 0.3, 0.3)); });
    ST.forEach(([name, k, c], i) => K.at(ctx, ...C[i], K.pop(t, ev[k]) * (t > ev[k] && (i === 3 || t < ev[ST[i + 1][1]]) ? 1.12 : 1), () => { G.rrect(ctx, -170, -76, 340, 152, 40, { fill: c, lw: 9, seed: 30 + i }); G.text(ctx, name, 0, 34, { size: 104, align: 'center', color: '#fff' }); }));
    K.robot(ctx, { x: 960, y: 670, s: 0.55, t, legs: false, eyes: 'happy', look: [0, 1, 0, -1][t > ev.r4 ? 3 : t > ev.r3 ? 2 : t > ev.r2 ? 1 : 0] });
  }
  function quiz(ctx, t) {
    K.paper(ctx, '#F3D9E4'); K.head(ctx, t, L.i.t, t < L.k.t ? 'What will each one show?' : t < L.l.t ? 'No quotes: do the math' : t < L.m.t ? 'Quotes: just the words' : 'Quotes = just show it'); const a = L.i.t;
    [['print(45 - 38)', '7', ev.seven, 270, L.k.t, L.l.t], ['print("45 - 38")', '45 - 38', ev.words, 590, L.l.t, 99]].forEach(([s, r, when, y, h0, h1], i) => { K.code(ctx, t, 110, y, 1000, 250, a + 0.3 + i * 0.5, [[s, a + 0.6 + i * 0.8, { hi: [[h0, h1]] }]], { size: 88 }); if (t < when) K.sign(ctx, t, a + 2 + i * 0.3, 1500, y + 125, '?', { size: 130, color: '#B3263F' }); else K.screen(ctx, t, when, 1500, y + 125, r, { size: i ? 96 : 140, w: 560, h: 220 }); });
  }
  function end(ctx, t) {
    station(ctx, t); const l = t > ev.lunch; board(ctx, 960, 330, l ? 'Lunch' : 'Platform 4', l ? '#5FD38D' : '#FFD343', l ? 150 : 120); K.robot(ctx, { x: 1590, y: 850, s: 1, t, eyes: l ? 'normal' : 'happy', talk: K.say(t, 'B'), look: -0.7, handL: [1420, 480] });
    const h = t > L.n.t; K.leo(ctx, { x: 330, y: 1000, s: 1.35, look: 1, eyes: l ? 'closed' : 'happy', mouth: K.mouth(t, 'L', l ? 'wavy' : 'grin'), gesture: l ? 'facepalm' : h ? 'point' : 'cheer' }); if (!h) { K.sign(ctx, t, L.p.t + 0.6, 960, 640, 'Your first line of Python!', { size: 96, color: '#23804D' }); G.confetti(ctx, t, L.p.t + 0.6, { n: 90, seed: 3, spawn: 0.6 }); }
  }
  K.film([st, web, result, loop, quiz, end]);
})();
