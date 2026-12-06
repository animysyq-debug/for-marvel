// kit.js — shared look for «ең мықты нұсқалар»: stages (sets drawn in code), figures (real cutouts), comic image shots,
// captions (reference style: heavy white caps at the top, key words yellow/red), HUD dossier strip, power aura.
'use strict';
const SC = {};
const NIGHT = { top: '#0d0b2a', mid: '#25185a', low: '#3b1f6b', glow: '#ffb85a' };
// palettes per section (bg, acc, glow, hi=keyword colour)
const PAL2 = {
  hook: { bg: '#0b0610', acc: '#c0182a', glow: '#ff3a2a', sky: ['#120509', '#3a0a12', '#6b1018'], hi: '#ff3a3a', rim: '#ff5040' },
  hulk: { bg: '#07120a', acc: '#5fd13a', glow: '#9dff5a', sky: ['#050d08', '#0f2a14', '#1f4a1c'], hi: '#8dff4a', rim: '#9dff5a' },
  spider: { bg: '#070a1a', acc: '#e8eeff', glow: '#bfe0ff', sky: ['#04061a', '#141d4a', '#2a2a6b'], hi: '#ffffff', rim: '#cfe6ff' },
  binary: { bg: '#120806', acc: '#ffb02a', glow: '#ffd27a', sky: ['#0a0508', '#3a140a', '#7a2c0c'], hi: '#ffc83a', rim: '#ffb040' },
  iron: { bg: '#120607', acc: '#e0312a', glow: '#ffcf6a', sky: ['#0a0406', '#2a0b10', '#5a1410'], hi: '#ffcf3a', rim: '#ffcf6a' },
  thor: { bg: '#060a16', acc: '#5aa8ff', glow: '#cfe8ff', sky: ['#040814', '#0f1d40', '#26386b'], hi: '#7fc4ff', rim: '#9fd0ff' },
  wanda: { bg: '#120306', acc: '#e0122e', glow: '#ff3a5a', sky: ['#0a0204', '#2e050c', '#6a0a18'], hi: '#ff2a3a', rim: '#ff3050' },
  outro: { bg: '#0b0610', acc: '#c0182a', glow: '#ff3a2a', sky: ['#0d0b2a', '#25185a', '#3b1f6b'], hi: '#ffc83a', rim: '#ff5040' },
};

// ---------- stage backdrops ----------
function sky(c, cols, y0 = 0, y1 = H) { c.fillStyle = lg(c, 0, y0, 0, y1, [[0, cols[0]], [.55, cols[1]], [1, cols[2]]]); c.fillRect(0, 0, W, H); }
function stars(c, t, seed = 3, n = 160, a = .8) { const r = mulberry(seed); c.save(); for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H, s = r() * 1.8 + .3, tw = .5 + .5 * Math.sin(t * (1 + r() * 3) + i); c.fillStyle = `rgba(255,255,255,${a * tw * (.3 + r() * .7)})`; circ(c, x, y, s); c.fill(); } c.restore(); }
function moon(c, x, y, r, col = '#c0182a', a = 1) { c.save(); c.globalAlpha = a; glowSpot(c, x, y, r * 3.2, col, .45); c.fillStyle = rg(c, x - r * .3, y - r * .3, r * .1, r, [[0, mix(col, '#ffffff', .25)], [1, col]]); circ(c, x, y, r); c.fill(); c.restore(); }
function cityline(c, y, col, seed = 4, hmax = 380, lights = 0, t = 0) {
  const r = mulberry(seed); c.save(); c.fillStyle = col; c.beginPath(); c.moveTo(0, H); let x = -20;
  const wins = [];
  while (x < W + 40) { const w = 50 + r() * 120, h = 80 + r() * hmax; c.lineTo(x, y - h); if (r() < .25) { c.lineTo(x + w * .45, y - h - 30 - r() * 60); } c.lineTo(x + w, y - h); if (lights) for (let k = 0; k < w * h / 2200; k++) wins.push([x + 8 + r() * (w - 16), y - h + 10 + r() * (h - 20), r()]); x += w + r() * 8; }
  c.lineTo(W, H); c.closePath(); c.fill();
  if (lights) for (const [wx, wy, q] of wins) { if (q > lights) continue; c.fillStyle = `rgba(255,${190 + q * 50 | 0},120,${.5 + .4 * Math.sin(t * 2 + q * 40)})`; c.fillRect(wx, wy, 5, 7); }
  c.restore();
}
function ground(c, y, col, col2) { c.fillStyle = lg(c, 0, y, 0, H, [[0, col], [1, col2 || '#000']]); c.fillRect(0, y, W, H - y); }
function fog(c, t, col = '#ffffff', a = .12, y = H * .7) { c.save(); for (let i = 0; i < 5; i++) { const x = ((t * (20 + i * 9) + i * 400) % (W + 1200)) - 600; c.fillStyle = rg(c, x, y + i * 30, 0, 600, [[0, rgba(col, a)], [1, rgba(col, 0)]]); ell(c, x, y + i * 30, 700, 160); c.fill(); } c.restore(); }
function vignette(c, a = .7) { c.save(); c.fillStyle = rg(c, W / 2, H / 2, H * .3, W * .7, [[0, 'rgba(0,0,0,0)'], [1, `rgba(0,0,0,${a})`]]); c.fillRect(0, 0, W, H); c.restore(); }
// generic stage by name. returns horizon y.
function stage(c, p, set, o = {}) {
  const t = p.T, pal = PAL2[p.sec.pal] || PAL2.hook;
  switch (set) {
    case 'night': sky(c, [NIGHT.top, NIGHT.mid, NIGHT.low]); stars(c, t, 5, 120, .6); moon(c, o.mx ?? W * .78, o.my ?? 220, 70, '#f2e6c8', .9); cityline(c, H * .86, '#120d2e', 9, 420, .4, t); cityline(c, H * .95, '#07051a', 12, 260, .25, t); fog(c, t, '#8a7cff', .08, H * .85); return H * .95;
    case 'red': sky(c, ['#0c0306', '#3a0710', '#7a1018']); moon(c, o.mx ?? W * .72, o.my ?? 330, o.mr ?? 210, '#d0202a', 1); cityline(c, H * .9, '#14040a', 21, 300, 0); ground(c, H * .9, '#1a070b', '#050102'); fog(c, t, '#ff4050', .06, H * .88); return H * .9;
    case 'space': clear(c, '#03030c'); c.fillStyle = rg(c, o.nx ?? W * .3, o.ny ?? H * .4, 0, 900, [[0, rgba(o.neb || pal.acc, .25)], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H); stars(c, t, 11, 260, .9); return H;
    case 'desert': sky(c, ['#1a0d12', '#6b2c1c', '#d9823a']); glowSpot(c, W * .7, H * .62, 500, '#ffcf7a', .5); c.fillStyle = '#4a2214'; poly(c, [[0, H * .66], [W * .2, H * .6], [W * .45, H * .64], [W * .7, H * .58], [W, H * .63], [W, H], [0, H]]); c.fill(); ground(c, H * .7, '#7a3c1c', '#2a1008'); return H * .7;
    case 'gamma': sky(c, ['#020604', '#0b2410', '#1d5a1a']); glowSpot(c, W / 2, H * .55, 900, '#7dff3a', .25); drift(c, t, { n: 70, seed: 13, col: '#9dff5a', size: 3, glow: true, vy: -40, vx: 6, alpha: .5 }); return H;
    case 'hell': sky(c, ['#000000', '#0a1a0c', '#0f3a12']); for (let i = 0; i < 6; i++) { glowSpot(c, (i * 397) % W, H * (.3 + (i % 3) * .2), 300, '#3aff6a', .12 + .06 * Math.sin(t + i)); } drift(c, t, { n: 90, seed: 19, col: '#7dff9a', size: 2, glow: true, vy: 30, vx: -4, alpha: .4 }); return H;
    case 'lab': sky(c, ['#071018', '#0e2a33', '#123a40']); c.fillStyle = 'rgba(120,255,240,.06)'; for (let x = 0; x < W; x += 120) c.fillRect(x, 0, 2, H); ground(c, H * .8, '#0b1a1f', '#020608'); glowSpot(c, W * .5, H * .2, 600, '#8ff', .12); return H * .8;
    case 'cave': sky(c, ['#050302', '#1a0f08', '#2a1808']); glowSpot(c, o.fx ?? W * .35, H * .7, 520, '#ff8a2a', .35 + .08 * Math.sin(t * 9) * Math.sin(t * 5.3)); c.fillStyle = '#0a0604'; poly(c, [[0, 0], [W, 0], [W, H * .2], [W * .8, H * .1], [W * .55, H * .22], [W * .3, H * .08], [0, H * .25]]); c.fill(); ground(c, H * .82, '#1a0f08', '#000'); return H * .82;
    case 'asgard': sky(c, ['#0a1430', '#3a4c8a', '#e0b86a']); glowSpot(c, W * .5, H * .7, 800, '#ffd78a', .35); c.fillStyle = '#c99a3a'; for (let i = 0; i < 9; i++) { const x = 100 + i * 210, h = 300 + (i * 137 % 260); c.fillRect(x, H * .78 - h, 46, h); poly(c, [[x - 10, H * .78 - h], [x + 23, H * .78 - h - 90], [x + 56, H * .78 - h]]); c.fill(); } ground(c, H * .78, '#5a4a2a', '#100c06'); return H * .78;
    case 'deadearth': sky(c, ['#120806', '#3a1a10', '#6a3018']); glowSpot(c, W * .25, H * .3, 400, '#ff9a5a', .2); c.fillStyle = '#2a140c'; poly(c, [[0, H * .7], [W * .15, H * .62], [W * .35, H * .68], [W * .6, H * .6], [W * .8, H * .66], [W, H * .62], [W, H], [0, H]]); c.fill(); ground(c, H * .72, '#3a1e10', '#0a0402'); drift(c, t, { n: 80, seed: 23, col: '#c9a080', size: 2, vy: 10, vx: 60, alpha: .4 }); return H * .72;
    case 'battle': sky(c, ['#14100c', '#3a2a1a', '#6a4a28']); for (let i = 0; i < 6; i++) glowSpot(c, (i * 331 + 200) % W, H * .7, 250, '#ff7a2a', .25 + .15 * Math.sin(t * 3 + i)); smoke(c, t, '#2a2018', .5); ground(c, H * .78, '#2a1e14', '#050302'); return H * .78;
    case 'store': sky(c, ['#0a0612', '#160c22', '#1e1028']); return H;
    case 'morgue': sky(c, ['#0a1014', '#152229', '#1d2c33']); return H;
    case 'tv': clear(c, '#111'); return H;
    default: sky(c, pal.sky); return H;
  }
}
function smoke(c, t, col = '#222', a = .5, n = 7, seed = 2) { const r = mulberry(seed); c.save(); for (let i = 0; i < n; i++) { const x = r() * W, y = H * (.3 + r() * .5), rr2 = 250 + r() * 300, dx = Math.sin(t * .3 + i) * 60; c.fillStyle = rg(c, x + dx, y - t * 12, 0, rr2, [[0, rgba(col, a)], [1, rgba(col, 0)]]); circ(c, x + dx, y - t * 12, rr2); c.fill(); } c.restore(); }

// ---------- figures: real cutouts with rim light + grade, never cropped ----------
// fig(c,k,x,yFeet,h,o) o:{rim,glow,aura,tint,tintA,dark,flip,rot,alpha,t,paper(border)}
// cutouts whose source ends at the waist/knees: always anchored below the frame so the cut never shows
const BUST = new Set(['t_18', 'w_15', 'i_thanos', 'h_11', 'i_tony_mcu']);
function fig(c, k, x, y, h, o = {}) {
  if (!IMGCUT[k]) return false;
  if (BUST.has(k)) y = Math.max(y, H + 6);
  // head guard: the top of the figure never leaves the frame (camera moves are handled by the caller's cam())
  if (!o.allowTop && y - h < 12) h = Math.max(60, y - 12);
  if (o.aura) aura(c, k, x, y, h, o.aura, o.t ?? 0, o.auraA ?? 1);
  return puppet(c, k, x, y, h, Object.assign({ border: o.paper ?? 5, jitter: o.jitter ?? .6, shadow: o.shadow ?? false }, o));
}
// figure fitted so the WHOLE figure is visible inside box (x,y,w,h) — used to guarantee heads are never cut
function figFit(c, k, bx, by, bw, bh, o = {}) {
  const sp = IMGCUT[k]; if (!sp) return false; const b = paperBox(k); const fw = (b[2] - b[0]) * sp.width, fh = (b[3] - b[1]) * sp.height;
  const hh = Math.min(bh, bw * fh / fw); return fig(c, k, bx + bw / 2, by + bh / 2 + hh / 2, hh, o);
}
function aura(c, k, x, y, h, col, t, a = 1) { c.save(); c.globalCompositeOperation = 'lighter'; const cy = y - h * .5; for (let i = 0; i < 3; i++) { c.fillStyle = rg(c, x, cy, h * .1, h * (.6 + i * .15 + .03 * Math.sin(t * 4 + i)), [[0, rgba(col, .35 * a)], [1, rgba(col, 0)]]); circ(c, x, cy, h * (.75 + i * .15)); c.fill(); } c.restore(); }
function silh(c, k, x, y, h, col = '#000', o = {}) { return fig(c, k, x, y, h, Object.assign({ dark: 1, paper: 0, rim: o.rim }, o)); }

// ---------- comic image shots (B mode) ----------
// SAFE crop (normalised) per key: removes publisher logos / corner boxes
const SAFE2 = {};
const FOCUS2 = {}; // [fx, fy] head / focal point (normalised) used for push-ins
function imgDims(k) { return IMGINDEX[k] || [1000, 1500]; }
// draw image k into box with 'contain' (whole safe area visible), optional slow zoom toward focus limited to z<=zmax
function drawImgBox(c, k, x, y, w, h, z = 1, fx, fy, o = {}) {
  const im = IMG[k]; if (!im) return; const d = imgDims(k), s = SAFE2[k] || [0, 0, 1, 1];
  let sx = s[0] * d[0], sy = s[1] * d[1], sw = (s[2] - s[0]) * d[0], sh = (s[3] - s[1]) * d[1];
  const f = FOCUS2[k] || [.5, .3]; fx = fx ?? f[0]; fy = fy ?? f[1];
  // cover-fit when o.cover, otherwise contain
  const ar = w / h; let cw = sw, ch = sh;
  if (o.cover) { if (sw / sh > ar) cw = sh * ar; else ch = sw / ar; }
  cw /= z; ch /= z;
  let cx = lerp(sx, sx + sw, fx), cy = lerp(sy, sy + sh, fy);
  cx = clamp(cx, sx + cw / 2, sx + sw - cw / 2); cy = clamp(cy, sy + ch / 2, sy + sh - ch / 2);
  if (cw > sw) cx = sx + sw / 2; if (ch > sh) cy = sy + sh / 2;
  const sc = im.width / d[0];
  if (o.cover) { c.drawImage(im, (cx - cw / 2) * sc, (cy - ch / 2) * sc, cw * sc, ch * sc, x, y, w, h); return [x, y, w, h]; }
  // contain: fit (cw,ch) into box
  const k2 = Math.min(w / cw, h / ch), dw = cw * k2, dh = ch * k2, dx = x + (w - dw) / 2, dy = y + (h - dh) / 2;
  const vw = Math.min(cw, sw), vh = Math.min(ch, sh);
  c.drawImage(im, (cx - vw / 2) * sc, (cy - vh / 2) * sc, vw * sc, vh * sc, dx + (dw - vw * k2) / 2, dy + (dh - vh * k2) / 2, vw * k2, vh * k2);
  return [dx, dy, dw, dh];
}
// blurred, graded backdrop of the same image (fills frame, never the focus)
function imgBackdrop(c, k, t, pal) { const im = IMGBG[k]; if (im) { c.save(); const z = 1.25 + t * .01; c.translate(W / 2, H / 2); c.scale(z, z); c.drawImage(im, -W / 2, -H / 2, W, H); c.restore(); } c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = rgba(pal.sky[1], .65); c.fillRect(0, 0, W, H); c.restore(); }
// a comic page as a paper card with white border + drop shadow
function card(c, k, cx, cy, h, o = {}) {
  const d = imgDims(k), s = SAFE2[k] || [0, 0, 1, 1], ar = ((s[2] - s[0]) * d[0]) / ((s[3] - s[1]) * d[1]); let w = h * ar; if (o.maxW && w > o.maxW) { w = o.maxW; h = w / ar; }
  c.save(); c.translate(cx, cy); c.rotate(o.rot || 0); const b = o.border ?? 12;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40 * S; c.shadowOffsetY = 18 * S; c.fillStyle = o.paper || '#f3ead6'; c.fillRect(-w / 2 - b, -h / 2 - b, w + 2 * b, h + 2 * b); c.shadowColor = 'transparent';
  drawImgBox(c, k, -w / 2, -h / 2, w, h, o.z || 1, o.fx, o.fy);
  if (o.dots) { c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); c.globalAlpha = o.dots; c.globalCompositeOperation = 'multiply'; c.fillStyle = patt(c, DOTS); c.fillRect(-w / 2, -h / 2, w, h); c.restore(); }
  c.restore(); return [w, h];
}

// ---------- captions (reference style) ----------
let CAPS = []; // [{t0,t1,words:[[w,t0,hi]]}] in edited time
const HI_Y = new Set(), HI_R = new Set();
function capKey(w) { return w.toLowerCase().replace(/[^0-9a-zа-яёәғқңөұүһі\-]/gi, ''); }
function drawCaption(c, T, pal) {
  if (CAPOFF(T)) return;
  let cap = null; for (const k of CAPS) { if (T >= k.t0 && T < k.t1) { cap = k; break; } } if (!cap) return;
  const size = cap.size || 64, lines = cap.lines; const y0 = 150;
  c.save(); c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round';
  lines.forEach((ln, li) => {
    font(c, size, F.body, 900); const sp = size * .28; let tw = 0; ln.forEach(w => tw += c.measureText(w[0]).width + sp); tw -= sp;
    let x = W / 2 - tw / 2; const y = y0 + li * size * 1.08;
    ln.forEach(w => {
      const ww = c.measureText(w[0]).width, age = T - w[1], a = clamp(age / .12 + 1), sc = age < 0 ? .92 : 1 + .14 * Math.max(0, 1 - age / .16) * (age >= 0 ? 1 : 0);
      if (T < w[1] - .05) { c.globalAlpha = .0; } else c.globalAlpha = 1;
      c.save(); c.translate(x + ww / 2, y); c.scale(sc, sc);
      c.strokeStyle = 'rgba(0,0,0,.92)'; c.lineWidth = size * .2; c.strokeText(w[0], -ww / 2, 3);
      c.fillStyle = w[2] === 2 ? (pal.hi === '#ffffff' ? '#ff3a3a' : '#ff2a3a') : w[2] === 1 ? '#ffd23a' : '#ffffff'; c.fillText(w[0], -ww / 2, 0);
      c.restore(); x += ww + sp;
    });
  });
  c.restore();
}
let CAPOFF = () => false;

// ---------- HUD dossier strip (reference: top info bar) ----------
let HUDS = []; // [{t0,t1,name,year,src,col}]
function drawHUD(c, T) {
  let h = null; for (const k of HUDS) if (T >= k.t0 && T < k.t1) h = k; if (!h) return;
  const u = clamp((T - h.t0) / .5), out = clamp((h.t1 - T) / .4), a = Math.min(u, out); if (a <= 0) return;
  const pw = clamp((T - h.t0) / (h.t1 - h.t0));
  c.save(); c.globalAlpha = a * .92; c.translate(0, (1 - E.outC(u)) * -60);
  c.fillStyle = 'rgba(8,6,18,.55)'; rr(c, 40, 26, 1840, 58, 12); c.fill(); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 2; rr(c, 40, 26, 1840, 58, 12); c.stroke();
  font(c, 24, F.body, 800); c.fillStyle = '#fff'; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(h.name, 66, 56);
  const nw = c.measureText(h.name).width; font(c, 22, F.body, 600); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillText('·  ' + h.year + '  ·  ҚАЙНАР КӨЗІ: ' + h.src, 86 + nw, 56);
  // power bar
  const bx = 1290, bw = 520; font(c, 20, F.body, 800); c.fillStyle = 'rgba(255,255,255,.8)'; c.textAlign = 'right'; c.fillText('ҚУАТ', bx - 16, 56);
  c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, bx, 46, bw, 20, 10); c.fill();
  const fillw = bw * (.08 + .92 * E.ioQ(pw)) * (h.power || 1); c.fillStyle = lg(c, bx, 0, bx + bw, 0, [[0, '#ffe08a'], [.6, h.col], [1, '#ff2a2a']]); rr(c, bx, 46, Math.max(20, fillw), 20, 10); c.fill();
  c.globalCompositeOperation = 'lighter'; glowSpot(c, bx + fillw, 56, 40, h.col, .5);
  c.restore();
}
