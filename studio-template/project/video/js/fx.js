// fx.js — overlays (grain, halftone, paper, vignette, grade), particles, glitch, comic SFX words, keywords, transitions.
'use strict';
const FX = {};
let TMP1, TMP2, TMP3, GRAIN = [], HALF, PAPERTEX, HALFVIG, DOTS;
function fxInit() {
  TMP1 = mk(); TMP2 = mk(); TMP3 = mk();
  // grain tiles
  for (let k = 0; k < 6; k++) {
    const g = mk(256, 256), r = mulberry(99 + k), id = g.createImageData(g.canvas.width, g.canvas.height);
    for (let i = 0; i < id.data.length; i += 4) { const v = 128 + (r() - .5) * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
    g.putImageData(id, 0, 0); GRAIN.push(g.canvas);
  }
  // halftone dot tile
  const t = mk(12, 12); t.fillStyle = '#fff'; t.fillRect(0, 0, 12, 12); t.fillStyle = '#000'; circ(t, 6, 6, 2.2); t.fill(); HALF = t.canvas;
  // halftone vignette: dots grow toward the edges
  HALFVIG = mk(); HALFVIG.fillStyle = '#fff'; HALFVIG.fillRect(0, 0, W, H); HALFVIG.fillStyle = '#000';
  for (let y = 0; y < H + 14; y += 14) for (let x = (y / 14 % 2) * 7; x < W + 14; x += 14) {
    const dx = (x - W / 2) / (W / 2), dy = (y - H / 2) / (H / 2), d = Math.sqrt(dx * dx * .8 + dy * dy);
    const r = clamp((d - .55) * 9, 0, 6.5); if (r > .3) { circ(HALFVIG, x, y, r); HALFVIG.fill(); }
  }
  // paper texture
  PAPERTEX = mk(); const pr = mulberry(7); PAPERTEX.fillStyle = '#808080'; PAPERTEX.fillRect(0, 0, W, H);
  for (let i = 0; i < 2600; i++) { PAPERTEX.strokeStyle = `rgba(${pr() < .5 ? '255,255,255' : '0,0,0'},${.05 + pr() * .07})`; PAPERTEX.lineWidth = .6 + pr(); const x = pr() * W, y = pr() * H, a = pr() * TAU, l = 6 + pr() * 30; PAPERTEX.beginPath(); PAPERTEX.moveTo(x, y); PAPERTEX.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); PAPERTEX.stroke(); }
  for (let i = 0; i < 90; i++) { PAPERTEX.fillStyle = `rgba(${pr() < .4 ? '255,255,255' : '0,0,0'},${.03 + pr() * .04})`; ell(PAPERTEX, pr() * W, pr() * H, 40 + pr() * 260, 30 + pr() * 160, pr() * 3); PAPERTEX.fill(); }
  // dense Ben-Day tile for paper / panels
  DOTS = mk(16, 16); DOTS.fillStyle = 'rgba(0,0,0,0)'; DOTS.clearRect(0, 0, 16, 16); DOTS.fillStyle = 'rgba(0,0,0,1)'; circ(DOTS, 4, 4, 2.6); DOTS.fill(); circ(DOTS, 12, 12, 2.6); DOTS.fill();
}
function patt(c, tile) { return c.createPattern(tile.canvas || tile, 'repeat'); }
// halftone fill of an area with a colour (Ben-Day dots)
function bendayFill(c, col, alpha = 1, scale = 1) {
  c.save(); c.globalAlpha = alpha; const p = patt(c, DOTS); if (p.setTransform) p.setTransform(new DOMMatrix().scale(scale / S)); c.fillStyle = p; c.globalCompositeOperation = 'source-atop';
  c.fillRect(0, 0, W, H); c.restore();
}

// ---------- overlays applied to every frame ----------
// look: {vig:0..1, grade:'#hex', gradeA, half:0..1, grain:0..1, paper:0..1, evil:0..1}
function overlays(c, T, look) {
  const evil = look.evil || 0;
  // grade: soft-light tint + contrast via multiply for evil
  if (look.grade) { c.save(); c.globalCompositeOperation = 'soft-light'; c.globalAlpha = look.gradeA ?? .35; c.fillStyle = look.grade; c.fillRect(0, 0, W, H); c.restore(); }
  if (evil > 0) { c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = evil * .35; c.fillStyle = look.evilCol || '#7a1418'; c.fillRect(0, 0, W, H); c.restore();
    c.save(); c.globalCompositeOperation = 'overlay'; c.globalAlpha = evil * .25; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.restore(); }
  // halftone vignette (comic print)
  const hv = look.half ?? .35; if (hv > 0) blit(c, HALFVIG, hv * (1 + evil * .5), 'multiply');
  // dark vignette
  const v = (look.vig ?? .45) + evil * .2;
  c.save(); c.fillStyle = rg(c, W / 2, H / 2, H * .35, W * .72, [[0, 'rgba(0,0,0,0)'], [.6, `rgba(0,0,0,${v * .45})`], [1, `rgba(0,0,0,${Math.min(.95, v * 1.3)})`]]); c.fillRect(0, 0, W, H); c.restore();
  // paper
  const pa = look.paper ?? .22; if (pa > 0) blit(c, PAPERTEX, pa, 'overlay');
  // grain (changes every 2 frames)
  const gi = Math.floor(T * FPS / 2), ga = look.grain ?? .09;
  if (ga > 0) { c.save(); c.globalCompositeOperation = 'overlay'; c.globalAlpha = ga; const p = c.createPattern(GRAIN[gi % 6], 'repeat'); if (p.setTransform) p.setTransform(new DOMMatrix().translate(hash(gi) * 256, hash(gi + 9) * 256).scale(1 / S)); c.fillStyle = p; c.fillRect(0, 0, W, H); c.restore(); }
  // dust specks / scratches (film)
  const r = mulberry(gi * 7 + 3); c.save();
  for (let i = 0; i < 6; i++) { const x = r() * W, y = r() * H; c.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,240,220'},${.15 + r() * .25})`; circ(c, x, y, .8 + r() * 2.2); c.fill(); }
  if (r() < .25) { c.strokeStyle = 'rgba(255,240,220,.12)'; c.lineWidth = 1; const x = r() * W; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + (r() - .5) * 30, H); c.stroke(); }
  c.restore();
}

// ---------- particles: deterministic, position = f(t) ----------
// dust/ash/embers drifting. o:{n,seed,col,size,vx,vy,spread,glow,alpha}
function drift(c, t, o) {
  const r = mulberry(o.seed || 1), n = o.n || 60; c.save();
  for (let i = 0; i < n; i++) {
    const x0 = r() * (W + 400) - 200, y0 = r() * (H + 400) - 200, sp = .4 + r(), sz = (o.size || 3) * (.4 + r()), ph = r() * 10;
    let x = x0 + (o.vx ?? 20) * sp * t + Math.sin(t * .7 + ph) * 18, y = y0 + (o.vy ?? -15) * sp * t + Math.cos(t * .5 + ph) * 12;
    x = ((x + 200) % (W + 400) + (W + 400)) % (W + 400) - 200; y = ((y + 200) % (H + 400) + (H + 400)) % (H + 400) - 200;
    const a = (o.alpha ?? .6) * (.4 + .6 * Math.abs(Math.sin(t * 1.3 + ph)));
    if (o.glow) { c.fillStyle = rg(c, x, y, 0, sz * 4, [[0, rgba(o.col, a)], [1, rgba(o.col, 0)]]); circ(c, x, y, sz * 4); c.fill(); }
    else { c.fillStyle = rgba(o.col || '#ffffff', a); circ(c, x, y, sz); c.fill(); }
  }
  c.restore();
}
// burst of particles from a point, u in 0..1
function burst(c, u, x, y, o = {}) {
  const r = mulberry(o.seed || 5), n = o.n || 80; c.save();
  for (let i = 0; i < n; i++) {
    const a = r() * TAU, sp = (o.speed || 900) * (.3 + r()), e = E.outC(u), sz = (o.size || 6) * (.3 + r()) * (1 - u * .7);
    const px = x + Math.cos(a) * sp * e, py = y + Math.sin(a) * sp * e + (o.grav || 0) * u * u;
    c.fillStyle = rgba(o.col || '#ffd27a', (1 - u) * (o.alpha ?? 1));
    if (o.shard) { c.save(); c.translate(px, py); c.rotate(a + u * 6 * (r() - .5)); c.fillRect(-sz, -sz * .35, sz * 2.2, sz * .7); c.restore(); }
    else { circ(c, px, py, sz); c.fill(); }
  }
  c.restore();
}
// light rays from a point
function rays(c, x, y, t, col, n = 14, len = 1400, a = .25) {
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const an = i / n * TAU + t * .15 + Math.sin(i * 3.1) * .2, w = .03 + .03 * Math.sin(i * 1.7 + t); c.fillStyle = lg(c, x, y, x + Math.cos(an) * len, y + Math.sin(an) * len, [[0, rgba(col, a)], [1, rgba(col, 0)]]);
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(an - w) * len, y + Math.sin(an - w) * len); c.lineTo(x + Math.cos(an + w) * len, y + Math.sin(an + w) * len); c.closePath(); c.fill(); }
  c.restore();
}
function glowSpot(c, x, y, r, col, a = .6) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, 0, r, [[0, rgba(col, a)], [1, rgba(col, 0)]]); circ(c, x, y, r); c.fill(); c.restore(); }

// ---------- glitch on a finished frame (in place) ----------
function glitch(c, amt, seed) {
  if (amt <= 0) return; const src = TMP3; clear(src); src.drawImage(c.canvas, 0, 0, W, H);
  const r = mulberry(seed), dx = 8 + amt * 40;
  // RGB split
  clear(TMP2); TMP2.drawImage(src.canvas, 0, 0, W, H); TMP2.save(); TMP2.globalCompositeOperation = 'multiply'; TMP2.fillStyle = '#ff0000'; TMP2.fillRect(0, 0, W, H); TMP2.restore();
  clear(TMP1); TMP1.drawImage(src.canvas, 0, 0, W, H); TMP1.save(); TMP1.globalCompositeOperation = 'multiply'; TMP1.fillStyle = '#00ffff'; TMP1.fillRect(0, 0, W, H); TMP1.restore();
  clear(c); c.drawImage(TMP2.canvas, -dx, 0, W, H); c.save(); c.globalCompositeOperation = 'lighter'; c.drawImage(TMP1.canvas, dx, 0, W, H); c.restore();
  // slice displacement
  const n = Math.floor(4 + amt * 14);
  for (let i = 0; i < n; i++) { const y = r() * H, h = 6 + r() * 70 * amt, off = (r() - .5) * 220 * amt; c.drawImage(src.canvas, 0, y * S, W * S, h * S, off, y, W, h); }
  // blocks
  c.save(); for (let i = 0; i < n / 2; i++) { c.fillStyle = r() < .5 ? `rgba(255,255,255,${.1 * amt})` : `rgba(0,255,180,${.12 * amt})`; c.fillRect(r() * W, r() * H, 40 + r() * 300, 4 + r() * 18); } c.restore();
}
// RGB split only (chromatic aberration)
function chroma(c, px) { if (px < .5) return; glitchSplitOnly(c, px); }
function glitchSplitOnly(c, dx) {
  clear(TMP3); TMP3.drawImage(c.canvas, 0, 0, W, H);
  clear(TMP2); TMP2.drawImage(TMP3.canvas, 0, 0, W, H); TMP2.save(); TMP2.globalCompositeOperation = 'multiply'; TMP2.fillStyle = '#ff0000'; TMP2.fillRect(0, 0, W, H); TMP2.restore();
  clear(TMP1); TMP1.drawImage(TMP3.canvas, 0, 0, W, H); TMP1.save(); TMP1.globalCompositeOperation = 'multiply'; TMP1.fillStyle = '#00ffff'; TMP1.fillRect(0, 0, W, H); TMP1.restore();
  clear(c); c.drawImage(TMP2.canvas, -dx, 0, W, H); c.save(); c.globalCompositeOperation = 'lighter'; c.drawImage(TMP1.canvas, dx, 0, W, H); c.restore();
}

// ---------- starburst / comic shapes ----------
function starburst(c, x, y, r0, r1, n, rot, fill, stroke) {
  c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i / (n * 2) * TAU, rr2 = i % 2 ? r0 : r1 * (0.85 + 0.15 * hash(i * 3.3)); i ? c.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2) : c.moveTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } c.closePath();
  c.fillStyle = fill; c.fill(); if (stroke) { c.strokeStyle = stroke; c.lineWidth = 10; c.lineJoin = 'round'; c.stroke(); }
}
function speedLines(c, t, x, y, col = '#fff', a = .5, n = 60) {
  c.save(); const r = mulberry(Math.floor(t * 15)); c.strokeStyle = rgba(col, a);
  for (let i = 0; i < n; i++) { const an = r() * TAU, r0 = 380 + r() * 300, r1 = 1300; c.lineWidth = 1 + r() * 4; c.beginPath(); c.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); c.lineTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); c.stroke(); }
  c.restore();
}

// ---------- SFX words: «ГҮРС!» etc. u = 0..1 over its life ----------
function sfxWord(c, txt, u, x, y, o = {}) {
  const inT = .18, outT = .78; const s = (o.size || 190);
  const pop = u < inT ? E.outB(u / inT) : 1, fade = u > outT ? 1 - (u - outT) / (1 - outT) : 1;
  const shake = u < .5 ? (1 - u * 2) * 14 : 0, sh = hash(Math.floor(u * 40) + (o.seed || 0));
  c.save(); c.translate(x + (sh - .5) * shake, y + (hash(sh * 9) - .5) * shake); c.rotate((o.rot ?? -8) * Math.PI / 180); c.scale(pop * (1 + (u > outT ? (u - outT) * .8 : 0)), pop * (1 + (u > outT ? (u - outT) * .8 : 0))); c.globalAlpha = fade;
  starburst(c, 0, 0, s * 1.05, s * 1.75, 14, u * .6, o.burst || '#ffd23a', '#111');
  c.save(); c.beginPath(); starburst(c, 0, 0, s * 1.05, s * 1.75, 14, u * .6, 'rgba(0,0,0,0)'); c.clip(); c.globalAlpha = fade * .25; c.fillStyle = patt(c, DOTS); c.fillRect(-s * 2, -s * 2, s * 4, s * 4); c.restore();
  ctext(c, txt, 0, 0, { size: s, fam: F.sfx, w: 900, fill: o.fill || '#e8202a', stroke: '#111', sw: s * .16, maxW: s * 3.2 });
  c.restore();
}

// ---------- KEYWORD: kinetic slam + glitch. style: slam|type|rewrite|soft|neon|stamp|label ----------
function keyword(c, txt, t, d, o = {}) {
  const style = o.style || 'slam', size = o.size || 170, col = o.col || '#fff', y = o.y ?? H / 2, x = o.x ?? W / 2;
  c.save();
  if (style === 'slam') {
    const u = clamp(t / .22), z = lerp(2.6, 1, E.outX(u)), out = clamp((t - d + .2) / .2);
    c.globalAlpha = clamp(u * 3) * (1 - out); c.translate(x, y); c.scale(z * (1 + t * .03), z * (1 + t * .03));
    if (u < 1) c.translate((hash(t * 99) - .5) * 30, (hash(t * 77) - .5) * 30);
    ctext(c, txt, 0, 0, { size, fam: o.fam || F.title, w: 700, fill: col, stroke: o.stroke || '#000', sw: size * .08, maxW: W * .86 });
  } else if (style === 'type') {
    const n = Math.floor(clamp(t / Math.max(.3, d * .5)) * txt.length + .999); const s = txt.slice(0, n);
    c.textAlign = 'left'; font(c, size, o.fam || F.title, 700); const fw = Math.min(W * .86, c.measureText(txt).width); const sz = fitFont(c, txt, W * .86, size, o.fam || F.title, 700);
    ctext(c, s, x - fw / 2, y, { size: sz, fam: o.fam || F.title, w: 700, fill: col, stroke: '#000', align: 'left' });
    if ((t * 3 | 0) % 2 === 0) { c.fillStyle = col; font(c, sz, o.fam || F.title, 700); c.textAlign = 'left'; const mw = c.measureText(s).width; c.fillRect(x - fw / 2 + mw + 10, y - sz * .4, sz * .08, sz * .8); }
  } else if (style === 'soft') {
    const a = clamp(t / .6) * clamp((d - t) / .5); c.globalAlpha = a; const z = 1 + t * .02;
    c.translate(x, y); c.scale(z, z); ctext(c, txt, 0, 0, { size, fam: o.fam || F.title, w: 500, fill: col, shadow: true, maxW: W * .86 });
  } else if (style === 'label') { // "MONTHS LATER" style tag
    const u = E.outB(clamp(t / .3)), a = clamp((d - t) / .25); c.globalAlpha = a; c.translate(o.x ?? 260, o.y ?? 150); c.rotate(-.03); c.scale(u, u);
    font(c, size, F.title, 700); const tw = c.measureText(txt).width; c.fillStyle = PAPER; c.fillRect(-tw / 2 - 30, -size * .7, tw + 60, size * 1.4); c.strokeStyle = '#2a2018'; c.lineWidth = 4; c.strokeRect(-tw / 2 - 30, -size * .7, tw + 60, size * 1.4);
    ctext(c, txt, 0, 4, { size, fam: F.title, w: 700, fill: '#2a2018', shadow: false });
  }
  c.restore();
}
// rubber stamp (rotated box text), u 0..1
function stamp(c, txt, x, y, u, o = {}) {
  if (u <= 0) return; const z = u < .25 ? lerp(2.2, 1, E.outQ(u / .25)) : 1, size = o.size || 90, col = o.col || STAMP;
  c.save(); c.translate(x, y); c.rotate((o.rot ?? -12) * Math.PI / 180); c.scale(z, z); c.globalAlpha = (u < .25 ? u / .25 : 1) * (o.alpha ?? .92);
  font(c, size, F.dirt, 400); const tw = Math.min(c.measureText(txt).width, o.maxW || 1200); fitFont(c, txt, o.maxW || 1200, size, F.dirt, 400);
  c.strokeStyle = col; c.lineWidth = size * .09; rr(c, -tw / 2 - size * .35, -size * .72, tw + size * .7, size * 1.44, size * .18); c.stroke();
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, size * .05);
  c.restore();
}

// ---------- transitions: draw combination of A (outgoing) and B (incoming) at progress p ----------
// each fills c. A,B are ctx buffers holding finished shot frames.
const TR = {};
TR.cut = (c, A, B, p) => blit(c, p < .5 ? A : B);
TR.fade = (c, A, B, p) => { blit(c, A); blit(c, B, E.ioQ(p)); };
TR.dip = (c, A, B, p) => { clear(c); if (p < .5) blit(c, A, 1 - p * 2); else blit(c, B, (p - .5) * 2); };
TR.flash = (c, A, B, p) => { blit(c, p < .5 ? A : B); c.save(); c.fillStyle = '#fff'; c.globalAlpha = 1 - Math.abs(p - .5) * 2; c.fillRect(0, 0, W, H); c.restore(); };
TR.redflash = (c, A, B, p) => { blit(c, p < .5 ? A : B); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = '#ff2a1a'; c.globalAlpha = (1 - Math.abs(p - .5) * 2) * .8; c.fillRect(0, 0, W, H); c.restore(); };
TR.whip = (c, A, B, p, o = {}) => { // horizontal whip pan with smear
  const dir = o.dir || 1, e = E.ioC(p), off = e * W * dir; clear(c);
  for (let k = 0; k < 5; k++) { const sm = (k - 2) * 60 * Math.sin(p * Math.PI); c.globalAlpha = .28; c.drawImage(A.canvas, -off + sm, 0, W, H); c.drawImage(B.canvas, W * dir - off + sm, 0, W, H); }
  c.globalAlpha = 1;
};
TR.zoom = (c, A, B, p) => { const e = E.inOutC ? 0 : 0; clear(c); if (p < .5) { const z = 1 + E.inC(p * 2) * 1.5; cam(c, { z }, () => blit(c, A)); } else { const z = 1 + (1 - E.outC((p - .5) * 2)) * .6; cam(c, { z: 1 / z * 1.0 + 0 }, () => blit(c, B)); } c.save(); c.fillStyle = '#fff'; c.globalAlpha = Math.max(0, .5 - Math.abs(p - .5)) * 1.2; c.fillRect(0, 0, W, H); c.restore(); };
function masked(c, A, B, maskFn) { blit(c, A); clear(TMP1, 'rgba(0,0,0,0)'); TMP1.clearRect(0, 0, W, H); TMP1.save(); maskFn(TMP1); TMP1.globalCompositeOperation = 'source-in'; TMP1.drawImage(B.canvas, 0, 0, W, H); TMP1.restore(); blit(c, TMP1); }
TR.iris = (c, A, B, p, o = {}) => masked(c, A, B, m => { m.fillStyle = '#fff'; circ(m, o.x ?? W / 2, o.y ?? H / 2, E.inOutC ? 0 : E.ioC(p) * 1200); m.fill(); });
TR.benday = (c, A, B, p, o = {}) => { // dots wave across reveal B
  masked(c, A, B, m => { m.fillStyle = '#fff'; const g = 48; for (let y = 0; y < H + g; y += g) for (let x = 0; x < W + g; x += g) { const d = (x / W) * .7 + (y / H) * .3, r = clamp((p * 1.7 - d) * 3) * g * .78; if (r > 0) { circ(m, x + (y / g % 2) * g / 2, y, r); m.fill(); } } });
  // dot edge colour band
  c.save(); c.globalAlpha = .9 * Math.sin(p * Math.PI); c.fillStyle = o.col || '#e8202a'; const g = 48;
  for (let y = 0; y < H + g; y += g) for (let x = 0; x < W + g; x += g) { const d = (x / W) * .7 + (y / H) * .3, q = (p * 1.7 - d) * 3; if (q > -.4 && q < .2) { circ(c, x + (y / g % 2) * g / 2, y, g * .35 * (1 - Math.abs(q + .1) * 3)); c.fill(); } }
  c.restore();
};
TR.panel = (c, A, B, p, o = {}) => { // panel border slides across: diagonal gutter
  const e = E.ioC(p), x = lerp(-300, W + 300, e), sk = 260;
  masked(c, A, B, m => { m.fillStyle = '#fff'; poly(m, [[0, 0], [x + sk, 0], [x - sk, H], [0, H]]); m.fill(); });
  c.save(); c.strokeStyle = '#f3ead6'; c.lineWidth = 26; c.beginPath(); c.moveTo(x + sk, -10); c.lineTo(x - sk, H + 10); c.stroke(); c.strokeStyle = '#111'; c.lineWidth = 8; c.beginPath(); c.moveTo(x + sk + 17, -10); c.lineTo(x - sk + 17, H + 10); c.stroke(); c.beginPath(); c.moveTo(x + sk - 17, -10); c.lineTo(x - sk - 17, H + 10); c.stroke(); c.restore();
};
TR.ink = (c, A, B, p, o = {}) => { // ink splash blob grows from a point
  const x0 = o.x ?? W * .5, y0 = o.y ?? H * .5;
  masked(c, A, B, m => { m.fillStyle = '#fff'; const R = E.inQ(p) * 1500; m.beginPath(); for (let i = 0; i <= 64; i++) { const a = i / 64 * TAU, rr2 = R * (1 + .25 * Math.sin(a * 7 + 1) + .15 * Math.sin(a * 13)); i ? m.lineTo(x0 + Math.cos(a) * rr2, y0 + Math.sin(a) * rr2) : m.moveTo(x0 + Math.cos(a) * rr2, y0 + Math.sin(a) * rr2); } m.fill(); const r = mulberry(3); for (let i = 0; i < 26; i++) { const a = r() * TAU, d = R * (1.1 + r() * .5); circ(m, x0 + Math.cos(a) * d, y0 + Math.sin(a) * d, R * .05 * r()); m.fill(); } });
};
TR.glitch = (c, A, B, p) => { blit(c, p < .5 ? A : B); glitch(c, Math.sin(p * Math.PI), Math.floor(p * 30)); };
TR.page = (c, A, B, p) => { // page flip: A turns away like a page, hinge on the left
  blit(c, B); const e = E.ioQ(p), w = W * Math.cos(e * Math.PI / 2 * 1.0);
  c.save(); c.fillStyle = `rgba(0,0,0,${.5 * (1 - e)})`; c.fillRect(0, 0, W, H); c.restore();
  if (w > 2) { c.save(); c.drawImage(A.canvas, 0, 0, W * S, H * S, 0, -e * 40, w, H + e * 80); c.fillStyle = lg(c, 0, 0, w, 0, [[0, 'rgba(0,0,0,0)'], [1, `rgba(0,0,0,${.6 * e})`]]); c.fillRect(0, 0, w, H); c.fillStyle = PAPER; c.globalAlpha = e * .5; c.fillRect(w - 18, -e * 40, 18, H + e * 80); c.restore(); }
};
// --- per-character signatures ---
TR.shield = (c, A, B, p) => { // round shield flies across, wipes behind it
  const e = E.ioC(p), x = lerp(-450, W + 450, e), y = H / 2 + Math.sin(p * Math.PI) * -80, R = 380;
  masked(c, A, B, m => { m.fillStyle = '#fff'; m.fillRect(0, 0, x, H); circ(m, x, y, R); m.fill(); });
  drawShield(c, x, y, R * 1.0, p * 14, true);
};
function drawShield(c, x, y, R, rot, hydra) {
  if (IMGCUT.p_shield4) { c.save(); if (hydra) c.filter = 'grayscale(1) sepia(1) saturate(5) hue-rotate(-45deg) brightness(.8) contrast(1.3)'; prop(c, 'p_shield4', x, y, R * 2.05, { rot, border: 6 }); c.filter = 'none'; c.restore();
    if (hydra) hydraSkull(c, x, y, R * .0011, 0, '#1a0506'); return; }
  c.save(); c.translate(x, y); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40 * S;
  const ring = hydra ? ['#7a0f14', '#d9d4c8', '#7a0f14', '#1d1f2a'] : ['#b3202a', '#e8e0d0', '#b3202a', '#23407a'];
  ring.forEach((col, i) => { c.fillStyle = col; circ(c, 0, 0, R * (1 - i * .2)); c.fill(); c.shadowBlur = 0; });
  c.fillStyle = '#f2efe6'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r2 = i % 2 ? R * .17 : R * .4; c.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); } c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.18)'; ell(c, -R * .3, -R * .35, R * .45, R * .2, -.6); c.fill();
  c.restore();
}
TR.claw = (c, A, B, p) => { // SNIKT: three diagonal slashes, strips of A fall away
  clear(c); blit(c, B);
  const cuts = [-.18, .06, .3].map(k => k * W), sl = .55; // x offsets of slash lines (diagonal)
  const strips = [[-2000, cuts[0]], [cuts[0], cuts[1]], [cuts[1], cuts[2]], [cuts[2], 4000]];
  const sp = clamp(p / .3), fall = clamp((p - .3) / .7);
  strips.forEach(([a, b], i) => {
    const f = E.inQ(clamp(fall * 1.4 - i * .12)), dy = f * (H * 1.3), rot = f * (i % 2 ? .12 : -.1);
    c.save(); c.translate(0, dy); c.rotate(rot); c.beginPath(); c.moveTo(a + sl * 0 + 600, -50); c.lineTo(b + 600, -50); c.lineTo(b + 600 - H * sl * 1.6, H + 50); c.lineTo(a + 600 - H * sl * 1.6, H + 50); c.closePath(); c.clip(); blit(c, A); c.restore();
  });
  // slash streaks
  if (p < .45) cuts.forEach((x, i) => { const q = clamp((p - i * .05) / .2); if (q <= 0) return; c.save(); c.strokeStyle = '#fff'; c.lineWidth = 14 * (1 - clamp((p - .25) / .2)); c.shadowColor = '#ffd27a'; c.shadowBlur = 30 * S; c.beginPath(); c.moveTo(x + 600, -50); c.lineTo(lerp(x + 600, x + 600 - H * sl * 1.6, q), lerp(-50, H + 50, q)); c.stroke(); c.restore(); });
};
TR.gamma = (c, A, B, p) => { // green shockwave ring reveals B, with crack + shake
  const R = E.inQ(p) * 1500, x = W / 2, y = H * .62, sh = Math.sin(p * Math.PI) * 26;
  c.save(); c.translate((hash(p * 97) - .5) * sh, (hash(p * 41) - .5) * sh);
  masked(c, A, B, m => { m.fillStyle = '#fff'; circ(m, x, y, R); m.fill(); });
  c.strokeStyle = 'rgba(160,255,90,.9)'; c.lineWidth = 40 * (1 - p); c.shadowColor = '#7dff3a'; c.shadowBlur = 60 * S; circ(c, x, y, R); c.stroke();
  c.restore(); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(120,255,60,${.35 * Math.sin(p * Math.PI)})`; c.fillRect(0, 0, W, H); c.restore();
};
TR.hex = (c, A, B, p, o = {}) => { // HUD hexagon grid reveal
  const s = 70, hh = s * Math.sqrt(3);
  masked(c, A, B, m => { m.fillStyle = '#fff'; for (let j = -1; j < H / hh * 2 + 2; j++) for (let i = -1; i < W / (s * 1.5) + 2; i++) { const cx = i * s * 1.5, cy = j * hh / 2 + (i % 2 ? hh / 4 : -hh / 4) + hh / 4, d = Math.hypot(cx - W / 2, cy - H / 2) / 1100 + hash2(i, j) * .25, q = clamp((p * 1.4 - d) * 4); if (q > 0) { m.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; m.lineTo(cx + Math.cos(a) * s * q, cy + Math.sin(a) * s * q); } m.fill(); } } });
  c.save(); c.strokeStyle = `rgba(255,220,140,${.7 * Math.sin(p * Math.PI)})`; c.lineWidth = 2; for (let j = -1; j < H / hh * 2 + 2; j++) for (let i = -1; i < W / (s * 1.5) + 2; i++) { const cx = i * s * 1.5, cy = j * hh / 2 + (i % 2 ? hh / 4 : -hh / 4) + hh / 4; c.beginPath(); for (let k = 0; k <= 6; k++) { const a = k / 6 * TAU; c.lineTo(cx + Math.cos(a) * s, cy + Math.sin(a) * s); } c.stroke(); } c.restore();
};
TR.repulsor = (c, A, B, p) => { blit(c, p < .5 ? A : B); const a = 1 - Math.abs(p - .5) * 2; c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, W / 2, H / 2, 0, 1200 * a + 50, [[0, `rgba(255,255,255,${a})`], [.3, `rgba(180,220,255,${a * .8})`], [1, 'rgba(80,140,255,0)']]); c.fillRect(0, 0, W, H); c.restore(); };
TR.data = (c, A, B, p) => { // frame dissolves into numbers / pixel blocks
  const g = 40; blit(c, A); c.save();
  for (let y = 0; y < H; y += g) for (let x = 0; x < W; x += g) { const d = hash2(x * .1, y * .1) * .6 + (x / W) * .4, q = (p * 1.6 - d) * 5; if (q > 1) { c.drawImage(B.canvas, x * S, y * S, g * S, g * S, x, y, g, g); } else if (q > 0) { c.fillStyle = `rgba(20,60,120,.9)`; c.fillRect(x, y, g, g); c.fillStyle = '#9cc4ff'; font(c, 26, F.mono, 400); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(Math.floor(hash2(x, y + Math.floor(p * 20)) * 10)), x + g / 2, y + g / 2); } }
  c.restore();
};
TR.ooze = (c, A, B, p) => { // green-black drips run down revealing B
  masked(c, A, B, m => { m.fillStyle = '#fff'; m.beginPath(); m.moveTo(0, -10); for (let x = 0; x <= W; x += 20) { const d = (E.inQ(p) * 1.4 - hash(Math.floor(x / 60)) * .4) * H * 1.3 + Math.sin(x * .05) * 20; m.lineTo(x, d); } m.lineTo(W, -10); m.fill(); });
  c.save(); c.strokeStyle = 'rgba(120,200,40,.9)'; c.lineWidth = 16; c.beginPath(); for (let x = 0; x <= W; x += 20) { const d = (E.inQ(p) * 1.4 - hash(Math.floor(x / 60)) * .4) * H * 1.3 + Math.sin(x * .05) * 20; x ? c.lineTo(x, d) : c.moveTo(x, d); } c.stroke(); c.restore();
};
TR.bite = (c, A, B, p) => { // bite-mark tear: jagged teeth edge sweeps
  const e = E.ioC(p), y = lerp(-200, H + 200, e);
  masked(c, A, B, m => { m.fillStyle = '#fff'; m.beginPath(); m.moveTo(0, 0); m.lineTo(W, 0); for (let x = W; x >= 0; x -= 60) { m.lineTo(x, y + ((x / 60) % 2 ? 70 : -20)); } m.closePath(); m.fill(); });
};
TR.mandala = (c, A, B, p) => { // golden spell circle iris
  const R = E.inQ(p) * 1300;
  masked(c, A, B, m => { m.fillStyle = '#fff'; circ(m, W / 2, H / 2, R); m.fill(); });
  drawSigil(c, W / 2, H / 2, R + 30, p * 3, 1 - Math.abs(p - .5) * 1.2);
};
function drawSigil(c, x, y, R, rot, a = 1, col = '#ffb347') {
  if (R < 5 || a <= 0) return; c.save(); c.translate(x, y); c.globalAlpha = clamp(a); c.strokeStyle = col; c.shadowColor = col; c.shadowBlur = 25 * S; c.globalCompositeOperation = 'lighter';
  c.lineWidth = 6; circ(c, 0, 0, R); c.stroke(); c.lineWidth = 3; circ(c, 0, 0, R * .86); c.stroke(); circ(c, 0, 0, R * .5); c.stroke();
  c.rotate(rot); for (let k = 0; k < 2; k++) { c.beginPath(); for (let i = 0; i <= 4; i++) { const an = i / 4 * TAU + k * Math.PI / 4; c.lineTo(Math.cos(an) * R * .86, Math.sin(an) * R * .86); } c.stroke(); }
  c.rotate(-rot * 2); for (let i = 0; i < 24; i++) { const an = i / 24 * TAU; c.save(); c.rotate(an); c.translate(R * .93, 0); c.rotate(Math.PI / 2); c.lineWidth = 2; c.strokeRect(-8, -8, 16, 16); c.beginPath(); c.moveTo(-8, 0); c.lineTo(8, 0); c.stroke(); c.restore(); }
  c.restore();
}
TR.rewind = (c, A, B, p) => { blit(c, p < .5 ? A : B); const a = Math.sin(p * Math.PI); vhs(c, a, Math.floor(p * 40)); };
function vhs(c, a, seed) { if (a <= 0) return; const r = mulberry(seed); c.save(); for (let i = 0; i < 8; i++) { const y = r() * H, h = 4 + r() * 30; c.drawImage(c.canvas, 0, y * S, W * S, h * S, (r() - .5) * 120 * a, y, W, h); } c.fillStyle = `rgba(255,255,255,${.08 * a})`; for (let y = (seed * 13) % 8; y < H; y += 8) c.fillRect(0, y, W, 2); const by = (seed * 37) % H; c.fillStyle = `rgba(255,255,255,${.25 * a})`; c.fillRect(0, by, W, 20 + 40 * a); c.restore(); chroma(c, 6 * a); }
TR.shatter = (c, A, B, p) => { blit(c, B); shards(c, A, p, 7); };
// glass shatter of a buffer: triangles fly out
function shards(c, A, p, seed, cx = W / 2, cy = H / 2) {
  const r = mulberry(seed), cols = 9, rows = 6, gw = W / cols, gh = H / rows, pts = [];
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) pts.push([i * gw + (i > 0 && i < cols ? (r() - .5) * gw * .8 : 0), j * gh + (j > 0 && j < rows ? (r() - .5) * gh * .8 : 0)]);
  const P = (i, j) => pts[j * (cols + 1) + i];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) for (const tri of [[P(i, j), P(i + 1, j), P(i, j + 1)], [P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]]) {
    const mx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, my = (tri[0][1] + tri[1][1] + tri[2][1]) / 3, d = Math.hypot(mx - cx, my - cy) / 1100;
    const q = clamp((p - d * .35) / .65), e = E.inQ(q), dx = (mx - cx) * e * 1.6, dy = (my - cy) * e * 1.6 + e * e * 700, rot = (r() - .5) * 3 * e, sc = 1 - e * .4;
    if (e >= 1) continue;
    c.save(); c.translate(mx + dx, my + dy); c.rotate(rot); c.scale(sc, sc); c.translate(-mx, -my); poly(c, tri); c.save(); c.clip(); c.drawImage(A.canvas, 0, 0, W, H); c.restore();
    c.strokeStyle = `rgba(255,255,255,${.7 * (q > 0 ? 1 : .5)})`; c.lineWidth = 2; c.stroke(); c.restore();
  }
}
TR.portal = (c, A, B, p, o = {}) => { // swirl suck: A spins into centre, B grows out
  clear(c); const col = o.col || '#7f5cff';
  if (p < .5) { const q = E.inC(p * 2); blit(c, B, q * .4); cam(c, { z: 1 - q * .95, r: q * 220 }, () => blit(c, A)); }
  else { const q = E.outC((p - .5) * 2); cam(c, { z: .05 + q * .95, r: (1 - q) * -200 }, () => blit(c, B)); }
  c.save(); c.globalCompositeOperation = 'lighter'; const a = Math.sin(p * Math.PI);
  for (let i = 0; i < 5; i++) { c.strokeStyle = rgba(col, .5 * a); c.lineWidth = 18 - i * 3; c.beginPath(); for (let k = 0; k < 200; k++) { const an = k * .12 + p * 12 + i * 1.3, rr2 = k * 4.2 * (1 - p * .4); k ? c.lineTo(W / 2 + Math.cos(an) * rr2, H / 2 + Math.sin(an) * rr2 * .9) : c.moveTo(W / 2, H / 2); } c.stroke(); }
  c.fillStyle = rg(c, W / 2, H / 2, 0, 500 * a, [[0, `rgba(255,255,255,${a})`], [1, 'rgba(255,255,255,0)']]); c.fillRect(0, 0, W, H); c.restore();
};
TR.burn = (c, A, B, p) => { // sepia film burn
  blit(c, p < .5 ? A : B); const a = Math.sin(p * Math.PI); c.save(); c.globalCompositeOperation = 'lighter';
  c.fillStyle = rg(c, W * .8, H * .3, 0, 1400 * a + 10, [[0, `rgba(255,230,160,${a})`], [.4, `rgba(255,140,40,${a * .8})`], [1, 'rgba(120,30,0,0)']]); c.fillRect(0, 0, W, H); c.restore();
};
TR.stamp = (c, A, B, p) => { blit(c, p < .5 ? A : B); if (p > .45) { const sh = (1 - p) * 30; c.save(); c.translate((hash(p * 50) - .5) * sh, (hash(p * 70) - .5) * sh); c.restore(); } c.save(); c.globalAlpha = Math.max(0, .6 - Math.abs(p - .5) * 2); c.fillStyle = '#b3202a'; c.fillRect(0, 0, W, H); c.restore(); };
