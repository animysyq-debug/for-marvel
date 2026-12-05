// blocks.js — reusable blocks: image 2.5D, panels, COVER, INTRO-CARD, SPLIT, EVIL-METER, PORTAL, dossier.
'use strict';
const SC = {}; // scene registry: SC[type](c, p) ; p = {t, d, u, a, pal, T, sec}

// --- dark backdrop with drifting particles (used under keywords etc.) ---
SC.void = (c, p) => {
  const a = p.a, col = a.col || p.pal.acc;
  clear(c, a.bg || p.pal.bg);
  c.fillStyle = rg(c, W / 2, H * .55, 0, 1000, [[0, rgba(col, a.glow ?? .28)], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H);
  if (a.rays) rays(c, W / 2, H / 2, p.t, col, 16, 1400, .12);
  drift(c, p.t, { n: 70, seed: 3, col: a.pcol || col, size: 3, vy: -30, vx: 10, glow: true, alpha: .5 });
  if (a.img) { c.save(); c.globalAlpha = a.imgA ?? .25; drawCover(c, a.img, 0, 0, W, H, zoomRect(a.img, 1.1 + p.u * .1)); c.restore(); }
};

// --- 2.5D image shot ---
// a: {k, z0, z1, fx, fy, fx1, fy1, mode:'full'|'panel'|'cut', tint, rot, px}
SC.img = (c, p) => {
  const a = p.a, k = a.k, u = E.sine(p.u), t = p.t;
  const mode = a.mode || (IMGCUT[k] ? 'cut' : 'panel');
  clear(c, p.pal.bg);
  // blurred backdrop (always moving)
  if (IMGBG[k]) { c.save(); const z = 1.25 + u * .12; cam(c, { z, x: (a.px || 1) * -40 * u, y: -20 * u }, () => c.drawImage(IMGBG[k], 0, 0, W, H)); c.restore(); }
  const z0 = a.z0 ?? 1, z1 = a.z1 ?? 1.18, fx = a.fx ?? .5, fy = a.fy ?? .45;
  const fx1 = a.fx1 ?? fx, fy1 = a.fy1 ?? fy;
  if (mode === 'full' || mode === 'cut') {
    const zz = lerp(z0, z1, u), r = a.rect ? rlerp(a.rect, a.rect1 || a.rect, u) : zoomRect(k, zz, lerp(fx, fx1, u), lerp(fy, fy1, u));
    if (mode === 'cut' && IMGCUT[k]) {
      // background plate: blurred copy (depth of field) + sharp-ish dim original
      c.save(); c.globalAlpha = .55; drawCover(c, k, 0, 0, W, H, r); c.restore();
      c.save(); c.globalAlpha = .55; cam(c, { z: 1.04 }, () => drawCover(c, k, 0, 0, W, H, r, IMGBG[k])); c.restore();
      // foreground cutout moves faster (parallax) with rim light
      const r2 = zoomRectOf(r, 1 + .07 * u, .5 + (a.px || 1) * .03 * u, .5);
      c.save(); c.shadowColor = rgba(a.rim || p.pal.glow, .55); c.shadowBlur = 30 * S; drawCut(c, k, r2); c.restore();
    } else drawCover(c, k, 0, 0, W, H, r);
  } else { // panel: framed comic panel floating over the blurred plate
    const pw = a.pw || 1180, ph = a.ph || 900, rot = (a.rot ?? -1.5) + u * 2 * (a.px || 1);
    c.save(); c.translate(W / 2 + (a.px || 1) * (40 - 80 * u), H / 2 + 10 - 20 * u); c.rotate(rot * Math.PI / 180);
    c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 50 * S; c.shadowOffsetY = 20 * S; c.fillStyle = '#f3ead6'; c.fillRect(-pw / 2 - 16, -ph / 2 - 16, pw + 32, ph + 32); c.shadowColor = 'transparent';
    c.fillStyle = '#111'; c.fillRect(-pw / 2 - 4, -ph / 2 - 4, pw + 8, ph + 8);
    drawCover(c, k, -pw / 2, -ph / 2, pw, ph, zoomRect(k, lerp(z0, z1, u), lerp(fx, fx1, u), lerp(fy, fy1, u)));
    c.restore();
  }
  if (a.tint) { c.save(); c.globalCompositeOperation = a.tintOp || 'soft-light'; c.globalAlpha = a.tintA ?? .5; c.fillStyle = a.tint; c.fillRect(0, 0, W, H); c.restore(); }
  drift(c, t, { n: 40, seed: 11, col: typeof a.dust === 'string' ? a.dust : '#fff2d8', size: 2.5, vy: -12, vx: 8, alpha: .35 });
};
function zoomRectOf(r, z, fx = .5, fy = .5) { const w = (r[2] - r[0]) / z, h = (r[3] - r[1]) / z, cx = lerp(r[0], r[2], fx), cy = lerp(r[1], r[3], fy); return [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2]; }
function drawCut(c, k, r, x = 0, y = 0, w = W, h = H) { // cutout image mapped like drawCover of rect r (no safe clamp)
  const im = IMGCUT[k], d = IMGINDEX[k]; if (!im) return; const sc = im.width / d[0];
  let sx = r[0] * d[0], sy = r[1] * d[1], sw = (r[2] - r[0]) * d[0], sh = (r[3] - r[1]) * d[1]; const ar = w / h;
  if (sw / sh > ar) { const nw = sh * ar; sx += (sw - nw) / 2; sw = nw; } else { const nh = sw / ar; sy += (sh - nh) / 2; sh = nh; }
  c.drawImage(im, sx * sc, sy * sc, sw * sc, sh * sc, x, y, w, h);
}
// cutout figure placed by height at (x, baseline y)
function figureCut(c, k, x, y, h, o = {}) {
  const im = IMGCUT[k]; if (!im) return; const w = h * im.width / im.height; c.save(); if (o.flip) { c.translate(x, 0); c.scale(-1, 1); x = 0; }
  if (o.glow) { c.shadowColor = o.glow; c.shadowBlur = (o.blur || 40) * S; }
  c.globalAlpha = o.alpha ?? 1; c.drawImage(im, x - w / 2, y - h, w, h);
  if (o.dark) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = rgba(o.darkCol || '#000', o.dark); c.fillRect(x - w / 2, y - h, w, h); }
  c.restore();
}
// silhouette version of a cutout (filled single colour)
const SIL = {};
function silhouette(k, col = '#000') { const key = k + col; if (SIL[key]) return SIL[key]; const im = IMGCUT[k]; if (!im) return null; const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const x = cv.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, cv.width, cv.height); SIL[key] = cv; return cv; }

// --- comic panels revealed one by one ---  a: {ks:[keys], layout:'3'|'4'|'2'|'strip', dt}
SC.panels = (c, p) => {
  const a = p.a, ks = a.ks, n = ks.length; clear(c, '#efe4cc'); c.save(); c.globalAlpha = .12; c.fillStyle = patt(c, DOTS); c.fillRect(0, 0, W, H); c.restore();
  const g = 22, boxes = [];
  if (n === 2) boxes.push([g, g, W / 2 - g * 1.5, H - g * 2], [W / 2 + g / 2, g, W / 2 - g * 1.5, H - g * 2]);
  else if (n === 3) boxes.push([g, g, W * .45 - g, H - g * 2], [W * .45 + g / 2, g, W * .55 - g * 1.5, H / 2 - g * 1.5], [W * .45 + g / 2, H / 2 + g / 2, W * .55 - g * 1.5, H / 2 - g * 1.5]);
  else { const cols = n > 4 ? 3 : 2, rows = Math.ceil(n / cols); for (let i = 0; i < n; i++) { const cx = i % cols, cy = Math.floor(i / cols); boxes.push([g + cx * (W - g) / cols, g + cy * (H - g) / rows, (W - g) / cols - g, (H - g) / rows - g]); } }
  const dt = a.dt || p.d / (n + 1);
  const cz = 1 + p.u * .06; cam(c, { z: cz }, () => {
    ks.forEach((k, i) => {
      const t0 = i * dt, q = clamp((p.t - t0) / .25); if (q <= 0) return; const [x, y, w, h] = boxes[i];
      c.save(); const off = (1 - E.outB(q)) * (i % 2 ? 120 : -120); c.translate(off, 0); c.globalAlpha = clamp(q * 2);
      c.fillStyle = '#111'; c.fillRect(x - 5, y - 5, w + 10, h + 10);
      drawCover(c, k, x, y, w, h, zoomRect(k, 1.05 + .12 * clamp((p.t - t0) / (p.d - t0)), ...(FOCUS[k] ? [(FOCUS[k][0] + FOCUS[k][2]) / 2, (FOCUS[k][1] + FOCUS[k][3]) / 2] : [.5, .45])));
      if (q < 1) { c.fillStyle = `rgba(255,255,255,${1 - q})`; c.fillRect(x, y, w, h); }
      c.restore();
    });
  });
};

// --- comic magazine COVER --- a: {num:'№1', title, k, sub}
SC.cover = (c, p) => {
  const a = p.a, t = p.t, pal = p.pal; clear(c, '#0c0c0f');
  rays(c, W / 2, H / 2, t, pal.acc, 20, 1500, .12);
  drift(c, t, { n: 50, seed: 21, col: pal.glow, size: 3, glow: true, alpha: .4 });
  const inn = E.outB(clamp(t / .5)), cw = 690, ch = 1000; const rotY = (1 - inn) * .9 + Math.sin(t * 1.2) * .03;
  c.save(); c.translate(W / 2, H / 2 + 20); c.rotate((-4 + 3 * p.u) * Math.PI / 180); c.scale(Math.cos(rotY) * (.86 + .06 * p.u), .86 + .06 * p.u);
  c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 60 * S; c.shadowOffsetX = 30 * S; c.shadowOffsetY = 30 * S;
  c.fillStyle = '#f1e6cc'; c.fillRect(-cw / 2, -ch / 2, cw, ch); c.shadowColor = 'transparent';
  // art window
  const ax = -cw / 2 + 26, ay = -ch / 2 + 190, aw = cw - 52, ah = ch - 330;
  c.save(); c.beginPath(); c.rect(ax, ay, aw, ah); c.clip();
  c.fillStyle = pal.evil; c.fillRect(ax, ay, aw, ah); rays(c, 0, ay + ah * .45, t * 2, '#ffffff', 18, 900, .12);
  c.save(); c.globalAlpha = .25; c.fillStyle = patt(c, DOTS); c.fillRect(ax, ay, aw, ah); c.restore();
  if (IMGCUT[a.k]) { const im = IMGCUT[a.k], h2 = ah * 1.08, w2 = h2 * im.width / im.height; c.drawImage(im, -w2 / 2, ay + ah - h2 + 40 - p.u * 30, w2, h2); }
  else drawCover(c, a.k, ax, ay, aw, ah, zoomRect(a.k, 1.1 + p.u * .1));
  c.restore(); c.strokeStyle = '#111'; c.lineWidth = 6; c.strokeRect(ax, ay, aw, ah);
  // masthead (own): «ЗҰЛЫМ НҰСҚАЛАР»
  c.fillStyle = pal.evil; c.fillRect(-cw / 2, -ch / 2, cw, 170);
  ctext(c, 'ЗҰЛЫМ', -cw / 2 + 30, -ch / 2 + 62, { size: 92, fam: F.title, w: 700, fill: '#fff', stroke: '#111', sw: 8, align: 'left' });
  ctext(c, 'НҰСҚАЛАР', -cw / 2 + 32, -ch / 2 + 135, { size: 54, fam: F.title, w: 600, fill: '#ffd23a', stroke: '#111', sw: 6, align: 'left' });
  // issue number box
  c.fillStyle = '#ffd23a'; c.fillRect(cw / 2 - 190, -ch / 2 + 22, 165, 128); c.strokeStyle = '#111'; c.lineWidth = 6; c.strokeRect(cw / 2 - 190, -ch / 2 + 22, 165, 128);
  ctext(c, a.num, cw / 2 - 108, -ch / 2 + 90, { size: 92, fam: F.title, w: 700, fill: '#111', shadow: false });
  // title band
  c.fillStyle = '#111'; c.fillRect(-cw / 2, ch / 2 - 140, cw, 140);
  ctext(c, a.title, 0, ch / 2 - 72, { size: 84, fam: F.title, w: 700, fill: '#fff', stroke: pal.evil, sw: 6, maxW: cw - 60 });
  // barcode
  c.fillStyle = '#fff'; c.fillRect(-cw / 2 + 30, ch / 2 - 270, 120, 90); c.fillStyle = '#111'; for (let i = 0; i < 24; i++) c.fillRect(-cw / 2 + 38 + i * 4.4, ch / 2 - 262, hash(i) < .5 ? 2 : 3.4, 66);
  c.restore();
  // speed lines at entry
  if (t < .5) speedLines(c, t, W / 2, H / 2, '#fff', .4 * (1 - t * 2));
};

// --- INTRO-CARD (freeze -> burst -> origin montage -> glitch -> card) ---
// a: {k (card art), ms:[montage keys], name, world, year, how, col}
SC.intro = (c, p) => {
  const a = p.a, t = p.t, d = p.d, pal = p.pal, col = a.col || pal.evil;
  const tm0 = .45, tm1 = Math.min(d - 1.6, tm0 + Math.max(1.1, a.ms.length * .17)), tc = tm1 + .25;
  if (t < tm0) { // freeze frame + burst: art with ink outline, white flash, shards + flying pages
    clear(c, '#000'); drawCover(c, a.k, 0, 0, W, H, zoomRect(a.k, 1.25, .5, .4));
    c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = '#000'; c.globalAlpha = .7; c.fillRect(0, 0, W, H); c.restore();
    c.save(); c.globalAlpha = .35; c.fillStyle = patt(c, DOTS); c.fillRect(0, 0, W, H); c.restore();
    const q = t / tm0; c.save(); c.fillStyle = '#fff'; c.globalAlpha = q < .15 ? 1 - q / .15 : 0; c.fillRect(0, 0, W, H); c.restore();
    if (q > .4) { clear(TMP2); TMP2.drawImage(c.canvas, 0, 0, W, H); clear(c, pal.bg); shards(c, TMP2, (q - .4) / .6 * .9, 4); }
    flyPages(c, a.ms, q, 1);
    return;
  }
  if (t < tm1) { // origin montage: fast panel switches with jerk zoom, colour hits, RGB split
    const n = a.ms.length, i = Math.min(n - 1, Math.floor((t - tm0) / (tm1 - tm0) * n)), lt = ((t - tm0) / (tm1 - tm0) * n) % 1, k = a.ms[i];
    clear(c, '#000'); const z = 1.15 + lt * .18 + (i % 3) * .1, fxy = FOCUS[k] ? [(FOCUS[k][0] + FOCUS[k][2]) / 2, (FOCUS[k][1] + FOCUS[k][3]) / 2] : [hash(i) * .4 + .3, .45];
    c.save(); c.translate((hash(i * 3) - .5) * 60 * (1 - lt), (hash(i * 5) - .5) * 40 * (1 - lt)); c.rotate((hash(i * 7) - .5) * .08);
    drawCover(c, k, -40, -30, W + 80, H + 60, zoomRect(k, z, ...fxy)); c.restore();
    // colour block flash per cut
    if (lt < .25) { c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = i % 2 ? col : '#ffd23a'; c.globalAlpha = (1 - lt / .25) * .55; c.fillRect(0, 0, W, H); c.restore(); }
    // offset print misregistration
    chroma(c, 10 * (1 - lt) + 3);
    // panel frame lines splitting the frame
    c.save(); c.strokeStyle = '#000'; c.lineWidth = 22; const sx = W * (.3 + hash(i * 11) * .4); c.beginPath(); c.moveTo(sx + 200, 0); c.lineTo(sx - 200, H); c.stroke(); c.strokeStyle = '#f3ead6'; c.lineWidth = 10; c.stroke(); c.restore();
    return;
  }
  // card
  const q = t - tm1;
  clear(c, pal.bg); c.fillStyle = rg(c, W * .3, H * .55, 0, 1100, [[0, rgba(col, .55)], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H);
  rays(c, W * .3, H * .5, t, col, 18, 1500, .1);
  c.save(); c.globalAlpha = .18; c.fillStyle = patt(c, DOTS); c.fillRect(0, 0, W, H); c.restore();
  // art: cutout big on the left, else framed panel
  const ain = E.outB(clamp(q / .4));
  c.save(); c.translate(-300 * (1 - ain), 0);
  if (IMGCUT[a.k]) { const im = IMGCUT[a.k], h2 = H * 1.05 * (1 + p.u * .04), w2 = h2 * im.width / im.height; c.shadowColor = rgba(col, .9); c.shadowBlur = 40 * S; c.drawImage(im, W * .27 - w2 / 2, H + 30 - h2, w2, h2); }
  else { c.save(); c.translate(W * .26, H / 2); c.rotate(-.04); c.fillStyle = '#f3ead6'; c.fillRect(-330, -440, 660, 880); drawCover(c, a.k, -310, -420, 620, 840, zoomRect(a.k, 1.05 + p.u * .05)); c.restore(); }
  c.restore();
  // card panel
  const px = W * .53, py = 150, pw = 800, ph = 780, cin = E.outC(clamp((q - .05) / .35));
  c.save(); c.translate((1 - cin) * 900, 0); c.rotate(.015);
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 40 * S; c.fillStyle = '#efe4cc'; c.fillRect(px, py, pw, ph); c.shadowColor = 'transparent';
  c.save(); c.globalAlpha = .1; c.fillStyle = patt(c, DOTS); c.fillRect(px, py, pw, ph); c.restore();
  c.strokeStyle = '#111'; c.lineWidth = 10; c.strokeRect(px, py, pw, ph);
  c.fillStyle = '#111'; c.fillRect(px, py, pw, 96); ctext(c, 'ДОСЬЕ  ' + (a.num || ''), px + 30, py + 50, { size: 58, fam: F.title, w: 700, fill: '#ffd23a', shadow: false, align: 'left' });
  const rows = [['ЕСІМІ', a.name], ['ӘЛЕМІ', a.world], ['АЛҒАШ ШЫҚҚАН ЖЫЛЫ', a.year]];
  rows.forEach(([lab, val], i) => {
    const rq = clamp((q - .35 - i * .22) / .18); if (rq <= 0) return; const y = py + 160 + i * 150;
    c.save(); c.globalAlpha = rq; c.translate((1 - E.outB(rq)) * 60, 0);
    ctext(c, lab, px + 40, y, { size: 34, fam: F.title, w: 500, fill: '#6a5a48', shadow: false, align: 'left' });
    ctext(c, val, px + 40, y + 58, { size: 64, fam: F.title, w: 700, fill: '#111', shadow: false, align: 'left', maxW: pw - 80 });
    c.restore();
  });
  const hq = clamp((q - 1.05) / .25);
  if (hq > 0) { ctext(c, 'ҚАЛАЙ ЗҰЛЫМ БОЛДЫ', px + 40, py + 610, { size: 34, fam: F.title, w: 500, fill: '#6a5a48', shadow: false, align: 'left' }); stamp(c, a.how, px + pw / 2 + 40, py + 690, hq, { size: 92, rot: -6, maxW: 600 }); }
  c.restore();
};
function flyPages(c, ks, q, dir) { // comic pages fly in from the edges
  ks.slice(0, 5).forEach((k, i) => {
    const e = E.outC(clamp(q * 1.3 - i * .08)); const sx = [-1, 1, -1, 1, 0][i], sy = [-1, -1, 1, 1, 1.3][i];
    const x = W / 2 + sx * lerp(1500, 520 + i * 40, e), y = H / 2 + sy * lerp(1100, 260, e);
    c.save(); c.translate(x, y); c.rotate((sx * .3 + (hash(i) - .5) * .4) * (1.4 - e)); c.fillStyle = '#f3ead6'; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30 * S; c.fillRect(-170, -240, 340, 480); c.shadowColor = 'transparent'; drawCover(c, k, -160, -230, 320, 460); c.restore();
  });
}

// --- SPLIT: hero (warm) | shadow (cold/red), crack, glass shatter --- a:{L,R,lt,rt,shatter, Lz, Rz}
SC.split = (c, p) => {
  const a = p.a, t = p.t, u = p.u, pal = p.pal;
  const draw = (k, side) => {
    c.save(); c.beginPath(); side < 0 ? c.rect(0, 0, W / 2, H) : c.rect(W / 2, 0, W / 2, H); c.clip();
    const x0 = side < 0 ? 0 : W / 2, mv = side * 30 * u;
    if (IMGCUT[k]) { c.fillStyle = side < 0 ? '#3a2412' : '#1a0608'; c.fillRect(x0, 0, W / 2, H); c.save(); c.globalAlpha = .6; drawCover(c, k, x0 - 60 + mv, 0, W / 2 + 120, H, zoomRect(k, 1.1), IMGBG[k]); c.restore();
      const im = IMGCUT[k], h2 = H * 1.02 * (1.02 + u * .05), w2 = h2 * im.width / im.height; c.shadowColor = side < 0 ? 'rgba(255,190,90,.6)' : 'rgba(255,40,40,.7)'; c.shadowBlur = 30 * S; c.drawImage(im, x0 + W / 4 - w2 / 2 + mv, H - h2 + 40, w2, h2); }
    else drawCover(c, k, x0 - 40 + mv, 0, W / 2 + 80, H, zoomRect(k, 1.1 + u * .08, ...(FOCUS[k] ? [(FOCUS[k][0] + FOCUS[k][2]) / 2, (FOCUS[k][1] + FOCUS[k][3]) / 2 + .1] : [.5, .4])));
    // grade
    c.globalCompositeOperation = 'soft-light'; c.fillStyle = side < 0 ? '#ffb54a' : '#ff1a2a'; c.globalAlpha = .6; c.fillRect(x0, 0, W / 2, H);
    c.globalCompositeOperation = side < 0 ? 'screen' : 'multiply'; c.globalAlpha = side < 0 ? .12 : .45; c.fillStyle = side < 0 ? '#ffcf7a' : '#4a0a12'; c.fillRect(x0, 0, W / 2, H);
    if (side > 0) { c.globalCompositeOperation = 'source-over'; c.globalAlpha = .3; c.fillStyle = patt(c, DOTS); c.fillRect(x0, 0, W / 2, H); }
    c.restore();
    if (a[side < 0 ? 'lt' : 'rt']) { const lq = E.outB(clamp((t - .3) / .3)); c.save(); c.globalAlpha = clamp((t - .3) / .2); ctext(c, a[side < 0 ? 'lt' : 'rt'], x0 + W / 4, H - 110 + (1 - lq) * 60, { size: 70, fam: F.title, w: 700, fill: side < 0 ? '#ffe2a8' : '#ff3a3a', stroke: '#111', sw: 7, maxW: W / 2 - 80 }); c.restore(); }
  };
  clear(TMP3); const C0 = c; draw(a.L, -1); draw(a.R, 1);
  // crack down the middle
  const cq = E.outC(clamp(t / .5)); const r = mulberry(5); c.save(); c.strokeStyle = '#fff'; c.shadowColor = '#fff'; c.shadowBlur = 18 * S; c.lineWidth = 7; c.beginPath(); let y = 0, x = W / 2; c.moveTo(x, 0);
  while (y < H * cq) { y += 40 + r() * 50; x = W / 2 + (r() - .5) * 60; c.lineTo(x, Math.min(y, H * cq)); } c.stroke(); c.restore();
  // shatter at the end
  if (a.shatter !== false && u > .72) { const sq = (u - .72) / .28; clear(TMP2); TMP2.drawImage(c.canvas, 0, 0, W, H); clear(c, '#000'); shards(c, TMP2, sq, 9, W / 2, H / 2); }
};

// --- EVIL METER: 0 -> val, hit, number red --- a:{val, k, name}
SC.meter = (c, p) => {
  const a = p.a, t = p.t, pal = p.pal, d = p.d; const fillEnd = Math.min(d * .62, 1.7);
  const v = Math.round(a.val * E.outC(clamp(t / fillEnd))), hit = t >= fillEnd, ht = t - fillEnd;
  clear(c, '#0d0b0c'); c.fillStyle = rg(c, W / 2, H * .6, 0, 1100, [[0, rgba(hit ? '#b3202a' : pal.acc, .35)], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H);
  if (IMGCUT[a.k]) { const sil = silhouette(a.k, hit ? '#2a0508' : '#16131a'); const h2 = H * .95, w2 = h2 * sil.width / sil.height; c.save(); c.globalAlpha = .9; c.drawImage(sil, W * .8 - w2 / 2, H - h2 + 60, w2, h2); c.restore(); }
  const sh = hit ? Math.max(0, 1 - ht / .5) * 22 : 0; c.save(); c.translate((hash(t * 93) - .5) * sh, (hash(t * 71) - .5) * sh);
  ctext(c, 'ЗҰЛЫМДЫҚ ШКАЛАСЫ', W / 2, 190, { size: 84, fam: F.title, w: 700, fill: '#efe4cc', stroke: '#111', sw: 8 });
  if (a.name) ctext(c, a.name, W / 2, 275, { size: 46, fam: F.title, w: 500, fill: pal.acc, shadow: true });
  // bar with segments
  const bx = 260, by = 560, bw = W - 520, bh = 120, seg = 20;
  c.fillStyle = '#1d1a1c'; c.fillRect(bx - 10, by - 10, bw + 20, bh + 20); c.strokeStyle = '#efe4cc'; c.lineWidth = 6; c.strokeRect(bx - 10, by - 10, bw + 20, bh + 20);
  for (let i = 0; i < seg; i++) { const f = (i + 1) / seg; const on = f * 100 <= v + .01; const cc = mix('#e8a948', '#d0101e', f); c.fillStyle = on ? cc : '#2b2629'; c.fillRect(bx + i * bw / seg + 4, by, bw / seg - 8, bh); if (on && i === Math.floor(v / 100 * seg) - 1) glowSpot(c, bx + (i + .5) * bw / seg, by + bh / 2, 120, cc, .5); }
  // ticks
  for (let i = 0; i <= 10; i++) { c.fillStyle = '#efe4cc'; c.fillRect(bx + i * bw / 10 - 2, by + bh + 18, 4, i % 5 ? 16 : 30); }
  // number
  const ns = hit ? 1 + Math.max(0, .35 - ht) * 1.4 : 1; c.save(); c.translate(W / 2, 830); c.scale(ns, ns);
  ctext(c, v + '%', 0, 0, { size: 230, fam: F.title, w: 700, fill: hit ? '#ff2a2a' : '#efe4cc', stroke: '#111', sw: 14 }); c.restore();
  c.restore();
  if (hit && ht < .25) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,60,40,${.6 * (1 - ht / .25)})`; c.fillRect(0, 0, W, H); c.restore(); }
  if (hit) burst(c, clamp(ht / .8), W / 2, 830, { n: 60, col: '#ff4a2a', speed: 900, size: 8, seed: 3, shard: true });
};

// --- PORTAL (multiverse jump between worlds) --- a:{c1, c2}
SC.portal = (c, p) => {
  const a = p.a, t = p.t, u = p.u, c1 = a.c1 || p.pal.acc, c2 = a.c2 || '#7f5cff';
  clear(c, '#050509'); drift(c, t * 3, { n: 120, seed: 8, col: '#ffffff', size: 1.6, vx: 0, vy: 0, alpha: .7 });
  const cx = W / 2, cy = H / 2, R = lerp(80, 1400, E.inC(u));
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 9; i++) { const col = mix(c1, c2, i / 8); c.strokeStyle = col; c.globalAlpha = .55; c.lineWidth = 26 - i * 2; c.beginPath();
    for (let k = 0; k < 260; k++) { const an = k * .09 + t * (4 + i * .3) + i * .7, rr2 = R * (k / 260) * (1 + .1 * Math.sin(k * .3 + t * 5)); k ? c.lineTo(cx + Math.cos(an) * rr2, cy + Math.sin(an) * rr2 * .92) : c.moveTo(cx, cy); } c.stroke(); }
  c.globalAlpha = 1; c.fillStyle = rg(c, cx, cy, 0, R * .45, [[0, 'rgba(255,255,255,.95)'], [.4, rgba(c2, .6)], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H);
  c.restore();
  // panels of the multiverse sucked in
  for (let i = 0; i < 10; i++) { const an = i / 10 * TAU + t * 2, d0 = 1200 * (1 - E.inQ(clamp(u * 1.3 - i * .03))); if (d0 < 30) continue; c.save(); c.translate(cx + Math.cos(an) * d0, cy + Math.sin(an) * d0 * .7); c.rotate(an * 2); c.globalAlpha = .7; c.fillStyle = mix(c1, c2, hash(i)); c.fillRect(-90, -120, 180, 240); c.strokeStyle = '#fff'; c.lineWidth = 5; c.strokeRect(-90, -120, 180, 240); c.restore(); }
  speedLines(c, t, cx, cy, '#ffffff', .25 * u);
};

// --- dossier file (reference style): paper file, photo + paperclip, typed fields, stamp ---
// a: {k, title, fields:[[label,value]], stamp, stampAt}
SC.dossier = (c, p) => {
  const a = p.a, t = p.t, u = E.sine(p.u);
  clear(c, '#2a2119'); c.save(); c.globalAlpha = .4; c.drawImage(PAPERTEX.canvas, 0, 0, W, H); c.restore();
  // desk lamp light
  c.fillStyle = rg(c, W * .45, H * .3, 0, 1300, [[0, 'rgba(255,214,150,.35)'], [1, 'rgba(0,0,0,.4)']]); c.fillRect(0, 0, W, H);
  const sin = E.outC(clamp(t / .45));
  cam(c, { z: 1 + u * .1, x: (1 - sin) * 0, y: (1 - sin) * 700, r: -2 + u * 1.5 }, () => {
    c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40 * S; c.shadowOffsetY = 18 * S;
    c.fillStyle = '#c9a66b'; rr(c, 240, 110, 1440, 880, 12); c.fill(); c.fillStyle = '#b8955c'; rr(c, 260, 70, 300, 80, 10); c.fill(); c.shadowColor = 'transparent';
    c.fillStyle = PAPER; c.fillRect(290, 150, 1340, 800);
    c.fillStyle = '#2a2018'; font(c, 38, F.mono, 400); c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(a.title || 'ҚҰПИЯ ІС', 340, 210);
    c.fillRect(340, 240, 760, 3);
    (a.fields || []).forEach(([l, v], i) => { const q = clamp((t - .3 - i * .18) / .2); if (q <= 0) return; c.globalAlpha = q; font(c, 30, F.mono, 400); c.fillStyle = '#5a4a38'; c.fillText(l, 340, 300 + i * 70); font(c, 40, F.mono, 400); c.fillStyle = '#1b1612'; const vs = v.slice(0, Math.ceil(v.length * clamp((t - .3 - i * .18) / .35))); c.fillText(vs, 600, 300 + i * 70); c.globalAlpha = 1; });
    for (let i = 0; i < 3; i++) { c.fillStyle = '#1b1612'; c.fillRect(340, 640 + i * 46, 600 - i * 120, 24); }
    // photo + paperclip
    c.save(); c.translate(1340, 470); c.rotate(.05); c.fillStyle = '#fbf7ee'; c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 20 * S; c.fillRect(-210, -270, 420, 520); c.shadowColor = 'transparent';
    drawCover(c, a.k, -190, -250, 380, 420, FOCUS[a.k] ? zoomRectOf(FOCUS[a.k], .75) : null);
    c.strokeStyle = '#9aa0a8'; c.lineWidth = 9; c.beginPath(); c.moveTo(-120, -310); c.lineTo(-120, -200); c.arc(-95, -200, 25, Math.PI, 0, true); c.lineTo(-70, -300); c.arc(-90, -300, 20, 0, Math.PI, true); c.lineTo(-110, -220); c.stroke();
    c.restore();
    if (a.stamp) stamp(c, a.stamp, 1300, 760, clamp((t - (a.stampAt ?? p.d * .55)) / .5), { size: 100, rot: -10, maxW: 560 });
    c.restore();
  });
};

// --- news bar (reference "BREAKING") --- drawn on top of any scene by fx track
function newsBar(c, txt, sub, u) {
  const e = E.outC(clamp(u * 4)); c.save(); c.translate(0, (1 - e) * 200);
  c.fillStyle = 'rgba(10,10,14,.88)'; c.fillRect(0, H - 210, W, 150); c.fillStyle = '#c0392b'; c.fillRect(120, H - 190, 300, 70);
  ctext(c, 'ШҰҒЫЛ', 270, H - 155, { size: 48, fam: F.title, w: 700, fill: '#fff', shadow: false });
  ctext(c, txt, 450, H - 155, { size: 52, fam: F.title, w: 700, fill: '#fff', shadow: false, align: 'left', maxW: W - 600 });
  font(c, 30, F.title, 500); c.fillStyle = '#cfc6b8'; c.textAlign = 'left'; c.fillText(sub, 450 - ((u * 400) % 400), H - 95);
  c.restore();
}
