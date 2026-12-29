// Bolt the robot and the things he uses. Shared by every film in the series.
(function () {
  const { U, G, Ch } = globalThis, { clamp, lerp, ease } = U;
  const INK = '#2B2A33', BLUE = '#5AA9E6', YEL = '#FFD343';
  const K = (globalThis.Kit = { INK, BLUE, YEL });
  const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  // x, y = the middle of his waist. hands are places on the stage.
  K.bolt = (ctx, o) => {
    const { x, y, s = 1, t = 0, eyes = 'normal', talk = 0, tilt = 0, look = 0, handL, handR, bob = 0 } = o, Y = y + bob;
    const P = (dx, dy) => [x + dx * s, Y + dy * s];
    const arm = (sh, hand, k, seed) => {
      const d = [hand[0] - sh[0], hand[1] - sh[1]], el = [(sh[0] + hand[0]) / 2 + k * 40 * s, (sh[1] + hand[1]) / 2 + 46 * s];
      const pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8; pts.push(mix(mix(sh, el, u), mix(el, hand, u), u)); }
      G.limb(ctx, pts, { color: '#9FB2C6', lw: 24 * s });
      G.ellipse(ctx, hand[0], hand[1], 27 * s, 25 * s, { fill: YEL, lw: 5, seed });
    };
    const body = () => {
      G.rrect(ctx, x - 105 * s, Y - 235 * s, 210 * s, 245 * s, 40 * s, { fill: BLUE, lw: 6, seed: 21, hatch: { color: 'rgba(20,50,90,0.16)', gap: 11 } });
      G.rrect(ctx, x - 62 * s, Y - 190 * s, 124 * s, 96 * s, 14 * s, { fill: '#E9F3FB', lw: 4, seed: 22 });
      for (let i = 0; i < 3; i++) G.line(ctx, [P(-42, -165 + i * 25), P(18 + (i % 2) * 20, -165 + i * 25)], { color: '#7E93A8', lw: 5, seed: 30 + i });
      G.rrect(ctx, x - 34 * s, Y - 262 * s, 68 * s, 34 * s, 8, { fill: '#9FB2C6', lw: 5, seed: 23 });
    };
    body();
    ctx.save(); ctx.translate(x, Y - 260 * s); ctx.rotate(tilt); ctx.scale(s, s);
    G.line(ctx, [[0, -175], [0, -222]], { color: INK, lw: 7, seed: 24 });
    G.ellipse(ctx, 0, -236, 19, 19, { fill: talk > 0.1 ? '#FF8A5B' : YEL, lw: 5, seed: 25 });
    for (const k of [-1, 1]) G.rrect(ctx, k * 142 - 16, -122, 32, 64, 12, { fill: '#9FB2C6', lw: 5, seed: 26 + k });
    G.rrect(ctx, -135, -180, 270, 178, 48, { fill: BLUE, lw: 6, seed: 27, hatch: { color: 'rgba(20,50,90,0.14)', gap: 11 } });
    G.rrect(ctx, -106, -154, 212, 126, 32, { fill: '#17263C', lw: 5, seed: 28 });
    const blink = U.hash(Math.floor(t * 1.1), 5) > 0.72 && (t * 1.1) % 1 < 0.14;
    for (const k of [-1, 1]) {
      const ex = k * 48 + look * 16, ey = -102;
      if (eyes === 'happy') G.line(ctx, [[ex - 20, ey + 7], [ex, ey - 13], [ex + 20, ey + 7]], { color: '#8FF0E0', lw: 9, seed: 40 + k });
      else if (blink) G.line(ctx, [[ex - 17, ey], [ex + 17, ey]], { color: '#8FF0E0', lw: 8, seed: 42 + k });
      else { const r = eyes === 'wide' ? 25 : 19; ctx.fillStyle = '#8FF0E0'; ctx.beginPath(); ctx.ellipse(ex, ey, r, r * 1.12, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + 6, ey - 7, 5, 0, 7); ctx.fill(); }
    }
    if (talk > 0.05) { ctx.fillStyle = '#8FF0E0'; for (let i = -3; i <= 3; i++) { const h = 5 + 26 * talk * Math.abs(Math.sin(t * 27 + i * 1.7)); ctx.fillRect(i * 11 - 3, -52 - h / 2, 6, h); } }
    else G.line(ctx, [[-22, -56], [0, eyes === 'happy' ? -44 : -52], [22, -56]], { color: '#8FF0E0', lw: 7, seed: 44 });
    ctx.restore();
    return () => { if (handL) arm(P(-100, -185), handL, -1, 31); if (handR) arm(P(100, -185), handR, 1, 32); }; // arms go in front of the props
  };
  K.leo = (ctx, o) => Ch.person(ctx, { pose: 'stand', style: { skin: '#C98A5B', hair: '#2A1D18', hairStyle: 'curlytop', outfit: 'hoodie', shirt: '#E8663D', trim: '#F7D9A8', bottoms: 'pants', shorts: '#39506B', shoes: '#F4F1EA' }, ...o });
  // food: x is the middle, y is the bottom
  K.slice = (ctx, x, y, sq = 1, seed = 1) => { const h = 46 * sq, w = 250 * (1 + (1 - sq) * 0.35); G.rrect(ctx, x - w / 2, y - h, w, h, 18 * sq + 4, { fill: '#C98B4A', lw: 6, seed: 50 + seed }); G.rrect(ctx, x - w / 2 + 14, y - h + 8, w - 28, h - 16, 8, { fill: '#F6DFB4', stroke: null, lw: 0, seed: 52 + seed, hatch: { color: 'rgba(160,110,50,0.22)', gap: 13 } }); };
  K.jam = (ctx, x, y, k = 1) => { if (k <= 0) return; const w = 226 * k, x0 = x - 113; G.rrect(ctx, x0, y - 20, w, 24, 10, { fill: '#D8315B', lw: 5, seed: 60 }); if (k > 0.5) G.ellipse(ctx, x0 + 52, y + 8, 12, 15, { fill: '#D8315B', lw: 4, seed: 61 }); };
  K.jar = (ctx, x, y, { lid = true, rot = 0, level = 1, s = 1 } = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    G.rrect(ctx, -68, -152, 136, 152, 26, { fill: '#E9F6FA', lw: 6, seed: 62 });
    G.rrect(ctx, -56, -118 * level - 8, 112, 118 * level, 18, { fill: '#D8315B', stroke: null, lw: 0, seed: 63, hatch: { color: 'rgba(90,0,30,0.25)', gap: 9 } });
    G.rrect(ctx, -50, -96, 100, 58, 8, { fill: '#FFF6DF', lw: 4, seed: 64 }); G.text(ctx, 'JAM', 0, -53, { size: 42, color: '#8E1D3C', align: 'center' });
    if (lid) K.lid(ctx, 0, -150, 0); ctx.restore(); };
  K.lid = (ctx, x, y, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); G.rrect(ctx, -76, -32, 152, 36, 9, { fill: YEL, lw: 6, seed: 65 }); ctx.restore(); };
  K.knife = (ctx, x, y, rot, jam) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); G.rrect(ctx, -12, -44, 24, 92, 10, { fill: '#8A5A3B', lw: 5, seed: 66 }); G.rrect(ctx, -14, 44, 28, 124, 13, { fill: '#DCE4EA', lw: 5, seed: 67 }); if (jam) G.ellipse(ctx, 0, 146, 30, 26, { fill: '#D8315B', lw: 5, seed: 68 }); ctx.restore(); };
  K.note = (ctx, x, y, w, h, title, items, t, o = {}) => {
    G.tornPaper(ctx, x, y, w, h, { fill: '#FFF8E4', seed: 7, shadow: true }); G.tape(ctx, x + w / 2 - 60, y - 16, 120, 34, -0.04, 3);
    const z = o.size || 44; G.text(ctx, title, x + 34, y + z * 1.45, { size: z * 1.15, color: o.titleColor || '#2B2A33' });
    items.forEach((it, i) => { if (t < it.t) return; const yy = y + z * (2.95 + i * 1.5), a = clamp((t - it.t) / 0.25);
      G.text(ctx, `${i + 1}. ${it.text}`, x + 34, yy, { size: z, color: '#3B3A45', alpha: a });
      if (it.done && t > it.done) { const k = clamp((t - it.done) / 0.2), cx = x + w - 62, cy = yy - z * 0.35; G.line(ctx, [[cx - 18, cy], [cx - 4, cy + 15], [cx - 4 + 28 * k, cy + 15 - 38 * k]], { color: '#2E9E63', lw: 10, seed: 70 + i }); } }); };
  K.pop = (t, t0, d = 0.35) => (t < t0 ? 0 : ease.outBack(clamp((t - t0) / d), 2));
  K.at = (ctx, x, y, s, fn) => { if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fn(); ctx.restore(); };
})();
