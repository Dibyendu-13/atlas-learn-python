(function () {
  const { U, G, Kit: K, SCORE: S } = globalThis, { clamp, lerp, ease } = U, { ev, L, at } = S;
  function tv(ctx, t) {
    K.room(ctx, '#F7E3C0', null); const h = clamp((t - 2) / 4.5);
    K.clock(ctx, 960, 230, 120, 3 * ease.inOutQuad(h), (3 * ease.inOutQuad(h)) % 1);
    G.rrect(ctx, 1240, 760, 460, 90, 10, { fill: '#A66B3F', lw: 7, seed: 1 }); G.rrect(ctx, 1220, 420, 500, 330, 20, { fill: '#3B3A45', lw: 8, seed: 2 }); ctx.save(); ctx.beginPath(); ctx.rect(1246, 446, 448, 278); ctx.clip(); ctx.fillStyle = '#A9DDF3'; ctx.fillRect(1246, 446, 448, 278); ctx.fillStyle = '#8FCB8B'; ctx.fillRect(1246, 660, 448, 70); for (let i = 0; i < 4; i++) G.ellipse(ctx, 1246 + (((i * 160 - t * 170) % 640) + 640) % 640 - 90, 650, 50, 40, { fill: '#5FA85E', lw: 4, seed: 5 + i }); K.bike(ctx, 1460, 716, 0.75, 0, t * 8); ctx.restore();
    K.sofa(ctx, 480, 960, 1.55); const know = t > L.know.t - 0.1;
    K.leo(ctx, { x: 470, y: 800, s: 1.35, pose: 'sit', look: 1, eyes: know ? 'happy' : t > 3.5 ? 'normal' : 'wide', mouth: K.mouth(t, 'L', know ? 'grin' : 'smile'), gesture: know ? 'cheer' : undefined });
    K.sign(ctx, t, at('bike', 'three'), 960, 440, '3 hours', { size: 76, color: '#B3263F' });
  }
  function fall(ctx, t) {
    K.park(ctx, t); const down = t > ev.crash, u = K.u(t, S.S.fall[0], ev.crash - S.S.fall[0]), x = lerp(-200, 900, u);
    if (!down) K.rider(ctx, x, 950, 1.15, 0.11 * Math.sin(t * 9) * (0.4 + u), t, { eyes: 'wide', brows: 'worried', mouth: 'wavy' });
    else { const k = ease.outBounce(K.u(t, ev.crash, 0.5)); K.bike(ctx, lerp(900, 1330, k), lerp(960, 800, k) - 160 * Math.sin(Math.PI * k), 0.95, 1.3 * k, t < ev.crash + 1 ? t * 7 : 0);
      K.leo(ctx, { x: 820, y: 905, s: 1.3, pose: 'floor', eyes: t < ev.crash + 1.2 ? 'closed' : 'normal', brows: 'worried', mouth: K.mouth(t, 'L', 'wavy'), look: 0.4, gesture: t > L.feel.t ? 'think' : undefined });
      if (t < ev.crash + 2.6) for (let i = 0; i < 4; i++) { const a = t * 4 + i * 1.57; G.star(ctx, 820 + Math.cos(a) * 130, 480 + Math.sin(a) * 34, 24, { fill: '#FFD343', seed: 20 + i }); } }
    K.sign(ctx, t, ev.watch, 480, 200, 'Watching', { size: 96, color: '#6B6877' }); K.sign(ctx, t, ev.doing, 1380, 200, 'Doing', { size: 110, color: '#23804D' });
    K.cross(ctx, 760, 215, K.u(t, ev.doing - 0.5, 0.3), 1.3); K.tick(ctx, 1640, 215, K.u(t, ev.doing + 0.3, 0.3), 1.6);
  }
  const ST = [['Watch', 's1', '#1E6FB0'], ['Predict', 's2', '#B87900'], ['Run', 's3', '#23804D'], ['Practice', 's4', '#B3263F'], ['Check', 's5', '#6C5BB0']];
  const icon = (ctx, i, c) => { if (i === 0) { G.ellipse(ctx, 0, 0, 78, 46, { fill: '#fff', lw: 8, seed: 30 }); G.ellipse(ctx, 0, 0, 30, 30, { fill: c, lw: 6, seed: 31 }); } if (i === 1) G.text(ctx, '?', 0, 56, { size: 190, align: 'center', color: c }); if (i === 2) G.poly(ctx, [[-44, -62], [66, 0], [-44, 62]], { fill: c, lw: 8, seed: 32 }); if (i === 3) { ctx.save(); ctx.rotate(0.7); G.rrect(ctx, -20, -84, 40, 120, 6, { fill: '#FFD343', lw: 7, seed: 33 }); G.poly(ctx, [[-20, 36], [20, 36], [0, 80]], { fill: '#F6DFB4', lw: 7, seed: 34 }); ctx.restore(); } if (i === 4) K.tick(ctx, -8, 4, 1, 1.7); };
  function steps(ctx, t) {
    K.paper(ctx, '#CDE9E2'); const z = ease.inOutCubic(K.u(t, ev.pred - 0.1, 0.6));
    K.head(ctx, t, L.five.t + 0.2, z > 0.5 ? 'Make a guess first!' : 'Five small steps');
    ST.forEach(([name, id, c], i) => { const on = t >= L[id].t && t < ev.pred - 0.1 && (i === 4 || t < L[ST[i + 1][1]].t); const x = i === 1 ? lerp(610, 960, z) : 260 + i * 350, y = i === 1 ? lerp(520, 330, z) : 520;
      if (t < L[id].t) K.at(ctx, x, y, K.pop(t, at('five', 'five') + i * 0.1), () => { G.ellipse(ctx, 0, 0, 150, 150, { fill: '#DDF0EB', stroke: '#9CC4BB', lw: 7, seed: 40 + i }); G.text(ctx, String(i + 1), 0, 48, { size: 150, align: 'center', color: '#9CC4BB' }); });
      K.at(ctx, x, y, K.pop(t, L[id].t) * (i === 1 ? lerp(1, 0.86, z) : 1 - z) * (on ? 1.08 : 1), () => { G.ellipse(ctx, 0, 0, 150, 150, { fill: '#FFFCF3', lw: on ? 12 : 8, stroke: on ? c : K.INK, seed: 40 + i }); icon(ctx, i, c); if (z < 0.5) G.text(ctx, name, 0, 245, { size: 82, align: 'center', color: c }); });
      if (i < 4 && z < 0.1 && t > L[ST[i + 1][1]].t) G.line(ctx, [[x + 165, y], [x + 186, y]], { color: K.INK, lw: 9, seed: 50 + i }); });
    if (z > 0.5) { K.code(ctx, t, 570, 500, 780, 210, ev.pred + 0.4, [['print(2 + 3 * 2)', ev.pred + 0.7]], { size: 62 }); const w = t > ev.wrong - 0.1, g = w ? '10' : '8';
      K.sign(ctx, t, w ? ev.wrong - 0.1 : at('pred', 'guess'), 380, 830, `My guess: ${g}`, { size: 78, color: '#B87900' }); K.screen(ctx, t, w ? ev.wrong + 0.3 : ev.right - 0.2, 960, 820, '8', { size: 130, w: 260 }); if (!w) K.tick(ctx, 1210, 820, K.u(t, ev.right + 0.1, 0.3), 2);
      else { K.sign(ctx, t, at('wrong', 'found'), 1500, 820, 'Learn this!', { size: 84, color: '#23804D' }); if (t > at('wrong', 'found')) for (let i = 0; i < 3; i++) G.star(ctx, 1310 + i * 190, 680 + 14 * Math.sin(t * 5 + i), 34, { fill: '#FFD343', seed: 60 + i }); } }
  }
  function plant(ctx, t) {
    K.room(ctx, '#DDEFD9', null); K.head(ctx, t, at('secret', 'little'), 'Little and often'); G.rrect(ctx, 200, 800, 1520, 50, 14, { fill: '#C98452', lw: 7, seed: 70 });
    const b = ev.bucket, dr = clamp((t - b - 0.7) / 0.9), g = clamp((t - ev.little) / 3.2); K.pot(ctx, 560, 800, 0.45, 0.95 * ease.outBack(dr, 1), 1.25); K.pot(ctx, 1330, 800, 0.35 + 0.65 * ease.inOutQuad(g), 0.02 * Math.sin(t * 3), 1.25);
    if (t > L.plant.t && t < b + 2) { const tilt = -1.9 * ease.inOutQuad(K.u(t, b - 0.1, 0.4)); if (t > b + 0.15 && t < b + 1.4) G.poly(ctx, [[500, 330], [640, 330], [650, 640], [500, 640]], { fill: '#5AA9E6', lw: 6, seed: 71 }); ctx.save(); ctx.translate(720, 300); ctx.rotate(tilt); G.poly(ctx, [[-90, -90], [90, -90], [66, 90], [-66, 90]], { fill: '#9FB2C6', lw: 8, seed: 72 }); G.ellipse(ctx, 0, -90, 90, 20, { fill: '#5AA9E6', lw: 6, seed: 73 }); ctx.restore(); }
    if (t > ev.little - 0.4 && t < ev.little + 3.4) { const n = ((t - ev.little) / 0.7) % 1; ctx.save(); ctx.translate(1580, 340); ctx.rotate(-0.35 + 0.12 * Math.sin((t - ev.little) * 9)); G.rrect(ctx, -60, -60, 140, 120, 18, { fill: '#5FD38D', lw: 7, seed: 74 }); G.poly(ctx, [[-60, 10], [-170, -60], [-160, -84], [-60, -30]], { fill: '#5FD38D', lw: 7, seed: 75 }); ctx.restore(); if (t > ev.little) for (let i = 0; i < 3; i++) G.ellipse(ctx, 1370 + i * 26, 380 + n * 230 + i * 18, 9, 14, { fill: '#5AA9E6', lw: 4, seed: 76 + i }); }
    K.sign(ctx, t, at('plant', 'once'), 560, 905, 'once a month', { size: 52, color: '#B3263F' }); K.sign(ctx, t, at('drop', 'every'), 1330, 905, 'every few days', { size: 52, color: '#23804D' });
  }
  function week(ctx, t) {
    K.paper(ctx, '#FCE9B8'); K.head(ctx, t, L.plan.t, t > L.miss.t ? 'Come back tomorrow' : 'Plan for a bad week');
    'Mon Tue Wed Thu Fri Sat Sun'.split(' ').forEach((d, i) => { const x = 255 + i * 235, k = [0, 1, 3, 5].indexOf(i), missed = i === 3 && t > ev.miss, back = i === 4 && t > ev.back;
      K.at(ctx, x, 480, K.pop(t, L.plan.t + 0.3 + i * 0.07), () => { G.rrect(ctx, -105, -160, 210, 340, 22, { fill: missed ? '#DAD6CC' : back ? '#DDF6E4' : '#FFFCF3', lw: 7, seed: 80 + i }); G.rrect(ctx, -105, -160, 210, 80, 22, { fill: missed ? '#A9A59B' : '#5AA9E6', lw: 7, seed: 90 + i }); G.text(ctx, d, 0, -104, { size: 56, align: 'center', color: '#fff' }); });
      if (k >= 0 && !missed) { K.tick(ctx, x - 5, 500, K.u(t, ev.four + k * 0.22, 0.2), 1.6); if (t > ev.four + k * 0.22) G.text(ctx, '1 hour', x, 630, { size: 46, align: 'center', color: '#3B3A45' }); }
      if (missed) K.cross(ctx, x, 510, K.u(t, ev.miss, 0.3), 1.3); if (back) { K.tick(ctx, x - 5, 500, K.u(t, ev.back + 0.2, 0.25), 1.6); G.text(ctx, '1 hour', x, 630, { size: 46, align: 'center', color: '#3B3A45' }); } });
    if (t > ev.back) { const u = K.u(t, ev.back, 0.5); G.line(ctx, [[960, 710], [960 + 118 * u, 770 - 0 * u], [960 + 235 * u, 710]], { color: '#23804D', lw: 12, seed: 99 }); }
    const a = K.bolt(ctx, { x: 960, y: 1010, s: 0.62, t, eyes: t > ev.back ? 'happy' : 'normal', handL: [850, 890], handR: [1070, 890 - (t > ev.back ? 60 : 0)] }); if (t > L.plan.t + 0.8) a();
  }
  function ride(ctx, t) {
    K.park(ctx, t); const x = lerp(-250, 1080, ease.outCubic(K.u(t, S.S.ride[0], 4.5)));
    K.bolt.legs(ctx, 1640, 850, 0.95); const w = 40 * Math.sin(t * 9), a = K.bolt(ctx, { x: 1640, y: 850, s: 0.95, t, eyes: 'happy', look: -0.8, tilt: 0.05 * Math.sin(t * 7), handL: [1480, 480 + w], handR: [1800, 480 - w] }); a();
    K.rider(ctx, x, 950 - 5 * Math.abs(Math.sin(t * 7)), 1.2, 0.015 * Math.sin(t * 5), t, { eyes: 'happy', mouth: K.mouth(t, 'L', 'grin') });
    K.sign(ctx, t, L.end.t, 760, 105, 'Small steps, again and again', { size: 84 }); if (t > L.end.t + 1.2) G.confetti(ctx, t, L.end.t + 1.2, { n: 90, seed: 3, spawn: 0.8 });
  }
  K.film([tv, fall, steps, plant, week, ride]);
})();
