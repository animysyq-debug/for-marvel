// scenes_c.js — Maker, Marvel Zombies, Supreme Strange, finale + CTA scenes (flat 2D vector, own drawings).
'use strict';
let BTMP = null;
// ---------- shared helpers ----------
function spaceBG(c, t, col = '#0a1020', seed = 3) {
  c.fillStyle = rg(c, W * .5, H * .5, 0, 1300, [[0, col], [1, '#020306']]); c.fillRect(0, 0, W, H);
  const r = mulberry(seed); c.fillStyle = '#fff';
  for (let i = 0; i < 220; i++) { const x = r() * W, y = r() * H, s = r() * 1.8; c.globalAlpha = .25 + .6 * Math.abs(Math.sin(t * (.5 + r()) + i)); circ(c, x, y, s); c.fill(); }
  c.globalAlpha = 1;
}
function planet(c, x, y, R, t, o = {}) { // flat planet: ocean + land blobs + terminator shade
  if (IMG.p_earth) { // real Earth image (Marvel Database) cut into a disc, slowly turning
    const im = IMG.p_earth, k = im.width / 1044, sr = 300 * k, scx = 524 * k, scy = 571 * k;
    c.save(); circ(c, x, y, R); c.clip(); c.translate(x, y); c.rotate(t * .015); c.drawImage(im, scx - sr, scy - sr, sr * 2, sr * 2, -R, -R, R * 2, R * 2); c.restore();
    if (o.land && o.land !== '#5b7a4a') { c.save(); circ(c, x, y, R); c.clip(); c.globalCompositeOperation = 'color'; c.globalAlpha = .55; c.fillStyle = o.land; c.fillRect(x - R, y - R, R * 2, R * 2); c.restore(); }
    c.save(); circ(c, x, y, R); c.clip(); c.fillStyle = lg(c, x - R, y - R, x + R, y + R, [[0, 'rgba(255,255,255,.08)'], [.55, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.6)']]); c.fillRect(x - R, y - R, R * 2, R * 2); c.restore();
    if (o.glow) glowSpot(c, x, y, R * 1.35, o.glow, .25); return;
  }
  c.save(); circ(c, x, y, R); c.clip();
  c.fillStyle = o.sea || '#2d4f7a'; c.fillRect(x - R, y - R, R * 2, R * 2);
  const r = mulberry(o.seed || 11); c.fillStyle = o.land || '#5b7a4a';
  for (let i = 0; i < 9; i++) { const lx = x + ((r() * 2 - 1) * R + t * 18 * R / 400) % (R * 1.6), ly = y + (r() * 2 - 1) * R * .8; ell(c, lx, ly, R * (.15 + r() * .25), R * (.08 + r() * .15)); c.fill(); }
  c.fillStyle = lg(c, x - R, y - R, x + R, y + R, [[0, 'rgba(255,255,255,.12)'], [.55, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.75)']]); c.fillRect(x - R, y - R, R * 2, R * 2);
  c.restore(); if (o.glow) glowSpot(c, x, y, R * 1.35, o.glow, .25);
}
function bubble(c, x, y, w, h, txt, o = {}) { // comic speech bubble (reference style)
  c.save(); c.fillStyle = o.fill || '#f4efe2'; c.strokeStyle = '#111'; c.lineWidth = 6;
  ell(c, x, y, w / 2, h / 2); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x + (o.tx || -.2) * w, y + h * .38); c.lineTo(x + (o.tx || -.2) * w - 40, y + h * .8); c.lineTo(x + (o.tx || -.2) * w + 40, y + h * .42); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = o.fill || '#f4efe2'; ell(c, x, y, w / 2 - 4, h / 2 - 4); c.fill();
  ctext(c, txt, x, y + 4, { size: o.size || 54, fam: F.sfx, w: 900, fill: '#111', shadow: false, maxW: w * .82 }); c.restore();
}
function formulaLines(c, t, col, seed, n = 14, red = 0) {
  const r = mulberry(seed), toks = ['∫', 'Σ', 'Δ', 'ψ', 'λ', '∞', 'π', 'x²', '√', '∂', 'Ω', 'e^iπ', '≈', '→', '7×10⁹', 'f(x)', 'n!', 'lim'];
  for (let i = 0; i < n; i++) {
    const y = 90 + i * (H - 160) / n, sp = 40 + r() * 90, off = (t * sp + r() * 2000) % (W + 900) - 600;
    let s = ''; for (let k = 0; k < 9; k++) s += toks[Math.floor(r() * toks.length)] + ' ' + (k % 3 === 2 ? '= ' : '+ ');
    c.globalAlpha = .25 + r() * .55; ctext(c, s, off, y, { size: 30 + r() * 26, fam: F.mono, w: 400, fill: mix(col, '#ff3a3a', red), shadow: false, align: 'left' });
  }
  c.globalAlpha = 1;
}
function crowd(c, y, n, h, col, seed, t = 0, o = {}) { // row of simple people silhouettes
  const r = mulberry(seed);
  for (let i = 0; i < n; i++) { const x = (i + .5) * W / n + (r() - .5) * 40; person(c, x, y + r() * 20, { h: h * (.8 + r() * .4), col, facing: r() < .5 ? 1 : -1, pose: o.walk ? 'walk' : 'stand', ph: t * 3 + i, eyes: o.eyes, rim: o.rim }); }
}
// =================== MAKER ===================
SC.formulas = (c, p) => { // chalkboard of formulas; a:{result:'МҮМКІН ЕМЕС'} the result turns red
  const t = p.t, u = p.u, a = p.a; clear(c, '#0c1624'); c.fillStyle = rg(c, W * .5, H * .45, 0, 1200, [[0, '#1b2e48'], [1, '#05080e']]); c.fillRect(0, 0, W, H);
  const red = a.result ? clamp((u - .45) * 3) : 0;
  cam(c, { z: 1.05 + u * .1, x: -u * 60 }, () => formulaLines(c, t, '#9cc4ff', 5, 16, red * .6));
  if (a.result) { const q = clamp((u - .4) / .3); c.save(); c.globalAlpha = q; c.fillStyle = 'rgba(5,8,14,.75)'; rr(c, W * .16, H * .36, W * .68, H * .28, 20); c.fill(); c.restore();
    ctext(c, '7 000 000 000 → ?', W / 2, H * .44, { size: 70, fam: F.mono, w: 700, fill: rgba('#9cc4ff', q), shadow: false });
    const typed = a.result.slice(0, Math.floor(a.result.length * clamp((u - .55) / .25))); ctext(c, '= ' + typed, W / 2, H * .56, { size: 96, fam: F.title, fill: '#ff3a3a', shadow: false }); }
};
SC.numbers = (c, p) => { // people silhouettes turn into numbers, then get erased pixel by pixel
  const t = p.t, u = p.u; clear(c, '#08101c'); c.fillStyle = rg(c, W / 2, H * .6, 0, 1100, [[0, '#14243c'], [1, '#04060a']]); c.fillRect(0, 0, W, H);
  const r = mulberry(7);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 12; i++) {
    const x = (i + .5) * W / 12 + row * 40, y = H * (.5 + row * .18), h = 200 + row * 70, k = (i * 3 + row * 7) % 36 / 36, q = clamp((u * 1.8 - k * .6));
    if (q < .5) person(c, x, y, { h, col: '#0e1a2c', rim: '#7fc0ff', alpha: 1 - q * 2 });
    else { const e = clamp((u - .62 - k * .25) / .15); if (e < 1) { c.save(); c.globalAlpha = 1 - e; ctext(c, String(Math.floor(1e6 + r() * 9e6)), x, y - h * .5, { size: 34 + row * 8, fam: F.mono, w: 700, fill: '#7fc0ff', shadow: false }); c.restore();
      if (e > 0) for (let k2 = 0; k2 < 20; k2++) { c.fillStyle = rgba('#7fc0ff', (1 - e) * .8); c.fillRect(x - 60 + hash(k2 + i * 9) * 120 + e * 80, y - h * .5 - 20 + hash(k2 * 3 + row) * 40 - e * 60, 8, 8); } } }
  }
};
SC.planetboom = (c, p) => { // planet explodes, then the universe breaks into particles; a:{universe}
  const t = p.t, u = p.u, a = p.a; spaceBG(c, t, '#0b1428', 5);
  const bt = a.universe ? -1 : .55;
  if (u < bt || bt < 0 && false) { cam(c, { z: 1 + u * .15 }, () => planet(c, W / 2, H / 2, 300, t, { glow: '#7fc0ff' })); }
  if (!a.universe) { const q = clamp((u - bt) / (1 - bt)); if (q > 0) { glowSpot(c, W / 2, H / 2, 300 + q * 1400, '#cfe6ff', .9 * (1 - q * .7)); burst(c, q, W / 2, H / 2, { n: 220, col: '#9cc4ff', speed: 1500, size: 9, seed: 4, shard: true }); burst(c, q, W / 2, H / 2, { n: 120, col: '#ff8a3a', speed: 900, size: 6, seed: 8 }); } }
  else { burst(c, clamp(u * 1.1), W / 2, H / 2, { n: 500, col: '#cfe6ff', speed: 1700, size: 4, seed: 12 }); c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = rg(c, W / 2, H / 2, 0, 200 + u * 1600, [[0, 'rgba(0,0,0,1)'], [.7, 'rgba(0,0,0,.6)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H); c.restore(); }
};
SC.lonespace = (c, p) => { // empty space, one small figure; a:{col, k} optional cutout silhouette
  const t = p.t, u = p.u, a = p.a; spaceBG(c, t, a.bg || '#0a0f1c', 9);
  const z = a.out ? 1.6 - u * .7 : 1 + u * .25; c.save(); c.translate(W / 2, H * .62); c.scale(z, z);
  glowSpot(c, 0, -60, 260, a.col || '#7fc0ff', .25);
  person(c, 0, 60, { k: a.cape ? 'strange_supreme' : 'c_reed_ohotmu', h: 170, col: '#05070c', rim: a.col || '#7fc0ff', cape: a.cape, t, coat: a.coat, h: 320 }); c.restore();
  drift(c, t, { n: 50, seed: 2, col: '#ffffff', size: 1.5, alpha: .4, vx: -10 });
};
SC.histline = (c, p) => { // timeline: hero icons switch off one by one
  const t = p.t, u = p.u; clear(c, '#08101c'); c.fillStyle = rg(c, W / 2, H / 2, 0, 1000, [[0, '#14243c'], [1, '#04060a']]); c.fillRect(0, 0, W, H);
  cam(c, { z: 1 + u * .1 }, () => {
    c.strokeStyle = '#7fc0ff'; c.lineWidth = 6; c.beginPath(); c.moveTo(80, H * .55); c.lineTo(W - 80, H * .55); c.stroke();
    const yrs = ['1939', '1941', '1961', '1962', '1963', '1964', '1974'], ks = ['cap_classic', 'hulk_classic', 'reed_classic', 'tony_classic', 'logan_classic', 'strange_classic', 'red_skull'];
    yrs.forEach((y, i) => { const x = 200 + i * (W - 400) / 6, off = clamp((u * 1.25 - .1 - i * .13) / .08);
      c.fillStyle = '#7fc0ff'; circ(c, x, H * .55, 14); c.fill(); ctext(c, y, x, H * .55 + 70, { size: 40, fam: F.mono, w: 700, fill: rgba('#9cc4ff', 1 - off * .6), shadow: false });
      c.save(); c.beginPath(); c.arc(x, H * .38, 95, 0, 7); c.clip(); c.filter = off > 0 ? `grayscale(${off}) brightness(${1 - off * .8})` : 'none'; drawCover(c, ks[i], x - 95, H * .38 - 95, 190, 190, FOCUS[ks[i]] ? zoomRectOf(FOCUS[ks[i]], .8) : null); c.filter = 'none'; c.restore();
      c.strokeStyle = off > 0 ? '#ff3a3a' : '#7fc0ff'; c.lineWidth = 6; circ(c, x, H * .38, 95); c.stroke();
      if (off > 0) { c.strokeStyle = '#ff3a3a'; c.lineWidth = 10; c.beginPath(); c.moveTo(x - 70 * off, H * .38 - 70 * off); c.lineTo(x + 70 * off, H * .38 + 70 * off); c.stroke(); } });
  });
};
SC.roundtable = (c, p) => { // top-down round table, shadowy figures, slow rotation
  const t = p.t, u = p.u; clear(c, '#05070c'); glowSpot(c, W / 2, H / 2, 700, '#4f8fe0', .35);
  c.save(); c.translate(W / 2, H / 2); c.rotate(t * .12); c.scale(1 + u * .1, (1 + u * .1) * .62);
  c.fillStyle = '#1a2436'; circ(c, 0, 0, 380); c.fill(); c.strokeStyle = '#4f8fe0'; c.lineWidth = 5; circ(c, 0, 0, 380); c.stroke();
  for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2; c.fillStyle = '#04060a'; ell(c, Math.cos(an) * 500, Math.sin(an) * 500, 90, 90); c.fill(); c.strokeStyle = 'rgba(79,143,224,.6)'; c.lineWidth = 4; c.stroke(); }
  c.fillStyle = 'rgba(127,192,255,.25)'; c.font = `700 60px '${F.mono}'`; c.restore();
  c.save(); c.translate(W / 2, H / 2); c.scale(1, .62); hud(c, t, '#4f8fe0'); c.restore();
};
SC.chess = (c, p) => { // chessboard, a hand moves a piece
  const t = p.t, u = p.u; clear(c, '#06090f'); glowSpot(c, W * .5, H * .2, 900, '#4f8fe0', .3);
  c.save(); c.translate(W / 2, H * .62); c.scale(1 + u * .15, 1 + u * .15);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const y0 = -260 + j * 65, sx = .55 + j * .06, x0 = (i - 4) * 120 * sx; c.fillStyle = (i + j) % 2 ? '#1a2a42' : '#a9c4e8'; poly(c, [[x0, y0], [x0 + 120 * sx, y0], [x0 + 120 * (sx + .06), y0 + 65], [x0 - 0 + (i - 4) * 120 * .06, y0 + 65]]); c.fill(); }
  const piece = (x, y, col, s = 1) => { c.fillStyle = col; rr(c, x - 40 * s, y - 20 * s, 80 * s, 30 * s, 8); c.fill(); rr(c, x - 22 * s, y - 120 * s, 44 * s, 110 * s, 14); c.fill(); circ(c, x, y - 135 * s, 30 * s); c.fill(); };
  [[-380, 100, '#0a0d14'], [-150, -40, '#0a0d14'], [260, 40, '#e8eef8'], [420, -120, '#e8eef8']].forEach(([x, y, col]) => piece(x, y, col));
  const mv = E.ioC(clamp((u - .2) / .5)), px = lerp(60, 200, mv), py = lerp(160, 30, mv) - Math.sin(mv * Math.PI) * 120; piece(px, py, '#0a0d14', 1.1);
  c.fillStyle = '#c9d6ea'; rr(c, px - 70, py - 520, 140, 360, 60); c.fill(); c.fillStyle = '#b2c2da'; rr(c, px - 80, py - 220, 160, 80, 40); c.fill(); // gloved hand
  c.restore();
};
SC.history = (c, p) => { // history book pages riffle, lines erased and rewritten
  const t = p.t, u = p.u; clear(c, '#0d0f14'); glowSpot(c, W / 2, H * .4, 900, '#ffe2b0', .25);
  cam(c, { z: 1.05 + u * .1, r: -2 }, () => {
    c.fillStyle = '#3a2a1a'; rr(c, W * .14, H * .14, W * .72, H * .76, 16); c.fill();
    [0, 1].forEach(side => { const x0 = side ? W / 2 + 6 : W * .16; c.fillStyle = '#efe4cc'; c.fillRect(x0, H * .16, W * .34 - 6, H * .72);
      for (let l = 0; l < 13; l++) { const y = H * .22 + l * 52, wq = .5 + hash(l + side * 20) * .45, er = clamp(u * 2.2 - l * .08 - side * .4), rw = clamp(er * 2 - 1);
        c.fillStyle = '#2a2420'; c.fillRect(x0 + 40, y, (W * .34 - 90) * wq * (1 - Math.min(1, er * 2) + rw), 12);
        if (er > 0 && er < 1) { c.fillStyle = '#7fc0ff'; c.fillRect(x0 + 40 + (W * .34 - 90) * wq * (rw), y - 6, 6, 24); } } });
    // riffling page
    const fl = (t * 3) % 1; c.save(); c.translate(W / 2, 0); c.scale(Math.cos(fl * Math.PI), 1); c.fillStyle = 'rgba(239,228,204,.9)'; c.fillRect(0, H * .16, W * .34, H * .72); c.restore();
  });
  ctext(c, 'ТАРИХ', W / 2, H * .09, { size: 70, fam: F.title, fill: '#efe4cc', shadow: false });
};
SC.street = (c, p) => { // ordinary people walk, warm; a cold eye watches from the sky
  const t = p.t, u = p.u; clear(c, '#e8b878'); c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#f2c98a'], [.6, '#d89a5a'], [1, '#6a4a2a']]); c.fillRect(0, 0, W, H);
  skyline(c, H * .72, '#a8703f', 33, t, { win: '#ffe2a8', lit: .2 }); ground(c, H * .82, '#7a5232', '#3a2412');
  cam(c, { x: -u * 120 }, () => { for (let i = 0; i < 9; i++) person(c, ((i * 260 + t * (40 + i * 6)) % (W + 400)) - 100, H * .9, { h: 260 + (i % 3) * 30, col: '#3a2416', pose: 'walk', ph: t * 4 + i, facing: 1 }); });
  // eye in the sky
  const ex = W * .72, ey = H * .2, op = E.outC(clamp(u * 2)); c.save(); c.globalAlpha = .75 * op; c.fillStyle = 'rgba(30,60,120,.35)'; ell(c, ex, ey, 300, 120); c.fill();
  c.strokeStyle = '#7fc0ff'; c.lineWidth = 5; c.beginPath(); c.moveTo(ex - 300, ey); c.quadraticCurveTo(ex, ey - 200 * op, ex + 300, ey); c.quadraticCurveTo(ex, ey + 200 * op, ex - 300, ey); c.stroke();
  c.fillStyle = '#4f8fe0'; circ(c, ex + Math.sin(t * .8) * 30, ey, 70 * op); c.fill(); c.fillStyle = '#04060a'; circ(c, ex + Math.sin(t * .8) * 30, ey, 30 * op); c.fill(); c.restore();
};
// =================== ZOMBIES ===================
SC.zwave = (c, p) => { // many hero silhouettes, eyes ignite green in a wave
  const t = p.t, u = p.u; clear(c, '#0b0f09'); c.fillStyle = rg(c, W / 2, H * .7, 0, 1200, [[0, '#26301a'], [1, '#050604']]); c.fillRect(0, 0, W, H); ground(c, H * .86, '#141a0e', '#050604');
  cam(c, { z: 1 + u * .12 }, () => { for (let row = 0; row < 2; row++) { const r = mulberry(row + 4); for (let i = 0; i < 9; i++) { const x = (i + .5) * W / 9 + row * 60, k = i / 9, on = u * 1.4 - k > 0;
    person(c, x, H * (.82 + row * .08), { k: ['zombie_cap','zombie_spidey','c_zhulk','zombie_ironman','c_zcap','zombie_wolverine','c_zspidey','zombie_cap','c_zhulk'][i % 9], h: 330 + row * 90 + r() * 40, col: row ? '#0a0c08' : '#141810', rim: on ? '#b6ff4a' : '#3a4a2a', eyes: on ? '#b6ff4a' : null, helmet: i % 4 === 1 ? 'cap' : null, cape: i % 4 === 3, claws: i % 5 === 2, t }); } } });
  drift(c, t, { n: 60, seed: 3, col: '#b6ff4a', size: 2, glow: true, alpha: .35, vy: -20 });
};
SC.infect = (c, p) => { // infection spreads over the dot-matrix world in 3 beats (1 -> 12 -> 1000 -> 7 bn)
  const t = p.t, u = p.u; clear(c, '#0a1008'); glowSpot(c, W * .5, H * .45, 1100, '#2a4a1a', .35);
  const stage = Math.min(3, Math.floor(u * 3.2) + 1), R = [0, .07, .3, 1.4][stage] * W * Math.min(1, .55 + (u * 3.2 % 1) * .6);
  const cols = WMASK[0].length, rows = WMASK.length, cw = W * .82 / cols, ox = W * .06, oy = H * .12, sx = W * .2, sy = H * .32; // origin: New York
  cam(c, { z: 1.04 + u * .1 + (stage === 3 ? Math.sin(t * 30) * .004 : 0), cx: sx, cy: sy }, () => {
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) if (WMASK[r][k] === 'X') {
      const x = ox + k * cw, y = oy + r * cw * 1.25, d = Math.hypot(x - sx, y - sy) + hash(r * 77 + k) * 120, inf = d < R;
      if (inf) { const pulse = .6 + .4 * Math.sin(t * 6 + r + k); glowSpot(c, x, y, cw * .9, '#b6ff4a', .25 * pulse); c.fillStyle = '#c8ff5a'; }
      else c.fillStyle = '#3a4a38';
      circ(c, x, y, cw * (inf ? .38 : .3)); c.fill();
    }
    glowSpot(c, sx, sy, 90, '#d8ff8a', .7); c.fillStyle = '#eaffb0'; circ(c, sx, sy, 10); c.fill();
  });
  ctext(c, ['1', '12', '1 000', '7 000 000 000'][stage], W * .7, H * .1, { size: 80, fam: F.mono, w: 700, fill: '#b6ff4a', stroke: '#000', sw: 6 });
};
SC.bubbles = (c, p) => { // zombie hero speaks / jokes / plans: 3 bubble pops; a:{k}
  const t = p.t, u = p.u, a = p.a; clear(c, '#0e120b'); drawCover(c, a.k, 0, 0, W, H, zoomRect(a.k, 1.15 + u * .1, .5, .35), IMGBG[a.k]);
  c.fillStyle = 'rgba(10,20,6,.35)'; c.fillRect(0, 0, W, H);
  const txt = ['СӨЙЛЕЙДІ', 'ӘЗІЛДЕЙДІ', 'ЖОСПАР ҚҰРАДЫ'], pos = [[W * .25, H * .22], [W * .74, H * .3], [W * .5, H * .78]];
  txt.forEach((s, i) => { const q = clamp((t - i * p.d / 3.2) / .2); if (q <= 0) return; c.save(); c.translate(pos[i][0], pos[i][1]); c.scale(E.outB(q), E.outB(q)); bubble(c, 0, 0, 560, 200, s, { tx: i === 1 ? .2 : -.2 }); c.restore(); });
};
SC.emptycity = (c, p) => { // empty city, newspapers fly
  const t = p.t, u = p.u; clear(c, '#1a1e16'); c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#3a4430'], [1, '#12140e']]); c.fillRect(0, 0, W, H);
  cam(c, { x: -u * 140, z: 1.05 }, () => { skyline(c, H * .72, '#1a2016', 44, t, { hmin: 260, hvar: 420 }); skyline(c, H * .86, '#10140c', 45, t, { hmin: 140, hvar: 260 }); ground(c, H * .86, '#20241a', '#0a0c08');
    c.fillStyle = '#2a2a24'; rr(c, W * .58, H * .8, 260, 90, 20); c.fill(); }); // abandoned car
  for (let i = 0; i < 7; i++) { const x = ((t * (300 + i * 60) + i * 400) % (W + 400)) - 200, y = H * (.4 + .07 * i) + Math.sin(t * 3 + i) * 40; c.save(); c.translate(x, y); c.rotate(t * 3 + i); c.scale(1, Math.sin(t * 5 + i)); c.fillStyle = '#d8d2c0'; c.fillRect(-40, -28, 80, 56); c.fillStyle = '#6a665a'; c.fillRect(-30, -18, 60, 8); c.restore(); }
  drift(c, t, { n: 80, seed: 9, col: '#9a9a80', size: 2, vx: -200, alpha: .3 });
};
SC.earth = (c, p) => { // grey Earth from space; a:{shadow} a giant shadow covers it
  const t = p.t, u = p.u, a = p.a; spaceBG(c, t, '#0b0f14', 21);
  cam(c, { z: 1 + u * .1, r: u * 4 }, () => planet(c, W / 2, H / 2 + 40, 330, t, { sea: '#3a4448', land: '#5a5e52', glow: '#9aa49a' }));
  if (a.shadow) { const q = E.inOutSine ? E.inOutSine(u) : E.ioC(u); c.save(); c.fillStyle = rgba('#000000', .92 * q); c.beginPath(); c.ellipse(W / 2 + lerp(-1400, 0, q), H / 2, 1300, 900, 0, 0, 7); c.fill(); c.restore();
    c.save(); c.globalAlpha = q * .9; c.fillStyle = '#000'; const gx = W / 2 + lerp(-900, -200, q); c.beginPath(); c.moveTo(gx - 380, -50); c.lineTo(gx - 260, -260); c.lineTo(gx - 160, 60); c.lineTo(gx + 160, 60); c.lineTo(gx + 260, -260); c.lineTo(gx + 380, -50); c.lineTo(gx + 520, H); c.lineTo(gx - 520, H); c.closePath(); c.fill(); c.restore(); // horned helmet silhouette
    glowSpot(c, W / 2 + lerp(-900, -200, q), H * .25, 160, '#8fe0ff', .4 * q); }
};
SC.galmachine = (c, p) => { // world-eater machine towers over Earth's horizon
  const t = p.t, u = p.u; spaceBG(c, t, '#0a0c16', 17); planet(c, W / 2, H * 1.55, 1100, t, { sea: '#2a3a40', land: '#4a5244' });
  cam(c, { z: 1 + u * .15, y: u * 40 }, () => { c.fillStyle = '#1a1c2a'; poly(c, [[W * .3, H * .9], [W * .38, H * .1], [W * .62, H * .1], [W * .7, H * .9]]); c.fill();
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#262a3e' : '#14162a'; c.fillRect(W * .36 + i * 10, H * (.15 + i * .12), W * .28 - i * 20, 40); }
    glowSpot(c, W / 2, H * .45, 300 + Math.sin(t * 4) * 40, '#8fe0ff', .6); c.fillStyle = '#cfefff'; circ(c, W / 2, H * .45, 40); c.fill();
    c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = lg(c, 0, H * .45, 0, H, [[0, 'rgba(143,224,255,.5)'], [1, 'rgba(143,224,255,0)']]); poly(c, [[W / 2 - 40, H * .45], [W / 2 + 40, H * .45], [W / 2 + 300, H], [W / 2 - 300, H]]); c.fill(); c.restore(); });
};
SC.surfer = (c, p) => { // the Silver Surfer (paper puppet) tumbles through the dark, ТАРС on the hit
  const t = p.t, u = p.u; spaceBG(c, t, '#0c0a14', 41); const q = E.inQ(clamp(u * 1.3));
  speedLines(c, t, W * .45, H * .3, '#cfe0ff', .35, 40);
  c.save(); c.translate(W * .38 + q * 320, lerp(H * .12, H * .62, q)); c.rotate(-.25 + q * 1.1);
  puppet(c, 'c_surfer', 0, 320, 640, { t, rim: '#cfe0ff', glow: '#9fc8ff', rot: 0 }); c.restore();
  if (u > .7) burst(c, (u - .7) / .3, W * .4 + 360, H * .78, { n: 80, col: '#cfe0ff', speed: 900, size: 5, seed: 3 });
};
SC.swarm = (c, p) => { // tiny shadows swarm over a giant silhouette
  const t = p.t, u = p.u; spaceBG(c, t, '#0e0a14', 51); glowSpot(c, W / 2, H * .4, 700, '#8fe0ff', .3 * (1 - u));
  c.save(); c.translate(W / 2, H * 1.05); c.scale(1.3, 1.3); c.fillStyle = '#121020'; c.beginPath(); c.moveTo(-300, 0); c.lineTo(-240, -500); c.lineTo(-170, -560); c.lineTo(-240, -760); c.lineTo(-120, -620); c.lineTo(120, -620); c.lineTo(240, -760); c.lineTo(170, -560); c.lineTo(240, -500); c.lineTo(300, 0); c.closePath(); c.fill(); c.restore();
  const r = mulberry(8), n = Math.floor(40 + u * 500);
  for (let i = 0; i < n; i++) { const tx = W / 2 + (r() - .5) * 700, ty = H * .3 + r() * H * .7, sx = (r() < .5 ? -200 : W + 200), sy = r() * H, q = clamp(u * 1.6 - i / 900); c.fillStyle = '#050405'; const x = lerp(sx, tx, E.outC(q)), y = lerp(sy, ty, E.outC(q)); ell(c, x, y, 16, 24); c.fill(); c.fillStyle = '#b6ff4a'; circ(c, x - 4, y - 8, 2); c.fill(); circ(c, x + 4, y - 8, 2); c.fill(); }
};
SC.cosmicglow = (c, p) => { // zombies light up with cosmic power; a:{fly} they fly between planets
  const t = p.t, u = p.u, a = p.a; spaceBG(c, t, '#0c0a1c', 61);
  if (a.fly) { planet(c, W * .82, H * .7, 220, t, { sea: '#5a3a6a', land: '#8a5a4a', glow: '#ff9a6a' }); for (let i = 0; i < 5; i++) { const x = lerp(-200, W * 1.1, ((u + i * .17) % 1)), y = H * (.2 + i * .13) + Math.sin(t * 2 + i) * 30; speedLines(c, t, x - 200, y, '#cfefff', .15, 6); person(c, x, y + 120, { k: ['zombie_cap','zombie_spidey','c_zhulk','zombie_ironman','zombie_wolverine'][i % 5], h: 200, col: '#0a0a12', rim: '#8fe0ff', pose: 'fall', ph: 1.2, eyes: '#b6ff4a', rot: -1.3 }); } return; }
  const q = E.outC(clamp(u * 1.5)); glowSpot(c, W / 2, H * .5, 400 + q * 900, '#8fe0ff', .5 * q + .1);
  for (let i = 0; i < 5; i++) person(c, W * (.18 + i * .16), H * .92, { k: ['zombie_cap','zombie_spidey','c_zhulk','zombie_ironman','zombie_wolverine'][i % 5], h: 420 + (i % 2) * 60, col: '#0a0c12', rim: mix('#3a4a2a', '#cfefff', q), eyes: '#b6ff4a', glow: q > .3 ? '#8fe0ff' : null, pose: i === 2 ? 'arms' : 'stand' });
  rays(c, W / 2, H * .45, t, '#8fe0ff', 18, 1400, .25 * q);
};
// =================== STRANGE ===================
SC.road = (c, p) => { // night road, headlights; a:{crash} the car spins and hits
  const t = p.t, u = p.u, a = p.a; nightSky(c, t, '#070914', '#1a1830', false);
  skyline(c, H * .6, '#0e0e1a', 77, t, { win: '#ffcf7a', lit: .15, hmin: 60, hvar: 200 }); ground(c, H * .6, '#14121c', '#06050a');
  c.fillStyle = '#1e1c28'; poly(c, [[W * .42, H * .6], [W * .58, H * .6], [W * 1.3, H], [-W * .3, H]]); c.fill();
  c.strokeStyle = '#e8d8a0'; c.lineWidth = 8; c.setLineDash([60, 70]); c.lineDashOffset = -t * 900; c.beginPath(); c.moveTo(W / 2, H * .6); c.lineTo(W / 2, H); c.stroke(); c.setLineDash([]);
  for (let i = 0; i < 6; i++) { const z = ((t * .9 + i / 6) % 1), x = lerp(W * .44, -200, z * z), y = lerp(H * .6, H * 1.1, z * z); c.fillStyle = '#2a2836'; c.fillRect(x, y - 260 * z * z - 20, 14 + 30 * z * z, 260 * z * z + 20); glowSpot(c, x + 10, y - 260 * z * z - 20, 120 * z, '#ffcf7a', .4); }
  const sp = a.crash ? E.inQ(clamp(u * 1.4)) : 0, cx = W * .5 + sp * 260, cy = H * .8 + Math.sin(t * 30) * 2;
  c.save(); c.translate(cx, cy); c.rotate(sp * 2.4); c.globalCompositeOperation = 'lighter';
  for (const sx of [-170, 170]) { glowSpot(c, sx, 0, 260, '#fff2c8', .55); c.fillStyle = '#fffaf0'; ell(c, sx, 0, 46, 18); c.fill(); }
  c.fillStyle = lg(c, 0, 0, 0, -H * .8, [[0, 'rgba(255,240,200,.18)'], [1, 'rgba(255,240,200,0)']]); poly(c, [[-260, 0], [260, 0], [520, -H * .8], [-520, -H * .8]]); c.fill(); c.restore();
  if (a.crash && u > .55) { c.save(); c.globalCompositeOperation = 'lighter'; glowSpot(c, cx, cy, 900, '#ffffff', (1 - clamp((u - .55) * 3)) * .9); c.restore(); burst(c, clamp((u - .55) * 2), cx, cy, { n: 90, col: '#cfe0ff', speed: 1300, size: 6, seed: 8, shard: true, grav: 500 }); }
};
SC.flower = (c, p) => { // a flower and a hand on the snowy ground, quiet
  const t = p.t, u = p.u; clear(c, '#0c0e18'); c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#121626'], [1, '#2a2e40']]); c.fillRect(0, 0, W, H); ground(c, H * .7, '#cfd6e4', '#8a92a8');
  cam(c, { z: 1 + u * .12, cy: H * .75 }, () => { c.strokeStyle = '#2a4a2a'; c.lineWidth = 8; c.beginPath(); c.moveTo(W * .42, H * .78); c.quadraticCurveTo(W * .45, H * .7, W * .52, H * .74); c.stroke();
    for (let i = 0; i < 6; i++) { const an = i / 6 * 7; c.fillStyle = '#b3202a'; ell(c, W * .52 + Math.cos(an) * 26, H * .74 + Math.sin(an) * 18, 26, 16); c.fill(); }
    c.fillStyle = '#e8c0a0'; rr(c, W * .58, H * .76, 300, 60, 30); c.fill(); c.fillStyle = '#d0a888'; [0, 1, 2, 3].forEach(i => { rr(c, W * .56 - i * 6, H * .755 + i * 14, 70, 22, 11); c.fill(); }); });
  drift(c, t, { n: 160, seed: 6, col: '#ffffff', size: 3, vx: -20, vy: 80, alpha: .7 });
};
SC.rewind = (c, p) => { // time-stone loop: rewind montage that accelerates, ×100, ×1000; a:{loop}
  const t = p.t, u = p.u, a = p.a; clear(c, '#06050c');
  const seg = a.loop ? [1, .5, .3, .2, .15, .1, .08, .06] : [p.d]; let acc = 0, i = 0; while (i < seg.length - 1 && t > acc + seg[i]) { acc += seg[i]; i++; } const lt = (t - acc) / seg[i];
  const sc = i % 3; c.save();
  if (sc === 0) { SC.road(c, { ...p, t: (a.loop ? lt * .6 : t), u: lt, a: { crash: true } }); }
  else if (sc === 1) { SC.flower(c, { ...p, t: lt, u: lt }); }
  else { clear(c, '#0a0812'); glowSpot(c, W / 2, H / 2, 600, '#3aff7a', .5); drawSigil(c, W / 2, H / 2, 300, -t * 6, 1, '#3aff7a'); }
  c.restore();
  // reverse VHS + green time glow
  c.save(); c.globalCompositeOperation = 'lighter'; glowSpot(c, W * .5, H * .5, 900, '#3aff7a', .18); c.restore(); vhs(c, .7, Math.floor(t * 30));
  c.fillStyle = 'rgba(255,255,255,.85)'; c.font = `700 56px '${F.mono}'`; c.fillText('◀◀ REW', 80, 110);
  if (a.loop) { const n = [1, 2, 5, 10, 100, 100, 1000, 1000][i]; ctext(c, '×' + n, W * .8, H * .2, { size: 150 + i * 10, fam: F.title, fill: '#3aff7a', stroke: '#000', sw: 10 }); }
};
SC.sphere = (c, p) => { // world sphere cracks
  const t = p.t, u = p.u; spaceBG(c, t, '#100a1a', 71); planet(c, W / 2, H / 2, 320, t, { glow: '#ffb347' });
  c.save(); c.strokeStyle = '#ffe9b0'; c.lineWidth = 5; c.shadowColor = '#ffb347'; c.shadowBlur = 20 * S; const r = mulberry(4), q = E.outC(clamp(u * 1.3));
  for (let k = 0; k < 7; k++) { let x = W / 2 + (r() - .5) * 120, y = H / 2 + (r() - .5) * 120, an = r() * 7; c.beginPath(); c.moveTo(x, y); for (let s = 0; s < 8 * q; s++) { an += (r() - .5) * 1.2; x += Math.cos(an) * 45; y += Math.sin(an) * 45; c.lineTo(x, y); } c.stroke(); }
  c.restore();
};
SC.tentacles = (c, p) => { // dark tentacles / shadows are sucked into the sorcerer
  const t = p.t, u = p.u; clear(c, '#08050e'); glowSpot(c, W / 2, H * .5, 800, '#5a1f8a', .5);
  c.save(); c.translate(W / 2, H * .55);
  for (let i = 0; i < 9; i++) { const an = i / 9 * Math.PI * 2 + t * .3, L = lerp(1300, 140, E.inC(clamp((u * 1.3 + i * .05) % 1.15))); c.strokeStyle = 'rgba(10,4,16,.95)'; c.lineWidth = 50; c.lineCap = 'round'; c.beginPath();
    for (let s = 0; s <= 20; s++) { const d = L * (1 - s / 20) + 60, w2 = Math.sin(s * .6 + t * 4 + i) * 60 * (1 - s / 20); const x = Math.cos(an) * d - Math.sin(an) * w2, y = Math.sin(an) * d + Math.cos(an) * w2; s ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.strokeStyle = 'rgba(155,95,224,.5)'; c.lineWidth = 6; c.stroke(); }
  c.restore(); person(c, W / 2, H * .9, { k: 'strange_supreme', h: 520, col: '#06030a', rim: '#9b5fe0', cape: true, t, pose: 'arms', glow: '#9b5fe0' });
};
SC.veins = (c, p) => { // face (image) gets cracks + dark veins; a:{k}
  const t = p.t, u = p.u, a = p.a; clear(c, '#000'); drawCover(c, a.k, 0, 0, W, H, zoomRect(a.k, 1.3 + u * .15, .5, .32), IMGBG[a.k]);
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = rgba('#5a1f8a', .25 + u * .3); c.fillRect(0, 0, W, H); c.restore();
  const r = mulberry(14), q = E.outC(clamp(u * 1.2)); c.strokeStyle = 'rgba(12,2,20,.9)'; c.lineWidth = 6;
  for (let k = 0; k < 14; k++) { let x = r() * W, y = r() * H, an = r() * 7; c.beginPath(); c.moveTo(x, y); for (let s = 0; s < 14 * q; s++) { an += (r() - .5) * 1.4; x += Math.cos(an) * 30; y += Math.sin(an) * 30; c.lineTo(x, y); } c.stroke(); }
};
SC.whitelight = (c, p) => { // pure white light blooms; a:{figure} a warm silhouette appears in it
  const t = p.t, u = p.u, a = p.a; clear(c, '#f6efe2'); glowSpot(c, W / 2, H / 2, 1200, '#ffffff', .9);
  if (a.figure) { const q = E.outC(clamp(u * 1.4)); c.save(); c.globalAlpha = q; person(c, W / 2, H * .92, { k: 'christine', h: 640, col: '#c88a5a', rim: '#fff6d8', alpha: q }); c.restore(); glowSpot(c, W / 2, H * .45, 500, '#ffcf7a', .5 * q); }
  drift(c, t, { n: 70, seed: 5, col: '#ffcf7a', size: 3, glow: true, alpha: .5, vy: -30 });
};
SC.shatterall = (c, p) => { // finale: the frame shatters, previous villains' cards flash inside the shards
  const t = p.t, u = p.u, a = p.a; clear(c, '#050308');
  const ks = a.ks || [], labels = a.labels || [], per = (p.d * .9) / ks.length, i = Math.min(ks.length - 1, Math.floor(t / per)), lt = (t - i * per) / per;
  drift(c, t, { n: 120, seed: 4, col: '#9b5fe0', size: 2, glow: true, alpha: .5 });
  const r = mulberry(i + 3); for (let k = 0; k < 14; k++) { const x = r() * W, y = r() * H, s = 80 + r() * 160, sp = (t * 200 + k * 50); c.save(); c.translate(x + Math.cos(k) * sp, y + Math.sin(k) * sp); c.rotate(r() * 6 + t); c.fillStyle = 'rgba(200,190,255,.12)'; c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; poly(c, [[-s, -s * .3], [s * .6, -s], [s * .3, s * .7]]); c.fill(); c.stroke(); c.restore(); }
  c.save(); c.translate(W / 2 + (hash(i) - .5) * 300, H / 2); c.rotate((hash(i * 3) - .5) * .3); const sc = .55 + lt * .12; c.scale(sc, sc);
  c.beginPath(); poly(c, [[-360, -500], [380, -440], [340, 520], [-300, 480]]); c.clip(); cardFace(c, ks[i], labels[i]); c.restore();
  c.save(); c.globalAlpha = Math.max(0, 1 - lt * 4) * .6; c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.restore();
};
SC.ashout = (c, p) => { // silhouette dissolves to ash particles
  const t = p.t, u = p.u, a = p.a; clear(c, '#0a0810'); glowSpot(c, W / 2, H * .5, 700, a.col || '#ffcf7a', .4 * (1 - u));
  const q = clamp(u * 1.3); if (q < 1) person(c, W / 2, H * .9, { k: 'christine', h: 600, col: '#c88a5a', rim: '#fff0d0', alpha: 1 - q });
  burst(c, q, W / 2, H * .6, { n: 300, col: '#d8c8b0', speed: 600, size: 4, seed: 6, grav: -120 });
};
SC.triple = (c, p) => { // city -> people -> planet, each shatters (a:{i})
  const t = p.t, u = p.u, a = p.a;
  const scn = [(cc) => { nightSky(cc, t, '#120a1e', '#2a1a40', false); skyline(cc, H * .8, '#1a1028', 91, t, { win: '#ffcf7a', lit: .3, hmin: 200, hvar: 500 }); },
    (cc) => { clear(cc, '#1a1226'); ground(cc, H * .8, '#2a1e36', '#0a0610'); crowd(cc, H * .88, 9, 380, '#120a1a', 4, t, { rim: '#ffcf7a' }); },
    (cc) => { spaceBG(cc, t, '#120a1e', 3); planet(cc, W / 2, H / 2, 330, t, { glow: '#9b5fe0' }); }][a.i || 0];
  BTMP = BTMP || mk(); clear(BTMP); scn(BTMP); if (u < .35) blit(c, BTMP); else { clear(c, '#050308'); shards(c, BTMP, E.inQ((u - .35) / .65), 7 + (a.i || 0)); }
};
// =================== FINALE / CTA ===================
SC.wordgrid = (c, p) => { // 6 villain cards in a grid, each word lights up on its cue; a:{ks, words, on:[t...], big}
  const t = p.t, a = p.a; clear(c, '#0c0b0e'); c.save(); c.globalAlpha = .25; c.drawImage(PAPERTEX.canvas, 0, 0, W, H); c.restore();
  const n = a.ks.length, cols = 3, cw = 520, ch = 420;
  a.ks.forEach((k, i) => { const col = i % cols, row = Math.floor(i / cols), x = W / 2 + (col - 1) * (cw + 50), y = H / 2 + (row - .5) * (ch + 40) + 10;
    const on = clamp((t - a.on[i]) / .25), wob = on > 0 && on < 1 ? Math.sin(on * 20) * 6 * (1 - on) : 0, isBig = i === a.big;
    c.save(); c.translate(x + wob, y); const z = isBig && on > 0 ? 1 + .1 * E.outB(on) : 1; c.scale(z, z);
    c.fillStyle = '#efe4cc'; c.fillRect(-cw / 2, -ch / 2, cw, ch); c.save(); c.filter = on > 0 ? 'none' : 'grayscale(1) brightness(.45)'; drawCover(c, k, -cw / 2 + 14, -ch / 2 + 14, cw - 28, ch - 110, FOCUS[k] ? zoomRectOf(FOCUS[k], .75) : null); c.restore();
    c.fillStyle = on > 0 ? (isBig ? '#5a1f8a' : '#b3202a') : '#2a2628'; c.fillRect(-cw / 2, ch / 2 - 96, cw, 96);
    ctext(c, a.words[i], 0, ch / 2 - 46, { size: 64 + (on > 0 ? 6 * E.outB(on) : 0), fam: F.title, fill: on > 0 ? '#fff' : '#77706a', shadow: false, maxW: cw - 40 });
    c.restore(); });
};
SC.poll = (c, p) => { // 7 covers as a poll; a:{ks, labels}
  const t = p.t, a = p.a; clear(c, '#0e0c12'); rays(c, W / 2, H / 2, t, '#e8a948', 16, 1400, .08);
  ctext(c, 'ЕҢ ҚОРҚЫНЫШТЫСЫ ҚАЙСЫСЫ?', W / 2, 110, { size: 84, fam: F.title, fill: '#ffd23a', stroke: '#000', sw: 8 });
  a.ks.forEach((k, i) => { const q = E.outB(clamp((t - i * .16) / .3)); if (q <= 0) return; const x = 150 + i * (W - 300) / 6, y = H * .56;
    c.save(); c.translate(x, y + (1 - q) * 200); c.scale(q, q); c.rotate((i - 3) * .03); c.fillStyle = '#efe4cc'; c.fillRect(-120, -200, 240, 380);
    if (k === '?') { c.fillStyle = '#100a18'; c.fillRect(-108, -188, 216, 290); ctext(c, '?', 0, -40, { size: 160, fam: F.title, fill: '#9b5fe0', shadow: false }); }
    else drawCover(c, k, -108, -188, 216, 290, FOCUS[k] ? zoomRectOf(FOCUS[k], .7) : null);
    c.fillStyle = '#1b1a1f'; c.fillRect(-120, 104, 240, 76); ctext(c, a.labels[i], 0, 142, { size: 30, fam: F.title, fill: '#fff', shadow: false, maxW: 220 });
    c.fillStyle = '#e8a948'; circ(c, 0, 230, 34); c.fill(); ctext(c, String(i + 1), 0, 232, { size: 40, fam: F.title, fill: '#111', shadow: false }); c.restore(); });
};
SC.cta = (c, p) => { // comment / like / subscribe (own flat buttons); a:{mode:'comment'|'like'}
  const t = p.t, u = p.u, a = p.a; clear(c, '#0e0c12'); glowSpot(c, W / 2, H / 2, 900, '#e8a948', .25); c.save(); c.globalAlpha = .15; c.fillStyle = patt(c, DOTS); c.fillRect(0, 0, W, H); c.restore();
  if (a.mode === 'comment') { const b = E.outB(clamp(t / .4)); c.save(); c.translate(W / 2, H / 2); c.scale(b, b); c.rotate(Math.sin(t * 6) * .05);
    c.fillStyle = '#f4efe2'; c.strokeStyle = '#111'; c.lineWidth = 10; rr(c, -360, -220, 720, 380, 60); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-200, 150); c.lineTo(-260, 280); c.lineTo(-90, 160); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#f4efe2'; c.fillRect(-196, 140, 100, 22); [0, 1, 2].forEach(i => { c.fillStyle = '#2a2628'; c.fillRect(-280, -140 + i * 90, [520, 420, 300][i] * clamp(t * 2 - i * .3), 40); });
    c.restore(); ctext(c, 'ПІКІРІҢДІ ЖАЗ', W / 2, H * .88, { size: 90, fam: F.title, fill: '#ffd23a', stroke: '#000', sw: 8 }); return; }
  // like + subscribe
  const pr = t > p.d * .35, pr2 = t > p.d * .6;
  c.save(); c.translate(W * .33, H * .5); const s1 = pr ? 1 + .15 * Math.max(0, 1 - (t - p.d * .35) * 4) : 1; c.scale(s1, s1);
  c.fillStyle = pr ? '#e8a948' : '#2a2628'; rr(c, -230, -150, 460, 300, 60); c.fill(); c.fillStyle = '#fff';
  c.beginPath(); c.moveTo(-90, 80); c.lineTo(-90, -30); c.lineTo(-20, -110); c.quadraticCurveTo(10, -130, 10, -90); c.lineTo(0, -40); c.lineTo(80, -40); c.quadraticCurveTo(110, -36, 100, 0); c.lineTo(80, 70); c.quadraticCurveTo(70, 90, 40, 90); c.lineTo(-90, 90); c.closePath(); c.fill(); c.fillRect(-150, -30, 46, 120); c.restore();
  if (pr) burst(c, clamp((t - p.d * .35) / .5), W * .33, H * .5, { n: 40, col: '#ffd23a', speed: 700, size: 8, seed: 3 });
  c.save(); c.translate(W * .68, H * .5); const s2 = pr2 ? 1 + .15 * Math.max(0, 1 - (t - p.d * .6) * 4) : 1; c.scale(s2, s2);
  c.fillStyle = pr2 ? '#3a3638' : '#c0392b'; rr(c, -330, -110, 660, 220, 50); c.fill(); ctext(c, pr2 ? 'ТІРКЕЛДІҢ ✓' : 'ТІРКЕЛУ', 0, 6, { size: 86, fam: F.title, fill: '#fff', shadow: false, maxW: 600 }); c.restore();
  const hx = lerp(W * .9, pr2 ? W * .7 : W * .35, E.ioC(clamp(t / (p.d * .35)))) , hy = H * .72 - (pr && !pr2 ? 0 : 0); c.fillStyle = 'rgba(230,190,160,.95)'; rr(c, hx - 30, hy, 70, 260, 35); c.fill();
  ctext(c, 'ЛАЙК БАС · ТІРКЕЛ', W / 2, H * .16, { size: 80, fam: F.title, fill: '#ffd23a', stroke: '#000', sw: 8 });
};
SC.coverclose = (c, p) => { // the comic cover closes -> black
  const t = p.t, u = p.u, a = p.a; clear(c, '#050406'); const q = E.inOutCubic ? E.inOutCubic(clamp(u * 1.4)) : E.ioC(clamp(u * 1.4));
  c.save(); c.translate(W / 2 - 345, H / 2); c.scale(Math.max(.02, Math.cos(q * Math.PI / 2 + Math.PI / 2 * 0) ), 1);
  c.fillStyle = '#efe4cc'; c.fillRect(0, -500, 690, 1000); drawCover(c, a.k, 20, -480, 650, 760, FOCUS[a.k] ? zoomRectOf(FOCUS[a.k], .7) : null);
  c.fillStyle = '#b3202a'; c.fillRect(0, 300, 690, 200); ctext(c, a.title || 'КЕЛЕСІ ВИДЕОДА!', 345, 400, { size: 70, fam: F.title, fill: '#fff', shadow: false, maxW: 640 }); c.restore();
  c.save(); c.fillStyle = '#000'; c.globalAlpha = clamp((u - .7) / .3); c.fillRect(0, 0, W, H); c.restore();
};
SC.strike = (c, p) => { // two previous villain cards get struck through: "ЕМЕС"; a:{ks, labels}
  const t = p.t, a = p.a; clear(c, '#0c0a10'); drift(c, t, { n: 60, seed: 3, col: '#9b5fe0', size: 2, glow: true, alpha: .3 });
  a.ks.forEach((k, i) => { c.save(); c.translate(W * (.3 + i * .4), H * .52); c.rotate((i ? .06 : -.06)); c.scale(.62, .62); cardFace(c, k, a.labels[i]); c.restore();
    const q = E.outC(clamp((t - .4 - i * .7) / .25)); if (q > 0) { c.strokeStyle = '#c0392b'; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(W * (.3 + i * .4) - 220, H * .3); c.lineTo(W * (.3 + i * .4) - 220 + 440 * q, H * .3 + 440 * q); c.stroke();
      ctext(c, 'ЕМЕС', W * (.3 + i * .4), H * .86, { size: 90 * E.outB(q), fam: F.title, fill: '#c0392b', stroke: '#000', sw: 8 }); } });
};
SC.cityfight = (c, p) => { // generic two-silhouette fight beat (used for zombies / maestro cuts); a:{col}
  const t = p.t, u = p.u, a = p.a; clear(c, '#0a0a0c'); c.fillStyle = rg(c, W / 2, H / 2, 0, 1100, [[0, rgba(a.col || '#b3202a', .5)], [1, '#050505']]); c.fillRect(0, 0, W, H);
  const hitk = u > .45, sh = hitk ? (hash(stepT(t) * 9) - .5) * 14 : 0;
  person(c, W * .38 + E.outC(clamp(u * 2)) * 140 + sh, H * .95, { k: a.ka || 'maestro', h: a.ha || 760, rim: a.col, pose: 'push', tint: a.tintA_ ? a.col : null });
  person(c, W * .68 + (hitk ? E.outC(clamp((u - .45) * 3)) * 160 : 0), H * .95, { k: a.kb || 'c_tony', h: a.hb || 640, rim: a.col, facing: -1, rot: hitk ? E.outC(clamp((u - .45) * 3)) * .5 : 0, pdark: .25 });
  if (hitk) burst(c, clamp((u - .45) * 2.5), W * .58, H * .55, { n: 40, col: '#fff0c0', speed: 900, size: 7, seed: 4, shard: true, grav: 500 });
  speedLines(c, t, W / 2, H / 2, '#fff', .2, 30);
};
// pclaws — PNG Wolverine paper puppet, camera pushes onto the claw hand; SNIKT glint + 3 slash streaks
SC.pclaws = (c, p) => {
  const t = p.t, u = p.u, a = p.a; clear(c, a.bg || '#120806');
  glowSpot(c, W * .45, H * .5, 900, a.glowc || '#ff6a2a', .35);
  const z = lerp(1, 1.25, ease('ioC', u)), k = a.k || 'c_wolverine';
  c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2);
  puppet(c, k, W * (a.x ?? .72), H * (a.y ?? 2.15), H * (a.h ?? 2.6), { t, rim: a.rim || '#ff9a4a', flip: a.flip, tint: a.tint, tintA: .45 });
  c.restore();
  // glint sweep along the claws
  const g = clamp((u - (a.at ?? .15)) / .25, 0, 1);
  if (g > 0 && g < 1) { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(lerp(-W * .2, W * 1.2, g), 0); c.rotate(-.5);
    c.fillStyle = lg(c, -80, 0, 80, 0, [[0, 'rgba(255,255,255,0)'], [.5, 'rgba(255,250,235,.55)'], [1, 'rgba(255,255,255,0)']]); c.fillRect(-80, -H, 160, H * 3); c.restore(); }
  // three slash streaks
  const s = clamp((u - (a.at ?? .15) - .1) / .2, 0, 1);
  if (s > 0) { c.save(); c.globalAlpha = 1 - clamp((u - .7) / .3, 0, 1); c.strokeStyle = '#fff6e0'; c.lineCap = 'round'; c.shadowColor = '#ffd9a0'; c.shadowBlur = 30 * S;
    for (let i = 0; i < 3; i++) { const y0 = H * (.18 + i * .2), x0 = W * .1; c.lineWidth = 14 - i * 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(lerp(x0, W * .95, ease('outC', s)), y0 + lerp(0, H * .35, ease('outC', s))); c.stroke(); }
    c.restore(); }
};
