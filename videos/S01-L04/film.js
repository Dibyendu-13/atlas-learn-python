(function () {
  const { U, G, Kit: K, SCORE: S } = globalThis, { clamp, lerp, ease } = U, { ev, L, at } = S, TUNE = S.sfx.filter((x) => x[1] === 'note').map((x) => x[0]);
  const lastNote = (t) => t - (TUNE.filter((x) => x <= t).at(-1) ?? -9);
  const flying = (ctx, t, x, y, color) => TUNE.filter((n) => n <= t && t < n + 1.6).forEach((n, i) => { const a = t - n, k = Math.round(n * 10); K.noteMark(ctx, x + Math.sin(k) * 190 + 30 * Math.sin(a * 4 + k), y - a * 190, 0.9, color); });
  function press(ctx, t) {
    K.paper(ctx, '#CDE9E2'); const z = ease.inOutCubic(K.u(t, ev.chip - 0.4, 0.6)), h = ease.inOutCubic(K.u(t, ev.bolt - 0.2, 0.6));
    K.at(ctx, lerp(960, 480, z), lerp(520, 470, z), lerp(1, 0.72, z), () => { K.code(ctx, t, -640, -330, 1280, 480, 0.9, [['print("Hello!")', 1.4]], { size: 100 }); const d = t > ev.press && t < ev.press + 0.2 ? 0.88 : 1; K.at(ctx, 0, 270, K.pop(t, 1.8) * d, () => { G.rrect(ctx, -170, -70, 340, 140, 66, { fill: t > ev.press ? '#23804D' : '#5FD38D', lw: 9, seed: 1 }); G.poly(ctx, [[-110, -34], [-50, 0], [-110, 34]], { fill: '#fff', lw: 6, seed: 2 }); G.text(ctx, 'Run', 50, 26, { size: 90, align: 'center', color: '#fff' }); }); });
    if (t > ev.press && z < 0.1) G.rays(ctx, 960, 790, { n: 12, r0: 200, r1: 260, color: '#23804D', lw: 8 });
    K.sign(ctx, t, at('press', 'happens'), 1480, 250, '?', { size: 120, color: '#B3263F', out: ev.chip - 0.4 });
    K.at(ctx, 1500, 440, K.pop(t, ev.chip), () => { G.rrect(ctx, -170, -170, 340, 340, 24, { fill: '#3B3A45', lw: 10, seed: 3 }); for (let i = 0; i < 5; i++) for (const k of [-1, 1]) G.line(ctx, [[k * 172, -130 + i * 65], [k * 222, -130 + i * 65]], { color: '#9FB2C6', lw: 14, seed: 4 + i }); if (t < ev.nums) G.text(ctx, '?', 0, 60, { size: 190, align: 'center', color: '#FFD343' }); else for (let r = 0; r < 4; r++) { let s = ''; for (let c = 0; c < 6; c++) s += U.hash(r, c, Math.floor(t * 7)) > 0.5 ? '1' : '0'; K.mono(ctx, s, -112, -76 + r * 66, 62, '#5FD38D'); } });
    if (z > 0.9 && h < 0.5) { K.sign(ctx, t, ev.chip + 0.5, 1500, 730, 'the chip', { size: 64, color: '#3B3A45' }); }
    if (h > 0) { const y = lerp(1500, 900, ease.outBack(K.u(t, ev.bolt - 0.1, 0.6), 1.2)); const a = K.bolt(ctx, { x: 990, y, s: 0.95, t, eyes: 'happy', handL: [780, y - 190 + 14 * Math.sin(t * 6)], handR: [1200, y - 190 - 14 * Math.sin(t * 6)] }); a(); K.sign(ctx, t, at('helper', 'interpreter'), 960, 170, 'the interpreter', { size: 104 }); }
  }
  const sheet = (ctx, x, y, s, { miss = 0, cross = 0, lit = -1 } = {}) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); G.tornPaper(ctx, -230, -170, 460, 340, { fill: '#FFFCF3', seed: 21 }); for (let r = 0; r < 2; r++) { for (let i = 0; i < 4; i++) G.line(ctx, [[-195, -105 + r * 140 + i * 22], [195, -105 + r * 140 + i * 22]], { color: '#9A97A5', lw: 4, seed: 22 + i + r * 5 }); for (let i = 0; i < 5; i++) { const n = r * 5 + i; if (n === 7 && miss) { G.rrect(ctx, -160 + i * 78 - 30, 10, 62, 105, 12, { fill: 'rgba(255,90,110,0.18)', stroke: '#D8315B', lw: 6, seed: 33 }); G.text(ctx, '?', -160 + i * 78, 92, { size: 88, align: 'center', color: '#D8315B' }); continue; } K.noteMark(ctx, -160 + i * 78, -62 + r * 140 + [0, -22, 11, -11, 22][i], 0.85, n === lit ? '#E8663D' : K.INK); } } ctx.restore(); if (cross) K.cross(ctx, x, y, cross, 3); };
  const piano = (ctx, t, x, y) => { G.rrect(ctx, x - 420, y, 840, 200, 18, { fill: '#8A4B33', lw: 8, seed: 40, hatch: { color: 'rgba(50,15,5,0.25)', gap: 12 } }); G.rrect(ctx, x - 380, y - 50, 760, 62, 8, { fill: '#fff', lw: 7, seed: 41 }); for (let i = 1; i < 16; i++) G.line(ctx, [[x - 380 + i * 47.5, y - 48], [x - 380 + i * 47.5, y + 8]], { color: K.INK, lw: 3, seed: 42 }); for (let i = 1; i < 16; i++) if (![3, 7, 10, 14].includes(i)) { ctx.fillStyle = K.INK; ctx.fillRect(x - 393 + i * 47.5, y - 48, 26, 32); } for (const k of [-1, 1]) G.rrect(ctx, x + k * 380 - 20, y + 196, 40, 80, 6, { fill: '#8A4B33', lw: 7, seed: 60 + k }); };
  const player = (ctx, t, o) => { const hit = Math.exp(-lastNote(t) * 9), k = TUNE.filter((n) => n <= t).length % 2; const a = K.bolt(ctx, { x: 1000, y: 790, s: 1.05, t, handL: [860 + (k ? 0 : -60), 690 + (k ? 0 : 1) * hit * 32 - 20], handR: [1140 + (k ? 60 : 0), 690 + (k ? 1 : 0) * hit * 32 - 20], bob: -8 * hit, ...o }); piano(ctx, t, 1000, 740); a(); };
  function score(ctx, t) {
    K.room(ctx, '#F3D9E4', null); const bad = t > ev.miss, no = t > L.cannot.t - 0.1; player(ctx, t, { eyes: no ? 'wide' : 'normal', talk: K.say(t, 'B'), look: t > ev.look && !no ? -0.9 : 0, tilt: no ? 0.12 * Math.sin(t * 14) : t > ev.look ? -0.06 : 0, handL: [820, 640], handR: [1210, 650] });
    K.at(ctx, 430, 400, K.pop(t, ev.sheet), () => sheet(ctx, 0, 0, 1.45, { miss: bad, lit: t > ev.look && !bad ? Math.floor((t - ev.look) * 4) : -1 })); K.sign(ctx, t, at('music', 'program'), 430, 760, 'your program', { size: 66 }); K.sign(ctx, t, at('music', 'interpreter'), 1000, 130, 'the interpreter', { size: 66 });
    if (t > ev.look && !bad) { const n = Math.min(9, Math.floor((t - ev.look) * 4)), x = 430 + (-160 + (n % 5) * 78) * 1.45, y = 400 + (-60 + Math.floor(n / 5) * 140) * 1.45; G.line(ctx, [[x + 54, y + 54], [x + 116, y + 116]], { color: '#8A5A3B', lw: 24, seed: 65 }); G.ellipse(ctx, x, y, 78, 78, { fill: 'rgba(190,230,245,0.45)', lw: 13, seed: 66 }); }
  }
  function syntax(ctx, t) {
    K.paper(ctx, '#F9D5D3'); K.head(ctx, t, at('syntax', 'syntax'), 'Syntax error', '#B3263F'); K.code(ctx, t, 260, 260, 1000, 330, L.syntax.t, [['print("Hello"', L.syntax.t + 0.2, { bad: ev.bracket - 0.3 }]], { size: 92 });
    if (t > ev.bracket) { const p = 0.5 + 0.5 * Math.sin(t * 8); ctx.globalAlpha = 0.45 + 0.55 * p; K.mono(ctx, ')', 1052, 451, 92, '#FFD343'); ctx.globalAlpha = 1; G.ellipse(ctx, 1080, 425, 66, 82, { fill: 'rgba(0,0,0,0)', stroke: '#FFD343', lw: 10, seed: 70 }); }
    const a = K.bolt(ctx, { x: 1550, y: 860, s: 1.05, t, eyes: 'normal', tilt: 0.05 * Math.sin(t * 5), look: -0.8, handL: [1350, 700], handR: [1750, 700] }); a(); K.bolt.legs(ctx, 1550, 860, 1.05);
    K.sign(ctx, t, at('syntax', 'nothing'), 760, 750, 'Nothing runs', { size: 104, color: '#B3263F' });
  }
  function play(ctx, t) {
    K.room(ctx, '#DDEFD9', null); const stop = t > ev.stop; player(ctx, t, { eyes: stop ? 'wide' : t > ev.play ? 'happy' : 'normal', look: !stop && t < ev.play ? -0.9 : 0, ...(stop ? { handL: [780, 520], handR: [1230, 520], tilt: 0.05 * Math.sin(t * 30) * Math.exp(-(t - ev.stop) * 2) } : {}) });
    if (t < ev.stop) flying(ctx, t, 1000, 420, '#1E6FB0'); K.at(ctx, 330, 330, K.pop(t, L.fine.t), () => sheet(ctx, 0, 0, 1.05, {})); K.tick(ctx, 520, 200, K.u(t, L.fine.t + 0.9, 0.3), 1.6);
    if (t > ev.notes) { K.at(ctx, 330, 720, K.pop(t, ev.notes), () => { G.tornPaper(ctx, -200, -120, 400, 240, { fill: '#FFD343', seed: 75 }); [0, 1, 2].forEach((i) => G.line(ctx, [[-150, -60 + i * 55], [-150 + 300 * clamp((t - ev.notes) * 2 - i * 0.4) * (1 - i * 0.12), -60 + i * 55]], { color: K.INK, lw: 11, seed: 76 + i })); }); G.line(ctx, [[330, 525], [330, 580]], { color: K.INK, lw: 11, seed: 80 }); G.poly(ctx, [[306, 572], [354, 572], [330, 602]], { fill: K.INK, lw: 4, seed: 81 }); K.sign(ctx, t, at('fine', 'bytecode'), 330, 895, 'bytecode', { size: 62 }); }
    K.sign(ctx, t, ev.stop, 1620, 330, '?!', { size: 170, color: '#B3263F' });
  }
  function run(ctx, t) {
    K.paper(ctx, '#FCE9B8'); K.head(ctx, t, L.run2.t, 'Runtime error', '#B3263F'); K.code(ctx, t, 130, 250, 960, 430, L.run1.t - 0.1, [['print("Hello")', L.run1.t, { hi: [[ev.r1, ev.r2 - 0.6]] }], ['print(10 / 0)', L.run1.t + 0.4, { hi: [[ev.r2 - 0.6, ev.halt]], bad: ev.halt }]], { size: 84 });
    K.screen(ctx, t, ev.r1 + 0.5, 1510, 340, 'Hello', { size: 110, w: 520, h: 210 }); K.tick(ctx, 1000, 380, K.u(t, ev.r1 + 0.6, 0.3), 1.3);
    if (t > ev.halt) { K.at(ctx, 1510, 630, K.pop(t, ev.halt), () => { const p = []; for (let i = 0; i < 8; i++) p.push([Math.cos(0.393 + i * 0.785) * 160, Math.sin(0.393 + i * 0.785) * 160]); G.poly(ctx, p, { fill: '#D8315B', lw: 11, seed: 85 }); G.text(ctx, 'STOP', 0, 34, { size: 108, align: 'center', color: '#fff' }); }); }
    if (t > at('run1', 'nobody') - 0.2) for (let i = 0; i < 5; i++) K.at(ctx, 250 + i * 125, 830, K.pop(t, at('run1', 'nobody') - 0.2 + i * 0.06), () => K.apple(ctx, 0, 0, 1.0)); K.sign(ctx, t, at('run1', 'nobody'), 1150, 830, '÷ 0 people = ?', { size: 80, color: '#8A5A00' });
  }
  function sneaky(ctx, t) {
    K.room(ctx, '#DCD8F2', null); player(ctx, t, { eyes: 'happy', tilt: 0.06 * Math.sin(t * 6) }); flying(ctx, t, 1000, 420, '#6C5BB0'); const w = t > ev.wrong - 0.2;
    K.leo(ctx, { x: 330, y: 985, s: 1.3, look: 1, eyes: w ? 'wide' : 'normal', brows: w ? 'worried' : 'neutral', mouth: w ? 'wavy' : 'smile', gesture: w ? 'shrug' : undefined }); K.sign(ctx, t, ev.wrong, 500, 200, 'I asked for a lullaby!', { size: 76, color: '#B3263F' });
  }
  function apple(ctx, t) {
    K.paper(ctx, '#DDEFD9'); K.head(ctx, t, at('logic', 'logic'), 'Logic error', '#B3263F'); const eat = at('apple', 'ate') + 0.2;
    for (let i = 0; i < 6; i++) K.at(ctx, 260 + i * 130, 290, K.pop(t, L.apple.t + 0.2 + i * 0.08), () => K.apple(ctx, 0, 0, 1.15, i === 5 && t > eat)); K.sign(ctx, t, eat + 0.5, 1330, 290, '5 left', { size: 96, color: '#23804D' });
    K.code(ctx, t, 150, 440, 1000, 400, at('apple', 'program') - 0.6, [['apples = 6', at('apple', 'program') - 0.4], ['print(apples + 1)', at('apple', 'program'), { hi: [[at('apple', 'adds') - 0.2, 99]] }]], { size: 82 }); K.screen(ctx, t, ev.seven, 1450, 620, '7', { size: 200, w: 340, h: 290 }); K.cross(ctx, 1700, 620, K.u(t, L.logic.t + 0.4, 0.3), 2);
  }
  function ask(ctx, t) {
    K.paper(ctx, '#CDE9E2'); const e = t > L.end.t; K.head(ctx, t, L.ask.t, e ? 'Now you know where to look' : 'Ask three questions');
    [['Did it start?', 'q1', 'Syntax error', '#1E6FB0'], ['Did it stop?', 'q2', 'Runtime error', '#B87900'], ['Wrong answer?', 'q3', 'Logic error', '#6C5BB0']].forEach(([q, id, a, c], i) => { if (t < L[id].t) K.at(ctx, 370 + i * 590, 540, K.pop(t, L.ask.t + 0.4 + i * 0.12), () => G.rrect(ctx, -265, -290, 530, 620, 30, { fill: '#DDF0EB', stroke: '#9CC4BB', lw: 6, seed: 90 + i })); K.at(ctx, 370 + i * 590, 540, K.pop(t, L[id].t), () => { G.rrect(ctx, -265, -290, 530, 620, 30, { fill: '#FFFCF3', stroke: c, lw: 9, seed: 90 + i }); G.text(ctx, q, 0, -190, { size: 74, align: 'center', color: K.INK });
      if (i === 0) { ctx.save(); ctx.scale(0.62, 0.62); sheet(ctx, 0, 0, 1, { miss: 1 }); ctx.restore(); } if (i === 1) { K.screen(ctx, t, 0, -90, 0, 'Hi', { size: 90, w: 230, h: 170 }); K.cross(ctx, 130, 0, 1, 1.6); } if (i === 2) { K.apple(ctx, -120, 0, 1.2); G.text(ctx, '= 7 ?', 60, 34, { size: 104, align: 'center', color: '#B3263F' }); }
      const p = K.pop(t, L[id].t + 0.6); K.at(ctx, 0, 220, p, () => { G.rrect(ctx, -215, -56, 430, 108, 26, { fill: c, lw: 7, seed: 95 + i }); G.text(ctx, a, 0, 22, { size: 72, align: 'center', color: '#fff' }); }); }); });
    if (t > L.end.t + 0.9) G.confetti(ctx, t, L.end.t + 0.9, { n: 90, seed: 6, spawn: 0.8 });
  }
  K.film([press, score, syntax, play, run, sneaky, apple, ask]);
})();
