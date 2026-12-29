(function () {
  const { U, G, Kit: K, Studio } = globalThis, INK = K.INK, Z = -99; // Z: everything has already popped in
  // Big thumbnail words: dark outline, then colour.
  const big = (ctx, s, x, y, size, color = '#FFF8E4', align = 'left', rot = -0.03) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); for (let i = 0; i < 20; i++) { const a = i * 0.314; G.text(ctx, s, Math.cos(a) * size * 0.075, Math.sin(a) * size * 0.075 + size * 0.02, { size, align, color: INK }); } G.text(ctx, s, 0, 0, { size, align, color }); ctx.restore(); };
  const full = (ctx, c) => { K.paper(ctx, c); };
  const bolt = (ctx, x, y, s, o = {}, legs = true) => { if (legs) K.bolt.legs(ctx, x, y, s); K.bolt(ctx, { x, y, s, t: 1, eyes: 'happy', handL: [x - 190 * s, y - 130 * s], handR: [x + 190 * s, y - 130 * s], ...o })(); };
  const logo = (ctx) => { full(ctx, '#FFD343'); bolt(ctx, 960, 1390, 2.35, { handL: [380, 1300], handR: [1540, 1300] }, false); };
  const banner = (ctx) => { // YouTube shows only the middle 1160 x 317 on phones
    full(ctx, '#1E6FB0'); G.poly(ctx, [[-40, 740], [500, 700], [1100, 745], [1960, 700], [1960, 1120], [-40, 1120]], { fill: '#8FCB8B', lw: 7, seed: 7 });
    big(ctx, 'Python Developer', 960, 520, 146, '#FFF8E4', 'center', 0); big(ctx, 'Bootcamp', 960, 668, 146, '#FFD343', 'center', 0);
    K.leo(ctx, { x: 215, y: 985, s: 1.3, look: 1, eyes: 'happy', mouth: 'grin', gesture: 'wave' }); bolt(ctx, 1700, 890, 0.95, { handL: [1500, 590] });
  };
  const learn = (ctx) => { K.park(ctx, 0); K.bike(ctx, 1600, 830, 0.95, 1.2, 0); K.leo(ctx, { x: 1130, y: 985, s: 1.3, pose: 'floor', eyes: 'closed', brows: 'worried', mouth: 'wavy' }); for (let i = 0; i < 4; i++) G.star(ctx, 985 + i * 97, 560 - (i % 3 ? 45 : 0), 32, { fill: '#FFD343', seed: 20 + i }); big(ctx, "Watching", 70, 270, 235); big(ctx, "isn't learning", 70, 475, 190, '#FFD343'); };
  const robot = (ctx) => { full(ctx, '#8ED1C6'); G.rrect(ctx, -30, 830, 1980, 300, 10, { fill: '#C98452', lw: 8, seed: 3 }); K.leo(ctx, { x: 420, y: 1190, s: 1.3, look: 1, eyes: 'wide', brows: 'worried', mouth: 'wavy', gesture: 'shrug' }); bolt(ctx, 1520, 830, 1.35, { handL: [1200, 700], handR: [1770, 560] }, false); K.slice(ctx, 1010, 850, 1.5); K.jar(ctx, 1010, 782, { s: 1.35 }); big(ctx, 'Computers', 60, 240, 215); big(ctx, 'never guess', 60, 440, 215, '#FFD343'); };
  const why = (ctx) => { K.park(ctx, 0); K.van(ctx, 1230, 985, 1.4, 0, { label: 'Python' }); K.sofa(ctx, 1080, 505, 0.85, 0); K.leo(ctx, { x: 330, y: 1050, s: 1.15, look: 1, eyes: 'happy', mouth: 'grin', gesture: 'cheer' }); big(ctx, 'Why', 60, 270, 240); big(ctx, 'Python?', 520, 256, 240, '#FFD343'); };
  const press = (ctx) => { full(ctx, '#F0A6A0'); K.code(ctx, 9, 70, 530, 1010, 440, Z, [['print("Hello")', Z], ['print(10 / 0)', Z, { bad: 0 }]], { size: 100 }); bolt(ctx, 1560, 850, 1.4, { eyes: 'wide', handL: [1270, 500], handR: [1840, 500] }); big(ctx, 'What happens', 60, 230, 200); big(ctx, 'when you press Run?', 60, 410, 152, '#FFD343'); };
  const stuck = (ctx) => { K.room(ctx, '#E9A45E', null); K.lamp(ctx, 1000, 960, 0, 1.45); K.leo(ctx, { x: 1450, y: 1045, s: 1.75, look: -1, eyes: 'wide', brows: 'determined', mouth: 'open', handL: [-150, -330] }); ctx.save(); ctx.translate(1450 - 150 * 1.75, 1045 - 330 * 1.75); ctx.rotate(-0.4); G.rrect(ctx, -20, -230, 40, 270, 9, { fill: '#C98452', lw: 8, seed: 1 }); G.rrect(ctx, -110, -300, 220, 100, 14, { fill: '#7E93A8', lw: 9, seed: 2 }); ctx.restore(); K.leo; big(ctx, 'Stuck?', 60, 290, 280); big(ctx, 'Do this!', 60, 540, 230, '#FFD343'); };
  const all = [logo, banner, learn, robot, why, press, stuck];
  Studio.film({ async init() { await Studio.loadFont('Mono', 'mono.woff2', 600); }, draw(ctx, t) { all[Math.min(6, Math.floor(t))](ctx); }, post: { paper: 0.15, vignette: 0, grain: 0 }, fadeOut: 0 });
})();
