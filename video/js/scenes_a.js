// scenes_a.js — flat 2D cut-out primitives (figures, clouds, plane, skylines) + hook / Hydra scenes.
'use strict';
// ---------- flat figure (silhouette-ish, cut-out limbs) ----------
// o: {h, col, rim, rimA, facing, pose:'stand'|'walk'|'push'|'fall'|'run'|'slash'|'kneel'|'arms', ph, helmet:'cap', shield, claws, coat, hat, cape, glow}
function person(c, x, y, o = {}) {
  const h = o.h || 400, col = o.col || '#15141a', f = o.facing || 1, ph = o.ph || 0, pose = o.pose || 'stand';
  const hip = [0, -h * .5], sh = [0, -h * .82], head = [0, -h * .92];
  let lL = [[-.03, 0], [-.05, .5]], lR = [[.03, 0], [.05, .5]], aL = [[-.05, -.82], [-.1, -.5]], aR = [[.05, -.82], [.1, -.5]], lean = 0;
  const L = (p0, ang, len) => [p0[0] + Math.sin(ang) * len, p0[1] + Math.cos(ang) * len];
  let angs = { l1: .05, l2: -.05, a1: .12, a2: -.12, k1: 0, k2: 0, e1: 0, e2: 0 };
  if (pose === 'walk' || pose === 'run') { const s = Math.sin(ph), m = pose === 'run' ? .7 : .4; angs = { l1: s * m, l2: -s * m, a1: -s * m * .8, a2: s * m * .8, k1: Math.max(0, -s) * .8, k2: Math.max(0, s) * .8, e1: -.4, e2: -.4 }; lean = pose === 'run' ? .12 : .03; }
  if (pose === 'push') angs = { l1: .35, l2: -.25, a1: 1.45, a2: 1.35, k1: 0, k2: .3, e1: 0, e2: 0 }, lean = .2;
  if (pose === 'fall') angs = { l1: .6 + Math.sin(ph) * .3, l2: -.5 + Math.cos(ph) * .3, a1: 2.4 + Math.sin(ph * 1.3) * .4, a2: -2.2 + Math.cos(ph) * .4, k1: .5, k2: .4, e1: .6, e2: -.6 }, lean = 0;
  if (pose === 'slash') angs = { l1: .5, l2: -.4, a1: 2.2 - ph, a2: .6 + ph * .5, k1: .3, k2: .5, e1: -.2, e2: .4 }, lean = .25;
  if (pose === 'arms') angs = { l1: .18, l2: -.18, a1: 2.6, a2: -2.6, k1: 0, k2: 0, e1: .2, e2: -.2 };
  if (pose === 'kneel') angs = { l1: 1.4, l2: -.1, a1: .3, a2: .2, k1: -1.4, k2: 1.5, e1: .3, e2: .3 }, lean = .1;
  if (pose === 'hang') angs = { l1: .02, l2: -.02, a1: .05, a2: -.05, k1: 0, k2: 0, e1: 0, e2: 0 };
  c.save(); c.translate(x, y); c.scale(f, 1); c.rotate(lean + (o.rot || 0));
  const draw = (fill, dx, dy) => {
    c.save(); c.translate(dx, dy); c.fillStyle = fill; c.strokeStyle = fill; c.lineCap = 'round'; c.lineJoin = 'round';
    const limb = (p0, a1, a2, len, wdt) => { const k = L(p0, a1, len * .5), e = L(k, a1 + a2, len * .5); c.lineWidth = wdt; c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(k[0], k[1]); c.lineTo(e[0], e[1]); c.stroke(); return e; };
    const hp = [hip[0], hip[1] + (pose === 'kneel' ? h * .15 : 0)];
    // back leg/arm, torso, front leg/arm
    limb(hp, angs.l2, angs.k2, h * .5, h * .085);
    limb([sh[0], sh[1] + h * .02], angs.a2 + Math.PI * 0, -angs.e2, h * .4, h * .065);
    if (o.cape) { c.beginPath(); c.moveTo(-h * .08, sh[1]); c.quadraticCurveTo(-h * .25 - Math.sin(o.t || 0) * h * .05, hip[1], -h * .2, hip[1] + h * .3); c.lineTo(h * .02, hip[1] + h * .25); c.closePath(); c.fill(); }
    if (o.coat) { c.beginPath(); c.moveTo(-h * .1, sh[1]); c.lineTo(h * .1, sh[1]); c.lineTo(h * .13, hip[1] + h * .22); c.lineTo(-h * .13, hip[1] + h * .22); c.closePath(); c.fill(); }
    rr(c, -h * .1, sh[1] - h * .02, h * .2, hp[1] - sh[1] + h * .04, h * .05); c.fill();
    if (o.shield && !o.shieldFront) { ell(c, -h * .02, (sh[1] + hp[1]) / 2, h * .13, h * .13); c.fill(); }
    limb(hp, angs.l1, angs.k1, h * .5, h * .085);
    const hand = limb([sh[0], sh[1] + h * .02], angs.a1, angs.e1, h * .4, h * .065);
    if (o.claws) { c.lineWidth = h * .008; for (let i = -1; i <= 1; i++) { const a = angs.a1 + angs.e1 + i * .08; c.beginPath(); c.moveTo(hand[0], hand[1]); c.lineTo(hand[0] + Math.sin(a) * h * .16, hand[1] + Math.cos(a) * h * .16); c.stroke(); } }
    c.beginPath(); c.moveTo(-h * .025, sh[1]); c.lineTo(h * .025, sh[1]); c.lineTo(h * .02, head[1] + h * .04); c.lineTo(-h * .02, head[1] + h * .04); c.fill();
    ell(c, head[0], head[1], h * .058, h * .068); c.fill();
    if (o.hat) { ell(c, 0, head[1] - h * .045, h * .11, h * .02); c.fill(); rr(c, -h * .06, head[1] - h * .11, h * .12, h * .07, h * .02); c.fill(); }
    if (o.helmet === 'cap') { c.beginPath(); c.moveTo(-h * .055, head[1] - h * .01); c.lineTo(-h * .1, head[1] - h * .06); c.lineTo(-h * .05, head[1] - h * .04); c.fill(); c.beginPath(); c.moveTo(h * .055, head[1] - h * .01); c.lineTo(h * .1, head[1] - h * .06); c.lineTo(h * .05, head[1] - h * .04); c.fill(); }
    if (o.ears) { c.beginPath(); c.moveTo(-h * .05, head[1] - h * .03); c.lineTo(-h * .09, head[1] - h * .13); c.lineTo(-h * .02, head[1] - h * .06); c.fill(); c.beginPath(); c.moveTo(h * .05, head[1] - h * .03); c.lineTo(h * .09, head[1] - h * .13); c.lineTo(h * .02, head[1] - h * .06); c.fill(); }
    if (o.shield && o.shieldFront) { ell(c, h * .09, (sh[1] + hp[1]) / 2, h * .15, h * .15); c.fill(); }
    c.restore();
  };
  if (o.glow) { c.shadowColor = o.glow; c.shadowBlur = (o.glowR || 40) * S; }
  if (o.rim) { c.globalAlpha = o.rimA ?? .9; draw(o.rim, -h * .008 * (o.rimDir || 1), -h * .006); c.globalAlpha = 1; c.shadowColor = 'transparent'; }
  draw(col, 0, 0);
  if (o.eyes) { c.fillStyle = o.eyes; c.shadowColor = o.eyes; c.shadowBlur = 20 * S; ell(c, h * .02, -h * .925, h * .012, h * .006); c.fill(); ell(c, -h * .02, -h * .925, h * .012, h * .006); c.fill(); }
  c.restore();
}
// ---------- clouds ----------
function cloudBank(c, t, y, sc, col, top, speed, seed, dir = -1) {
  const r = mulberry(seed), n = 14, span = W * 2.2;
  for (let i = 0; i < n; i++) {
    const bx = r() * span, by = y + (r() - .5) * 60 * sc, rad = (90 + r() * 120) * sc;
    let x = ((bx + dir * t * speed) % span + span) % span - W * .5;
    c.fillStyle = lg(c, 0, by - rad, 0, by + rad, [[0, top], [.55, col], [1, col]]);
    for (let k = 0; k < 4; k++) { const ox = (k - 1.5) * rad * .7, oy = Math.abs(k - 1.5) * rad * .25; ell(c, x + ox, by + oy, rad * (1 - Math.abs(k - 1.5) * .18), rad * .62 * (1 - Math.abs(k - 1.5) * .15)); c.fill(); }
  }
  c.fillStyle = col; c.fillRect(-10, y + 40 * sc, W + 20, H);
}
function nightSky(c, t, top = '#0b1426', bot = '#2a3550', moon = true, mx = W * .78, my = H * .2) {
  c.fillStyle = lg(c, 0, 0, 0, H, [[0, top], [1, bot]]); c.fillRect(0, 0, W, H);
  const r = mulberry(4); c.fillStyle = '#fff'; for (let i = 0; i < 120; i++) { c.globalAlpha = .2 + .5 * Math.abs(Math.sin(t * 2 + i)); circ(c, r() * W, r() * H * .6, r() * 1.6); c.fill(); } c.globalAlpha = 1;
  if (moon) { glowSpot(c, mx, my, 260, '#cfd8ff', .25); c.fillStyle = '#e9ecf2'; circ(c, mx, my, 70); c.fill(); c.fillStyle = 'rgba(160,170,190,.35)'; circ(c, mx - 20, my + 10, 16); c.fill(); circ(c, mx + 22, my - 18, 9); c.fill(); }
}
// military transport plane, side view, nose to the right; t = prop spin
function plane(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s); c.rotate(o.rot || 0);
  const body = o.col || '#3b4352', dark = '#262b35', lite = o.lite || '#5c6678';
  // far wing + engines
  c.fillStyle = dark; poly(c, [[-40, -40], [140, -40], [60, -150], [10, -150]]); c.fill();
  // tail
  c.fillStyle = body; poly(c, [[-380, -30], [-300, -60], [-430, -230], [-480, -230]]); c.fill();
  poly(c, [[-470, -40], [-330, -50], [-330, -20], [-470, -10]]); c.fill();
  // fuselage
  c.fillStyle = lg(c, 0, -90, 0, 70, [[0, lite], [.45, body], [1, dark]]);
  c.beginPath(); c.moveTo(-440, -40); c.lineTo(-300, -80); c.lineTo(300, -85); c.quadraticCurveTo(470, -80, 500, -10); c.quadraticCurveTo(470, 50, 300, 60); c.lineTo(-250, 60); c.lineTo(-440, 0); c.closePath(); c.fill();
  // cockpit windows + windows
  c.fillStyle = o.win || '#ffd98a'; poly(c, [[395, -62], [455, -55], [470, -30], [400, -35]]); c.fill();
  for (let i = 0; i < 9; i++) { c.globalAlpha = .7; circ(c, -180 + i * 55, -30, 9); c.fill(); } c.globalAlpha = 1;
  // near wing
  c.fillStyle = lg(c, 0, -60, 0, 0, [[0, lite], [1, body]]); poly(c, [[-60, -55], [120, -60], [170, 40], [60, 45]]); c.fill();
  // engines + props
  [[-10, -50], [90, -52]].forEach(([ex, ey], i) => { c.fillStyle = dark; rr(c, ex - 10, ey - 18, 110, 34, 14); c.fill(); c.save(); c.translate(ex + 105, ey); c.fillStyle = 'rgba(200,210,230,.25)'; ell(c, 0, 0, 10, 70 * Math.abs(Math.cos(t * 40 + i))); c.fill(); c.fillStyle = 'rgba(200,210,230,.12)'; ell(c, 0, 0, 8, 75); c.fill(); c.restore(); });
  // blinking lights
  if (Math.sin(t * 6) > .6) { glowSpot(c, -470, -230, 40, '#ff3030', .9); }
  glowSpot(c, 160, 40, 30, '#9fff9f', .5 + .4 * Math.sin(t * 3));
  c.restore();
}
function skyline(c, y, col, seed, t = 0, o = {}) { // flat city skyline with lit windows
  const r = mulberry(seed); let x = -20; c.fillStyle = col;
  while (x < W + 20) { const w = 60 + r() * 140, h = (o.hmin || 120) + r() * (o.hvar || 380); c.fillStyle = col; c.fillRect(x, y - h, w, h + 400); if (r() < .3) { c.fillRect(x + w * .4, y - h - 60, 6, 60); }
    if (o.win) { for (let wy = y - h + 20; wy < y - 10; wy += 26) for (let wx = x + 10; wx < x + w - 14; wx += 22) { const on = hash2(wx, wy + seed) < (o.lit ?? .35); if (on) { c.fillStyle = rgba(o.win, .5 + .4 * hash2(wx * 3, wy)); c.fillRect(wx, wy, 10, 14); } } c.fillStyle = col; }
    x += w + 4; }
}
function ground(c, y, top, bot) { c.fillStyle = lg(c, 0, y, 0, H, [[0, top], [1, bot]]); c.fillRect(0, y, W, H - y); }

// ================= HOOK =================
SC.sky = (c, p) => { // a:{view:'wide'|'side'|'down', fall}
  const t = p.t, a = p.a, u = p.u;
  nightSky(c, t, '#070c18', '#26304a', a.view !== 'down');
  if (a.view === 'down') { // looking down from the ramp: clouds far below, body falls away
    clear(c, '#1b2235'); cloudBank(c, t, H * .25, 1.3, '#3b465f', '#56627c', 80, 3, 1); cloudBank(c, t, H * .55, 1.8, '#2c3550', '#47536e', 160, 5, 1);
    const s = lerp(1, .08, E.outC(u)), x = W / 2 + Math.sin(t * 2) * 40 * s, y = H * .35 + u * 260;
    person(c, x, y, { h: 520 * s, pose: 'fall', ph: t * 6, col: '#0c0d12', rim: '#7c8db0' });
    // ramp edge foreground
    c.fillStyle = '#121419'; poly(c, [[0, H], [0, H - 140], [W, H - 90], [W, H]]); c.fill(); c.fillStyle = '#c9a03a'; for (let i = 0; i < 14; i++) { poly(c, [[i * 150, H - 135 + i * 3.5], [i * 150 + 70, H - 132 + i * 3.5], [i * 150 + 40, H - 118 + i * 3.5], [i * 150 - 30, H - 121 + i * 3.5]]); c.fill(); }
    speedLines(c, t, W / 2, H * .4, '#c8d4f0', .2);
    return;
  }
  cloudBank(c, t, H * .62, .9, '#2e3750', '#4f5b78', 30, 1);
  if (a.view === 'side') { const x = lerp(W * 1.25, -W * .25, E.ioQ(u)); plane(c, x, H * .45 + Math.sin(t * 2) * 10, 1.6, t); cloudBank(c, t * 3, H * .82, 1.5, '#1f2639', '#3a4560', 220, 7); speedLines(c, t, x, H * .45, '#fff', .08); }
  else { const s = lerp(.35, .7, u); plane(c, lerp(W * .2, W * .55, u), H * .42 + Math.sin(t * 1.5) * 8, s, t); cloudBank(c, t, H * .8, 1.3, '#1d2436', '#38425c', 90, 2); }
  cloudBank(c, t, H * 1.0, 1.8, '#151a28', '#2b3349', 160, 9);
  drift(c, t, { n: 40, seed: 2, col: '#dfe6ff', size: 1.5, vx: -400, vy: 0, alpha: .3 });
};
function cabinBG(c, t, o = {}) { // cargo hold interior, red light, rear ramp at the right
  const red = o.light ?? 1, open = o.open || 0;
  c.fillStyle = '#120c0e'; c.fillRect(0, 0, W, H);
  // ribs, perspective toward vanishing point
  const vx = W * .72, vy = H * .48;
  c.fillStyle = '#2a1a1c'; poly(c, [[0, 0], [W, 0], [vx + 260, vy - 200], [vx - 260, vy - 200]]); c.fill();
  c.fillStyle = '#1a1214'; poly(c, [[0, H], [W, H], [vx + 260, vy + 200], [vx - 260, vy + 200]]); c.fill();
  c.fillStyle = '#221517'; poly(c, [[0, 0], [vx - 260, vy - 200], [vx - 260, vy + 200], [0, H]]); c.fill();
  for (let i = 0; i < 8; i++) { const k = i / 8, x = lerp(0, vx - 260, k * k * .9 + k * .1); c.strokeStyle = '#3a2427'; c.lineWidth = 18 * (1 - k * .8); c.beginPath(); c.moveTo(x, lerp(0, vy - 200, k)); c.lineTo(x, lerp(H, vy + 200, k)); c.stroke(); }
  // ramp door (far wall) — opens to sky
  c.fillStyle = '#2b1c1e'; c.fillRect(vx - 260, vy - 200, 520, 400);
  if (open > 0) { c.save(); c.beginPath(); c.rect(vx - 250, vy - 190 + 380 * (1 - open) * 0, 500, 380 * open); c.clip(); nightSky(c, t, '#16203a', '#3c4a6a', true, vx + 150, vy - 100); cloudBank(c, t * 2, vy + 120, .6, '#3c4660', '#5a6680', 120, 4); c.restore();
    c.fillStyle = '#3a2a2c'; c.fillRect(vx - 260, vy - 200 + 380 * open, 520, 12); }
  // red lamp
  const fl = .75 + .25 * Math.sin(t * 9) * Math.sin(t * 2.3);
  glowSpot(c, W * .32, 70, 520, '#ff2a1a', .45 * red * fl); c.fillStyle = '#ff5a40'; rr(c, W * .32 - 30, 40, 60, 26, 8); c.fill();
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(255,70,60,${.35 * red})`; c.fillRect(0, 0, W, H); c.restore();
  // cargo net + bench
  c.strokeStyle = 'rgba(80,60,50,.6)'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(60 + i * 40, 260); c.lineTo(60 + i * 40, 760); c.stroke(); c.beginPath(); c.moveTo(60, 260 + i * 60); c.lineTo(400, 260 + i * 60); c.stroke(); }
  c.fillStyle = '#1e1416'; c.fillRect(0, 800, 600, 40);
  // door light indicator
  glowSpot(c, vx + 300, vy - 160, 60, o.green ? '#3aff6a' : '#ff3a3a', .9);
}
SC.cabin = (c, p) => { // a:{v:'wide'|'partner'|'feet'|'door'|'push'|'edge'}
  const t = p.t, u = p.u, a = p.a, v = a.v || 'wide';
  const shake = (hash(Math.floor(t * 20)) - .5) * 4;
  c.save(); c.translate(shake, shake * .5);
  if (v === 'wide') { cam(c, { z: 1.0 + u * .12, cx: W * .6 }, () => { cabinBG(c, t); person(c, W * .86, H * .9, { h: 430, col: '#16121a', rim: '#ff6a50' }); person(c, W * .42, H * 1.08, { h: 900, col: '#0e0b10', rim: '#ff5a40', helmet: 'cap', shield: true, facing: 1 }); }); }
  if (v === 'partner') { cam(c, { z: 1.1 + u * .1, cx: W * .7 }, () => { cabinBG(c, t, { light: .8 }); person(c, W * .72, H * 1.02, { h: 760, col: '#191419', rim: '#ff7a60', facing: -1 }); }); }
  if (v === 'face') { // partner close-up: flat vector face, half in red cabin light, trusting half-smile
    cabinBG(c, t, { light: .7 }); const z = 1 + u * .08; c.save(); c.translate(W * .56 + u * 20, H * .6); c.scale(z, z);
    c.fillStyle = '#15141b'; rr(c, -360, 190, 720, 420, 140); c.fill(); // jacket
    c.fillStyle = '#23222b'; poly(c, [[-120, 190], [0, 300], [120, 190], [70, 180], [0, 240], [-70, 180]]); c.fill(); // collar
    c.fillStyle = '#9c6f58'; rr(c, -62, 90, 124, 130, 34); c.fill(); // neck
    c.fillStyle = '#c99476'; c.beginPath(); c.moveTo(-150, -120); c.quadraticCurveTo(-170, 60, -90, 140); c.quadraticCurveTo(0, 200, 90, 140); c.quadraticCurveTo(170, 60, 150, -120); c.quadraticCurveTo(0, -260, -150, -120); c.fill(); // head
    c.fillStyle = '#b07e62'; ell(c, -158, -20, 24, 44); c.fill(); ell(c, 158, -20, 24, 44); c.fill(); // ears
    const sh = lg(c, -150, 0, 160, 0, [[0, 'rgba(40,20,30,.0)'], [.45, 'rgba(40,20,30,.05)'], [.62, 'rgba(60,16,22,.55)'], [1, 'rgba(30,8,14,.75)']]);
    c.fillStyle = sh; c.beginPath(); c.moveTo(-150, -120); c.quadraticCurveTo(-170, 60, -90, 140); c.quadraticCurveTo(0, 200, 90, 140); c.quadraticCurveTo(170, 60, 150, -120); c.quadraticCurveTo(0, -260, -150, -120); c.fill();
    c.fillStyle = '#2b201c'; c.beginPath(); c.moveTo(-160, -60); c.quadraticCurveTo(-180, -230, 0, -235); c.quadraticCurveTo(180, -230, 160, -60); c.quadraticCurveTo(120, -150, 30, -140); c.quadraticCurveTo(-90, -150, -160, -60); c.fill(); // hair
    const blink = (t % 2.2) > 2.05 ? .15 : 1;
    c.fillStyle = '#efe4da'; ell(c, -60, -30, 26, 13 * blink); c.fill(); ell(c, 60, -30, 26, 13 * blink); c.fill();
    c.fillStyle = '#2a1c16'; ell(c, -56, -30, 11, 11 * blink); c.fill(); ell(c, 56, -30, 11, 11 * blink); c.fill();
    c.strokeStyle = '#2b201c'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-98, -70); c.quadraticCurveTo(-60, -84, -28, -72); c.stroke(); c.beginPath(); c.moveTo(28, -72); c.quadraticCurveTo(60, -84, 98, -70); c.stroke();
    c.fillStyle = 'rgba(90,50,40,.45)'; poly(c, [[0, -30], [-20, 40], [16, 44]]); c.fill(); // nose shade
    c.strokeStyle = '#6e3a30'; c.lineWidth = 7; c.beginPath(); c.moveTo(-42, 92); c.quadraticCurveTo(0, 108 + Math.sin(t * 2) * 2, 46, 86); c.stroke(); // half-smile
    c.strokeStyle = 'rgba(255,110,80,.8)'; c.lineWidth = 6; c.beginPath(); c.moveTo(152, -110); c.quadraticCurveTo(168, 60, 92, 140); c.stroke(); // red rim
    c.restore(); glowSpot(c, W * .85, H * .25, 300, '#ff3c32', .2);
  }
  if (v === 'feet') { // low angle: boots walking slowly on the ribbed floor
    c.fillStyle = '#140d0f'; c.fillRect(0, 0, W, H); cabinBG(c, t, { light: .9 }); c.fillStyle = '#1a1113'; c.fillRect(0, H * .66, W, H);
    for (let i = 0; i < 14; i++) { c.fillStyle = i % 2 ? '#24181a' : '#1d1315'; c.fillRect(0, H * .66 + i * 30, W, 15); }
    const step = t * 1.6; [0, 1].forEach(k => { const ph = step + k * .5, fr = ph % 1, lift = Math.sin(fr * Math.PI) * (fr < .5 ? 60 : 0); const x = W * .2 + Math.floor(ph) * 380 + E.ioQ(Math.min(1, fr * 2)) * 380 - k * 190 + u * 60;
      c.fillStyle = '#0c0a0e'; rr(c, x - 60, H * .2 - lift, 120, H * .55, 30); c.fill(); c.fillStyle = '#2a1f24'; rr(c, x - 90, H * .72 - lift, 220, 90, 30); c.fill(); c.fillStyle = 'rgba(255,90,70,.35)'; c.fillRect(x - 60, H * .2 - lift, 10, H * .5); });
  }
  if (v === 'door') { // ramp door opens, wind rushes
    const op = E.ioC(clamp(u * 1.4)); cam(c, { z: 1.25 - u * .1, cx: W * .72, cy: H * .5 }, () => { cabinBG(c, t, { open: op, green: true }); person(c, W * .66, H * .82, { h: 300, col: '#1a1418', rim: '#9fb0e0', facing: 1 }); });
    drift(c, t, { n: 90, seed: 31, col: '#dfe6ff', size: 2, vx: -900, vy: 40, alpha: .4 });
  }
  if (v === 'push') { // Cap shoves the partner out of the open ramp
    const q = clamp(u * 1.6), pu = E.inQ(clamp((u - .2) / .4));
    cam(c, { z: 1.25, cx: W * .72, cy: H * .5 }, () => { cabinBG(c, t, { open: 1, green: true });
      person(c, W * .66 + pu * 140, H * .82 - pu * 40, { h: 300 * (1 - pu * .3), col: '#1a1418', rim: '#9fb0e0', pose: pu > .2 ? 'fall' : 'stand', ph: t * 5, rot: pu * 1.2 });
      person(c, lerp(W * .45, W * .6, E.outC(q)), H * .95, { h: 520, col: '#0e0b10', rim: '#ff5a40', helmet: 'cap', shield: true, pose: q > .3 ? 'push' : 'walk', ph: t * 6 }); });
    drift(c, t, { n: 90, seed: 31, col: '#dfe6ff', size: 2, vx: -900, vy: 40, alpha: .4 });
  }
  if (v === 'edge') { // Cap at the edge, from behind, wind whipping
    cam(c, { z: 1.4 + u * .15, cx: W * .72, cy: H * .52 }, () => { cabinBG(c, t, { open: 1, green: true, light: .6 }); person(c, W * .7 + Math.sin(t * 7) * 2, H * .8, { h: 380, col: '#0b0a0e', rim: '#9fb0e0', helmet: 'cap', shield: true, rimA: .6 }); });
    drift(c, t, { n: 110, seed: 41, col: '#dfe6ff', size: 2, vx: -1100, vy: 30, alpha: .35 });
  }
  c.restore();
};
// extreme close profile: helmet silhouette with red rim; mouth whispers
SC.profile = (c, p) => {
  const t = p.t, u = p.u, a = p.a; clear(c, '#050304');
  const z = (a.z0 || 1) + u * (a.dz || .15), dark = a.dark || 0;
  c.save(); c.translate(W * .52, H * .55); c.scale(z, z);
  const fl = .7 + .3 * Math.sin(t * 9) * Math.sin(t * 2.3);
  glowSpot(c, 420, -300, 700, '#ff2a1a', .35 * fl * (1 - dark));
  c.fillStyle = '#0a0709'; c.beginPath(); c.moveTo(-700, 700); c.lineTo(-600, -200); c.quadraticCurveTo(-500, -600, -50, -620); c.quadraticCurveTo(250, -610, 300, -380);
  c.lineTo(330, -240); c.lineTo(420, -150); c.lineTo(350, -110); c.lineTo(370, -40); c.quadraticCurveTo(372, 0, 350, 10); c.lineTo(365, 50); c.quadraticCurveTo(340, 120, 260, 170); c.lineTo(250, 260); c.quadraticCurveTo(200, 360, 60, 380); c.lineTo(100, 700); c.closePath(); c.fill();
  // rim light along the face edge
  c.strokeStyle = `rgba(255,80,60,${.85 * fl * (1 - dark)})`; c.lineWidth = 6; c.shadowColor = '#ff3a2a'; c.shadowBlur = 20 * S; c.beginPath(); c.moveTo(300, -380); c.lineTo(330, -240); c.lineTo(420, -150); c.lineTo(350, -110); c.lineTo(370, -40); c.quadraticCurveTo(372, 0, 350, 10); c.lineTo(365, 50); c.quadraticCurveTo(340, 120, 260, 170); c.stroke(); c.shadowColor = 'transparent';
  // helmet wing + mask edge
  c.fillStyle = '#1a1214'; poly(c, [[-80, -420], [-330, -470], [-120, -330]]); c.fill(); c.strokeStyle = 'rgba(255,90,70,.4)'; c.lineWidth = 3; c.stroke();
  // eye glint
  glowSpot(c, 230, -250, 40, '#ffd0c0', .5 * (1 - dark));
  // whisper mouth movement
  if (a.talk) { const m = Math.max(0, Math.sin(t * 14)) * 8; c.fillStyle = '#000'; ell(c, 345, 40, 18, 3 + m); c.fill(); }
  c.restore();
  if (dark) { c.fillStyle = `rgba(0,0,0,${dark})`; c.fillRect(0, 0, W, H); }
};
// own Hydra-like emblem: skull with six tentacles (not the official logo)
function hydraSkull(c, x, y, s, t, col = '#c3202a') {
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.strokeStyle = col; c.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const a = Math.PI * .15 + i / 5 * Math.PI * .7; c.lineWidth = 34; c.beginPath(); c.moveTo(Math.cos(a) * 120, Math.sin(a) * 80 + 60); const w = Math.sin(t * 2 + i) * 30; c.bezierCurveTo(Math.cos(a) * 260 + w, Math.sin(a) * 200 + 60, Math.cos(a) * 280 - w, Math.sin(a) * 300 + 120, Math.cos(a) * 360 + w * .5, Math.sin(a) * 300 + 40); c.stroke(); circ(c, Math.cos(a) * 360 + w * .5, Math.sin(a) * 300 + 40, 22); c.fill(); }
  ell(c, 0, -40, 190, 200); c.fill(); rr(c, -110, 90, 220, 110, 30); c.fill();
  c.fillStyle = '#0a0506'; ell(c, -70, -30, 55, 62); c.fill(); ell(c, 70, -30, 55, 62); c.fill(); poly(c, [[0, 30], [-26, 80], [26, 80]]); c.fill();
  for (let i = -2; i <= 2; i++) c.fillRect(i * 38 - 8, 130, 16, 60);
  c.restore();
}
SC.hydra = (c, p) => { const t = p.t, u = p.u; clear(c, '#0a0405'); rays(c, W / 2, H / 2, t, '#b3202a', 16, 1400, .18); const s = E.outB(clamp(t / .4)) * (1 + u * .08); hydraSkull(c, W / 2, H * .45, s * 1.1, t); c.save(); c.globalAlpha = .3; c.fillStyle = patt(c, DOTS); c.globalCompositeOperation = 'multiply'; c.fillRect(0, 0, W, H); c.restore(); };
// desk top-down with a comic page; page flips onto it. a:{k}
SC.desk = (c, p) => {
  const t = p.t, u = E.sine(p.u), a = p.a; clear(c, '#3a2a1e');
  c.fillStyle = lg(c, 0, 0, W, H, [[0, '#4a3524'], [1, '#2a1c12']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, i * 40 + Math.sin(i) * 10); c.bezierCurveTo(W * .3, i * 40 + 20, W * .6, i * 40 - 20, W, i * 40); c.stroke(); }
  glowSpot(c, W * .4, H * .3, 900, '#ffd8a0', .25);
  const land = E.outC(clamp(t / .5));
  cam(c, { z: 1.05 + u * .25, r: -3 + u * 2, cx: W / 2, cy: H * .52 }, () => {
    c.save(); c.translate(W / 2 + (1 - land) * 900, H / 2 - (1 - land) * 300); c.rotate((1 - land) * .6 - .04); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40 * S; c.shadowOffsetY = 20 * S;
    c.fillStyle = '#f3ead6'; c.fillRect(-330, -470, 660, 940); c.shadowColor = 'transparent'; drawCover(c, a.k, -310, -450, 620, 900); c.restore();
    if (a.k2) { c.save(); c.translate(W / 2 - 520, H / 2 + 60); c.rotate(.12); c.fillStyle = '#f3ead6'; c.fillRect(-220, -310, 440, 620); drawCover(c, a.k2, -205, -295, 410, 590); c.restore(); }
  });
};
// internet explodes: laptops / phones multiply, notifications rain
SC.screens = (c, p) => {
  const t = p.t, u = p.u; clear(c, '#0e1018'); c.fillStyle = rg(c, W / 2, H / 2, 0, 1100, [[0, '#2a2f45'], [1, '#0a0b10']]); c.fillRect(0, 0, W, H);
  const n = Math.floor(1 + E.inQ(u) * 22), r = mulberry(12);
  for (let i = 0; i < n; i++) {
    const x = i === 0 ? W / 2 : r() * W, y = i === 0 ? H / 2 : r() * H, s = i === 0 ? 1.4 - u * .3 : .3 + r() * .5, ph = clamp((u - i / 24) * 6), tilt = (r() - .5) * .3;
    c.save(); c.translate(x, y); c.rotate(tilt); c.scale(s * E.outB(ph), s * E.outB(ph));
    if (r() < .5 || i === 0) { c.fillStyle = '#1d2030'; rr(c, -300, -190, 600, 380, 20); c.fill(); c.fillStyle = '#e9e3d6'; c.fillRect(-280, -170, 560, 340); c.fillStyle = '#b3202a'; c.fillRect(-280, -170, 560, 50); ctext(c, '#ХАЙЛЬ', -260, -145, { size: 34, fam: F.title, fill: '#fff', align: 'left', shadow: false }); for (let k = 0; k < 5; k++) { c.fillStyle = '#9a9488'; c.fillRect(-250, -90 + k * 45, 420 - k * 40, 18); } }
    else { c.fillStyle = '#16181f'; rr(c, -110, -200, 220, 400, 30); c.fill(); c.fillStyle = '#e9e3d6'; c.fillRect(-95, -170, 190, 340); for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#c0392b' : '#3d5a80'; rr(c, -80, -150 + k * 52, 160, 40, 8); c.fill(); } }
    c.restore();
  }
  // notification bubbles rain
  for (let i = 0; i < 28; i++) { const x = hash(i) * W, y = ((hash(i * 3) * H + t * (300 + hash(i * 7) * 500)) % (H + 200)) - 100; c.fillStyle = '#c0392b'; circ(c, x, y, 26); c.fill(); ctext(c, String(1 + Math.floor(hash(i * 5) * 99)), x, y + 2, { size: 26, fam: F.sfx, fill: '#fff', shadow: false }); }
};
SC.comments = (c, p) => { // angry comment feed scrolling fast
  const t = p.t; clear(c, '#120c0d'); const items = ['БҰЛ ҚАЛАЙ?! КАПИТАН — ГИДРА?!', 'Балалық шағымды құрттыңдар!', 'Мен енді комикс оқымаймын 😡', 'Бұл — сатқындық!', 'Авторлар не ойлаған?!', 'КЭП ОНДАЙ ЕМЕС!!!', 'Бойкот! #НағызКэп', '75 жыл... бәрі бекер ме?', 'Бұл әзіл болар?', 'Ашуым басылмай тұр'];
  const nicks = ['@qyran_99', '@steppe_fan', '@comix.kz', '@altyn_qalqan', '@nomad_reader', '@kazmarvel', '@batyr_06', '@ink_aul'];
  const off = (t * 520) % 170;
  for (let i = -1; i < 9; i++) { const k = i + Math.floor(t * 520 / 170), y = i * 170 - off + 40, x = W * .22 + (k % 2) * 40;
    c.fillStyle = '#efe6d6'; rr(c, x, y, W * .56, 140, 18); c.fill(); c.fillStyle = mix('#3d5a80', '#b3202a', hash(k)); circ(c, x + 70, y + 70, 42); c.fill();
    ctext(c, nicks[((k % 8) + 8) % 8], x + 140, y + 42, { size: 30, fam: F.body, w: 700, fill: '#6a5a48', shadow: false, align: 'left' });
    ctext(c, items[((k % 10) + 10) % 10], x + 140, y + 95, { size: 44, fam: F.body, w: 800, fill: '#1b1612', shadow: false, align: 'left', maxW: W * .5 });
    c.fillStyle = '#c0392b'; ctext(c, '▼ ' + (100 + Math.floor(hash(k * 7) * 9000)), x + W * .56 - 40, y + 42, { size: 28, fam: F.body, w: 700, fill: '#c0392b', shadow: false, align: 'right' }); }
  c.fillStyle = lg(c, 0, 0, 0, H, [[0, 'rgba(18,12,13,1)'], [.15, 'rgba(18,12,13,0)'], [.85, 'rgba(18,12,13,0)'], [1, 'rgba(18,12,13,1)']]); c.fillRect(0, 0, W, H);
};
SC.crumple = (c, p) => { // comic page folds / collapses into darkness
  const t = p.t, u = p.u, a = p.a; clear(c, '#000'); const q = E.inC(clamp(u * 1.2));
  c.save(); c.translate(W / 2, H / 2); c.rotate(q * 1.4); c.scale(1 - q * .95, 1 - q * .9);
  c.fillStyle = '#f3ead6'; c.fillRect(-500, -480, 1000, 960); drawCover(c, a.k, -480, -460, 960, 920);
  c.fillStyle = `rgba(0,0,0,${q * .8})`; for (let i = 0; i < 5; i++) { poly(c, [[-500 + i * 200, -480], [-400 + i * 200, -480], [-500 + i * 200 + 60, 480], [-560 + i * 200, 480]]); c.fill(); }
  c.restore();
};
SC.multiverse = (c, p) => { // comic panels floating in space, camera flies through; a:{red: 0..1 progressive}
  const t = p.t, u = p.u, a = p.a; clear(c, '#05060c'); drift(c, t * 2, { n: 160, seed: 5, col: '#cfd8ff', size: 1.4, vx: 0, vy: 0, alpha: .7 });
  glowSpot(c, W / 2, H / 2, 900, '#5a3cff', .25);
  const ks = a.ks || ['cap_classic', 'logan_classic', 'hulk_classic', 'tony_classic', 'reed_classic', 'strange_classic', 'm_zombies_01', 'maestro', 'sim_cover1', 'maker_cover3', 'zombie_cap', 'logan_oml'];
  const items = []; for (let i = 0; i < 26; i++) { const z = ((hash(i * 3.7) * 6 - (a.fly ? t * 1.4 : t * .5)) % 6 + 6) % 6 + .3; items.push({ i, z, x: (hash(i) - .5) * 3600, y: (hash(i * 5) - .5) * 2000, k: ks[i % ks.length] }); }
  items.sort((x, y) => y.z - x.z).forEach(it => { const s = 1 / it.z, x = W / 2 + it.x * s * .5, y = H / 2 + it.y * s * .5, w = 300 * s, h = 420 * s; if (w > 2500) return; c.save(); c.translate(x, y); c.rotate((hash(it.i * 9) - .5) * .5 + t * .05); c.globalAlpha = clamp((6 - it.z) / 2) * clamp(it.z / .6);
    c.fillStyle = '#f3ead6'; c.fillRect(-w / 2 - 8 * s, -h / 2 - 8 * s, w + 16 * s, h + 16 * s); drawCover(c, it.k, -w / 2, -h / 2, w, h);
    const rd = a.red ? clamp(u * 1.4 - hash(it.i * 13) * .6) * 2 : 0; if (rd > 0) { c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(200,20,30,${Math.min(1, rd) * .85})`; c.fillRect(-w / 2, -h / 2, w, h); } c.restore(); });
};
SC.claws = (c, p) => { // macro: three blades shoot out, metal glint
  const t = p.t, u = p.u, a = p.a; clear(c, a.bg || '#0c0b10'); c.fillStyle = rg(c, W * .5, H * .7, 0, 1100, [[0, rgba(a.glow || '#ffb347', .3)], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H);
  const out = E.outX(clamp((t - (a.at ?? .1)) / .18));
  c.save(); c.translate(W * .48, H * .78); c.rotate(-.25 + u * .05); const z = 1 + u * .15; c.scale(z, z);
  // fist
  c.fillStyle = a.fist || '#3a2a20'; rr(c, -260, -60, 520, 300, 80); c.fill(); c.fillStyle = 'rgba(255,200,120,.15)'; rr(c, -240, -50, 480, 60, 30); c.fill();
  for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-200 + i * 125, -60, 8, 120); }
  [-150, 0, 150].forEach((x, i) => { const L = 720 * out; c.fillStyle = lg(c, x - 20, 0, x + 20, 0, [[0, '#9aa3b0'], [.5, '#f4f7fb'], [1, '#6c7480']]); poly(c, [[x - 22, -40], [x + 22, -40], [x + 8, -40 - L], [x - 2, -40 - L - 40 * out]]); c.fill();
    const gy = -40 - L * ((t * 1.5 + i * .2) % 1); glowSpot(c, x, gy, 80, '#ffffff', .6 * out); });
  c.restore(); if (out > 0 && out < 1) speedLines(c, t, W * .48, H * .5, '#fff', .3);
};
SC.xfall = (c, p) => { // X-men silhouettes fall one by one at night (no blood)
  const t = p.t, u = p.u; nightSky(c, t, '#14070a', '#3a0f14', true, W * .2, H * .2); ground(c, H * .8, '#1a0a0c', '#070304');
  for (let i = 0; i < 6; i++) { const q = clamp((u - i * .1) * 4), x = W * (.25 + i * .1), fall = E.inQ(q);
    c.save(); c.translate(x, H * .8); c.rotate(fall * (i % 2 ? 1.45 : -1.45)); person(c, 0, 0, { h: 330, col: '#070405', rim: '#ff3a2a', ears: i === 2, cape: i === 4, t }); c.restore(); }
  person(c, W * .82, H * .82, { h: 420, col: '#050304', rim: '#ffb347', claws: true, pose: 'slash', ph: Math.sin(t * 4) * .5, facing: -1 });
};
SC.scales = (c, p) => { // balance tilts from warm to red
  const t = p.t, u = p.u; clear(c, '#120f12'); const tilt = kf([[0, -.25], [.5, -.05], [1, .32]], u);
  c.fillStyle = rg(c, W * .3, H * .5, 0, 900, [[0, 'rgba(232,169,72,.3)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H);
  c.fillStyle = rg(c, W * .7, H * .5, 0, 900, [[0, `rgba(179,32,42,${.2 + u * .3})`], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H);
  c.save(); c.translate(W / 2, H * .3); c.fillStyle = '#c9a66b'; c.fillRect(-14, 0, 28, 620); rr(c, -160, 600, 320, 40, 12); c.fill();
  c.rotate(tilt); c.fillStyle = '#d9b77b'; rr(c, -560, -14, 1120, 28, 12); c.fill();
  [[-520, '#e8a948', 'ӨТІРІК'], [520, '#b3202a', 'ҚАТЕ']].forEach(([x, col, lab]) => { c.save(); c.translate(x, 0); c.rotate(-tilt); c.strokeStyle = '#c9a66b'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(-120, 260); c.moveTo(0, 0); c.lineTo(120, 260); c.stroke(); c.fillStyle = col; c.beginPath(); c.ellipse(0, 260, 170, 40, 0, 0, Math.PI); c.fill(); ctext(c, lab, 0, 210, { size: 64, fam: F.title, fill: col, stroke: '#111', sw: 6 }); c.restore(); });
  c.restore();
};
SC.shadowself = (c, p) => { // hero silhouette whose shadow starts moving on its own
  const t = p.t, u = p.u; clear(c, '#d9c9a8'); c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#e9dcc0'], [1, '#8a7a62']]); c.fillRect(0, 0, W, H);
  glowSpot(c, W * .2, H * .2, 600, '#fff3d0', .5); c.fillStyle = '#7a6a54'; c.fillRect(0, H * .82, W, H);
  // shadow on the wall, grows and turns red
  const g = 1 + u * .5; c.save(); c.translate(W * .62, H * .82); c.scale(g, g); person(c, 0, 0, { h: 640, col: `rgba(${lerp(40, 120, u)},10,15,.85)`, pose: u > .5 ? 'slash' : 'stand', ph: t * 2, facing: -1, eyes: u > .55 ? '#ff2a2a' : null }); c.restore();
  person(c, W * .38, H * .86, { h: 520, col: '#2a2420', rim: '#ffe2a8', helmet: 'cap', shield: true, shieldFront: true });
};
// 6 villain cards flip in rapid succession, then a 7th: silhouette + "?"
SC.cards = (c, p) => {
  const t = p.t, a = p.a; clear(c, '#0e0c10'); rays(c, W / 2, H / 2, t, '#b3202a', 16, 1300, .1);
  const ks = a.ks, per = a.per || .62, i = Math.min(ks.length - 1, Math.floor(t / per)), lt = (t - i * per) / per;
  // previous cards stacked at the side
  for (let j = 0; j < i; j++) { c.save(); c.translate(180 + j * 120, H * .55 + (j % 2) * 40); c.rotate(-.2 + j * .07); c.scale(.4, .4); cardFace(c, ks[j], a.labels[j]); c.restore(); }
  const fl = E.outC(clamp(lt / .35)); c.save(); c.translate(W * .6, H / 2); c.scale(Math.max(.02, Math.abs(Math.cos((1 - fl) * Math.PI / 2))) * (1 + lt * .05), 1 + lt * .05); cardFace(c, ks[i], a.labels[i]); c.restore();
};
function cardFace(c, k, label) {
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 30 * S; c.fillStyle = '#f1e6cc'; c.fillRect(-330, -460, 660, 920); c.shadowColor = 'transparent';
  if (k === '?') { c.fillStyle = '#0d0a12'; c.fillRect(-300, -430, 600, 760); } else drawCover(c, k, -300, -430, 600, 760, FOCUS[k] ? zoomRectOf(FOCUS[k], .6) : null);
  c.fillStyle = '#111'; c.fillRect(-330, 340, 660, 120); ctext(c, label, 0, 400, { size: 64, fam: F.title, fill: '#fff', stroke: '#b3202a', sw: 5, maxW: 600 });
}
SC.mystery = (c, p) => { // last villain: only a silhouette (cloak), "?" ; universe shatters behind
  const t = p.t, u = p.u, a = p.a; clear(c, '#07050b'); drift(c, t, { n: 90, seed: 6, col: '#b38cff', size: 2, glow: true, alpha: .5 });
  if (a.shatter) { burst(c, clamp(u * 1.2), W / 2, H * .4, { n: 160, col: '#ffcf7a', speed: 1200, size: 7, seed: 9, shard: true }); rays(c, W / 2, H * .4, t, '#9b5fe0', 18, 1400, .2 * u); }
  const z = 1 + u * .12; c.save(); c.translate(W / 2, H * .98); c.scale(z, z);
  c.fillStyle = '#000'; c.shadowColor = '#9b5fe0'; c.shadowBlur = 50 * S;
  c.beginPath(); c.moveTo(-60, -720); c.quadraticCurveTo(0, -800, 60, -720); c.lineTo(80, -620); c.lineTo(300, -560); c.quadraticCurveTo(420, -300 + Math.sin(t * 2) * 20, 480, 0); c.lineTo(-480, 0); c.quadraticCurveTo(-420, -300 - Math.sin(t * 2) * 20, -300, -560); c.lineTo(-80, -620); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-170, -620); c.lineTo(-120, -820); c.lineTo(-60, -690); c.moveTo(170, -620); c.lineTo(120, -820); c.lineTo(60, -690); c.fill(); // high collar
  c.restore();
  if (!a.shatter) ctext(c, '?', W * .72, H * .3, { size: 300, fam: F.title, fill: '#9b5fe0', stroke: '#000', sw: 12 });
};
// HYDRA section scenes ------------------------------------------------
SC.cube = (c, p) => { // cosmic cube: rotating glowing wireframe, optional shatter
  const t = p.t, u = p.u, a = p.a; clear(c, '#050812'); glowSpot(c, W / 2, H / 2, 800, '#5ab4ff', .4); drift(c, t, { n: 80, seed: 14, col: '#9fd4ff', size: 2.5, glow: true, alpha: .5 });
  const sh = a.shatter ? E.outC(clamp((u - .25) / .6)) : 0, rx = t * .7, ry = t * .9, s = 230 * (1 + u * .15);
  const V = []; for (let i = 0; i < 8; i++) { let x = i & 1 ? 1 : -1, y = i & 2 ? 1 : -1, z = i & 4 ? 1 : -1; let y2 = y * Math.cos(rx) - z * Math.sin(rx), z2 = y * Math.sin(rx) + z * Math.cos(rx); let x3 = x * Math.cos(ry) + z2 * Math.sin(ry); V.push([W / 2 + x3 * s, H / 2 + y2 * s]); }
  const faces = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]];
  c.save(); c.globalCompositeOperation = 'lighter';
  faces.forEach((fc, i) => { const cx = fc.reduce((s2, k) => s2 + V[k][0], 0) / 4, cy = fc.reduce((s2, k) => s2 + V[k][1], 0) / 4, dx = (cx - W / 2) * sh * 4, dy = (cy - H / 2) * sh * 4;
    c.save(); c.translate(dx, dy); c.fillStyle = `rgba(90,180,255,${.12 * (1 - sh)})`; c.strokeStyle = `rgba(190,230,255,${.9 * (1 - sh * .7)})`; c.lineWidth = 5; poly(c, fc.map(k => V[k])); c.fill(); c.stroke(); c.restore(); });
  c.restore(); glowSpot(c, W / 2, H / 2, 300 * (1 + sh * 3), '#ffffff', .5 + sh * .4);
  if (sh > 0) burst(c, sh, W / 2, H / 2, { n: 120, col: '#bfe4ff', speed: 1100, size: 7, seed: 4, shard: true });
};
SC.inkredraw = (c, p) => { // photo of Cap on paper: red ink spreads and redraws it
  const t = p.t, u = p.u, a = p.a; SC.desk(c, { ...p, a: { k: a.k } });
  const q = E.ioQ(clamp(u * 1.3)); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#b3202a';
  const r = mulberry(8); for (let i = 0; i < 18; i++) { const x = W / 2 + (r() - .5) * 600, y = H / 2 + (r() - .5) * 800, R = q * (80 + r() * 260) * (r() < .3 ? 1.4 : 1); c.beginPath(); for (let k = 0; k <= 24; k++) { const an = k / 24 * TAU, rr2 = R * (1 + .2 * Math.sin(an * 5 + i)); k ? c.lineTo(x + Math.cos(an) * rr2, y + Math.sin(an) * rr2) : c.moveTo(x + Math.cos(an) * rr2, y + Math.sin(an) * rr2); } c.fill(); }
  c.restore(); if (q > .5) hydraSkull(c, W / 2, H / 2 - 40, .55 * E.outB(clamp((q - .5) * 3)), t, 'rgba(20,5,8,.85)');
};
SC.oldphoto = (c, p) => { // sepia old photo, film burn
  const t = p.t, u = p.u, a = p.a; clear(c, '#1a120a');
  c.save(); c.translate(W / 2, H / 2); c.rotate(-.03 + u * .02); const z = 1 + u * .1; c.scale(z, z); c.fillStyle = '#efe2c4'; c.fillRect(-620, -420, 1240, 840); drawCover(c, a.k, -590, -390, 1180, 700, a.r || null);
  c.globalCompositeOperation = 'color'; c.fillStyle = '#8a5a2a'; c.fillRect(-590, -390, 1180, 700); c.globalCompositeOperation = 'source-over';
  if (a.skull) { c.globalAlpha = clamp((u - .3) * 3) * .8; hydraSkull(c, 380, -150, .3, t, '#5a0a0e'); c.globalAlpha = 1; }
  c.restore(); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, W * .9, H * .1, 0, 700, [[0, `rgba(255,200,120,${.25 + .15 * Math.sin(t * 7)})`], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H); c.restore();
};
SC.mirror = (c, p) => { // Cap looks into a mirror: reflection is Hydra Cap; mirror cracks
  const t = p.t, u = p.u, a = p.a; clear(c, '#0e0a0c'); c.fillStyle = '#1a1214'; c.fillRect(0, 0, W, H);
  // mirror frame
  const mx = W * .62, my = H * .48; c.fillStyle = '#5a4630'; rr(c, mx - 330, my - 430, 660, 860, 30); c.fill(); c.save(); rr(c, mx - 300, my - 400, 600, 800, 20); c.clip(); c.fillStyle = '#2a1a1c'; c.fillRect(mx - 300, my - 400, 600, 800);
  drawCover(c, a.R, mx - 300, my - 400, 600, 800, FOCUS[a.R] ? zoomRectOf(FOCUS[a.R], .55 - u * .05) : zoomRect(a.R, 1.4, .5, .35));
  c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(200,30,40,.6)'; c.fillRect(mx - 300, my - 400, 600, 800); c.globalCompositeOperation = 'source-over';
  c.fillStyle = 'rgba(255,255,255,.08)'; poly(c, [[mx - 300, my - 400], [mx - 100, my - 400], [mx - 300, my - 100]]); c.fill();
  if (u > .55) { const q = clamp((u - .55) * 4); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; const r = mulberry(3); for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(mx + 40, my - 60); let x = mx + 40, y = my - 60; const an = i / 9 * TAU; for (let k = 0; k < 5; k++) { x += Math.cos(an + (r() - .5)) * 90 * q; y += Math.sin(an + (r() - .5)) * 90 * q; c.lineTo(x, y); } c.stroke(); } }
  c.restore();
  // Cap from behind (left foreground)
  person(c, W * .24, H * 1.12, { h: 1000, col: '#0b090c', rim: '#ffb35a', helmet: 'cap', shield: true });
};
SC.usmap = (c, p) => { // flat USA map: red fills or splits; a:{mode:'fill'|'split'}
  const t = p.t, u = p.u, a = p.a; clear(c, '#1b1d24'); c.fillStyle = '#23262f'; for (let i = 0; i < 20; i++) { c.fillRect(0, i * 60, W, 1); c.fillRect(i * 100, 0, 1, H); }
  const US = [[.06, .3], [.1, .18], [.2, .14], [.35, .16], [.5, .17], [.6, .2], [.68, .2], [.74, .14], [.82, .12], [.9, .16], [.88, .26], [.83, .32], [.8, .42], [.78, .5], [.84, .62], [.82, .7], [.76, .66], [.7, .72], [.62, .76], [.55, .74], [.48, .82], [.44, .9], [.4, .8], [.3, .78], [.22, .72], [.14, .66], [.08, .55], [.05, .42]];
  const map = pts => pts.map(([x, y]) => [W * .08 + x * W * .84, H * .08 + y * H * .9]);
  const z = 1 + u * .06; cam(c, { z }, () => {
    if (a.mode === 'split') { const r = mulberry(4), cuts = [.32, .55, .72]; const q = E.outC(clamp((u - .15) * 2));
      [[0, .32], [.32, .55], [.55, .72], [.72, 1]].forEach(([x0, x1], i) => { c.save(); c.translate((i - 1.5) * 60 * q, (r() - .5) * 60 * q); c.beginPath(); c.rect(W * .08 + x0 * W * .84, 0, (x1 - x0) * W * .84, H); c.clip(); c.fillStyle = ['#7a2a24', '#5a3a2a', '#6a2430', '#4a3a3a'][i]; poly(c, map(US)); c.fill(); c.strokeStyle = '#efe4cc'; c.lineWidth = 6; c.stroke(); c.restore(); });
    } else { c.fillStyle = '#3a4250'; poly(c, map(US)); c.fill(); c.save(); poly(c, map(US)); c.clip(); const q = E.ioQ(clamp(u * 1.2)); c.fillStyle = '#b3202a'; c.beginPath(); for (let k = 0; k <= 60; k++) { const an = k / 60 * TAU, rr2 = q * 1500 * (1 + .12 * Math.sin(an * 7 + t)); k ? c.lineTo(W * .45 + Math.cos(an) * rr2, H * .5 + Math.sin(an) * rr2) : c.moveTo(W * .45 + Math.cos(an) * rr2, H * .5 + Math.sin(an) * rr2); } c.fill(); c.restore(); c.strokeStyle = '#efe4cc'; c.lineWidth = 6; poly(c, map(US)); c.stroke(); if (q > .6) hydraSkull(c, W * .45, H * .48, .45 * E.outB(clamp((q - .6) * 3)), t, 'rgba(15,5,8,.9)'); }
  });
};
SC.rally = (c, p) => { // Hydra Cap at a podium, red banners, crowd silhouettes
  const t = p.t, u = p.u; clear(c, '#1a0a0c'); c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#3a0e12'], [1, '#0d0506']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 5; i++) { const x = 160 + i * 400, sw = Math.sin(t * 2 + i) * 12; c.fillStyle = '#9a1820'; poly(c, [[x - 110, 0], [x + 110, 0], [x + 110 + sw, 720], [x + sw * .5, 660], [x - 110 + sw, 720]]); c.fill(); hydraSkull(c, x + sw * .5, 300, .2, t + i, '#14080a'); }
  cam(c, { z: 1 + u * .15, cy: H * .6 }, () => { c.fillStyle = '#2a1e18'; rr(c, W / 2 - 220, H * .58, 440, 300, 10); c.fill(); hydraSkull(c, W / 2, H * .7, .16, t, '#9a1820');
    person(c, W / 2, H * .62, { h: 360, col: '#0d0a0c', rim: '#ff4a3a', helmet: 'cap', pose: 'arms', shieldFront: false }); });
  for (let i = 0; i < 40; i++) { const x = (i / 40) * W + hash(i) * 30, y = H + 40 + hash(i * 3) * 60 - Math.abs(Math.sin(t * 3 + i)) * 20; c.fillStyle = '#050203'; ell(c, x, y - 140, 34, 40); c.fill(); rr(c, x - 60, y - 105, 120, 200, 40); c.fill(); if (i % 3 === 0) { c.fillRect(x + 30, y - 260 - Math.abs(Math.sin(t * 4 + i)) * 30, 12, 150); } }
};
SC.cage = (c, p) => { // bars slam down over hero silhouettes
  const t = p.t, u = p.u; clear(c, '#14161c'); c.fillStyle = rg(c, W / 2, H * .3, 0, 900, [[0, '#3a4250'], [1, '#0a0b0e']]); c.fillRect(0, 0, W, H);
  ['cap', null, 'ears', null].forEach((k, i) => person(c, W * (.25 + i * .17), H * .92, { h: 520, col: '#1c1f26', rim: '#8fa0c0', helmet: k === 'cap' ? 'cap' : null, ears: k === 'ears', pose: i % 2 ? 'stand' : 'kneel' }));
  const q = E.outB(clamp(t / .25)); c.save(); c.translate(0, (q - 1) * H);
  for (let i = 0; i < 16; i++) { c.fillStyle = lg(c, i * 128 + 40, 0, i * 128 + 80, 0, [[0, '#2a2e36'], [.5, '#8a93a3'], [1, '#22262e']]); c.fillRect(i * 128 + 40, -20, 40, H + 40); }
  c.fillStyle = '#3a3f4a'; c.fillRect(0, 120, W, 40); c.fillRect(0, H - 160, W, 40); c.restore();
};
SC.carriers = (c, p) => { // flying fortresses in a red sky
  const t = p.t, u = p.u; c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#1c0a0e'], [1, '#6a2a24']]); c.fillRect(0, 0, W, H);
  cloudBank(c, t, H * .85, 1.4, '#2a1214', '#4a2224', 30, 3);
  cam(c, { y: lerp(200, -60, E.ioQ(u)), z: 1 + u * .08 }, () => {
    [[.3, .32, 1], [.75, .22, .6], [.12, .14, .4], [.9, .48, .5]].forEach(([x, y, s], i) => { const xx = W * x + Math.sin(t * .3 + i) * 30 - t * 20 * s, yy = H * y + Math.sin(t * .8 + i) * 10; c.save(); c.translate(xx, yy); c.scale(s, s);
      c.fillStyle = '#16090b'; poly(c, [[-520, 0], [520, 0], [440, 70], [-440, 70]]); c.fill(); c.fillRect(-200, -60, 160, 60); c.fillRect(120, -40, 60, 40);
      [-380, -150, 150, 380].forEach(rx => { c.fillStyle = '#100608'; ell(c, rx, 90, 90, 22); c.fill(); glowSpot(c, rx, 100, 90, '#ff6a3a', .4); });
      hydraSkull(c, 0, 35, .1, t, '#b3202a'); c.restore(); });
  });
  drift(c, t, { n: 50, seed: 7, col: '#ffb07a', size: 2, vx: -60, vy: -10, alpha: .4 });
};
SC.cityboom = (c, p) => { // night city -> explosion -> ash. a:{at}
  const t = p.t, u = p.u, a = p.a, at = a.at ?? .25, q = clamp((t - at) / 1.2);
  nightSky(c, t, '#0a0c18', '#2a2440', false); skyline(c, H * .82, '#11131c', 31, t, { win: '#ffd27a', lit: .4 });
  if (t > at) { const e = E.outC(q); glowSpot(c, W * .55, H * .7, 1400 * e, '#ffb347', .9 * (1 - q * .5)); c.fillStyle = `rgba(40,20,20,${q * .8})`; for (let i = 0; i < 6; i++) { ell(c, W * .55 + (hash(i) - .5) * 700 * e, H * .55 - e * 300 - hash(i * 3) * 200 * e, 260 * e, 200 * e); c.fill(); }
    c.fillStyle = `rgba(255,140,60,${(1 - q) * .8})`; circ(c, W * .55, H * .72, 500 * e); c.fill(); skyline(c, H * .86, '#070608', 77); }
  if (q > .3) drift(c, t, { n: 120, seed: 12, col: '#bba9a0', size: 2.5, vx: 20, vy: 40, alpha: .5 });
};
SC.ember = (c, p) => { // a small warm light in ash grows; a:{rise} a silhouette rises with rays
  const t = p.t, u = p.u, a = p.a; clear(c, '#0b0a0c'); drift(c, t, { n: 140, seed: 17, col: '#8a8078', size: 2.2, vx: 10, vy: 30, alpha: .5 });
  const g = lerp(.1, 1, E.inQ(u)); glowSpot(c, W / 2, H * .6, 700 * g, '#ffcf7a', .85); c.fillStyle = '#fff3d0'; circ(c, W / 2, H * .6, 18 + 30 * g); c.fill();
  if (a.rise) { rays(c, W / 2, H * .6, t, '#ffcf7a', 20, 1600, .25 * u); person(c, W / 2, H * .6 + 360 - E.outC(u) * 160, { h: 620, col: '#2a1c10', rim: '#fff0c0', glow: '#ffd27a', glowR: 60, helmet: 'cap', shield: true, shieldFront: true }); }
  if (a.kobik && IMGCUT.kobik) { c.save(); c.globalAlpha = .35 + .3 * u; c.globalCompositeOperation = 'screen'; figureCut(c, 'kobik', W / 2, H * 1.05, H * 1.1); c.restore(); person(c, W / 2, H * .7, { h: 260 * (0.6 + u * .5), col: '#ffcf7a', glow: '#ffcf7a', glowR: 50, helmet: 'cap' }); }
};
SC.hammer = (c, p) => { // Mjolnir on the ground, lightning; a:{lift}
  const t = p.t, u = p.u, a = p.a; clear(c, '#0a0c14'); c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#121a30'], [1, '#05060a']]); c.fillRect(0, 0, W, H);
  const lift = a.lift ? E.inOutC ? 0 : E.outB(clamp((t - .15) / .5)) : 0, bolt = a.lift ? clamp((t - .3) / .2) : (Math.sin(t * 9) > .85 ? 1 : 0);
  ground(c, H * .78, '#1a1c22', '#08090c');
  c.save(); c.translate(W / 2, H * .78 - lift * 420); c.rotate(-lift * .1);
  c.fillStyle = '#5a3a22'; c.fillRect(-26, -360, 52, 360); c.fillStyle = '#c9a66b'; for (let i = 0; i < 6; i++) c.fillRect(-28, -340 + i * 50, 56, 10);
  c.fillStyle = lg(c, -230, 0, 230, 0, [[0, '#5a606c'], [.5, '#c9ced8'], [1, '#4a505a']]); rr(c, -230, -10, 460, 260, 30); c.fill(); c.strokeStyle = '#2a2e36'; c.lineWidth = 6; c.strokeRect(-200, 20, 400, 200);
  if (a.lift) { c.fillStyle = '#ffd8b0'; rr(c, -60, -330, 120, 130, 40); c.fill(); c.fillStyle = '#23407a'; c.fillRect(-70, -520, 140, 200); }
  c.restore();
  if (bolt > 0) { c.save(); c.strokeStyle = '#e6f0ff'; c.shadowColor = '#9fc4ff'; c.shadowBlur = 40 * S; c.lineWidth = 10; const r = mulberry(Math.floor(t * 12)); c.beginPath(); let x = W / 2, y = 0; c.moveTo(x, y); while (y < H * .78 - lift * 420 - 360) { x += (r() - .5) * 120; y += 60 + r() * 50; c.lineTo(x, y); } c.stroke(); c.restore(); glowSpot(c, W / 2, H * .5, 1100, '#bcd4ff', .5 * bolt); }
};
