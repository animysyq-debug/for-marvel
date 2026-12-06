// core.js — math, rng, canvas helpers, images, text, palettes. Every frame is a pure function of time.
'use strict';
const W = 1920, H = 1080, FPS = 30;
const Q = new URLSearchParams(location.search);
let S = parseFloat(Q.get('scale') || '1');           // render scale (0.5 for previews)

// ---------- math ----------
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const inv = (a, b, v) => clamp((v - a) / (b - a));
const E = {
  lin: t => t,
  inQ: t => t * t, outQ: t => 1 - (1 - t) * (1 - t), ioQ: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
  inC: t => t * t * t, outC: t => 1 - Math.pow(1 - t, 3), ioC: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  outX: t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t), inX: t => t <= 0 ? 0 : Math.pow(2, 10 * t - 10),
  outB: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  outEl: t => t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (2 * Math.PI / 3)) + 1,
  sine: t => -(Math.cos(Math.PI * t) - 1) / 2,
};
const ease = (name, t) => E[name](clamp(t));
// keyframe value: k=[[t,v],[t,v]...], eased between
function kf(k, t, e = 'ioC') {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const a = k[i - 1], b = k[i]; return lerp(a[1], b[1], ease(b[2] || e, (t - a[0]) / (b[0] - a[0]))); }
  return k[k.length - 1][1];
}
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = n => { let x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const hash2 = (a, b) => hash(a * 57.3 + b * 113.9);
function noise1(x) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u) * 2 - 1; }
function fbm(x, o = 3) { let v = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { v += a * noise1(x * f + i * 17.1); a *= .5; f *= 2; } return v; }
const TAU = Math.PI * 2;

// ---------- canvas ----------
function mk(w = W, h = H) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * S)); c.height = Math.max(1, Math.round(h * S)); const x = c.getContext('2d'); x.setTransform(S, 0, 0, S, 0, 0); x.lw = w; x.lh = h; return x; }
function clear(c, col = '#000') { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.fillStyle = col; c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.restore(); }
function blit(c, src, a = 1, op = 'source-over') { c.save(); c.globalAlpha = a; c.globalCompositeOperation = op; c.drawImage(src.canvas || src, 0, 0, W, H); c.restore(); }
// camera: zoom around (cx,cy) of the frame, pan (px,py), rotation r (deg)
function cam(c, o, fn) {
  c.save(); const z = o.z || 1, cx = o.cx ?? W / 2, cy = o.cy ?? H / 2;
  c.translate(W / 2 + (o.x || 0), H / 2 + (o.y || 0)); if (o.r) c.rotate(o.r * Math.PI / 180); c.scale(z, z); c.translate(-cx, -cy);
  fn(); c.restore();
}
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function lg(c, x0, y0, x1, y1, stops) { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; }
function rg(c, x, y, r0, r1, stops) { const g = c.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; }
function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; }
function mix(h1, h2, t) { const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16); const f = s => Math.round(lerp(a >> s & 255, b >> s & 255, t)); return `rgb(${f(16)},${f(8)},${f(0)})`; }
function poly(c, pts, close = true) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); if (close) c.closePath(); }
function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); }
function ell(c, x, y, rx, ry, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); }

// ---------- images ----------
const IMG = {}, IMGBG = {}, IMGCUT = {};
let IMGINDEX = {};
function loadImg(src) { return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; }); }
async function loadImages(keys) {
  IMGINDEX = await (await fetch('../build/img/index.json')).json();
  const ks = keys || Object.keys(IMGINDEX);
  // only cutouts that passed the visual check (whole figure, head kept) may appear on screen
  const OK = new Set(await (await fetch('../build/img/cut_ok.json')).json().catch(() => []));
  await Promise.all(ks.map(async k => {
    IMG[k] = await loadImg(`../build/img/${k}.jpg`); IMGBG[k] = await loadImg(`../build/img/${k}_bg.jpg`);
    const cut = await loadImg(`../build/img/${k}_cut.png`); if (cut && OK.has(k)) IMGCUT[k] = cut; else if (cut) console.warn('cut rejected', k);
  }));
}
// safe crops (normalised x0,y0,x1,y1) that keep publisher logos out of frame
const SAFE = {
  cap_secret_empire: [0, .11, 1, 1], cap_secret_empire0: [0, .22, 1, 1], cap_se10: [0, .1, 1, 1], maestro_fi1: [0, .27, 1, .86], maestro_fi2: [0, .27, 1, .84],
  maker_cover1: [0, .04, 1, .93], whatif_ep4: [0, 0, 1, .7], whatif_series: [0, .03, 1, .55], ancient_one: [0, .1, 1, .9], m_hydra_cap_01: [0, .14, 1, 1],
  m_hydra_cap_05: [0, .16, 1, .95], m_maker_02: [0, 0, 1, .92], logan_oml_cover1: [0, .0, 1, .8], m_maestro_02: [0, .05, 1, 1], m_zombies_02: [0, .08, 1, 1],
  sim_cover2: [0, 0, 1, .7], sim_cover1: [0, 0, 1, .86], maker_cover2: [0, .1, 1, 1], m_old_logan_03: [0, 0, 1, .82],
};
// faces / focal regions (normalised) for push-ins
const FOCUS = {
  cap_classic: [.12, .2, .5, .48], cap_sr1_2016: [.33, .1, .62, .32], cap_secret_empire0: [.3, .3, .62, .55], red_skull: [.3, 0, .78, .36], reed_classic: [.32, .04, .76, .4],
  kobik: [.32, .04, .68, .3], logan_classic: [.3, .08, .7, .36], logan_oml: [.15, .12, .85, .5], logan_oml_cover2: [.38, .24, .66, .42], maestro: [.28, .12, .72, .45],
  hulk_classic: [.3, .08, .72, .36], mysterio: [.3, .22, .68, .46], tony_classic: [.25, .25, .85, .62], sim_cover1: [.36, .26, .64, .45], maker: [.28, .12, .72, .52],
  galactus: [.25, .12, .78, .55], zombie_cap: [.3, .12, .72, .42], zombie_wolverine: [.42, .25, .92, .6], strange_supreme: [.35, .08, .68, .45], christine: [.25, .04, .75, .62],
  m_strange_supreme_02: [.3, .2, .7, .62], ancient_one: [.3, .12, .6, .4], silver_surfer: [.25, .3, .75, .65], zombie_spidey: [.3, .25, .7, .55], m_maestro_01: [.3, .2, .7, .55],
  m_kobik_04: [.3, .05, .7, .35], m_hydra_cap_06: [.3, .1, .75, .45], maker_cover1: [.3, .12, .65, .4], m_maker_05: [.35, .15, .65, .4], m_maker_08: [.35, .25, .65, .5],
  logan_oml_cover1: [.25, .15, .9, .6], m_old_logan_05: [.1, .3, .6, .7], strange_classic: [.25, .12, .75, .5], zombie_ironman: [.2, .1, .8, .7],
};
function safeRect(k) { const s = SAFE[k] || [0, 0, 1, 1], d = IMGINDEX[k]; return [s[0] * d[0], s[1] * d[1], (s[2] - s[0]) * d[0], (s[3] - s[1]) * d[1]]; }
// draw image region (normalised rect r within safe area) to cover box (x,y,w,h)
function drawCover(c, k, x, y, w, h, r = null, img = null) {
  const im = img || IMG[k]; if (!im) { c.fillStyle = '#333'; c.fillRect(x, y, w, h); return; }
  const d = IMGINDEX[k], sr = safeRect(k);
  let [sx, sy, sw, sh] = r ? [r[0] * d[0], r[1] * d[1], (r[2] - r[0]) * d[0], (r[3] - r[1]) * d[1]] : sr;
  // clamp into safe rect
  const ar = w / h;
  if (sw / sh > ar) { const nw = sh * ar; sx += (sw - nw) / 2; sw = nw; } else { const nh = sw / ar; sy += (sh - nh) / 2; sh = nh; }
  sx = clamp(sx, sr[0], sr[0] + sr[2] - sw); sy = clamp(sy, sr[1], sr[1] + sr[3] - sh);
  if (sw > sr[2]) { sw = sr[2]; } if (sh > sr[3]) { sh = sr[3]; }
  const sc = im.width / d[0];
  c.drawImage(im, sx * sc, sy * sc, sw * sc, sh * sc, x, y, w, h);
}
// interpolate between two normalised rects
const rlerp = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
function zoomRect(k, z, fx = .5, fy = .5) { // rect of the safe area zoomed by z around focal point
  const s = SAFE[k] || [0, 0, 1, 1], w = (s[2] - s[0]) / z, h = (s[3] - s[1]) / z, cx = lerp(s[0], s[2], fx), cy = lerp(s[1], s[3], fy);
  return [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2];
}

// ---------- text ----------
const F = { title: 'Oswald', sfx: 'Rubik', glitch: 'Rubik Glitch', wet: 'Rubik Wet Paint', burn: 'Rubik Burned', dirt: 'Rubik Dirt', mono: 'PT Mono', body: 'Montserrat' };
function font(c, size, fam = F.title, w = 700) { c.font = `${w} ${size}px '${fam}'`; }
function fitFont(c, txt, maxW, size, fam, w) { let s = size; font(c, s, fam, w); while (c.measureText(txt).width > maxW && s > 10) { s *= .94; font(c, s, fam, w); } return s; }
// comic text: thick stroke + offset shadow
function ctext(c, txt, x, y, o = {}) {
  const size = o.size || 120, fam = o.fam || F.sfx, w = o.w || 900;
  c.save(); c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
  const s = o.maxW ? fitFont(c, txt, o.maxW, size, fam, w) : (font(c, size, fam, w), size);
  c.lineJoin = 'round';
  if (o.shadow !== false) { c.fillStyle = o.shadowCol || 'rgba(0,0,0,.85)'; if (o.stroke) { c.strokeStyle = c.fillStyle; c.lineWidth = s * .16; c.strokeText(txt, x + s * .06, y + s * .07); } c.fillText(txt, x + s * .06, y + s * .07); }
  if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = o.sw || s * .14; c.strokeText(txt, x, y); }
  c.fillStyle = o.fill || '#fff'; c.fillText(txt, x, y);
  if (o.hi) { c.save(); c.globalCompositeOperation = 'source-atop'; c.restore(); }
  c.restore(); return s;
}

// ---------- palettes ----------
const PAL = {
  hook: { bg: '#14161c', acc: '#e8a948', evil: '#b3202a', cold: '#3d5a80', glow: '#ffcf7a' },
  hydra: { bg: '#170d0e', acc: '#c9783a', evil: '#b3202a', cold: '#3d4a60', glow: '#ff5a3c' },
  logan: { bg: '#18140e', acc: '#d0a85a', evil: '#a8261f', cold: '#3d5a80', glow: '#ffd27a' },
  maestro: { bg: '#0f1510', acc: '#8fcf4a', evil: '#3f9a2a', cold: '#45535a', glow: '#9dff5a' },
  sim: { bg: '#101218', acc: '#f0c75e', evil: '#d8dde8', cold: '#9fb4d8', glow: '#fff1c0' },
  maker: { bg: '#0b1220', acc: '#4f8fe0', evil: '#2b5fb0', cold: '#9cc4ff', glow: '#7fc0ff' },
  zombie: { bg: '#0e120b', acc: '#8fd13a', evil: '#8a1a1a', cold: '#3d4a3a', glow: '#b6ff4a' },
  strange: { bg: '#0f0a16', acc: '#9b5fe0', evil: '#5a1f8a', cold: '#2a2440', glow: '#ffb347' },
  final: { bg: '#0b0b0e', acc: '#e8a948', evil: '#b3202a', cold: '#3d5a80', glow: '#ffffff' },
};
const PAPER = '#e9dcc0', INK = '#1b1a1f', STAMP = '#c0392b';
