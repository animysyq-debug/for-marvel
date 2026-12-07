// blocks.js — reusable shots: comic image shots, figure shots, cover, intro (freeze → montage → ID card), power meter,
// split screen, portal, keyword background, villain cards, recap, CTA. Every shot always moves (camera, light, particles).
'use strict';
SC.void = (c, p) => { clear(c, '#000'); };
SC.black = (c, p) => { clear(c, '#000'); if (p.a.dust) drift(c, p.t, { n: 50, seed: 3, col: '#ffffff', size: 1.6, vy: -8, vx: 4, alpha: .25 }); };
SC.white = (c, p) => { clear(c, '#fff'); };

// ---- B: comic image, never over-zoomed: whole image (contain) over its own blurred backdrop ----
SC.img = (c, p) => {
  const a = p.a, k = a.k, t = p.t, u = p.u, pal = p.pal;
  imgBackdrop(c, k, t, pal);
  const zz = lerp(a.z0 ?? 1, a.z1 ?? 1.08, E.sine(u)), dir = (p.v % 2 ? 1 : -1);
  const bh = H * (a.hh ?? .86), bw = W * (a.ww ?? .9);
  c.save(); c.translate(W / 2 + dir * lerp(18, -18, u) * (a.pan ?? 1), H / 2 + 20 + lerp(6, -6, u)); c.rotate((a.rot ?? dir * .012) * (1 - u * .5));
  const r = drawBoxShadow(c, k, -bw / 2, -bh / 2, bw, bh, zz, a.fx, a.fy, a.mode === 'cover');
  c.restore();
  rays(c, W * (a.lx ?? .5), -100, t, pal.glow, 10, 1600, .05);
  drift(c, t, { n: 40, seed: p.v + 3, col: pal.glow, size: 2, glow: true, vy: -18, alpha: .35 });
};
function drawBoxShadow(c, k, x, y, w, h, z, fx, fy, cover) {
  // measure the contained rect first, then shadow + paper border + image
  const tmp = { drawImage() { } }; const d = imgDims(k), s = SAFE2[k] || [0, 0, 1, 1];
  const sw = (s[2] - s[0]) * d[0], sh = (s[3] - s[1]) * d[1]; let dw = w, dh = h; if (!cover) { const k2 = Math.min(w / sw, h / sh); dw = sw * k2; dh = sh * k2; }
  const dx = x + (w - dw) / 2, dy = y + (h - dh) / 2;
  c.save(); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 50 * S; c.shadowOffsetY = 20 * S; c.fillStyle = '#efe6d2'; c.fillRect(dx - 10, dy - 10, dw + 20, dh + 20); c.restore();
  c.save(); c.beginPath(); c.rect(dx, dy, dw, dh); c.clip(); drawImgBox(c, k, dx, dy, dw, dh, z, fx, fy, { cover: true }); c.restore();
  return [dx, dy, dw, dh];
}
// Ken-Burns over a full-frame cover crop — only for wide panels / backgrounds; zoom is limited so faces stay in
SC.kb = (c, p) => {
  const a = p.a, u = p.u; const z = lerp(a.z0 ?? 1, a.z1 ?? 1.12, E.sine(u));
  drawImgBox(c, a.k, -20, -20, W + 40, H + 40, z, lerp(a.fx0 ?? a.fx ?? .5, a.fx1 ?? a.fx ?? .5, u), lerp(a.fy0 ?? a.fy ?? .35, a.fy1 ?? a.fy ?? .35, u), { cover: true });
  if (a.tint) { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = a.tint; c.globalAlpha = .45; c.fillRect(0, 0, W, H); c.restore(); }
  drift(c, p.t, { n: 30, seed: p.v + 7, col: p.pal.glow, size: 2, glow: true, vy: -14, alpha: .3 });
};
// camera flies panel to panel inside one comic page: rects normalised [x0,y0,x1,y1]
SC.panels = (c, p) => {
  const a = p.a, rs = a.rects, n = rs.length, q = p.u * n, i = Math.min(n - 1, Math.floor(q)), f = q - i;
  const mv = clamp((f - .78) / .22), A = rs[i], B = rs[Math.min(n - 1, i + 1)], r = rlerp(A, B, E.ioC(mv));
  imgBackdrop(c, a.k, p.t, p.pal);
  const d = imgDims(a.k), rw = (r[2] - r[0]) * d[0], rh = (r[3] - r[1]) * d[1], k2 = Math.min(W * .9 / rw, H * .84 / rh), dw = rw * k2, dh = rh * k2;
  const z = 1 + f * .05, im = IMG[a.k], sc = im ? im.width / d[0] : 1;
  c.save(); c.translate(W / 2, H / 2 + 20); c.scale(z, z); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 40 * S; c.fillStyle = '#efe6d2'; c.fillRect(-dw / 2 - 10, -dh / 2 - 10, dw + 20, dh + 20); c.shadowColor = 'transparent';
  if (im) c.drawImage(im, r[0] * d[0] * sc, r[1] * d[1] * sc, rw * sc, rh * sc, -dw / 2, -dh / 2, dw, dh); c.restore();
  if (mv > 0 && mv < 1) speedLines(c, p.T, W / 2, H / 2, '#fff', .25 * Math.sin(mv * Math.PI));
};
// paper cards of comic pages scattered on the section's stage, camera drifting over them
SC.pages = (c, p) => {
  const a = p.a, t = p.t, u = p.u; stage(c, p, a.set || 'sec');
  const ks = a.ks, r = mulberry(p.v * 13 + 1);
  cam(c, { z: lerp(1.05, 1.18, u), x: lerp(40, -40, u), r: lerp(-1, 1, u) }, () => {
    ks.forEach((k, i) => { const x = W * (.2 + .6 * (ks.length > 1 ? i / (ks.length - 1) : .5)) + (r() - .5) * 120, y = H * .55 + (r() - .5) * 160; const fl = clamp(u * ks.length * 1.4 - i * .9); if (fl <= 0) return;
      const e = E.outB(fl); card(c, k, x, y - (1 - e) * 900, H * (a.h ?? .62), { rot: (r() - .5) * .3 * (1 - e * .4), dots: .06 }); });
  });
};

// ---- A: real figure cutout on a set ----
// a:{k,set,x,h,y,act:'rise'|'push'|'slam'|'fly'|'float'|'walk'|'turn',rim,aura,flip,dark,k2,x2,h2,flip2}
SC.pup = (c, p) => {
  const a = p.a, t = p.t, u = p.u, pal = p.pal; const hz = stage(c, p, a.set || 'sec', a);
  const act = a.act || 'push'; let z = 1, cx = W / 2, cy = H / 2, x = W * (a.x ?? .5), y = a.y != null ? H * a.y : Math.min(H * 1.02, hz + 30), h = H * (a.h ?? .82), rot = 0, alpha = 1;
  if (act === 'push') z = lerp(1, 1.12, E.sine(u));
  if (act === 'pull') z = lerp(1.15, 1, E.outC(u));
  if (act === 'rise') { y += (1 - E.outC(clamp(u * 1.6))) * h * .6; z = lerp(1.08, 1, u); }
  if (act === 'slam') { const q = clamp(t / .25); y -= (1 - E.inQ(q)) * H; if (t > .25 && t < .5) { z = 1 + (1 - (t - .25) / .25) * .05; } }
  if (act === 'fly') { x = lerp(W * (a.x0 ?? -.2), W * (a.x1 ?? 1.2), E.ioQ(u)); y = lerp(H * (a.y0 ?? .9), H * (a.y1 ?? .6), E.ioQ(u)); rot = a.rot ?? -.15; }
  if (act === 'float') { y += Math.sin(t * 2) * 14; z = lerp(1, 1.06, u); }
  if (act === 'turn') { z = lerp(1.0, 1.1, u); }
  if (act === 'walk') { x = lerp(W * (a.x0 ?? .3), W * (a.x1 ?? .6), u); }
  if (a.cy) cy = H * a.cy;
  cam(c, { z, cx, cy }, () => {
    if (a.back) a.back(c, p);
    if (a.k2) fig(c, a.k2, W * (a.x2 ?? .25), y + (a.dy2 || 0), H * (a.h2 ?? .7), { t, rim: pal.rim, flip: a.flip2, dark: a.dark2, aura: a.aura2 });
    fig(c, a.k, x, y, h, { t, rim: a.rim ?? pal.rim, aura: a.aura, flip: a.flip, dark: a.dark, rot, alpha, glow: a.glow, tint: a.tint, tintA: a.tintA });
    if (a.front) a.front(c, p);
  });
  if (a.dust !== false) drift(c, t, { n: 50, seed: p.v + 1, col: a.pcol || pal.glow, size: 2.4, glow: true, vy: -22, vx: 8, alpha: .45 });
  if (act === 'slam' && t > .22 && t < .9) { burst(c, (t - .22) / .7, x, y, { n: 60, col: '#ddd', speed: 700, grav: 400, seed: 3 }); }
};
// two figures facing each other with an energy clash between
SC.vs = (c, p) => {
  const a = p.a, t = p.t, u = p.u, pal = p.pal; stage(c, p, a.set || 'sec', a);
  const zx = lerp(1, 1.1, u);
  cam(c, { z: zx }, () => {
    fig(c, a.L, W * .27, H * 1.0, H * (a.hL ?? .8), { t, rim: a.rimL || pal.rim, aura: a.auraL });
    fig(c, a.R, W * .73, H * 1.0, H * (a.hR ?? .8), { t, rim: a.rimR || '#ff3a3a', flip: a.flipR ?? true, aura: a.auraR, seed: 2 });
  });
  const cx = W / 2, cy = H * .52, k = .6 + .4 * Math.sin(t * 20);
  glowSpot(c, cx, cy, 260 * k, a.col || pal.glow, .8); burst(c, (t * 1.6) % 1, cx, cy, { n: 40, col: a.col || pal.glow, speed: 500, seed: Math.floor(t * 1.6) });
  speedLines(c, p.T, cx, cy, '#fff', .2);
};

// ---- COVER: comic magazine «№1 МӘҢГІ ХАЛК», flips in, then opens and the camera dives in ----
SC.cover = (c, p) => {
  const a = p.a, t = p.t, d = p.d, pal = p.pal; stage(c, p, 'space', { neb: pal.acc });
  rays(c, W / 2, H / 2, t, pal.glow, 18, 1500, .08);
  const inU = clamp(t / .45), openU = clamp((t - d + .7) / .7), cw = 620, ch = 900;
  c.save(); c.translate(W / 2, H / 2 + 10);
  const z = lerp(.2, 1, E.outB(inU)) * (1 + E.inC(openU) * 2.2); c.scale(z, z); c.rotate(lerp(-.5, -.02, E.outC(inU)) + Math.sin(t * 1.3) * .01);
  const sx = Math.cos((1 - E.outC(inU)) * Math.PI * .5); c.scale(Math.max(.02, sx), 1);
  // inside page (revealed when opening)
  c.save(); c.fillStyle = '#000'; c.fillRect(-cw / 2, -ch / 2, cw, ch); if (a.inside) drawImgBox(c, a.inside, -cw / 2, -ch / 2, cw, ch, 1, .5, .35, { cover: true }); c.restore();
  // front cover rotates open around the left edge
  c.save(); const op = E.inQ(openU); c.translate(-cw / 2, 0); c.scale(Math.cos(op * Math.PI * .5), 1); c.translate(cw / 2, 0);
  c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 60 * S; c.fillStyle = '#f2e8d4'; c.fillRect(-cw / 2 - 14, -ch / 2 - 14, cw + 28, ch + 28); c.shadowColor = 'transparent';
  c.fillStyle = a.col || pal.acc; c.fillRect(-cw / 2, -ch / 2, cw, ch);
  c.save(); c.beginPath(); c.rect(-cw / 2, -ch / 2, cw, ch); c.clip();
  c.fillStyle = rg(c, 0, 80, 20, 700, [[0, rgba(pal.glow, .9)], [1, rgba(a.col || pal.acc, 0)]]); c.fillRect(-cw / 2, -ch / 2, cw, ch);
  for (let i = 0; i < 24; i++) { const an = i / 24 * TAU + t * .3; c.fillStyle = `rgba(255,255,255,${i % 2 ? .06 : .12})`; c.beginPath(); c.moveTo(0, 80); c.lineTo(Math.cos(an) * 900, 80 + Math.sin(an) * 900); c.lineTo(Math.cos(an + .13) * 900, 80 + Math.sin(an + .13) * 900); c.fill(); }
  if (a.k) figFit(c, a.k, -cw / 2 + 20, -ch / 2 + 190, cw - 40, ch - 250, { t, rim: '#fff', paper: 4, jitter: .3 });
  c.globalAlpha = .12; c.fillStyle = patt(c, DOTS); c.fillRect(-cw / 2, -ch / 2, cw, ch); c.globalAlpha = 1; c.restore();
  // masthead
  c.fillStyle = '#111'; c.fillRect(-cw / 2, -ch / 2, cw, 170);
  ctext(c, a.num, -cw / 2 + 82, -ch / 2 + 86, { size: 92, maxW: 150, fam: F.body, w: 900, fill: '#ffd23a', stroke: '#000', sw: 8, align: 'center', shadow: false });
  ctext(c, 'ЕҢ МЫҚТЫ', -cw / 2 + 178, -ch / 2 + 58, { size: 50, fam: F.body, w: 900, fill: '#fff', align: 'left', shadow: false });
  ctext(c, 'НҰСҚАЛАР', -cw / 2 + 178, -ch / 2 + 116, { size: 50, fam: F.body, w: 900, fill: '#e8202a', align: 'left', shadow: false });
  c.fillStyle = '#fff'; c.fillRect(cw / 2 - 120, -ch / 2 + 22, 96, 126); ctext(c, a.year || '', cw / 2 - 72, -ch / 2 + 85, { size: 34, fam: F.body, w: 900, fill: '#111', shadow: false });
  // title band
  c.fillStyle = 'rgba(0,0,0,.75)'; c.fillRect(-cw / 2, ch / 2 - 150, cw, 150);
  ctext(c, a.title, 0, ch / 2 - 75, { size: 76, fam: F.body, w: 900, fill: '#fff', stroke: '#000', sw: 6, maxW: cw - 50 });
  c.restore(); c.restore();
  drift(c, t, { n: 60, seed: 9, col: pal.glow, size: 3, glow: true, vy: -30, alpha: .5 });
  if (openU > .6) { c.save(); c.fillStyle = '#000'; c.globalAlpha = (openU - .6) / .4; c.fillRect(0, 0, W, H); c.restore(); }
};

// ---- INTRO (Spider-Verse technique): 1) freeze ----
SC.freeze = (c, p) => { // frozen frame from a comic image: desaturate, crack burst, pages start flying in
  const a = p.a, t = p.t, u = p.u; imgBackdrop(c, a.k, 0, p.pal);
  c.save(); c.filter = `grayscale(${clamp(t / .15)}) contrast(1.3)`; drawBoxShadow(c, a.k, W * .08, H * .07, W * .84, H * .86, 1.02, a.fx, a.fy); c.restore();
  // burst lines from centre
  c.save(); c.strokeStyle = '#fff'; c.lineWidth = 6; const q = E.outC(clamp(t / .3)); for (let i = 0; i < 14; i++) { const an = i / 14 * TAU + .2; c.globalAlpha = 1 - u; c.beginPath(); c.moveTo(W / 2 + Math.cos(an) * 80, H / 2 + Math.sin(an) * 80); c.lineTo(W / 2 + Math.cos(an) * 1400 * q, H / 2 + Math.sin(an) * 1400 * q); c.stroke(); } c.restore();
  flyPages(c, a.ks || [], clamp((t - .15) / .5), p.v);
};
function flyPages(c, ks, q, seed) {
  if (q <= 0) return; const r = mulberry(seed * 7 + 2);
  ks.slice(0, 5).forEach((k, i) => { const s = r() < .5 ? -1 : 1, x0 = W / 2 + s * 1500, y0 = H * (r()), x1 = W * (.2 + r() * .6), y1 = H * (.25 + r() * .5), e = E.outC(clamp(q * 1.6 - i * .15)); if (e <= 0) return; card(c, k, lerp(x0, x1, e), lerp(y0, y1, e), 420, { rot: (r() - .5) * .8 * (1.4 - e) }); });
}
// 2) origin montage: panels switch every ~0.2s with paper slam + speed lines
SC.montage = (c, p) => {
  const a = p.a, t = p.t, ks = a.ks, n = ks.length, per = p.d / n, i = Math.min(n - 1, Math.floor(t / per)), f = (t - i * per) / per;
  stage(c, p, 'space', { neb: p.pal.acc }); speedLines(c, p.T, W / 2, H / 2, p.pal.glow, .35);
  const r = mulberry(i * 31 + p.v);
  for (let j = Math.max(0, i - 2); j <= i; j++) { const rr2 = mulberry(j * 31 + p.v); const old = i - j; card(c, ks[j], W / 2 + (rr2() - .5) * 300 - old * 40, H / 2 + (rr2() - .5) * 80, H * (.82 - old * .06), { rot: (rr2() - .5) * .14, z: 1 + f * .04 * (old ? 0 : 1) }); if (old) { c.save(); c.fillStyle = `rgba(0,0,0,${.35 * old})`; c.fillRect(0, 0, W, H); c.restore(); } }
  if (f < .2) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,255,255,${.35 * (1 - f / .2)})`; c.fillRect(0, 0, W, H); c.restore(); }
};
// 3) ID card: ЕСІМІ / АЛҒАШ ШЫҚҚАН ЖЫЛЫ / ҚАЙНАР КӨЗІ with the real figure
SC.idcard = (c, p) => {
  const a = p.a, t = p.t, u = p.u, pal = p.pal; stage(c, p, 'space', { neb: pal.acc, nx: W * .3 });
  rays(c, W * .3, H * .55, t, pal.glow, 16, 1500, .12);
  const e = E.outB(clamp(t / .35)); c.save(); c.translate(W * .3, H * .55); c.scale(e, e);
  glowSpot(c, 0, -120, 520, pal.glow, .5);
  if (a.k) figFit(c, a.k, -330, -500, 660, 950, { t, rim: pal.rim, paper: 5 });
  c.restore();
  // card on the right
  const cx = W * .68, cy = H * .53, cw = 860, ch = 600, ce = E.outB(clamp((t - .12) / .35));
  c.save(); c.translate(cx + (1 - ce) * 900, cy); c.rotate(-.03 + (1 - ce) * .3);
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 50 * S; c.fillStyle = '#f3ead6'; c.fillRect(-cw / 2, -ch / 2, cw, ch); c.shadowColor = 'transparent';
  c.globalAlpha = .18; c.drawImage(PAPERTEX.canvas, -cw / 2, -ch / 2, cw, ch); c.globalAlpha = 1;
  c.fillStyle = pal.acc === '#e8eeff' ? '#1a2a6a' : pal.acc; c.fillRect(-cw / 2, -ch / 2, cw, 22); c.fillRect(-cw / 2, ch / 2 - 22, cw, 22);
  const rows = [['ЕСІМІ', a.name], ['АЛҒАШ ШЫҚҚАН ЖЫЛЫ', a.year], ['ҚАЙНАР КӨЗІ', a.src]];
  rows.forEach(([lab, val], i) => { const ry = -ch / 2 + 110 + i * 170, q = clamp((t - .35 - i * .22) / .2); if (q <= 0) return;
    ctext(c, lab, -cw / 2 + 50, ry, { size: 34, fam: F.body, w: 800, fill: '#5a4a3a', align: 'left', shadow: false });
    c.save(); c.translate(-cw / 2 + 50, ry + 72); const z = lerp(1.8, 1, E.outC(q)); c.scale(z, z); ctext(c, val, 0, 0, { size: 86, fam: F.body, w: 900, fill: i === 2 ? '#c0182a' : '#111', align: 'left', shadow: false, maxW: cw - 100 }); c.restore(); });
  c.restore();
  const st = clamp((t - 1.1) / .3); if (st > 0) stamp(c, a.stamp || 'ЕҢ МЫҚТЫ', cx + 250, cy + 230, st, { size: 58, col: '#c0182a', rot: -10 });
};

// ---- КҮШ ДЕҢГЕЙІ meter: ҚАЛА → ПЛАНЕТА → ЖҰЛДЫЗ → ҒАЛАМ → ШЫНДЫҚ ----
const LEVELS = ['ҚАЛА', 'ПЛАНЕТА', 'ЖҰЛДЫЗ', 'ҒАЛАМ', 'ШЫНДЫҚ'];
SC.meter = (c, p) => {
  const a = p.a, t = p.t, pal = p.pal; stage(c, p, 'space', { neb: pal.acc });
  const fillT = a.fillT || 1.2, lvl = a.lvl, q = E.inQ(clamp(t / fillT)), hit = t > fillT, brk = a.brk && t > fillT;
  const x0 = W * .5, top = 230, bot = H - 110, hh = bot - top, seg = hh / 5, bw = 150;
  if (a.k) { c.save(); c.globalAlpha = .9; figFit(c, a.k, W * .04, H * .12, W * .34, H * .86, { t, rim: pal.rim, aura: hit ? pal.glow : null }); c.restore(); }
  ctext(c, 'КҮШ ДЕҢГЕЙІ', W / 2, 150, { size: 80, fam: F.body, w: 900, fill: '#fff', stroke: '#000', sw: 10 });
  const sh = hit ? Math.max(0, 1 - (t - fillT) / .5) * 16 : 0; c.save(); c.translate((hash(t * 90) - .5) * sh, (hash(t * 70) - .5) * sh);
  c.fillStyle = 'rgba(255,255,255,.08)'; rr(c, x0 - bw / 2, top, bw, hh, 20); c.fill(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; rr(c, x0 - bw / 2, top, bw, hh, 20); c.stroke();
  const target = (lvl + 1) / 5, cur = brk ? 1.15 : target * q, fh = Math.min(1.25, cur) * hh;
  c.save(); if (!brk) { c.beginPath(); rr(c, x0 - bw / 2, top, bw, hh, 20); c.clip(); }
  c.fillStyle = lg(c, 0, bot, 0, top, [[0, '#ffe08a'], [.5, pal.acc === '#e8eeff' ? '#9fc4ff' : pal.acc], [1, '#ff1a2a']]); c.fillRect(x0 - bw / 2, bot - fh, bw, fh); c.restore();
  glowSpot(c, x0, bot - fh, 200, pal.glow, .6);
  LEVELS.forEach((L, i) => { const y = bot - seg * (i + .5), on = cur >= (i + 1) / 5 - .01, isT = i === lvl && hit;
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0 - bw / 2, bot - seg * (i + 1)); c.lineTo(x0 + bw / 2, bot - seg * (i + 1)); c.stroke();
    const z = isT ? 1 + .25 * Math.max(0, 1 - (t - fillT) / .3) : 1; c.save(); c.translate(x0 + bw / 2 + 40, y); c.scale(z, z);
    ctext(c, L, 0, 0, { size: isT ? 76 : 50, fam: F.body, w: 900, fill: isT ? '#ffd23a' : on ? '#fff' : 'rgba(255,255,255,.35)', stroke: '#000', sw: 6, align: 'left' }); c.restore(); });
  c.restore();
  if (brk) { const bu = clamp((t - fillT) / .8); burst(c, bu, x0, top, { n: 90, col: '#ff3a3a', speed: 1100, shard: true, size: 12, seed: 4 }); c.save(); c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); let y = top; c.moveTo(x0, y); for (let i = 0; i < 9; i++) { y += hh / 9; c.lineTo(x0 + (hash(i * 9) - .5) * bw, y); } c.globalAlpha = 1 - bu * .5; c.stroke(); c.restore(); }
};

// ---- SPLIT: ordinary vs strongest; energy crack; ordinary side shatters ----
SC.split = (c, p) => {
  const a = p.a, t = p.t, u = p.u, pal = p.pal, crackT = a.crackT ?? p.d * .45;
  const half = (side) => { c.save(); c.beginPath(); side ? c.rect(W / 2, 0, W / 2, H) : c.rect(0, 0, W / 2, H); c.clip();
    if (side) { stage(c, p, 'space', { neb: pal.acc, nx: W * .75 }); glowSpot(c, W * .75, H * .5, 600, pal.glow, .4); }
    else { c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#2a2e3a'], [1, '#0e1016']]); c.fillRect(0, 0, W / 2, H); }
    const k = side ? a.R : a.L, z = 1 + u * .06;
    cam(c, { z, cx: side ? W * .75 : W * .25 }, () => figFit(c, k, side ? W / 2 + 40 : 40, 210, W / 2 - 80, H - 230, { t, rim: side ? pal.rim : '#8899aa', aura: side ? pal.glow : null, tint: side ? null : '#556070', tintA: side ? 0 : .35 }));
    ctext(c, side ? (a.rl || 'ЕҢ МЫҚТЫ') : (a.ll || 'ҚАРАПАЙЫМ'), side ? W * .75 : W * .25, H - 70, { size: 54, fam: F.body, w: 900, fill: side ? '#ffd23a' : '#cfd6e0', stroke: '#000', sw: 8 });
    c.restore(); };
  const ct = t - crackT;
  if (ct < .15) { half(0); half(1); }
  else { half(1);
    // left side rendered into TMP2 then shattered
    clear(TMP2, 'rgba(0,0,0,0)'); TMP2.clearRect(0, 0, W, H); { const cc = c; c = TMP2; half(0); c = cc; }
    c.save(); c.beginPath(); c.rect(0, 0, W / 2, H); c.clip(); stage(c, p, 'space', { neb: pal.acc }); c.restore();
    const sp = clamp((ct - .15) / .9); c.save(); c.beginPath(); c.rect(0, 0, W / 2 + 4, H); c.clip(); shards(c, TMP2, sp, 5, W / 2, H / 2); c.restore(); }
  // energy crack down the middle
  const cq = clamp((t - crackT + .3) / .3); c.save(); c.strokeStyle = '#fff'; c.shadowColor = pal.glow; c.shadowBlur = 40 * S; c.lineWidth = 6 + 10 * cq; c.beginPath();
  for (let i = 0; i <= 20; i++) { const y = i / 20 * H * Math.max(cq, .02), x = W / 2 + (i % 2 ? 1 : -1) * 12 * cq * hash(i * 3); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
};

// ---- keyword backdrop: pal colour + rays + particles (text drawn by fx 'kw') ----
SC.kwbg = (c, p) => { const pal = p.pal, t = p.t, a = p.a; stage(c, p, a.set || 'space', { neb: a.col || pal.acc, nx: W / 2, ny: H / 2 }); rays(c, W / 2, H / 2, t, a.col || pal.glow, 22, 1600, .14); if (a.k) { c.save(); c.globalAlpha = .55; figFit(c, a.k, W * .25, H * .1, W * .5, H * .95, { t, rim: pal.rim, dark: a.dark }); c.restore(); } drift(c, t, { n: 90, seed: 5, col: a.col || pal.glow, size: 3, glow: true, vx: 0, vy: -60, alpha: .6 }); };
// kinetic keyword (fx): each word slams in on its own beat, last word coloured, glitch offset
function kw2(c, txt, t, d, o, pal) {
  const words = txt.split(' '); let size = o.size || 150; font(c, size, F.body, 900); const wmax = Math.max(...words.map(w => c.measureText(w).width)); if (wmax > W * .84) size *= W * .84 / wmax; const _sz = size, y = o.y ?? H * .5, per = o.per ?? .12, col = o.col || pal.hi;
  font(c, size, F.body, 900); const sp = size * .28; let lines = [[]], lw = 0; const maxW = W * .86;
  words.forEach(w => { const ww = c.measureText(w).width; if (lw + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(w); lw += ww + sp; });
  const out = clamp((t - d + .2) / .2); let wi = 0;
  c.save(); c.globalAlpha = 1 - out; c.textBaseline = 'middle'; c.lineJoin = 'round';
  lines.forEach((ln, li) => { let tw = 0; ln.forEach(w => tw += c.measureText(w).width + sp); tw -= sp; let x = W / 2 - tw / 2; const ly = y + (li - (lines.length - 1) / 2) * size * 1.05;
    ln.forEach(w => { const ww = c.measureText(w).width, q = clamp((t - wi * per) / .16); if (q > 0) { const xc = x + ww / 2, zcap = Math.max(1, 2 * Math.min(xc - W * .02, W * .98 - xc) / ww), z = Math.min(zcap, lerp(2.4, 1, E.outX(q))); c.save(); c.translate(x + ww / 2, ly); c.scale(z, z); const last = o.allCol || wi >= words.length - (o.colN ?? 1);
      if (q < 1) c.translate((hash(t * 91 + wi) - .5) * 24, (hash(t * 57 + wi) - .5) * 24);
      c.textAlign = 'center'; c.strokeStyle = '#000'; c.lineWidth = size * .16; c.strokeText(w, 0, 4);
      c.globalCompositeOperation = 'source-over'; c.fillStyle = 'rgba(255,0,60,.6)'; c.fillText(w, -4 * (1 - q) - 3, 0); c.fillStyle = 'rgba(0,220,255,.5)'; c.fillText(w, 4 * (1 - q) + 3, 0);
      c.fillStyle = last ? col : '#fff'; c.fillText(w, 0, 0); c.restore(); } x += ww + sp; wi++; }); });
  c.restore();
}
// year label: big outlined year slams + small caption
function yearLabel(c, txt, t, d, pal, o) {
  const q = clamp(t / .2), out = clamp((t - d + .25) / .25), z = lerp(2.2, 1, E.outX(q));
  c.save(); c.globalAlpha = 1 - out; c.translate(o.x ?? W * .5, o.y ?? H * .5); c.scale(z, z); c.rotate(-.04);
  ctext(c, txt, 0, 0, { size: o.size || 150, fam: F.body, w: 900, fill: o.col || pal.hi, stroke: '#000', sw: 14, maxW: W * .86 });
  if (o.sub) ctext(c, o.sub, 0, (o.size || 240) * .62, { size: 54, fam: F.body, w: 800, fill: '#fff', stroke: '#000', sw: 8 });
  c.restore();
}

// ---- villain / recap cards: slam in one by one ----
SC.cards = (c, p) => {
  const a = p.a, t = p.t, pal = p.pal; stage(c, p, a.set || 'space', { neb: pal.acc }); speedLines(c, p.T, W / 2, H / 2, '#fff', .12);
  const ks = a.ks, n = ks.length, per = a.per || p.d / n, cw = Math.min(400, (W - 200) / n - 30);
  ks.forEach((k, i) => { const q = clamp((t - (a.t0 ?? 0) - i * per) / .22); if (q <= 0) return; const x = W / 2 + (i - (n - 1) / 2) * (cw + 40), y = H * .55, z = lerp(2, 1, E.outB(q));
    c.save(); c.translate(x, y); c.scale(z, z); c.rotate(((i * 37) % 9 - 4) * .01);
    const ch = cw * 1.45; c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 40 * S; c.fillStyle = '#f3ead6'; c.fillRect(-cw / 2 - 10, -ch / 2 - 10, cw + 20, ch + 20); c.shadowColor = 'transparent';
    c.fillStyle = (a.cols && a.cols[i]) || pal.acc; c.fillRect(-cw / 2, -ch / 2, cw, ch); c.fillStyle = rg(c, 0, -40, 10, cw, [[0, 'rgba(255,255,255,.5)'], [1, 'rgba(0,0,0,.3)']]); c.fillRect(-cw / 2, -ch / 2, cw, ch);
    if (a.imgs) drawImgBox(c, a.imgs[i], -cw / 2 + 10, -ch / 2 + 10, cw - 20, ch - 110, 1.0, .5, .3, { cover: true }); else figFit(c, k, -cw / 2 + 10, -ch / 2 + 10, cw - 20, ch - 110, { t, rim: '#fff', paper: 3, jitter: .2 });
    c.fillStyle = '#111'; c.fillRect(-cw / 2, ch / 2 - 90, cw, 90); ctext(c, (a.names || [])[i] || '', 0, ch / 2 - 45, { size: 44, fam: F.body, w: 900, fill: '#fff', shadow: false, maxW: cw - 20 });
    if (a.cross && a.cross[i] && t > (a.t0 ?? 0) + i * per + .35) { c.strokeStyle = '#d0101e'; c.lineWidth = 22; c.beginPath(); c.moveTo(-cw / 2, -ch / 2); c.lineTo(cw / 2, ch / 2); c.moveTo(cw / 2, -ch / 2); c.lineTo(-cw / 2, ch / 2); c.stroke(); }
    c.restore(); });
};

// ---- PORTAL: multiverse portal; palette from -> to ----
SC.portal = (c, p) => {
  const a = p.a, t = p.t, u = p.u, c1 = a.c1 || p.pal.acc, c2 = a.c2 || '#7f5cff'; clear(c, '#020208'); stars(c, t, 7, 200, .7);
  const col = mix(c1, c2, E.ioQ(u)), R = 200 + 500 * E.inQ(u);
  c.save(); c.translate(W / 2, H / 2); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 7; i++) { c.strokeStyle = i % 2 ? c1 : c2; c.globalAlpha = .45; c.lineWidth = 10 - i; c.beginPath(); for (let k = 0; k < 240; k++) { const an = k * .1 + t * (3 + i * .4) + i, rr2 = R * (k / 240) * 1.4; k ? c.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2 * .9) : c.moveTo(0, 0); } c.stroke(); }
  c.globalAlpha = 1; c.fillStyle = rg(c, 0, 0, 0, R, [[0, '#ffffff'], [.25, col], [1, 'rgba(0,0,0,0)']]); circ(c, 0, 0, R); c.fill(); c.restore();
  burst(c, (t * .8) % 1, W / 2, H / 2, { n: 70, col, speed: 1200, seed: Math.floor(t * .8) + 3 });
  speedLines(c, p.T, W / 2, H / 2, '#fff', .3 * u);
  if (a.k) { c.save(); c.globalAlpha = clamp(1 - u * 1.4); const z = 1 - u * .8; c.translate(W / 2, H / 2); c.scale(z, z); c.rotate(u * 2); c.translate(-W / 2, -H / 2); figFit(c, a.k, W * .3, H * .1, W * .4, H * .8, { t, rim: c1 }); c.restore(); }
};
// ---- big title slam ----
SC.title = (c, p) => {
  const t = p.t, pal = p.pal; stage(c, p, 'red', { my: 420, mr: 300 }); rays(c, W * .72, 420, t, '#ff2a2a', 20, 1500, .1);
  const q = clamp(t / .25), z = lerp(3, 1, E.outX(q)); c.save(); c.translate(W / 2, H / 2); c.scale(z * (1 + t * .02), z * (1 + t * .02));
  ctext(c, 'МАРВЕЛ БАТЫРЛАРЫНЫҢ', 0, -150, { size: 104, fam: F.body, w: 900, fill: '#fff', stroke: '#000', sw: 14 });
  ctext(c, 'ЕҢ МЫҚТЫ', 0, 10, { size: 210, fam: F.body, w: 900, fill: '#e8101e', stroke: '#000', sw: 20 });
  ctext(c, 'НҰСҚАЛАРЫ', 0, 190, { size: 150, fam: F.body, w: 900, fill: '#fff', stroke: '#000', sw: 16 });
  c.restore(); drift(c, t, { n: 90, seed: 2, col: '#ff4a3a', size: 3, glow: true, vy: -50, alpha: .6 });
};
// ---- CTA ----
SC.cta = (c, p) => {
  const t = p.t, a = p.a; stage(c, p, 'red', { my: 330, mr: 250 });
  if (a.k) silh(c, a.k, W * .78, H, H * .7, '#000', { t, rim: '#ff2a2a' });
  const items = a.items || [['КОММЕНТАРИЙГЕ ЖАЗ', '#fff'], ['ЛАЙК БАС', '#ffd23a'], ['АРНАҒА ТІРКЕЛ', '#e8101e']];
  items.forEach(([s, col], i) => { const q = clamp((t - i * (a.per || .5)) / .25); if (q <= 0) return; c.save(); c.translate(W * .36, H * (.32 + i * .2)); const z = lerp(2, 1, E.outB(q)); c.scale(z, z);
    c.fillStyle = 'rgba(0,0,0,.6)'; rr(c, -560, -70, 1120, 140, 26); c.fill(); c.strokeStyle = col; c.lineWidth = 5; rr(c, -560, -70, 1120, 140, 26); c.stroke(); ctext(c, s, 0, 4, { size: 80, fam: F.body, w: 900, fill: col, stroke: '#000', sw: 8, maxW: 1060 }); c.restore(); });
};
