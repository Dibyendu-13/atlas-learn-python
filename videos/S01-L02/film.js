(function () {
  const { U, G, Kit: K, SCORE: S, Studio, Shots, Subs } = globalThis;
  const { clamp, lerp, ease } = U, { ev, L, at } = S, W = 1920, H = 1080, TOP = 770;
  const say = (t, who) => S.lines.some((l) => l.who === who && t >= l.t && t < l.end - 0.05) ? 0.45 + 0.55 * Math.abs(Math.sin(t * 13)) : 0;
  const kx = (t, a) => U.keys(t, a.map(([q, p]) => [q, p[0], ease.inOutQuad])), ky = (t, a) => U.keys(t, a.map(([q, p]) => [q, p[1], ease.inOutQuad]));
  const move = (t, a) => [kx(t, a), ky(t, a)];
  const JAR = [800, TOP], BREAD = 1130, SIDE = 1430;

  function room(ctx) {
    ctx.drawImage(Studio.cache('room', (c) => {
      c.fillStyle = '#F7E3C0'; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 16; i++) { c.fillStyle = 'rgba(232,140,80,0.10)'; c.fillRect(i * 125, 0, 62, 850); }
      G.poly(c, [[-40, 850], [W + 40, 850], [W + 40, H + 40], [-40, H + 40]], { fill: '#CF9A67', lw: 6, seed: 1, hatch: { color: 'rgba(110,60,20,0.18)', gap: 14 } });
      G.rrect(c, 1470, 110, 340, 300, 16, { fill: '#BFE6F5', lw: 9, seed: 2 }); G.line(c, [[1640, 112], [1640, 408]], { color: '#2B2A33', lw: 8, seed: 3 }); G.line(c, [[1472, 260], [1808, 260]], { color: '#2B2A33', lw: 8, seed: 4 });
      G.ellipse(c, 1730, 185, 36, 36, { fill: '#FFD343', lw: 5, seed: 5 });
    }), 0, 0, W, H);
  }
  function table(ctx) {
    for (const x of [640, 1560]) G.rrect(ctx, x, TOP + 30, 44, 200, 8, { fill: '#A66B3F', lw: 6, seed: x });
    G.rrect(ctx, 580, TOP, 1080, 48, 14, { fill: '#C98452', lw: 7, seed: 8, hatch: { color: 'rgba(90,45,15,0.25)', gap: 12 } });
  }

  function kitchen(ctx, t) {
    room(ctx);
    const landed = t >= ev.land && t < ev.back + 0.35;
    // where the jar is
    const over = [BREAD, TOP - 44];
    let jar = JAR, jarRot = 0;
    if (t > ev.grab && t < ev.land) { jar = t < ev.land - 0.16 ? move(t, [[ev.grab + 0.3, JAR], [ev.grab + 0.9, [900, 520]], [ev.land - 0.5, [BREAD, 500]], [ev.land - 0.16, [BREAD, 500]]]) : [BREAD, lerp(500, over[1], ease.inQuad((t - ev.land + 0.16) / 0.16))]; jarRot = Math.sin(t * 5) * 0.03; }
    else if (landed) jar = [BREAD, over[1] + 16 + U.springKick(t, ev.land, 4, 7) * 10];
    else if (t >= ev.back + 0.35 && t < ev.back + 1.2) jar = move(t, [[ev.back + 0.35, over], [ev.back + 0.75, [960, 520]], [ev.back + 1.15, JAR]]);
    const squash = landed ? 0.62 + U.springKick(t, ev.land, 4, 7) * 0.12 : 1;
    // hands
    const restL = [890, 690], restR = [1370, 690], jarTop = [jar[0], jar[1] - 120];
    let hl = restL, hr = restR, holding = false;
    if (t > ev.grab && t < ev.land + 0.15) hl = t < ev.grab + 0.3 ? move(t, [[ev.grab, restL], [ev.grab + 0.3, jarTop]]) : jarTop;
    else if (t > ev.back && t < ev.back + 1.25) hl = t < ev.back + 0.35 ? move(t, [[ev.back, restL], [ev.back + 0.35, [over[0] - 60, over[1] - 90]]]) : [jar[0] - 50, jar[1] - 100];
    const cheer = (t > L.done1.t && t < L.done1.end + 0.5) || (t > L.perfect.t && t < L.perfect.end + 0.4);
    if (cheer) { hl = [905, 400 + 25 * Math.sin(t * 14)]; hr = [1355, 400 - 25 * Math.sin(t * 14)]; }
    if (t > ev.lid - 0.55 && t < ev.lid + 0.3) hl = move(t, [[ev.lid - 0.55, restL], [ev.lid - 0.12, [800, 625]], [ev.lid + 0.05, [790, 560]], [ev.lid + 0.3, restL]]);
    let kn = [1608, 602], knRot = 0.0, knJam = false;
    if (t > ev.knife - 0.35 && t < ev.spreadEnd + 0.5) {
      const sweep = clamp((t - ev.spread) / (ev.spreadEnd - ev.spread));
      const b = [[ev.knife - 0.35, [1608, 602]], [ev.knife + 0.05, [1200, 440]], [ev.dip - 0.1, [800, 440]], [ev.dip + 0.25, [800, 530]], [ev.out - 0.25, [800, 530]], [ev.out, [810, 400]], [ev.spread, [1030, 560]]];
      kn = t < ev.spread ? move(t, b) : t < ev.spreadEnd ? [1030 + 200 * sweep, 566 + 12 * Math.sin(sweep * 19)] : move(t, [[ev.spreadEnd, [1230, 566]], [ev.spreadEnd + 0.45, [1608, 602]]]);
      knRot = t > ev.spread - 0.2 && t < ev.spreadEnd ? 0.25 : 0; knJam = t > ev.dip + 0.25 && t < ev.spreadEnd; hr = [kn[0], kn[1]]; holding = true;
    }
    const g0 = ev.top - 0.75; let sl = [SIDE, TOP];
    if (t > g0) { sl = t < ev.top ? move(t, [[g0, [SIDE, TOP]], [g0 + 0.45, [1290, 600]], [ev.top - 0.12, [BREAD, 640]], [ev.top, [BREAD, TOP - 66]]]) : [BREAD, TOP - 66]; if (t < ev.top + 0.1) hr = [sl[0] + 100, sl[1] - 40]; }
    const hopL = Math.max(0, Math.sin((t - L.perfect.t) * 11)) * 26 * (t > L.perfect.t && t < L.perfect.end ? 1 : 0);

    const eyes = cheer ? 'happy' : t > L.ask.t && t < ev.grab ? 'wide' : 'normal';
    const arms = K.bolt(ctx, { x: 1130, y: 790, s: 1.02, t, eyes, talk: say(t, 'B'), tilt: cheer ? 0.07 * Math.sin(t * 9) : 0.02 * Math.sin(t * 1.7), look: clamp((hl[0] < 860 || t < ev.grab ? -0.8 : (jar[0] - 1000) / 400), -1, 1), bob: 3 * Math.sin(t * 2.6), handL: hl, handR: hr });
    table(ctx);
    K.slice(ctx, BREAD, TOP, squash, 1);
    K.jam(ctx, BREAD, TOP - 44, clamp((t - ev.spread) / (ev.spreadEnd - ev.spread)));
    K.slice(ctx, sl[0], sl[1], t > ev.top ? 1 - 0.3 * Math.exp(-(t - ev.top) * 9) : 1, 2);
    if (holding && kn[0] < 900 && kn[1] > 415) K.knife(ctx, kn[0], kn[1], knRot, knJam);
    K.jar(ctx, jar[0], jar[1], { lid: t < ev.lid, rot: jarRot, level: t > ev.dip + 0.3 ? 0.8 : 1 });
    if (t >= ev.lid) { const u = clamp((t - ev.lid) / 0.7); K.lid(ctx, lerp(800, 668, u), t < ev.lid + 0.7 ? lerp(620, 768, u) - 260 * u * (1 - u) * 2 : 768, -u * 6.283); }
    if (!(holding && kn[0] < 900 && kn[1] > 415)) K.knife(ctx, kn[0], kn[1] - (holding ? 0 : 0), holding ? knRot : 0, knJam);
    arms();
    if (landed && t < ev.land + 0.35) G.rays(ctx, BREAD, TOP - 40, { n: 10, r0: 170, r1: 250, color: '#2B2A33', lw: 7 });
    // Leo
    const sad = t > ev.land + 0.1 && t < ev.back, happy = t > L.perfect.t - 0.2;
    K.leo(ctx, { x: 330, y: 985 - hopL, s: 1.25, look: 1, lookY: sad ? 0.3 : 0, eyes: happy ? 'happy' : sad && t < ev.land + 2 ? 'wide' : 'normal', brows: sad ? 'worried' : 'neutral', mouth: say(t, 'L') ? { open: say(t, 'L'), wide: 0.5, talking: true } : happy ? 'grin' : sad ? 'wavy' : 'smile', gesture: t > L.ask.t - 0.1 && t < L.ask.end + 0.3 ? 'point' : t > L.hmm.t && t < L.hmm.end ? 'facepalm' : t > L.nobody.t && t < ev.back ? 'think' : happy ? 'cheer' : undefined });
    if (t > L.ask.t && t < ev.land) G.bubble(ctx, 'Put the jam on the bread!', 520, 240, 420, 420, t, L.ask.t, ev.land, { size: 54 });
    // what nobody said
    const n1 = at('nobody', 'open'), n2 = at('nobody', 'use');
    if (t > n1 && t < L.computer.t) { K.at(ctx, 700, 170, K.pop(t, n1), () => { G.tornPaper(ctx, -270, -62, 540, 124, { fill: '#FFF8E4', seed: 9 }); G.text(ctx, 'open the jar?', 0, 20, { size: 64, align: 'center', color: '#B3263F' }); }); K.at(ctx, 690, 325, K.pop(t, n2), () => { G.tornPaper(ctx, -270, -62, 540, 124, { fill: '#FFF8E4', seed: 10 }); G.text(ctx, 'use a knife?', 0, 20, { size: 64, align: 'center', color: '#B3263F' }); }); }
    if (t > L.computer.t && t < ev.back) K.at(ctx, 720, 270, K.pop(t, at('computer', 'computer')), () => { G.rrect(ctx, -170, -125, 340, 215, 18, { fill: '#40536E', lw: 7, seed: 80 }); G.rrect(ctx, -146, -103, 292, 170, 10, { fill: '#17263C', lw: 5, seed: 81 }); for (const k of [-1, 1]) { ctx.fillStyle = '#8FF0E0'; ctx.beginPath(); ctx.ellipse(k * 52, -34, 18, 21, 0, 0, 7); ctx.fill(); } G.line(ctx, [[-24, 22], [0, 28], [24, 22]], { color: '#8FF0E0', lw: 8, seed: 82 }); G.rrect(ctx, -220, 96, 440, 34, 12, { fill: '#9FB2C6', lw: 6, seed: 83 }); });
    // the instructions become a program
    if (t > ev.back) {
      const k = ease.inOutCubic(clamp((t - L.name.t) / 0.9)), named = t > ev.program;
      const w = lerp(520, 900, k), h = lerp(296, 560, k), x = lerp(50, 510, k), y = lerp(34, 160, k);
      if (k > 0) { ctx.fillStyle = `rgba(30,25,45,${0.55 * k})`; ctx.fillRect(0, 0, W, H); }
      K.at(ctx, x + w / 2, y + h / 2, K.pop(t, ev.back + 0.1) * (named ? 1 + 0.08 * Math.exp(-(t - ev.program) * 7) : 1), () => {
        ctx.translate(-w / 2, -h / 2);
        K.note(ctx, 0, 0, w, h, named ? 'A PROGRAM' : 'Exact steps', [{ t: L.s1.t, text: 'Open the jar', done: ev.lid + 0.1 }, { t: L.s2.t, text: 'Jam on the knife', done: ev.out }, { t: L.s3.t, text: 'Spread it and close it', done: ev.top + 0.1 }], t, { size: lerp(42, 74, k), titleColor: named ? '#1E6FB0' : undefined });
      });
    }
  }

  const paper = (ctx, color, key) => ctx.drawImage(Studio.cache(key, (c) => { c.fillStyle = color; c.fillRect(0, 0, W, H); G.hatch(c, [0, 0, W, H], { color: 'rgba(0,0,0,0.035)', gap: 26 }); }), 0, 0, W, H);
  const gear = (ctx, x, y, r, a, fill, seed) => { const p = []; for (let i = 0; i < 32; i++) { const q = a + (i / 32) * 6.283, rr = i % 4 < 2 ? r : r * 0.78; p.push([x + Math.cos(q) * rr, y + Math.sin(q) * rr]); } G.poly(ctx, p, { fill, lw: 6, seed }); G.ellipse(ctx, x, y, r * 0.3, r * 0.3, { fill: '#FFF8E4', lw: 5, seed: seed + 1 }); };
  function machine(ctx, t) {
    paper(ctx, '#CDE9E2', 'teal');
    const run = t > ev.run && t < ev.goOut + 0.2 || t > ev.city + 0.9 && t < ev.forecast, shake = run ? 5 * Math.sin(t * 60) : 0, second = t > L.weather.t - 0.1;
    G.rrect(ctx, 90, 700, 1740, 40, 18, { fill: '#5B6B7D', lw: 7, seed: 90 }); for (let i = 0; i < 15; i++) { const x = 130 + ((i * 120 + t * 90) % 1690); G.ellipse(ctx, x, 720, 11, 11, { fill: '#DCE4EA', lw: 4, seed: 91 }); }
    const word = (s, x, t0, color) => K.at(ctx, x, 190, K.pop(t, t0), () => G.text(ctx, s, 0, 0, { size: 104, align: 'center', color }));
    word('in', 330, ev.goIn, '#1E6FB0'); word('steps', 960, ev.run, '#8A5A00'); word('out', 1590, ev.goOut, '#23804D');
    const go = (t0) => lerp(250, 830, ease.inOutQuad(clamp((t - t0 - 0.2) / 1.1))), come = (t0) => lerp(1090, 1590, ease.outCubic(clamp((t - t0) / 0.7)));
    if (!second && t > ev.goIn) { const x = go(ev.goIn), p = K.pop(t, ev.goIn); K.at(ctx, x, 700, p, () => { K.slice(ctx, -20, 0, 1, 1); K.slice(ctx, -20, -44, 1, 2); K.jar(ctx, 120, 0, { s: 0.9 }); }); }
    if (!second && t > ev.goOut) { const x = come(ev.goOut); K.slice(ctx, x, 700, 1, 1); K.jam(ctx, x, 656, 1); K.slice(ctx, x, 634, 1, 2); }
    if (second && t > ev.city) K.at(ctx, go(ev.city), 690, K.pop(t, ev.city), () => { G.tornPaper(ctx, -130, -250, 260, 240, { fill: '#FFF8E4', seed: 12 }); G.ellipse(ctx, 0, -165, 44, 44, { fill: '#E8663D', lw: 6, seed: 95 }); G.poly(ctx, [[-32, -138], [32, -138], [0, -78]], { fill: '#E8663D', lw: 6, seed: 96 }); G.ellipse(ctx, 0, -165, 16, 16, { fill: '#fff', lw: 4, seed: 97 }); G.text(ctx, 'your city', 0, -30, { size: 48, align: 'center', color: '#2B2A33' }); });
    if (second && t > ev.forecast) K.at(ctx, come(ev.forecast), 690, 1, () => { G.tornPaper(ctx, -140, -270, 280, 262, { fill: '#FFF8E4', seed: 13 }); G.rays(ctx, 0, -170, { n: 10, r0: 62, r1: 88, color: '#E8A200', lw: 7, spin: t * 0.4 }); G.ellipse(ctx, 0, -170, 48, 48, { fill: '#FFD343', lw: 6, seed: 98 }); G.text(ctx, 'sunny, 24°', 0, -34, { size: 52, align: 'center', color: '#2B2A33' }); });
    ctx.save(); ctx.translate(shake, 0);
    G.rrect(ctx, 700, 270, 520, 450, 44, { fill: '#5AA9E6', lw: 8, seed: 92, hatch: { color: 'rgba(20,50,90,0.15)', gap: 13 } }); G.rrect(ctx, 760, 330, 400, 300, 28, { fill: '#17263C', lw: 6, seed: 93 });
    const a = t * (run ? 5 : 0.7); gear(ctx, 890, 490, 96, a, '#FFD343', 100); gear(ctx, 1046, 440, 72, -a * 1.33 + 0.2, '#E8663D', 104); ctx.restore();
    if (run) for (let i = 0; i < 4; i++) { const u = (t * 1.3 + i / 4) % 1; G.ellipse(ctx, 1120 + Math.sin(i * 9 + u * 4) * 26, 260 - u * 110, 14 + u * 24, 12 + u * 20, { fill: '#F4F7FB', lw: 4, seed: 110 + i, alpha: 1 - u }); }
  }

  function kinds(ctx, t) {
    paper(ctx, '#F3D9E4', 'pink');
    const P = [['Order', ev.order, '#1E6FB0'], ['Choice', ev.choice, '#23804D'], ['Repeat', ev.repeat, '#B3263F']];
    const h = K.pop(t, L.kinds.t + 0.2); K.at(ctx, 960, 130, h, () => G.text(ctx, 'Three kinds of step', 0, 0, { size: 92, align: 'center', color: '#2B2A33' }));
    const three = at('kinds', 'three');
    P.forEach(([name, t0, color], i) => K.at(ctx, 350 + i * 610, 530, K.pop(t, three + i * 0.22) * (t > t0 ? 1 + 0.07 * Math.exp(-(t - t0) * 7) : 1), () => {
      if (t < t0) { G.rrect(ctx, -275, -330, 550, 690, 30, { fill: '#F8E8EF', lw: 6, seed: 120 + i, stroke: '#B99AA8' }); G.text(ctx, String(i + 1), 0, 90, { size: 250, align: 'center', color: '#D9B9C6' }); return; }
      const now = t >= t0 && (i === 2 || t < P[i + 1][1]);
      G.rrect(ctx, -275, -330, 550, 690, 30, { fill: '#FFFCF3', lw: now ? 11 : 6, seed: 120 + i, stroke: now ? color : '#2B2A33' }); G.text(ctx, name, 0, -230, { size: 88, align: 'center', color });
      if (i === 0) {
        const f = at('order', 'first'), th = at('order', 'then');
        K.at(ctx, -20, -60, K.pop(t, f), () => { G.poly(ctx, [[-10, -80], [60, -80], [64, 20], [120, 40], [120, 78], [10, 78], [-14, 40]], { fill: '#E8663D', lw: 6, seed: 130 }); G.line(ctx, [[-8, -52], [60, -52]], { color: '#fff', lw: 11, seed: 131 }); G.text(ctx, '1', -150, 40, { size: 104, color, align: 'center' }); });
        K.at(ctx, -20, 190, K.pop(t, th), () => { G.poly(ctx, [[-24, -60], [54, -60], [70, -10], [150, 14], [154, 60], [-28, 60]], { fill: '#39506B', lw: 6, seed: 132 }); G.rrect(ctx, -34, 52, 196, 26, 9, { fill: '#F4F1EA', lw: 6, seed: 133 }); G.text(ctx, '2', -150, 50, { size: 104, color, align: 'center' }); });
      }
      if (i === 1) {
        const r = at('choice', 'raining'), u = at('choice', 'umbrella'), rain = clamp((t - r + 0.1) / 0.3), open = K.pop(t, u);
        K.leo(ctx, { x: 0, y: 330, s: 0.72, eyes: t > u ? 'happy' : 'normal', mouth: t > u ? 'smile' : t > r ? 'wavy' : 'smile', lookY: -0.6, handR: t > u - 0.2 ? [112, -262] : undefined });
        if (rain > 0) for (let k = 0; k < 16; k++) { const x = -230 + k * 30, y = -70 + ((t * 620 + k * 137) % 390); if (open > 0.5 && Math.abs(x - 58) < 158 && y > 20) continue; G.line(ctx, [[x, y], [x - 7, y + 32]], { color: '#4C9FD8', lw: 6, seed: 140 + k, alpha: rain }); }
        G.ellipse(ctx, -40, -120, 150 + 10 * rain, 52, { fill: rain ? '#8A9BB0' : '#DCE4EA', lw: 6, seed: 135 }); G.ellipse(ctx, 50, -145, 90, 56, { fill: rain ? '#8A9BB0' : '#DCE4EA', lw: 6, seed: 136 });
        if (open > 0) { G.line(ctx, [[82, 125], [62, -10]], { color: '#2B2A33', lw: 10, seed: 137 }); K.at(ctx, 58, 20, open, () => { const p = []; for (let q = 0; q <= 12; q++) p.push([Math.cos(Math.PI + (q / 12) * Math.PI) * 155, Math.sin(Math.PI + (q / 12) * Math.PI) * 100]); G.poly(ctx, p, { fill: '#FFD343', lw: 7, seed: 138 }); }); }
      }
      if (i === 2) {
        const n = 4 - Math.min(4, Math.floor(clamp((t - t0 - 0.6) / 2.3) * 4.99)), a = t * 7;
        G.line(ctx, [[Math.sin(a) * 46, 80], [Math.sin(a) * 60 + 60, -120]], { color: '#9FB2C6', lw: 18, seed: 150 });
        G.rrect(ctx, 100, 90, 90, 110, 40, { fill: '#FFFCF3', lw: 14, seed: 151, stroke: '#1E6FB0' }); G.poly(ctx, [[-140, 60], [140, 60], [112, 250], [-112, 250]], { fill: '#5AA9E6', lw: 7, seed: 152 }); G.ellipse(ctx, 0, 62, 140, 26, { fill: '#B8743F', lw: 6, seed: 153 });
        for (let k = 0; k < n; k++) G.rrect(ctx, -92 + k * 48 + 7 * Math.sin(a + k), 36 + 5 * Math.cos(a + k), 34, 34, 6, { fill: '#fff', lw: 5, seed: 154 + k });
        const arc = []; for (let q = 0; q <= 20; q++) arc.push([Math.cos(a * 0.45 + (q / 20) * 4.8) * 62 - 130, Math.sin(a * 0.45 + (q / 20) * 4.8) * 62 - 100]); if (n) { G.line(ctx, arc, { color, lw: 11, seed: 160 }); const e = arc.at(-1); G.ellipse(ctx, e[0], e[1], 15, 15, { fill: color, lw: 4, seed: 161 }); }
        if (!n) K.at(ctx, -130, -100, K.pop(t, t0 + 2.45), () => G.line(ctx, [[-36, 0], [-8, 30], [46, -36]], { color: '#2E9E63', lw: 16, seed: 162 }));
      }
    }));
  }

  const CODE = [['c1', [['tickets', 0], [' = ', 0], ['3', 1]]], ['c2', [['price', 0], [' = ', 0], ['12', 1]]], ['c3', [['total', 0], [' = tickets ', 0], ['*', 2], [' price', 0]]], ['c4', [['print', 3], ['(total)', 0]]]];
  const COL = ['#F4F7FB', '#FFD343', '#FF8A5B', '#8FF0E0'];
  const mono = (ctx, s, x, y, size, color) => { ctx.font = `600 ${size}px Mono`; ctx.fillStyle = color; ctx.fillText(s, x, y); return ctx.measureText(s).width; };
  function code(ctx, t) {
    paper(ctx, '#FCE9B8', 'gold');
    K.at(ctx, 640, 400, K.pop(t, ev.code + 0.2), () => {
      G.rrect(ctx, -540, -300, 1080, 600, 34, { fill: '#17263C', lw: 9, seed: 170 }); ['#FF7B7B', '#FFD343', '#5FD38D'].forEach((c, i) => G.ellipse(ctx, -486 + i * 44, -252, 13, 13, { fill: c, lw: 4, seed: 171 + i }));
      ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
      if (t < L.c1.t - 0.3) K.at(ctx, 0, 60, K.pop(t, at('real', 'python') - 0.1), () => { ctx.textAlign = 'center'; mono(ctx, 'Python', 0, 0, 170, '#FFD343'); ctx.textAlign = 'left'; });
      CODE.forEach(([id, parts], i) => { const y = -120 + i * 112, start = L[id].t - 0.3, now = t >= start && t < (CODE[i + 1] ? L[CODE[i + 1][0]].t - 0.3 : S.DURATION);
        if (t < start) return; if (now) { ctx.fillStyle = 'rgba(255,211,67,0.16)'; ctx.fillRect(-516, y - 72, 1032, 100); ctx.fillStyle = '#FFD343'; ctx.fillRect(-516, y - 72, 12, 100); }
        let left = Math.floor((t - start) / 0.035), x = -470; for (const [s, c] of parts) { const p = s.slice(0, Math.max(0, left)); left -= s.length; mono(ctx, p, x, y, 62, COL[c]); ctx.font = '600 62px Mono'; x += ctx.measureText(s).width; } });
    });
    const merge = ease.inOutCubic(clamp((t - ev.answer + 0.45) / 0.45));
    for (let i = 0; i < 3; i++) K.at(ctx, lerp(1540, 1540, merge), lerp(200 + i * 190, 390, merge), K.pop(t, ev.c1 + 0.5 + i * 0.25) * (1 - merge), () => {
      ctx.rotate(-0.05 + i * 0.05); G.rrect(ctx, -190, -76, 380, 152, 20, { fill: ['#E8663D', '#5AA9E6', '#5FD38D'][i], lw: 7, seed: 180 + i }); G.line(ctx, [[80, -70], [80, 70]], { color: '#fff', lw: 5, seed: 184 + i }); G.star(ctx, -110, 0, 38, { fill: '#FFD343', seed: 190 + i });
      const p = K.pop(t, ev.c2 + 0.5 + i * 0.1); if (p > 0) K.at(ctx, 134, 0, p, () => G.text(ctx, '12', 0, 24, { size: 72, align: 'center', color: '#fff' })); else G.text(ctx, 'cinema', -58, 16, { size: 46, color: '#fff' }); });
    if (t > ev.c3 + 0.6 && merge < 1) K.at(ctx, 1540, 745, K.pop(t, ev.c3 + 0.6) * (1 - merge), () => G.text(ctx, '3 × 12', 0, 0, { size: 104, align: 'center', color: '#2B2A33' }));
    if (t > ev.answer) { G.decor(() => G.rays(ctx, 1540, 400, { n: 16, r0: 230, r1: 300 + 20 * Math.sin(t * 6), color: '#E8663D', lw: 10, spin: t * 0.3 })); K.at(ctx, 1540, 400, K.pop(t, ev.answer), () => { G.rrect(ctx, -190, -150, 380, 300, 28, { fill: '#17263C', lw: 9, seed: 195 }); ctx.textAlign = 'center'; mono(ctx, '36', 0, 62, 190, '#5FD38D'); ctx.textAlign = 'left'; }); G.confetti(ctx, t, ev.answer, { n: 70, seed: 4, spawn: 0.4 }); }
  }

  function close(ctx, t) {
    room(ctx);
    const ask = t > ev.ask, jam = t > ev.jam - 0.15, end = t > ev.end;
    const wob = 0.05 * Math.sin(t * 5), off = jam ? move(t, [[ev.jam - 0.15, [960, 480]], [ev.jam + 0.3, [860, 660]]]) : [1120, 700];
    const arms = K.bolt(ctx, { x: 1180, y: 860, s: 1.2, t, eyes: end ? 'happy' : jam ? 'wide' : 'normal', talk: say(t, 'B'), tilt: jam ? -0.08 : wob, look: -0.8, bob: 4 * Math.sin(t * 2.6), handL: jam ? off : [930, 730], handR: [1430, 730] });
    if (!jam) { K.slice(ctx, 1180 + wob * 90, 348, 0.9, 1); K.jar(ctx, 1180 + wob * 130, 308, { rot: wob * 1.6 }); }
    if (jam) K.jar(ctx, off[0] - 40, off[1] + 90, { s: 1.1, rot: 0.04 * Math.sin(t * 6) });
    arms();
    K.leo(ctx, { x: 470, y: 1000, s: 1.4, look: 1, eyes: end ? 'happy' : 'normal', brows: ask ? 'up' : 'worried', mouth: end ? 'grin' : ask ? 'smile' : 'wavy', gesture: end ? 'cheer' : ask ? 'think' : 'shrug' });
    if (!ask) K.at(ctx, 700, 210, K.pop(t, at('silly', 'what')), () => { G.tornPaper(ctx, -330, -85, 660, 170, { fill: '#FFF8E4', seed: 14 }); G.text(ctx, 'What is wrong with it?', 0, 22, { size: 68, align: 'center', color: '#6B6877' }); const k = clamp((t - L.silly.end + 0.35) / 0.3); if (k > 0) G.line(ctx, [[-300, 0], [-300 + 600 * k, -8]], { color: '#D8315B', lw: 14, seed: 200 }); });
    else if (!end) K.at(ctx, 700, 190, K.pop(t, ev.ask), () => { G.tornPaper(ctx, -350, -85, 700, 170, { fill: '#FFF8E4', seed: 15 }); G.text(ctx, 'What did I tell it to do?', 0, 22, { size: 70, align: 'center', color: '#1E6FB0' }); });
    else { const a = at('end', 'saying'); K.at(ctx, 960, 180, K.pop(t, a), () => { G.tornPaper(ctx, -620, -105, 1240, 210, { fill: '#FFF8E4', seed: 16 }); G.text(ctx, 'Say exactly what you mean.', 0, 30, { size: 108, align: 'center', color: '#1E6FB0' }); }); if (t > a) G.confetti(ctx, t, a, { n: 90, seed: 9, spawn: 0.8 }); }
  }

  const draw = Shots.film([
    { at: 0, draw: kitchen }, { at: ev.machine, draw: machine, in: { type: 'push', dur: 0.4 } }, { at: ev.kinds, draw: kinds, in: { type: 'push', dur: 0.4 } },
    { at: ev.code, draw: code, in: { type: 'iris', dur: 0.6 } }, { at: ev.silly, draw: close, in: { type: 'push', dur: 0.4 } }], { end: S.DURATION });
  Studio.film({
    async init() { await Studio.loadFont('Mono', 'mono.woff2', 600); },
    draw(ctx, t) {
      draw(ctx, t);
      const k = clamp((1.0 - t) / 0.4); // the title card
      if (k > 0 || t < 1) { ctx.globalAlpha = t < 0.6 ? 1 : k; ctx.fillStyle = '#1E6FB0'; ctx.fillRect(0, 0, W, H); G.text(ctx, 'What is a program?', 960, 580, { size: 190, align: 'center', color: '#FFF8E4' }); ctx.globalAlpha = 1; }
      Subs.draw(ctx, t, S.subtitles, { style: 'box', size: 50, y: 1012 });
    }, post: { paper: 0.25, vignette: 0.12, grain: 0.02 }, fadeOut: 0.8 });
})();
