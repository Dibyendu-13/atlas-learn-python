// Backgrounds, cards and the code panel shared by every film. Loaded after cast.js.
(function () {
  const { U, G, Kit: K, SCORE: S, Studio, Shots, Subs } = globalThis, { clamp, lerp, ease } = U, W = 1920, H = 1080;
  K.say = (t, who) => (S.lines.some((l) => l.who === who && t >= l.t && t < l.end - 0.05) ? 0.45 + 0.55 * Math.abs(Math.sin(t * 13)) : 0);
  K.mouth = (t, who, rest) => { const o = K.say(t, who); return o ? { open: o, wide: 0.5, talking: true } : rest; };
  K.move = (t, a) => [U.keys(t, a.map(([q, p]) => [q, p[0], ease.inOutQuad])), U.keys(t, a.map(([q, p]) => [q, p[1], ease.inOutQuad]))];
  K.u = (t, t0, d) => clamp((t - t0) / d);
  K.paper = (ctx, color) => ctx.drawImage(Studio.cache('paper' + color, (c) => { c.fillStyle = color; c.fillRect(0, 0, W, H); G.hatch(c, [0, 0, W, H], { color: 'rgba(0,0,0,0.035)', gap: 26 }); }), 0, 0, W, H);
  K.room = (ctx, wall = '#F7E3C0', win = [1470, 110]) => ctx.drawImage(Studio.cache('room' + wall + win, (c) => {
    c.fillStyle = wall; c.fillRect(0, 0, W, H); for (let i = 0; i < 16; i++) { c.fillStyle = 'rgba(232,140,80,0.10)'; c.fillRect(i * 125, 0, 62, 850); }
    G.poly(c, [[-40, 850], [W + 40, 850], [W + 40, H + 40], [-40, H + 40]], { fill: '#CF9A67', lw: 6, seed: 1, hatch: { color: 'rgba(110,60,20,0.18)', gap: 14 } });
    if (win) { const [x, y] = win; G.rrect(c, x, y, 340, 300, 16, { fill: '#BFE6F5', lw: 9, seed: 2 }); G.line(c, [[x + 170, y], [x + 170, y + 298]], { color: K.INK, lw: 8, seed: 3 }); G.line(c, [[x, y + 150], [x + 338, y + 150]], { color: K.INK, lw: 8, seed: 4 }); G.ellipse(c, x + 260, y + 75, 36, 36, { fill: '#FFD343', lw: 5, seed: 5 }); }
  }), 0, 0, W, H);
  K.park = (ctx, t = 0) => { ctx.drawImage(Studio.cache('park', (c) => { const g = c.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#A9DDF3'); g.addColorStop(1, '#E6F6EE'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      G.ellipse(c, 1640, 180, 80, 80, { fill: '#FFD343', lw: 6, seed: 6 }); G.poly(c, [[-40, 720], [420, 600], [980, 700], [1500, 590], [1960, 690], [1960, 1120], [-40, 1120]], { fill: '#8FCB8B', lw: 6, seed: 7, hatch: { color: 'rgba(20,90,40,0.14)', gap: 13 } }); G.poly(c, [[-40, 860], [1960, 860], [1960, 1120], [-40, 1120]], { fill: '#C9CED6', lw: 6, seed: 8 }); }), 0, 0, W, H);
    for (let i = 0; i < 3; i++) { const x = ((i * 760 + t * 14) % 2200) - 140, y = 130 + i * 70; G.ellipse(ctx, x, y, 100, 36, { fill: '#fff', lw: 5, seed: 10 + i }); G.ellipse(ctx, x + 40, y - 26, 58, 38, { fill: '#fff', lw: 5, seed: 14 + i }); } };
  K.sign = (ctx, t, t0, x, y, str, { size = 70, color = '#1E6FB0', w, out = 1e9 } = {}) => { const p = K.pop(t, t0) * (1 - K.u(t, out, 0.2)); if (p <= 0.01) return; const ww = w || G.measure(ctx, str, size) + size * 1.6; K.at(ctx, x, y, p, () => { G.tornPaper(ctx, -ww / 2, -size * 1.05, ww, size * 2.1, { fill: '#FFF8E4', seed: 14 }); G.text(ctx, str, 0, size * 0.32, { size, align: 'center', color }); }); };
  K.head = (ctx, t, t0, str, color = K.INK) => K.at(ctx, 960, 130, K.pop(t, t0), () => G.text(ctx, str, 0, 0, { size: 92, align: 'center', color }));
  K.tick = (ctx, x, y, k, s = 1) => { if (k > 0) G.line(ctx, [[x - 34 * s, y], [x - 8 * s, y + 28 * s], [x - 8 * s + 52 * s * k, y + 28 * s - 66 * s * k]], { color: '#2E9E63', lw: 16 * s, seed: 162 }); };
  K.cross = (ctx, x, y, k, s = 1) => { if (k <= 0) return; G.line(ctx, [[x - 32 * s, y - 32 * s], [x - 32 * s + 64 * s * k, y - 32 * s + 64 * s * k]], { color: '#D8315B', lw: 16 * s, seed: 163 }); if (k > 0.5) G.line(ctx, [[x + 32 * s, y - 32 * s], [x + 32 * s - 64 * s * k, y - 32 * s + 64 * s * k]], { color: '#D8315B', lw: 16 * s, seed: 164 }); };
  K.mono = (ctx, s, x, y, size, color) => { ctx.font = `600 ${size}px Mono`; ctx.fillStyle = color; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.fillText(s, x, y); return ctx.measureText(s).width; };
  const TOK = /("[^"]*"?|\b\d+\b|\b(?:for|in|if)\b|\bprint\b|[*+/])/;
  const color = (s) => (/^"/.test(s) ? '#5FD38D' : /^\d/.test(s) ? '#FFD343' : /^(for|in|if)$/.test(s) ? '#5AA9E6' : s === 'print' ? '#C3B1F5' : /^[*+/]$/.test(s) ? '#FF8A5B' : '#F4F7FB');
  // lines: [text, time it is typed, {hi: [from, to] highlight times, bad: time it turns red}]
  K.code = (ctx, t, x, y, w, h, t0, lines, { size = 60, gap = 1.7, dark = false } = {}) => K.at(ctx, x + w / 2, y + h / 2, K.pop(t, t0), () => {
    ctx.translate(-w / 2, -h / 2); G.rrect(ctx, 0, 0, w, h, 34, { fill: '#17263C', lw: 9, seed: 170 }); ['#FF7B7B', '#FFD343', '#5FD38D'].forEach((c, i) => G.ellipse(ctx, 50 + i * 42, 46, 12, 12, { fill: c, lw: 4, seed: 171 + i }));
    lines.forEach(([s, ts, o = {}], i) => { if (t < ts) return; const yy = 90 + size * 1.1 + i * size * gap, bad = o.bad && t > o.bad, on = (o.hi || []).some(([a, b]) => t >= a && t < b);
      if (on || bad) { ctx.fillStyle = bad ? 'rgba(255,90,110,0.28)' : 'rgba(255,211,67,0.18)'; ctx.fillRect(22, yy - size * 1.02, w - 44, size * 1.45); ctx.fillStyle = bad ? '#FF7B7B' : '#FFD343'; ctx.fillRect(22, yy - size * 1.02, 12, size * 1.45); }
      let left = Math.floor((t - ts) / 0.03), xx = 62; for (const part of s.split(TOK).filter(Boolean)) { const p = part.slice(0, Math.max(0, left)); left -= part.length; K.mono(ctx, p, xx, yy, size, color(part)); xx += ctx.measureText(part).width; } }); });
  K.screen = (ctx, t, t0, x, y, str, { size = 90, color = '#5FD38D', w = 420, h = 200 } = {}) => K.at(ctx, x, y, K.pop(t, t0), () => { G.rrect(ctx, -w / 2, -h / 2, w, h, 24, { fill: '#0B111C', lw: 8, seed: 195 }); ctx.font = `600 ${size}px Mono`; const m = ctx.measureText(str).width; K.mono(ctx, str, -m / 2, size * 0.34, size, color); });
  K.laptop = (ctx, x, y, s = 1, face = 'smile') => K.at(ctx, x, y, s, () => { G.rrect(ctx, -170, -255, 340, 215, 18, { fill: '#40536E', lw: 7, seed: 80 }); G.rrect(ctx, -146, -233, 292, 170, 10, { fill: '#17263C', lw: 5, seed: 81 }); if (face) { for (const k of [-1, 1]) { ctx.fillStyle = '#8FF0E0'; ctx.beginPath(); ctx.ellipse(k * 52, -164, 18, 21, 0, 0, 7); ctx.fill(); } G.line(ctx, face === 'smile' ? [[-24, -108], [0, -102], [24, -108]] : [[-24, -98], [0, -110], [24, -98]], { color: '#8FF0E0', lw: 8, seed: 82 }); } G.rrect(ctx, -220, -34, 440, 34, 12, { fill: '#9FB2C6', lw: 6, seed: 83 }); });
  K.film = (scenes) => { const draw = Shots.film(scenes.map((f, i) => ({ at: S.cuts[i][1], draw: f, ...(i ? { in: { type: 'push', dur: 0.4 } } : {}) })), { end: S.DURATION });
    Studio.film({ async init() { await Studio.loadFont('Mono', 'mono.woff2', 600); }, draw(ctx, t) { draw(ctx, t);
      if (t < 1) { ctx.globalAlpha = t < 0.6 ? 1 : clamp((1 - t) / 0.4); ctx.fillStyle = '#1E6FB0'; ctx.fillRect(0, 0, W, H); const z = Math.min(190, (190 * 1600) / G.measure(ctx, S.title, 190)); G.text(ctx, S.title, 960, 570, { size: z, align: 'center', color: '#FFF8E4' }); ctx.globalAlpha = 1; }
      Subs.draw(ctx, t, S.subtitles, { style: 'box', size: 50, y: 1012 }); }, post: { paper: 0.25, vignette: 0.12, grain: 0 }, fadeOut: 0.8 }); };
})();
