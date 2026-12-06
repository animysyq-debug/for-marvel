// sc_a2.js — drawn cinematic scenes (A mode) for Iron Man, Thor, Scarlet Witch. Characters only via verified cutouts / real images.
'use strict';
// ---------- Iron Man ----------
function sparks(c, t, x, y, n = 60, col = '#ffd27a', seed = 1) { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const r = mulberry(seed * 97 + i), ph = (t * (1.5 + r()) + r()) % 1, an = -Math.PI / 2 + (r() - .5) * 2.4, sp = 300 + r() * 700, px = x + Math.cos(an) * sp * ph, py = y + Math.sin(an) * sp * ph + 900 * ph * ph; c.strokeStyle = rgba(col, 1 - ph); c.lineWidth = 3; c.beginPath(); c.moveTo(px, py); c.lineTo(px - Math.cos(an) * 24, py - Math.sin(an) * 24 + 20 * ph); c.stroke(); } c.restore(); }
SC.cave = (c, p) => { // the cave workshop: fire light, sacks, bench; a.weld sparks; a.k figure; a.burst wall explodes at time
  const a = p.a, t = p.t, u = p.u; const hz = stage(c, p, 'cave', { fx: W * .3 });
  cam(c, { z: lerp(1, 1.1, E.sine(u)), x: lerp(30, -30, u) }, () => {
    for (let i = 0; i < 5; i++) { c.fillStyle = '#1a0f08'; ell(c, 120 + i * 110, hz - 30 - (i % 2) * 40, 70, 50); c.fill(); }
    c.fillStyle = '#120a05'; c.fillRect(W * .55, hz - 140, 520, 26); c.fillRect(W * .57, hz - 114, 22, 114); c.fillRect(W * .55 + 480, hz - 114, 22, 114);
    glowSpot(c, W * .66, hz - 200, 620, '#ff9a40', .45 + .1 * Math.sin(t * 9));
    if (a.k) fig(c, a.k, W * (a.x ?? .5), H * 1.02, H * (a.h ?? .84), { t, rim: '#ffb060', aura: a.aura });
    else { const mx = W * .74, my = hz + 120, mh = 720; man(c, mx, my, mh, { col: '#0a0604', t, rim: '#ffb060', flip: 1 });
      const sw = a.weld ? -1.9 + 1.5 * Math.abs(Math.sin(t * 5.2)) : -1.2 + .1 * Math.sin(t * 2); c.save(); c.translate(mx - mh * .13, my - mh * .74); c.rotate(sw);
      c.fillStyle = '#0a0604'; c.fillRect(-9, 0, 18, mh * .38); c.fillRect(-36, mh * .36, 72, 40); c.strokeStyle = 'rgba(255,170,90,.7)'; c.lineWidth = 3; c.strokeRect(-36, mh * .36, 72, 40); c.restore(); }
    if (a.weld) { const wx = W * .66, wy = hz - 150; glowSpot(c, wx, wy, 260, '#cfe8ff', .6 + .4 * Math.sin(t * 40)); sparks(c, t, wx, wy, 70, '#ffe0a0', 3); }
  });
  if (a.burst != null && t > a.burst) { const b = clamp((t - a.burst) / 1); glowSpot(c, W / 2, H * .5, 1400 * b, '#ffb060', .9 * (1 - b * .6)); burst(c, b, W / 2, H * .55, { n: 140, col: '#8a6a4a', speed: 1500, grav: 700, shard: true, size: 16 }); smoke(c, t, '#3a2a1a', .5 * b, 6, 5); }
};
SC.chest = (c, p) => { // x-ray: ribcage, beating heart, shrapnel creeping in; a.reactor: arc reactor glow
  const a = p.a, t = p.t, u = p.u; clear(c, '#020814'); glowSpot(c, W / 2, H / 2, 900, '#1a4a8a', .4);
  const z = lerp(a.z0 ?? 1, a.z1 ?? 1.4, E.ioQ(u)); c.save(); c.translate(W / 2, H / 2); c.scale(z, z);
  c.strokeStyle = 'rgba(150,210,255,.55)'; c.lineWidth = 10; c.shadowColor = '#6ac0ff'; c.shadowBlur = 20 * S;
  c.beginPath(); c.moveTo(0, -420); c.lineTo(0, 300); c.stroke();
  for (let i = 0; i < 7; i++) { const y = -340 + i * 95; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 16, y); c.bezierCurveTo(sd * 260, y - 40, sd * 420, y + 60, sd * 380, y + 150); c.stroke(); } }
  c.shadowBlur = 0; const beat = 1 + .12 * Math.max(0, Math.sin(t * 7.5)) ** 8; c.save(); c.translate(-70, 40); c.scale(beat, beat);
  c.fillStyle = rg(c, 0, 0, 10, 140, [[0, '#ff6a6a'], [1, '#7a0a14']]); c.beginPath(); c.moveTo(0, 120); c.bezierCurveTo(-170, 10, -110, -130, 0, -60); c.bezierCurveTo(110, -130, 170, 10, 0, 120); c.fill(); c.restore();
  const q = E.ioQ(clamp(u * (a.speed ?? 1))); for (let i = 0; i < 9; i++) { const r = mulberry(i + 3), x = lerp(-380 + r() * 200, -90 + r() * 60, q), y = lerp(-260 + r() * 300, 20 + r() * 60, q); c.save(); c.translate(x, y); c.rotate(r() * 6 + t); c.fillStyle = '#d0d8e0'; c.shadowColor = '#ff3a3a'; c.shadowBlur = 16 * S; poly(c, [[-14, -6], [10, -12], [16, 4], [-4, 12]]); c.fill(); c.restore(); }
  if (a.reactor) { glowSpot(c, 0, -40, 220, '#9fe8ff', .9); c.strokeStyle = '#dff6ff'; c.lineWidth = 8; circ(c, 0, -40, 70); c.stroke(); }
  c.restore();
  if (a.warn) { const on = Math.floor(t * 4) % 2; ctext(c, 'ЖҮРЕККЕ ДЕЙІН: ' + Math.max(1, Math.round(lerp(9, 2, u))) + ' СМ', W / 2, H * .88, { size: 56, fam: F.mono, w: 700, fill: on ? '#ff3a3a' : '#ffd23a' }); }
};
SC.blueprint = (c, p) => { // Mark I blueprint: grid, figure traced in cyan, dimension lines appear
  const a = p.a, t = p.t, u = p.u; clear(c, '#06245a'); c.strokeStyle = 'rgba(160,210,255,.18)'; c.lineWidth = 1; for (let x = 0; x < W; x += 48) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 48) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  cam(c, { z: lerp(1, 1.08, u) }, () => {
    if (a.k) { c.save(); c.globalAlpha = .9; fig(c, a.k, W * .4, H * .94, H * .8, { t, tint: '#8fd0ff', tintA: .75, paper: 0, jitter: 0 }); c.restore(); }
    const q = clamp(u * 1.4); c.strokeStyle = '#dff1ff'; c.lineWidth = 3; c.setLineDash([14, 10]);
    [[W * .62, H * .14, W * .62, H * .94], [W * .2, H * .97, W * .6, H * .97], [W * .62, H * .3, W * .8, H * .3]].forEach((l, i) => { const k = clamp(q * 3 - i); if (k <= 0) return; c.beginPath(); c.moveTo(l[0], l[1]); c.lineTo(lerp(l[0], l[2], k), lerp(l[1], l[3], k)); c.stroke(); });
    c.setLineDash([]); ctext(c, a.label || 'MARK I', W * .78, H * .2, { size: 70, fam: F.mono, w: 700, fill: '#dff1ff', shadow: false }); ctext(c, '2.1 М · 40 КГ', W * .78, H * .38, { size: 40, fam: F.mono, w: 400, fill: '#9fd0ff', shadow: false });
  });
};
SC.press = (c, p) => { // press conference: podium, camera flashes, microphones; a.k image/poster of Tony; a.fig cutout
  const a = p.a, t = p.t, u = p.u; sky(c, ['#0a0c14', '#151a28', '#0a0c14']);
  cam(c, { z: lerp(1, 1.12, E.sine(u)) }, () => {
    if (a.k) { c.save(); drawBoxShadow(c, a.k, W * .3, H * .08, W * .4, H * .74, 1, .5, .3); c.restore(); }
    if (a.fig) fig(c, a.fig, W * .5, H * 1.02, H * .86, { t, rim: '#ffd27a' });
    c.fillStyle = '#05060a'; poly(c, [[W * .36, H], [W * .4, H * .72], [W * .6, H * .72], [W * .64, H]]); c.fill();
    for (let i = 0; i < 5; i++) { c.strokeStyle = '#05060a'; c.lineWidth = 10; c.beginPath(); c.moveTo(W * (.44 + i * .03), H * .72); c.lineTo(W * (.46 + i * .02), H * .6); c.stroke(); c.fillStyle = '#111'; ell(c, W * (.46 + i * .02), H * .58, 16, 26); c.fill(); }
    for (let i = 0; i < 9; i++) man(c, 100 + i * 220, H * 1.15, 520, { col: '#020205', t, flip: i > 4 });
  });
  for (let i = 0; i < 6; i++) { const r = mulberry(Math.floor(t * 6) * 7 + i); if (r() < .5) continue; const x = r() * W, y = H * (.55 + r() * .35); glowSpot(c, x, y, 260, '#ffffff', .9); starburst(c, x, y, 10, 90, 6, r() * 3, 'rgba(255,255,255,.8)'); }
};
SC.titan = (c, p) => { // Titan: broken orange planet, floating debris; a.k figure
  const a = p.a, t = p.t, u = p.u; sky(c, ['#2a0e06', '#7a3a1a', '#d08a4a']); glowSpot(c, W * .7, H * .3, 700, '#ffd0a0', .4);
  c.fillStyle = '#5a2a14'; circ(c, W * .72, H * .3, 240); c.fill(); c.fillStyle = '#2a0e06'; poly(c, [[W * .62, H * .1], [W * .75, H * .3], [W * .7, H * .52], [W * .9, H * .2]]); c.fill();
  for (let i = 0; i < 14; i++) { const r = mulberry(i + 9), x = (r() * W + t * 20 * (r() - .5)), y = H * (.1 + r() * .5) + Math.sin(t + i) * 12; c.fillStyle = '#3a1a0c'; c.save(); c.translate(x, y); c.rotate(t * .2 + i); poly(c, [[-40 * r() - 20, 0], [0, -30 * r() - 10], [50 * r() + 10, 6], [0, 30]]); c.fill(); c.restore(); }
  c.fillStyle = '#2a1006'; poly(c, [[0, H * .75], [W * .3, H * .7], [W * .6, H * .78], [W, H * .72], [W, H], [0, H]]); c.fill();
  if (a.k) fig(c, a.k, W * (a.x ?? .5), H * 1.04, H * (a.h ?? .86), { t, rim: '#ffb070', dark: a.dark });
  drift(c, t, { n: 70, seed: 5, col: '#ffc890', size: 2, vy: -15, vx: 20, alpha: .4 });
};
SC.dust = (c, p) => { // people turn to dust, right to left; a.army: many soldiers; a.k figure dissolves (Thanos)
  const a = p.a, t = p.t, u = p.u; stage(c, p, a.set || 'battle'); const n = a.army ? 16 : 7;
  for (let i = 0; i < n; i++) { const x = W * (i + .5) / n, h = a.army ? 300 + (i % 3) * 60 : 560, gone = clamp((u * 1.6 - (1 - i / n)) * 2); const yy = H * (a.army ? .9 + (i % 2) * .05 : 1.02);
    if (gone < 1) { c.save(); c.globalAlpha = 1 - gone; man(c, x, yy, h, { col: '#0a0806', t, flip: i % 2, rim: '#ffb070' }); c.restore(); }
    if (gone > 0) for (let k = 0; k < 40; k++) { const r = mulberry(i * 50 + k), g = clamp(gone * 1.2 - r() * .2); c.fillStyle = `rgba(60,40,30,${(1 - g) * .8})`; circ(c, x + (r() - .5) * h * .3 + g * 400 * (.5 + r()), yy - r() * h - g * 120 * r(), 3 + r() * 4); c.fill(); } }
  if (a.k) { const g = clamp(u * 1.3 - .2); c.save(); c.globalAlpha = 1 - g; fig(c, a.k, W * .5, H * 1.04, H * .9, { t, dark: .2 }); c.restore();
    for (let k = 0; k < 160; k++) { const r = mulberry(900 + k), gg = clamp(g * 1.3 - r() * .3); if (gg <= 0) continue; c.fillStyle = `rgba(120,80,60,${(1 - gg) * .8})`; circ(c, W * (.4 + r() * .2) + gg * 600 * r(), H * (.1 + r() * .9) - gg * 100, 3 + r() * 5); c.fill(); } }
};
SC.futures = (c, p) => { // 14 000 605 futures: grid of tiny panels, one turns green and zooms
  const a = p.a, t = p.t, u = p.u, ks = a.ks || ['i_14', 'i_15', 'i_16', 'i_17', 'i_18', 'i_20', 'i_21', 'i_09']; clear(c, '#05060a');
  const cols = Math.round(lerp(6, 24, E.inQ(clamp(u * 1.5)))), rows = Math.round(cols * 9 / 16) || 1, cw = W / cols, ch = H / rows, win = a.win != null && t > a.win;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const k = ks[(i * 7 + j * 3) % ks.length], im = IMG[k]; if (!im) continue; c.save(); c.globalAlpha = win ? .25 : .85; c.filter = 'grayscale(.8) brightness(.7)'; c.drawImage(im, i * cw + 2, j * ch + 2, cw - 4, ch - 4); c.restore(); }
  const wi = Math.floor(cols * .62), wj = Math.floor(rows * .4); c.strokeStyle = win ? '#3aff6a' : 'rgba(255,255,255,.15)'; c.lineWidth = win ? 6 : 1; c.shadowColor = '#3aff6a'; c.shadowBlur = win ? 30 * S : 0; c.strokeRect(wi * cw, wj * ch, cw, ch); c.shadowBlur = 0;
  if (win) { glowSpot(c, wi * cw + cw / 2, wj * ch + ch / 2, 400, '#3aff6a', .6); }
  const n = Math.floor(lerp(1, 14000605, E.inQ(clamp(u * 1.2)))); ctext(c, n.toLocaleString('ru-RU'), W / 2, H * .86, { size: 120, fam: F.mono, w: 700, fill: '#3aff6a', stroke: '#000', sw: 10 });
};
SC.finger = (c, p) => { // a raised hand silhouette, one finger up, rim light (self-drawn silhouette)
  const t = p.t, u = p.u; clear(c, '#05040a'); glowSpot(c, W / 2, H * .45, 700, '#3aff6a', .18); const k = E.outC(clamp(u * 1.6));
  c.save(); c.translate(W / 2, H * 1.05); c.scale(1.6, 1.6); c.shadowColor = '#3aff6a'; c.shadowBlur = 30 * S; c.fillStyle = '#020203';
  rr(c, -120, -380, 240, 420, 80); c.fill(); rr(c, -60, -560 - k * 120, 70, 300 + k * 120, 35); c.fill(); // palm + index
  for (let i = 0; i < 3; i++) { rr(c, 20 + i * 36, -430, 60, 140, 30); c.fill(); } rr(c, -190, -300, 100, 70, 35); c.fill(); c.restore();
  ctext(c, '1', W * .78, H * .4, { size: 320 * k, fam: F.body, w: 900, fill: '#3aff6a', stroke: '#000', sw: 14 });
};
const STONES = ['#ffd23a', '#ff3a3a', '#3a8aff', '#3aff6a', '#ff8a2a', '#b04aff'];
SC.gauntlet = (c, p) => { // the Infinity Gauntlet (real PNG); stones light one by one (a.light), nano gold streams (a.nano), stones fly out (a.out)
  const a = p.a, t = p.t, u = p.u; stage(c, p, 'space', { neb: '#b04aff' }); const gx = W * .5, gy = H * .56;
  cam(c, { z: lerp(1, 1.12, E.sine(u)), cy: gy }, () => {
    const out = a.out ? E.ioC(clamp(u * 1.3)) : 0;
    if (a.nano) { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 220; i++) { const r = mulberry(i), an = r() * TAU + t * (1 + r()), rr2 = 220 + r() * 300 * (1 - out * .5), x = gx + Math.cos(an) * rr2, y = gy + Math.sin(an) * rr2 * .6; c.fillStyle = `rgba(255,${190 + r() * 60 | 0},80,.8)`; circ(c, x, y, 2 + r() * 3); c.fill(); } c.restore(); }
    fig(c, 'i_gauntlet', gx, gy + H * .36, H * .72, { t, rim: '#ffd27a', paper: 0, aura: a.light != null ? '#ffb0ff' : null });
    STONES.forEach((col, i) => { const on = a.light == null ? 1 : clamp((t - a.light - i * .18) / .15); if (on <= 0) return; const sx = gx + (i - 2.5) * 46 + out * (W * .4 + i * 40), sy = gy - 120 + (i === 5 ? 120 : 0) - out * (120 - i * 30); glowSpot(c, sx, sy, 80 + 30 * on, col, on); c.fillStyle = col; circ(c, sx, sy, 15); c.fill(); });
  });
};
SC.reactor = (c, p) => { // arc reactor glow dims to dark (a.off: time it goes out); heartbeat slows
  const a = p.a, t = p.t, u = p.u; clear(c, '#040608'); const off = a.off != null ? clamp((t - a.off) / 1.2) : 0, fl = off > 0 && off < .5 ? (Math.floor(t * 20) % 2 ? .4 : 1) : 1, I = (1 - off) * fl;
  cam(c, { z: lerp(1, 1.2, E.sine(u)) }, () => { c.fillStyle = '#2a0a0a'; circ(c, W / 2, H / 2, 360); c.fill(); c.strokeStyle = '#7a1a1a'; c.lineWidth = 30; circ(c, W / 2, H / 2, 330); c.stroke();
    glowSpot(c, W / 2, H / 2, 700, '#7fe0ff', .7 * I); c.strokeStyle = rgba('#dff6ff', .3 + .7 * I); c.lineWidth = 16; circ(c, W / 2, H / 2, 160); c.stroke(); for (let i = 0; i < 10; i++) { const an = i / 10 * TAU; c.save(); c.translate(W / 2, H / 2); c.rotate(an); c.fillStyle = rgba('#bfefff', .2 + .8 * I); c.fillRect(170, -14, 110, 28); c.restore(); }
    c.fillStyle = rgba('#ffffff', .9 * I); circ(c, W / 2, H / 2, 70); c.fill(); });
};
SC.hud = (c, p) => { // real image under an Iron Man HUD (circles, scan line, readouts); a.alert red warnings
  const a = p.a, t = p.t, u = p.u; SC.img(c, p); const col = a.alert ? '#ff3a3a' : '#ffd27a';
  c.save(); c.strokeStyle = rgba(col, .8); c.lineWidth = 3; c.shadowColor = col; c.shadowBlur = 12 * S;
  for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(W / 2, H / 2, 300 + i * 70, t * (i % 2 ? -1 : 1) + i, t * (i % 2 ? -1 : 1) + i + 4.2); c.stroke(); }
  const sy = (t * 400) % H; c.fillStyle = rgba(col, .12); c.fillRect(0, sy, W, 40);
  ctext(c, a.alert ? 'ҚАУІП · ҚУАТ 400%' : 'ЖҮЙЕ ҚОСЫЛДЫ', 220, H * .2, { size: 34, fam: F.mono, w: 700, fill: col, align: 'left', shadow: false });
  ctext(c, (a.alert ? 'ЖҮРЕК: ' + Math.round(lerp(120, 190, u)) : 'ARC: 100%'), W - 220, H * .8, { size: 34, fam: F.mono, w: 700, fill: col, align: 'right', shadow: false }); c.restore();
  if (a.alert && Math.floor(t * 5) % 2) { c.save(); c.fillStyle = 'rgba(255,0,0,.12)'; c.fillRect(0, 0, W, H); c.restore(); }
};
// ---------- Thor ----------
function bolt(c, x0, y0, x1, y1, seed, w = 6, col = '#cfe6ff') { const r = mulberry(seed); c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = col; c.shadowColor = col; c.shadowBlur = 30 * S; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); const n = 12; for (let i = 1; i <= n; i++) { const k = i / n; c.lineTo(lerp(x0, x1, k) + (r() - .5) * 120 * (1 - k * .5), lerp(y0, y1, k)); } c.stroke(); c.restore(); }
SC.storm = (c, p) => { // lightning storm; a.k figure with blue aura; a.set backdrop
  const a = p.a, t = p.t, u = p.u; stage(c, p, a.set || 'night'); const fl = Math.floor(t * 7);
  if (hash(fl * 3.1) > .45) { c.save(); c.fillStyle = 'rgba(200,220,255,.18)'; c.fillRect(0, 0, W, H); c.restore(); bolt(c, W * hash(fl), -50, W * (.3 + hash(fl + 1) * .4), H * .75, fl, 8); }
  if (a.k) fig(c, a.k, W * (a.x ?? .5), H * (a.y ?? 1.03), H * (a.h ?? .86), { t, rim: '#bfe0ff', aura: '#6ab0ff' });
  if (a.k && hash(fl * 1.7) > .6) bolt(c, W * (a.x ?? .5) + 40, -40, W * (a.x ?? .5) + 40, H * .2, fl + 5, 10);
  drift(c, t, { n: 50, seed: 4, col: '#bfe0ff', size: 2, glow: true, vy: -20, alpha: .35 });
};
SC.forge = (c, p) => { // Nidavellir: neutron star core inside rotating rings; a.k (Stormbreaker PNG) forms; a.fig Thor holds it open
  const a = p.a, t = p.t, u = p.u; clear(c, '#02030a'); stars(c, t, 3, 240, .8); const cx = W * .5, cy = H * .45;
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, cx, cy, 0, 520, [[0, '#ffffff'], [.12, '#fff2c0'], [.4, 'rgba(255,170,60,.5)'], [1, 'rgba(255,120,40,0)']]); circ(c, cx, cy, 520); c.fill(); c.restore();
  for (let i = 0; i < 3; i++) { c.save(); c.translate(cx, cy); c.rotate(t * (.3 + i * .2) * (i % 2 ? -1 : 1)); c.scale(1, .35 + i * .1); c.strokeStyle = '#3a3a46'; c.lineWidth = 40 - i * 8; circ(c, 0, 0, 420 + i * 120); c.stroke(); c.strokeStyle = 'rgba(255,200,120,.5)'; c.lineWidth = 4; circ(c, 0, 0, 420 + i * 120); c.stroke(); c.restore(); }
  if (a.fig) fig(c, a.fig, W * .5, H * 1.06, H * .7, { t, dark: .5, rim: '#ffd27a' });
  if (a.k) { c.save(); c.globalAlpha = clamp(u * 1.5); fig(c, a.k, W * .5, H * .86, H * .62 * lerp(.7, 1, E.outC(u)), { t, rim: '#ffe0a0', aura: '#ffb03a', paper: 0 }); c.restore(); }
  sparks(c, t, cx, cy + 80, 50, '#ffe0a0', 8);
};
SC.bifrost = (c, p) => { // rainbow bridge beam hits the ground; a.k figure lands
  const a = p.a, t = p.t, u = p.u; const hz = stage(c, p, a.set || 'battle'); const bx = W * (a.x ?? .5), q = clamp(t / .35);
  c.save(); c.globalCompositeOperation = 'lighter'; const cols = ['#ff3a3a', '#ffb03a', '#ffe03a', '#3aff6a', '#3ab0ff', '#b04aff']; cols.forEach((col, i) => { c.fillStyle = rgba(col, .35 * (1 - clamp((t - 1) / 1))); c.fillRect(bx - 90 + i * 30 + Math.sin(t * 9 + i) * 8, 0, 34, hz * q); }); glowSpot(c, bx, hz, 500, '#ffffff', .8 * (1 - clamp((t - .8) / .8))); c.restore();
  if (a.k && t > .25) fig(c, a.k, bx, H * 1.03, H * (a.h ?? .86), { t, rim: '#cfe6ff', aura: '#6ab0ff' });
  burst(c, clamp((t - .3) / .9), bx, hz, { n: 80, col: '#c0a080', speed: 900, grav: 600, shard: true, size: 10 });
};
SC.shatter2 = (c, p) => { // a held object (PNG) cracks and bursts into pieces at a.at; a.k image key (p_hammer)
  const a = p.a, t = p.t, u = p.u; stage(c, p, a.set || 'space', { neb: '#3a6aff' }); const at = a.at ?? .6;
  if (t < at) { c.save(); c.translate(W / 2, H / 2); c.rotate(-.3 + Math.sin(t * 30) * .01 * (t / at)); c.translate(-W / 2, -H / 2); figFit(c, a.k, W * .25, H * .15, W * .5, H * .7, { t, rim: '#cfe6ff', paper: 0 }); c.restore();
    c.save(); c.strokeStyle = '#ffffff'; c.shadowColor = '#9fd0ff'; c.shadowBlur = 20 * S; c.lineWidth = 4; const q = clamp(t / at); for (let k = 0; k < 5; k++) { const r = mulberry(k + 1); c.beginPath(); let x = W / 2 - 160, y = H * .35; c.moveTo(x, y); for (let s = 0; s < 6 * q; s++) { x += (r() - .2) * 60; y += (r() - .5) * 60; c.lineTo(x, y); } c.stroke(); } c.restore(); }
  else { const b = clamp((t - at) / 1.2); clear(TMP2, 'rgba(0,0,0,0)'); TMP2.save(); TMP2.translate(W / 2, H / 2); TMP2.rotate(-.3); TMP2.translate(-W / 2, -H / 2); figFit(TMP2, a.k, W * .25, H * .15, W * .5, H * .7, { t, paper: 0 }); TMP2.restore(); shards(c, TMP2, b, 9, W / 2 - 100, H * .4); glowSpot(c, W / 2 - 100, H * .4, 600 * (1 - b), '#cfe6ff', .9); }
};
SC.life = (c, p) => { // dead planet surface: green life spreads from the figure (a.k), grass + trees grow
  const a = p.a, t = p.t, u = p.u; const hz = stage(c, p, 'deadearth'); const g = E.outC(clamp((t - (a.at ?? .2)) / (a.dur ?? 2.5))), R = g * W * .9;
  c.save(); c.beginPath(); ell(c, W * .5, hz + 60, R, R * .3); c.clip(); c.fillStyle = lg(c, 0, hz - 40, 0, H, [[0, '#3a8a2a'], [1, '#12300c']]); c.fillRect(0, hz - 60, W, H); c.restore();
  for (let i = 0; i < 22; i++) { const r = mulberry(i + 40), x = W * r(), d = Math.abs(x - W * .5) / (W * .9); const gg = clamp((g - d) * 4); if (gg <= 0) continue; const h = (80 + r() * 160) * gg, y = hz + 10 + r() * 60; c.fillStyle = '#1a3a12'; c.fillRect(x - 6, y - h, 12, h); c.fillStyle = mix('#2a7a2a', '#6ad04a', r()); circ(c, x, y - h, 50 * gg + r() * 30 * gg); c.fill(); }
  if (a.k) fig(c, a.k, W * .5, H * 1.03, H * (a.h ?? .84), { t, rim: '#ffe0a0', aura: a.aura });
  drift(c, t, { n: 60, seed: 12, col: '#bfff9a', size: 2, glow: true, vy: -20, alpha: .4 * g });
};
// ---------- Scarlet Witch ----------
SC.tv = (c, p) => { // retro TV set: 4:3 black & white picture of a.k (real image), scanlines, rolling bar; a.color restores colour
  const a = p.a, t = p.t, u = p.u; clear(c, '#1a1210'); glowSpot(c, W / 2, H / 2, 900, '#ffcf9a', .15);
  cam(c, { z: lerp(a.z0 ?? 1, a.z1 ?? 1.08, E.sine(u)) }, () => {
    c.fillStyle = '#3a2416'; rr(c, W * .2, H * .08, W * .6, H * .84, 40); c.fill(); c.fillStyle = '#5a3a22'; rr(c, W * .21, H * .1, W * .58, H * .8, 34); c.fill();
    const sx = W * .25, sy = H * .14, sw = W * .4, sh = sw * .75; c.save(); c.beginPath(); rr(c, sx, sy, sw, sh, 40); c.clip(); c.fillStyle = '#000'; c.fillRect(sx, sy, sw, sh);
    c.filter = a.color ? `grayscale(${1 - clamp(u * 1.5)})` : 'grayscale(1) contrast(1.2)'; drawImgBox(c, a.k, sx, sy, sw, sh, 1.02, .5, .4, { cover: true }); c.filter = 'none';
    c.fillStyle = 'rgba(0,0,0,.25)'; for (let y = sy; y < sy + sh; y += 6) c.fillRect(sx, y, sw, 2); const by = sy + ((t * 120) % (sh + 80)) - 40; c.fillStyle = 'rgba(255,255,255,.06)'; c.fillRect(sx, by, sw, 50);
    c.fillStyle = rg(c, sx + sw / 2, sy + sh / 2, sw * .3, sw * .75, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.6)']]); c.fillRect(sx, sy, sw, sh); c.restore();
    for (let i = 0; i < 2; i++) { c.fillStyle = '#2a1a10'; circ(c, W * .72, H * (.3 + i * .2), 36); c.fill(); c.fillStyle = '#8a6a4a'; c.fillRect(W * .72 - 4, H * (.3 + i * .2) - 30, 8, 30); }
  });
};
SC.chaos = (c, p) => { // scarlet chaos magic swirling around a.k; a.set backdrop; a.burst at time
  const a = p.a, t = p.t, u = p.u; stage(c, p, a.set || 'red', { mx: W * .5, my: H * .4, mr: 280 }); const cx = W * (a.x ?? .5), cy = H * .5;
  c.save(); c.globalCompositeOperation = 'lighter'; for (let s = 0; s < 5; s++) { c.strokeStyle = rgba(s % 2 ? '#ff2a4a' : '#ff7a9a', .5); c.lineWidth = 8 - s; c.shadowColor = '#ff2a4a'; c.shadowBlur = 30 * S; c.beginPath(); for (let k = 0; k < 120; k++) { const an = k * .12 + t * (2 + s * .3) + s, rr2 = (120 + k * 4) * (1 + .2 * Math.sin(t * 3 + s)); const x = cx + Math.cos(an) * rr2, y = cy + Math.sin(an) * rr2 * .6; k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.restore();
  if (a.k) fig(c, a.k, cx, H * 1.03, H * (a.h ?? .86), { t, rim: '#ff5a7a', aura: '#ff1a3a' });
  if (a.burst != null && t > a.burst) { const b = clamp((t - a.burst) / .8); glowSpot(c, cx, cy, 1600 * b, '#ff3a5a', .8 * (1 - b * .5)); burst(c, b, cx, cy, { n: 120, col: '#ff3a5a', speed: 1500 }); }
  drift(c, t, { n: 70, seed: 6, col: '#ff4a6a', size: 3, glow: true, vy: -40, alpha: .5 });
};
SC.counter = (c, p) => { // big counter: a.from -> a.to (mutants), a.lab label; red glow
  const a = p.a, t = p.t, u = p.u; stage(c, p, 'red', { mx: W * .5, my: H * .45, mr: 330 }); const q = E.ioQ(clamp((t - (a.at ?? .3)) / (a.dur ?? 1.6)));
  const n = Math.round(lerp(a.from, a.to, q)); const sh = q > 0 && q < 1 ? (hash(t * 50) - .5) * 10 : 0;
  ctext(c, n.toLocaleString('ru-RU'), W / 2 + sh, H * .5, { size: 230, fam: F.mono, w: 700, fill: q >= 1 ? '#ff2a2a' : '#ffffff', stroke: '#000', sw: 16 });
  ctext(c, a.lab || '', W / 2, H * .72, { size: 70, fam: F.body, w: 900, fill: '#ffd23a', stroke: '#000', sw: 10 });
};
SC.dome = (c, p) => { // red hex-dome over a small town at night (Westview)
  const a = p.a, t = p.t, u = p.u; sky(c, ['#0a0612', '#1a1030', '#2a1a3a']); stars(c, t, 7, 140, .6);
  cam(c, { z: lerp(1, 1.1, E.sine(u)), cy: H * .7 }, () => { for (let i = 0; i < 14; i++) { const x = 120 + i * 130, h = 70 + (i % 3) * 30; c.fillStyle = '#120a16'; c.fillRect(x, H * .82 - h, 100, h); poly(c, [[x - 10, H * .82 - h], [x + 50, H * .82 - h - 50], [x + 110, H * .82 - h]]); c.fill(); c.fillStyle = '#ffcf7a'; c.fillRect(x + 36, H * .82 - h + 20, 24, 20); }
    c.fillStyle = '#08040a'; c.fillRect(0, H * .82, W, H * .18);
    const R = W * .55 * E.outC(clamp(u * 1.5 + .2)); c.save(); c.beginPath(); c.arc(W / 2, H * .85, R, Math.PI, 0); c.closePath(); c.clip(); c.fillStyle = 'rgba(255,40,80,.12)'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(255,80,120,.45)'; c.lineWidth = 2; for (let y = 0; y < H; y += 40) for (let x = -(y / 40 % 2) * 35; x < W; x += 70) { c.beginPath(); for (let k = 0; k < 6; k++) { const an = k / 6 * TAU; k ? c.lineTo(x + Math.cos(an) * 22, y + Math.sin(an) * 22) : c.moveTo(x + 22, y); } c.closePath(); c.stroke(); } c.restore();
    c.strokeStyle = '#ff4a7a'; c.lineWidth = 6; c.shadowColor = '#ff2a5a'; c.shadowBlur = 30 * S; c.beginPath(); c.arc(W / 2, H * .85, R, Math.PI, 0); c.stroke(); });
};
SC.multi = (c, p) => { // multiverse: several portals with real images, camera drifts through; a.ks
  const a = p.a, t = p.t, u = p.u, ks = a.ks; clear(c, '#05020a'); stars(c, t, 13, 220, .8);
  ks.forEach((k, i) => { const r = mulberry(i + 3), x = W * (.15 + (i % 3) * .35) + Math.sin(t * .5 + i) * 30, y = H * (.3 + Math.floor(i / 3) * .42), z = lerp(.7, 1.3, E.inQ(clamp(u * 1.2 - r() * .2))), R = 190 * z;
    c.save(); c.beginPath(); circ(c, x, y, R); c.clip(); drawImgBox(c, k, x - R, y - R, 2 * R, 2 * R, 1.05, .5, .35, { cover: true }); c.restore();
    c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = '#ff3a6a'; c.lineWidth = 10; c.shadowColor = '#ff2a5a'; c.shadowBlur = 40 * S; c.beginPath(); c.arc(x, y, R, t * 2 + i, t * 2 + i + 5.2); c.stroke(); c.restore(); });
  speedLines(c, p.T, W / 2, H / 2, '#ff8aa0', .2);
};
TR.bolt = (c, A, B, p) => { // Thor: a forked lightning bolt splits the frame, white flash, B behind it
  blit(c, p < .45 ? A : B); const fl = Math.floor(p * 10); const k = 1 - Math.abs(p - .45) / .55;
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(200,225,255,${clamp(k) * .7})`; c.fillRect(0, 0, W, H); c.restore();
  if (k > .2) { bolt(c, W * (.35 + hash(fl) * .3), -40, W * (.4 + hash(fl + 2) * .2), H + 40, fl + 11, 14); bolt(c, W * .5, H * .3, W * (.1 + hash(fl + 4) * .2), H * .8, fl + 3, 6); }
};
SC.drop = (c, p) => { // macro: a drop of blood falls in slow motion onto dry cracked soil, soaks in; faint green glow after
  const a = p.a, t = p.t, u = p.u; sky(c, ['#0a0504', '#24100a', '#3a1a0e']); const gy = H * .72;
  c.fillStyle = lg(c, 0, gy, 0, H, [[0, '#4a2414'], [1, '#1a0a06']]); c.fillRect(0, gy, W, H - gy);
  c.strokeStyle = '#1a0a06'; c.lineWidth = 4; for (let i = 0; i < 18; i++) { const r = mulberry(i + 70); let x = W * r(), y = gy + r() * (H - gy); c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - .5) * 220; y += (r() - .3) * 60; c.lineTo(x, y); } c.stroke(); }
  glowSpot(c, W * .5, gy - 60, 700, '#ff7a3a', .25); const T = a.T ?? 1.6, fall = clamp(t / T), dy = lerp(H * .2, gy - 60, fall ** 1.6), cx = W * .5;
  if (fall < 1) { c.save(); c.translate(cx, dy); c.scale(2.6, 2.6); c.translate(-cx, -dy); c.shadowColor = '#ff2a2a'; c.shadowBlur = 30 * S; c.fillStyle = rg(c, cx - 8, dy - 10, 2, 40, [[0, '#ff5a5a'], [1, '#7a0a10']]); c.beginPath(); c.moveTo(cx, dy - 60); c.bezierCurveTo(cx + 30, dy - 10, cx + 34, dy + 30, cx, dy + 34); c.bezierCurveTo(cx - 34, dy + 30, cx - 30, dy - 10, cx, dy - 60); c.fill(); c.restore(); }
  else { const s = clamp((t - T) / 1.2); c.fillStyle = `rgba(120,10,16,${.9 - s * .5})`; ell(c, cx, gy + 10, 90 + s * 260, 22 + s * 50); c.fill();
    burst(c, clamp((t - T) / .6), cx, gy, { n: 40, col: '#c01820', speed: 700, grav: 900, size: 12 });
    if (a.green) glowSpot(c, cx, gy + 10, 300 * s, '#7aff5a', .4 * s); }
  drift(c, t, { n: 40, seed: 21, col: '#ffb080', size: 2, vy: -8, alpha: .3 });
};
SC.council = (c, p) => { // heroes (self-drawn silhouettes) around a round table under one hanging lamp; a.eye: red glint in the dark at time
  const a = p.a, t = p.t, u = p.u; clear(c, '#06060a'); const cx = W * .5, ty = H * .7;
  cam(c, { z: lerp(1, 1.08, E.sine(u)), x: lerp(-40, 40, u) }, () => {
    c.strokeStyle = '#333'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx, 0); c.lineTo(cx, H * .3); c.stroke();
    const sw = Math.sin(t * 1.1) * 12; c.fillStyle = '#20202a'; poly(c, [[cx - 90 + sw, H * .3], [cx + 90 + sw, H * .3], [cx + 40 + sw, H * .24], [cx - 40 + sw, H * .24]]); c.fill();
    c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = lg(c, 0, H * .3, 0, H, [[0, 'rgba(255,220,160,.35)'], [1, 'rgba(255,220,160,0)']]); poly(c, [[cx - 90 + sw, H * .3], [cx + 90 + sw, H * .3], [cx + 700, H], [cx - 700, H]]); c.fill(); c.restore();
    for (let i = 0; i < 7; i++) { const an = Math.PI * (1.08 + i * .14), x = cx + Math.cos(an) * 640, y = ty + Math.sin(an) * 120 + 10; man(c, x, y + 230, 400 + (i % 3) * 20, { col: '#050508', t: t + i, rim: '#ffd8a0', flip: x > cx }); }
    c.fillStyle = '#1a140e'; ell(c, cx, ty, 560, 110); c.fill(); c.strokeStyle = 'rgba(255,210,150,.5)'; c.lineWidth = 4; ell(c, cx, ty, 560, 110); c.stroke();
    for (let i = 0; i < 4; i++) { const x = cx - 300 + i * 200; man(c, x, H + 260, 520, { col: '#020204', t: t + i * 2, rim: '#ffb070', flip: i > 1 }); }
  });
  if (a.eye != null && t > a.eye) { const q = clamp((t - a.eye) / .3); for (const dx of [-26, 26]) glowSpot(c, W * .9 + dx, H * .28, 40 + 40 * q, '#ff1a2a', q); }
};
SC.reality = (c, p) => { // red magic rewrites reality: house / tree / moon pop in and out of existence; a.mode 'erase'|'create'
  const a = p.a, t = p.t, u = p.u; stage(c, p, 'night'); const gy = H * .8; c.fillStyle = '#0a0810'; c.fillRect(0, gy, W, H - gy);
  const objs = [[W * .25, 'house'], [W * .52, 'tree'], [W * .78, 'moon']];
  objs.forEach(([x, kind], i) => { const ti = .3 + i * .55, q = clamp((t - ti) / .35), vis = a.mode === 'create' ? q : 1 - q;
    if (q > 0 && q < 1) { glowSpot(c, x, kind === 'moon' ? H * .3 : gy - 150, 300, '#ff2a4a', .8 * Math.sin(q * Math.PI)); sparks(c, t, x, kind === 'moon' ? H * .3 : gy - 150, 50, '#ff5a7a', i + 30); }
    if (vis <= 0) { c.save(); c.setLineDash([12, 12]); c.strokeStyle = 'rgba(255,60,90,.45)'; c.lineWidth = 3; c.strokeRect(x - 130, kind === 'moon' ? H * .3 - 90 : gy - 300, 260, kind === 'moon' ? 180 : 300); c.restore(); return; }
    c.save(); c.globalAlpha = vis; c.translate(x, kind === 'moon' ? H * .3 : gy); c.scale(vis * .3 + .7, vis * .3 + .7);
    if (kind === 'house') { c.fillStyle = '#2a1a22'; c.fillRect(-120, -200, 240, 200); c.fillStyle = '#3a1a26'; poly(c, [[-150, -200], [0, -310], [150, -200]]); c.fill(); c.fillStyle = '#ffcf7a'; c.fillRect(-70, -150, 50, 50); c.fillRect(20, -150, 50, 50); }
    else if (kind === 'tree') { c.fillStyle = '#1a1210'; c.fillRect(-16, -180, 32, 180); c.fillStyle = '#1a2a1a'; circ(c, 0, -230, 110); c.fill(); circ(c, -70, -180, 70); c.fill(); circ(c, 70, -180, 70); c.fill(); }
    else { glowSpot(c, 0, 0, 220, '#f2e6c8', .4); c.fillStyle = '#f2e6c8'; circ(c, 0, 0, 80); c.fill(); }
    c.restore(); });
  drift(c, t, { n: 60, seed: 31, col: '#ff4a6a', size: 3, glow: true, vy: -30, alpha: .45 });
};
