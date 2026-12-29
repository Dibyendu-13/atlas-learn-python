(function () {
  const { U, G, Kit: K, SCORE: S } = globalThis, { lerp, ease } = U, { ev, L, at } = S, SYS = '#B3553F', MINE = '#23804D';
  const bakery = (ctx) => K.room(ctx, '#FBE3B5', null);
  const hammer = (ctx, x, y, r) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r); G.rrect(ctx, -15, -190, 30, 220, 9, { fill: '#C98452', lw: 7, seed: 1 }); G.rrect(ctx, -85, -245, 170, 76, 14, { fill: '#7E93A8', lw: 8, seed: 2 }); ctx.restore(); };
  const belt = (ctx, t, x0) => { G.rrect(ctx, x0, 850, 2000 - x0, 44, 14, { fill: '#7E93A8', lw: 7, seed: 3 }); for (let i = 0; i < 7; i++) { const x = x0 + ((i * 170 + t * 90) % 1190); K.bread(ctx, x + 60, 852, 0.95); } };
  const cake = (ctx, x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); G.rrect(ctx, -110, -90, 220, 90, 16, { fill: '#8A4B33', lw: 7, seed: 5 }); G.rrect(ctx, -116, -120, 232, 48, 20, { fill: '#F7B7CB', lw: 7, seed: 6 }); G.ellipse(ctx, 0, -136, 20, 20, { fill: '#D8315B', lw: 6, seed: 7 }); ctx.restore(); };
  const steam = (ctx, x, y, t) => { for (let i = 0; i < 3; i++) { const p = []; for (let k = 0; k < 7; k++) p.push([x - 60 + i * 60 + Math.sin(k + t * 4 + i) * 12, y - k * 16]); G.line(ctx, p, { color: '#9A97A5', lw: 7, seed: 8 + i }); } };
  function bake(ctx, t) {
    bakery(ctx); const b = t > ev.idea - 0.1, st = t > ev.stop; belt(ctx, t, 1330); K.oven(ctx, 1080, 900, 'Town', SYS, t, { s: 0.95 }); K.leo(ctx, { x: 420, y: 1000, s: 1.4, look: 1, eyes: st ? 'wide' : 'happy', brows: st ? 'up' : b ? 'determined' : 'neutral', mouth: K.mouth(t, 'L', st ? 'o' : 'grin'), ...(b ? { handR: [150, -330] } : {}) }); if (b) hammer(ctx, 630, 538, st ? 0.1 : 0.2 + 0.3 * Math.sin(t * 9)); else K.sign(ctx, t, at('a', 'recipe') - 0.2, 420, 250, 'new recipe!', { size: 76, color: MINE });
    K.sign(ctx, t, ev.stop, 1520, 250, 'STOP!', { size: 140, color: '#B3263F' });
  }
  function sys(ctx, t) {
    K.paper(ctx, '#CDE9E2'); K.head(ctx, t, L.d.t, 'Linux has its own Python'); K.at(ctx, 560, 900, K.pop(t, ev.sys - 0.2), () => K.oven(ctx, 0, 0, 'python3', SYS, t, { s: 0.98 }));
    ['your desktop', 'updates', 'other tools'].forEach((n, i) => { const q = ev.other + i * 0.25; K.arrow(ctx, [820, 620], [1010, 360 + i * 190], K.u(t, q, 0.3)); K.sign(ctx, t, q + 0.1, 1330, 360 + i * 190, n, { size: 78, w: 560 }); });
    if (t > ev.never) { K.at(ctx, 560, 560, K.pop(t, ev.never), () => { ctx.save(); ctx.rotate(-0.12); G.rrect(ctx, -330, -75, 660, 150, 16, { fill: '#D8315B', lw: 9, seed: 12 }); G.text(ctx, "Don't touch!", 0, 34, { size: 112, align: 'center', color: '#fff' }); ctx.restore(); }); }
  }
  function look(ctx, t) {
    K.paper(ctx, '#FCE9B8'); K.step(ctx, t, L.e.t, 1, 'Look at what you have'); const y = t > ev.yes; K.term(ctx, t, L.e.t + 0.4, 130, 230, 1200, 420, [['$ python3 --version', ev.ask], [y ? 'Python 3.14.3' : '', y ? 0 : ev.ask + 1.3, 'out']], { size: 78, gap: 1.9 });
    K.sign(ctx, t, ev.yes, 720, 780, '3.14 or newer? Done!', { size: 100, color: MINE }); K.tick(ctx, 930, 505, K.u(t, ev.yes + 0.3, 0.3), 1.7); K.leo(ctx, { x: 1620, y: 1040, s: 1.35, look: -1, eyes: y ? 'happy' : 'normal', mouth: y ? 'grin' : 'smile', gesture: y ? 'cheer' : 'think' }); if (t > at('f', 'done')) G.confetti(ctx, t, at('f', 'done'), { n: 60, seed: 4, spawn: 0.4 });
  }
  function oven(ctx, t) {
    bakery(ctx); K.oven(ctx, 640, 900, 'old', SYS, t, { s: 0.98 }); const d = K.u(t, ev.put, 0.6), y = lerp(-100, 900, ease.outBounce(d)); if (d > 0) K.oven(ctx, 1240, y, 'new', MINE, t, { s: 0.98 }); K.sign(ctx, t, ev.no, 960, 130, 'Older? Add a second one', { size: 92 }); K.robot(ctx, { x: 1690, y: 850, s: 0.85, t, eyes: 'happy', look: -0.7, handL: [1530, d > 0.9 ? 740 : 420] });
  }
  function ways(ctx, t) {
    K.paper(ctx, '#F3D9E4'); K.step(ctx, t, L.h.t, 2, 'Get a second Python'); [[ev.w1, 520, 'A', "Your system's package", 'sudo dnf install', 'python3.15', '#1E6FB0'], [ev.w2, 1400, 'B', 'The uv tool', 'uv python install', '3.15', '#6C5BB0']].forEach(([q, x, n, h, c1, c2, col], i) => K.at(ctx, x, 500, K.pop(t, q), () => { G.rrect(ctx, -400, -250, 800, 520, 34, { fill: '#FFFCF3', stroke: col, lw: 11, seed: 20 + i }); G.text(ctx, n, 0, -140, { size: 104, align: 'center', color: col }); G.text(ctx, h, 0, -30, { size: 82, align: 'center' }); G.rrect(ctx, -360, 20, 720, 210, 20, { fill: '#17263C', lw: 7, seed: 22 + i }); K.mono(ctx, c1, -330, 105, 62, '#F4F7FB'); K.mono(ctx, c2, -330, 190, 62, '#5FD38D'); })); K.sign(ctx, t, ev.one, 960, 850, 'Choose just one', { size: 92, color: '#B3263F' });
  }
  function check(ctx, t) {
    K.paper(ctx, '#CDE9E2'); K.step(ctx, t, L.i.t, 3, t < L.j.t ? 'It has its own name' : 'Check them both'); if (t < L.j.t - 0.2) { K.at(ctx, 480, 860, 0.85, () => K.oven(ctx, 0, 0, 'python3', SYS, t)); K.at(ctx, 1420, 860, 0.85 * K.pop(t, L.i.t + 0.2), () => K.oven(ctx, 0, 0, t > ev.name ? 'python3.15' : 'new', MINE, t)); K.sign(ctx, t, ev.name, 960, 500, 'python3.15', { size: 88, color: MINE }); }
    else { K.term(ctx, t, L.j.t - 0.1, 130, 230, 1240, 610, [['$ python3.15 --version', ev.c1], ['Python 3.15.2', at('j', 'says') + 0.2, 'out'], ['$ python3 --version', ev.n2 - 0.3], ['Python 3.12.3', at('j', 'gives'), 'out']], { size: 78, gap: 1.6 }); K.tick(ctx, 1030, 500, K.u(t, at('j', 'says') + 0.4, 0.3), 1.6); K.tick(ctx, 1030, 752, K.u(t, ev.perfect, 0.3), 1.6); K.robot(ctx, { x: 1640, y: 840, s: 0.95, t, eyes: t > ev.perfect ? 'happy' : 'normal', look: -0.7, handL: [1480, t > ev.perfect ? 520 : 760], handR: [1800, t > ev.perfect ? 520 : 760] }); }
  }
  function end(ctx, t) {
    bakery(ctx); const c = t > ev.cake - 0.2; K.oven(ctx, 760, 890, 'Town', SYS, t, { s: 0.85 }); K.oven(ctx, 1190, 890, 'Leo', MINE, t, { s: 0.85 }); const x = 1640; K.robot(ctx, { x, y: 850, s: 1, t, eyes: 'happy', talk: K.say(t, 'B'), look: -0.6, handL: c ? [1500, 716] : [1460, 780], handR: [1820, 780] }); if (c) { G.rrect(ctx, 1345, 700, 270, 24, 8, { fill: '#9FB2C6', lw: 6, seed: 30 }); cake(ctx, 1480, 702, 1); steam(ctx, 1480, 545, t); }
    K.leo(ctx, { x: 330, y: 1000, s: 1.35, look: 1, eyes: c ? 'wide' : 'happy', mouth: K.mouth(t, 'L', 'grin'), gesture: t > L.m.t ? 'cheer' : undefined }); K.sign(ctx, t, ev.two, 960, 130, 'Two ovens, side by side', { size: 100, color: MINE });
  }
  K.film([bake, sys, look, oven, ways, check, end]);
})();
