// sc_a1.js — drawn cinematic scenes (A mode) for Hulk, Spider-Man, Binary. Characters only via real cutouts.
'use strict';
// ---------- generic energy core: glowing core + rays + particles, optional figure inside ----------
SC.energy = (c, p) => {
  const a = p.a, t = p.t, u = p.u, col = a.col || p.pal.glow; stage(c, p, a.set || 'space', { neb: col, nx: W / 2, ny: H / 2 });
  const R = lerp(a.r0 ?? 120, a.r1 ?? 520, E.outC(u)), pulse = 1 + .06 * Math.sin(t * 14);
  rays(c, W / 2, H * (a.cy ?? .5), t * 3, col, 28, 1700, .22);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, W / 2, H * (a.cy ?? .5), 0, R * 2 * pulse, [[0, '#ffffff'], [.2, rgba(col, .9)], [1, rgba(col, 0)]]); circ(c, W / 2, H * (a.cy ?? .5), R * 2 * pulse); c.fill(); c.restore();
  if (a.k) fig(c, a.k, W / 2, H * (a.fy ?? 1.02), H * (a.h ?? .85), { t, rim: '#fff', aura: col, dark: a.dark, tint: a.tint, tintA: a.tintA });
  burst(c, (t * (a.bs ?? 1.2)) % 1, W / 2, H * (a.cy ?? .5), { n: 80, col, speed: 1300, seed: Math.floor(t * (a.bs ?? 1.2)) + 1 });
  if (a.white) { c.save(); c.fillStyle = '#fff'; c.globalAlpha = clamp((t - a.white) / .25); c.fillRect(0, 0, W, H); c.restore(); }
};
// ---------- desert test site: bunker, tower with the gamma bomb, jeep dust; a.view 'wide'|'bomb'|'bunker'|'binoc' ----------
function tower(c, x, y, h) { c.strokeStyle = '#1a0f0a'; c.lineWidth = 8; c.beginPath(); c.moveTo(x - 70, y); c.lineTo(x - 14, y - h); c.moveTo(x + 70, y); c.lineTo(x + 14, y - h); for (let i = 1; i < 8; i++) { const yy = y - h * i / 8, w = lerp(70, 14, i / 8); c.moveTo(x - w, yy); c.lineTo(x + w, yy - h / 8); c.moveTo(x + w, yy); c.lineTo(x - w, yy - h / 8); } c.stroke(); c.fillStyle = '#2a1a12'; rr(c, x - 50, y - h - 70, 100, 70, 20); c.fill(); }
SC.desert = (c, p) => {
  const a = p.a, t = p.t, u = p.u, v = a.view || 'wide';
  if (v === 'bomb') { sky(c, ['#0e0a14', '#3a1c22', '#7a3a22']); cam(c, { z: lerp(1, 1.15, u), cy: H * .45, r: lerp(-2, 2, u) }, () => {
      c.save(); c.translate(W / 2, H * .5); c.rotate(.05); c.fillStyle = lg(c, -300, 0, 300, 0, [[0, '#2a2e2a'], [.5, '#6a7468'], [1, '#2a2e2a']]); rr(c, -320, -140, 640, 280, 140); c.fill(); c.fillStyle = '#3a3f38'; poly(c, [[300, -100], [430, -200], [430, 200], [300, 100]]); c.fill();
      c.fillStyle = '#ffd23a'; circ(c, -120, 0, 60); c.fill(); c.fillStyle = '#111'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-120, 0); c.arc(-120, 0, 56, i * TAU / 3 - .5, i * TAU / 3 + .5); c.fill(); } c.fillStyle = '#ffd23a'; circ(c, -120, 0, 12); c.fill();
      for (let i = 0; i < 6; i++) { c.fillStyle = (Math.floor(t * 4) + i) % 3 ? '#401010' : '#ff3a2a'; circ(c, 80 + i * 30, -80, 8); c.fill(); } c.restore(); });
    glowSpot(c, W / 2, H / 2, 900, '#7dff3a', .1 + .08 * Math.sin(t * 6)); return; }
  if (v === 'board') { clear(c, '#0a0404'); const n = a.n ?? 10; c.save(); c.translate(W / 2, H / 2); const z = 1 + (t % 1) * .05; c.scale(z, z); c.fillStyle = '#140606'; rr(c, -520, -330, 1040, 660, 30); c.fill(); c.strokeStyle = '#3a0a0a'; c.lineWidth = 12; rr(c, -520, -330, 1040, 660, 30); c.stroke();
    font(c, 520, F.mono, 400); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(255,40,30,.12)'; c.fillText('88', 0, 20); c.shadowColor = '#ff2a1a'; c.shadowBlur = 50 * S; c.fillStyle = '#ff3a2a'; c.fillText(String(n).padStart(2, '0'), 0, 20); c.restore();
    c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,30,20,${.15 * (1 - (t % 1))})`; c.fillRect(0, 0, W, H); c.restore(); return; }
  const hz = stage(c, p, 'desert');
  cam(c, { z: lerp(1, 1.1, u), x: lerp(60, -60, u) }, () => {
    tower(c, W * .72, hz + 10, 420);
    c.fillStyle = '#3a1e10'; poly(c, [[W * .14, hz + 40], [W * .18, hz - 40], [W * .32, hz - 40], [W * .36, hz + 40]]); c.fill(); c.fillStyle = '#ffcf7a'; c.fillRect(W * .2, hz - 22, 60, 16); // bunker
    if (v === 'jeep' || v === 'wide') { const jx = v === 'jeep' ? lerp(W * .1, W * .55, u) : W * .45; c.fillStyle = '#1a0e08'; rr(c, jx - 60, hz + 60, 120, 40, 8); c.fill(); circ(c, jx - 38, hz + 104, 16); c.fill(); circ(c, jx + 38, hz + 104, 16); c.fill(); smoke(c, t, '#c08a5a', .35, 4, 9); man(c, jx - 10, hz + 64, 70, { col: '#1a0e08' }); }
    if (v === 'run') { const x = lerp(W * .25, W * .55, u); man(c, x + 260, H * .97, 470, { col: '#120a06', rim: '#ffb070', t }); man(c, x, H * 1.04, 640, { pose: 'run', t, col: '#120a06', rim: '#ffb070' }); smoke(c, t, '#c08a5a', .3, 4, 11); speedLines(c, p.T, x, hz, '#ffe0b0', .25); }
  });
  if (v === 'binoc') { clear(TMP2, '#000'); TMP2.save(); TMP2.globalCompositeOperation = 'destination-out'; TMP2.fillStyle = '#000'; ell(TMP2, W * .36, H / 2, 380, 340); TMP2.fill(); ell(TMP2, W * .64, H / 2, 380, 340); TMP2.fill(); TMP2.restore(); blit(c, TMP2); }
};
// ---------- printing press: rollers, grey ink that will not print evenly ----------
SC.press = (c, p) => {
  const t = p.t, u = p.u, a = p.a; clear(c, '#14100c'); glowSpot(c, W * .3, 0, 900, '#ffd8a0', .25);
  cam(c, { z: lerp(1, 1.12, u), cy: H * .5 }, () => {
    for (let i = 0; i < 3; i++) { const y = 230 + i * 260; c.save(); c.translate(W / 2, y); c.fillStyle = lg(c, 0, -90, 0, 90, [[0, '#2a2a2a'], [.5, '#8a8a8a'], [1, '#2a2a2a']]); c.fillRect(-W * .45, -90, W * .9, 180);
      c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 4; for (let k = 0; k < 20; k++) { const x = ((k * 120 + t * 900 * (i % 2 ? -1 : 1)) % (W * .9) + W * .9) % (W * .9) - W * .45; c.beginPath(); c.moveTo(x, -90); c.lineTo(x, 90); c.stroke(); } c.restore(); }
    // paper with uneven grey / green print
    c.save(); c.translate(W / 2, H * .9); c.fillStyle = '#efe6d2'; c.fillRect(-W * .4, -120, W * .8, 240); const g = a.green ? clamp(u * 1.5) : 0; const r = mulberry(4);
    for (let i = 0; i < 160; i++) { c.fillStyle = rgba(g > 0 ? mix('#7a7a7a', '#3aa02a', g) : '#7a7a7a', .2 + r() * .6); circ(c, (r() - .5) * W * .76, (r() - .5) * 220, 6 + r() * 26); c.fill(); } c.restore();
  });
};
// ---------- spaceship (self-drawn): exile launch, brood ship, Thanos warship. a.mode 'launch'|'fly'|'attack'|'pierce'|'charge' ----------
function ship(c, x, y, s, col = '#2a2e38', glow = '#7fd0ff', rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); glowSpot(c, 0, 0, 420, glow, .25); c.shadowColor = glow; c.shadowBlur = 24 * S; c.fillStyle = lg(c, 0, -150, 0, 150, [[0, mix(col, '#ffffff', .35)], [1, col]]); poly(c, [[-260, 0], [-120, -70], [200, -40], [300, 0], [200, 40], [-120, 70]]); c.fill(); c.fillStyle = mix(col, '#000', .4); poly(c, [[-120, -70], [-60, -150], [40, -40]]); c.fill(); poly(c, [[-120, 70], [-60, 150], [40, 40]]); c.fill(); for (let i = 0; i < 6; i++) { c.fillStyle = glow; c.fillRect(-80 + i * 40, -10, 18, 8); } glowSpot(c, -270, 0, 120, glow, .8); c.restore(); }
SC.ship = (c, p) => {
  const a = p.a, t = p.t, u = p.u, m = a.mode || 'fly', big = a.big;
  if (m === 'attack' || m === 'pierce') { stage(c, p, 'battle'); } else stage(c, p, a.set || 'space', { neb: a.neb || '#3a5aff' });
  if (m === 'launch') { ship(c, W / 2, lerp(H * .85, -200, E.inQ(u)), .9, '#3a4048', '#9dff5a', -Math.PI / 2); smoke(c, t, '#8a8070', .5, 7, 3); return; }
  if (m === 'fly') { ship(c, lerp(W * .12, W * .88, u), H * .5 + Math.sin(t) * 30, a.s || .8, a.col, a.glow, .05); speedLines(c, p.T, W * .2, H / 2, '#fff', .15); return; }
  if (m === 'attack') { const sx = W * .5 + Math.sin(t * .4) * 40, sy = H * .22; c.save(); c.translate(sx, sy); c.scale(2.6, 1.3); ship(c, 0, 0, 1, '#4a3a40', '#ffb03a'); c.restore();
    for (let i = 0; i < 6; i++) { const ph = (t * 1.6 + i / 6) % 1, x0 = sx + (i - 2.5) * 180; c.save(); c.strokeStyle = `rgba(255,180,80,${1 - ph})`; c.lineWidth = 8; c.shadowColor = '#ff9a3a'; c.shadowBlur = 20 * S; c.beginPath(); c.moveTo(x0, sy + 120); c.lineTo(x0 + ph * 120, sy + 120 + ph * 700); c.stroke(); c.restore(); if (ph > .85) glowSpot(c, x0 + 120, sy + 820, 200, '#ff8a2a', .8); }
    for (let i = 0; i < 9; i++) man(c, 150 + i * 200, H * .98, 140 + (i % 3) * 30, { col: '#0a0806', pose: i % 2 ? 'stand' : 'run', t }); return; }
  if (m === 'pierce') { const sx = W * .5, sy = H * .32; c.save(); c.translate(sx, sy); c.scale(2.8, 1.4); ship(c, 0, 0, 1, '#4a3a40', '#ffb03a'); c.restore();
    const q = E.inQ(clamp(u * 1.4)), px = lerp(W * .1, W * .95, q), py = lerp(H * .9, -100, q); c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = 'rgba(255,220,140,.8)'; c.lineWidth = 30; c.shadowColor = '#ffcf6a'; c.shadowBlur = 60 * S; c.beginPath(); c.moveTo(W * .1, H * .9); c.lineTo(px, py); c.stroke(); glowSpot(c, px, py, 240, '#fff6d0', 1); c.restore();
    if (q > .45) { const b = clamp((q - .45) / .55); burst(c, b, sx, sy, { n: 140, col: '#ffb03a', speed: 1400, shard: true, size: 14, grav: 300 }); glowSpot(c, sx, sy, 900 * b, '#ff7a2a', .7 * (1 - b * .5)); } return; }
  if (m === 'charge') { ship(c, W / 2, H / 2, 1.6, '#3a3a44', '#ffd27a'); const q = u; c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 12; i++) { c.strokeStyle = `rgba(255,${180 + i * 5},80,${.5 * q})`; c.lineWidth = 6; c.beginPath(); c.moveTo(W / 2 - 400 + i * 70, H / 2 - 60); c.lineTo(W / 2 - 400 + i * 70 + Math.sin(t * 20 + i) * 20, H / 2 + 60); c.stroke(); } c.restore(); glowSpot(c, W / 2, H / 2, 900 * q, '#ffd27a', .6 * q); if (a.k) fig(c, a.k, W * .5, H * .62, H * .35, { t, aura: '#ffb02a', rim: '#fff' }); }
};
SC.meteor = (c, p) => { // a burning body falls to Earth, impact flash
  const t = p.t, u = p.u; stage(c, p, 'night'); const q = E.inQ(u), x = lerp(W * .9, W * .45, q), y = lerp(-100, H * .85, q);
  c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = lg(c, W * .9, -100, x, y, [[0, 'rgba(255,120,40,0)'], [1, 'rgba(255,220,120,.9)']]); c.lineWidth = 60; c.beginPath(); c.moveTo(W * 1.1, -300); c.lineTo(x, y); c.stroke(); glowSpot(c, x, y, 260, '#9dff5a', 1); c.restore();
  if (u > .92) { glowSpot(c, W * .45, H * .85, 1600 * (u - .92) / .08, '#ffffff', 1); }
};
SC.planet = (c, p) => { // Earth (real image) — a.fx: 'crack'|'lights'|'dead'|'life'|'galactus'|'counter'
  const a = p.a, t = p.t, u = p.u; stage(c, p, 'space', { neb: a.neb || p.pal.acc, nx: W * .7 });
  const R = (a.r ?? 400) * lerp(1, a.z ?? 1.1, u), cx = W * (a.x ?? .5), cy = H * (a.y ?? .55), im = IMG.p_earth, d = IMGINDEX.p_earth;
  c.save(); glowSpot(c, cx, cy, R * 1.4, a.dead ? '#ff7a3a' : '#6ab0ff', .35); circ(c, cx, cy, R); c.clip();
  if (im) { const k = im.width / d[0]; c.translate(cx, cy); c.rotate(t * .03); c.drawImage(im, (524 - 300) * k, (571 - 300) * k, 600 * k, 600 * k, -R, -R, 2 * R, 2 * R); c.setTransform(c.getTransform()); c.rotate(-t * .03); c.translate(-cx, -cy); }
  if (a.dead) { c.globalCompositeOperation = 'color'; c.fillStyle = '#7a3a1a'; c.fillRect(cx - R, cy - R, 2 * R, 2 * R); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(120,60,30,.6)'; c.fillRect(cx - R, cy - R, 2 * R, 2 * R); c.globalCompositeOperation = 'source-over'; }
  if (a.fx === 'life') { const g = E.outC(u); c.globalCompositeOperation = 'source-over'; c.fillStyle = rg(c, cx - R * .2, cy, 0, R * 2 * g, [[0, 'rgba(70,200,60,.75)'], [.7, 'rgba(70,200,60,.4)'], [1, 'rgba(70,200,60,0)']]); c.fillRect(cx - R, cy - R, 2 * R, 2 * R); }
  c.fillStyle = rg(c, cx - R * .4, cy - R * .4, R * .2, R * 1.2, [[0, 'rgba(255,255,255,0)'], [1, 'rgba(0,0,20,.7)']]); c.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  if (a.fx === 'crack') { c.strokeStyle = '#d6ff5a'; c.shadowColor = '#7dff3a'; c.shadowBlur = 30 * S; c.lineWidth = 7; const rr2 = mulberry(3); for (let k = 0; k < 6; k++) { c.beginPath(); let x = cx, y = cy; c.moveTo(x, y); const an = k / 6 * TAU; for (let s = 0; s < 7 * clamp(u * 1.3); s++) { x += Math.cos(an + (rr2() - .5)) * R * .16; y += Math.sin(an + (rr2() - .5)) * R * .16; c.lineTo(x, y); } c.stroke(); } }
  if (a.fx === 'lights') { const r2 = mulberry(8), off = a.off ?? u; for (let i = 0; i < 260; i++) { const an = r2() * TAU, rr3 = Math.sqrt(r2()) * R * .95, x = cx + Math.cos(an) * rr3, y = cy + Math.sin(an) * rr3; if (r2() < off * 1.02) continue; c.fillStyle = '#ffe9a0'; c.shadowColor = '#ffd27a'; c.shadowBlur = 10 * S; circ(c, x, y, 3); c.fill(); } }
  c.restore();
  if (a.fx === 'galactus' && IMGCUT.t_galactus) { c.save(); c.globalAlpha = .95; fig(c, 't_galactus', W * .5, H * 1.25 - u * H * .15, H * 1.3, { t, dark: .75, rim: '#c080ff', paper: 0 }); c.restore(); }
};
SC.monitors = (c, p) => { // scientists (silhouettes) watching monitors with alarms
  const t = p.t, u = p.u; clear(c, '#06080c'); const al = Math.floor(t * 4) % 2;
  cam(c, { z: lerp(1, 1.1, u) }, () => { for (let i = 0; i < 4; i++) { const x = 160 + i * 430; c.fillStyle = '#0c1a14'; c.fillRect(x, 220, 380, 260); c.strokeStyle = al ? '#ff2a2a' : '#3aff8a'; c.lineWidth = 6; c.strokeRect(x, 220, 380, 260); c.beginPath(); for (let k = 0; k < 38; k++) { const yy = 350 + Math.sin(k * .5 + t * 8 + i) * 60 * (1 + u * 2) * hash(k + i); k ? c.lineTo(x + k * 10, yy) : c.moveTo(x, yy); } c.stroke(); ctext(c, 'ҚАУІП', x + 190, 260, { size: 34, fam: F.body, w: 900, fill: al ? '#ff3a3a' : '#3aff8a', shadow: false }); }
    for (let i = 0; i < 5; i++) man(c, 260 + i * 360, H * 1.05, 520, { col: '#020304', rim: al ? '#ff3a3a' : '#3aff8a', t, flip: i % 2 }); });
  c.save(); c.fillStyle = `rgba(255,0,0,${al * .12})`; c.fillRect(0, 0, W, H); c.restore();
};
SC.crack = (c, p) => { // World Breaker step: ground splits, city shakes
  const t = p.t, u = p.u, a = p.a; stage(c, p, 'night'); const q = E.outC(clamp(t / .5));
  c.save(); c.fillStyle = '#000'; c.beginPath(); c.moveTo(W / 2 - 20, H); for (let i = 0; i <= 12; i++) { const y = H - i * (H * .5 / 12) * q, w = (12 - i) * 9 * q; c.lineTo(W / 2 - w + (hash(i) - .5) * 80, y); } for (let i = 12; i >= 0; i--) { const y = H - i * (H * .5 / 12) * q, w = (12 - i) * 9 * q; c.lineTo(W / 2 + w + (hash(i + 7) - .5) * 80, y); } c.fill();
  c.strokeStyle = '#9dff5a'; c.shadowColor = '#7dff3a'; c.shadowBlur = 40 * S; c.lineWidth = 6; c.stroke(); c.restore();
  if (a.k) fig(c, a.k, W * .5, H * 1.08, H * .9, { t, rim: '#9dff5a', aura: '#7dff3a' });
  smoke(c, t, '#3a2a1a', .4 * q, 6, 7); burst(c, clamp(t / .9), W / 2, H, { n: 90, col: '#9a8a7a', speed: 900, grav: 900, shard: true, size: 12 });
};
SC.door = (c, p) => { // the Green Door in darkness: opens; camera pushes in
  const t = p.t, u = p.u, a = p.a; clear(c, '#010402'); const open = a.open ? E.ioC(clamp(u * 1.2)) : 0, z = lerp(1, a.z1 ?? 1.3, E.inQ(u));
  cam(c, { z, cy: H * .52 }, () => {
    const dw = 380, dh = 700, x = W / 2, y = H * .52; glowSpot(c, x, y, 900, '#3aff6a', .2 + open * .5);
    c.fillStyle = '#0a2a10'; c.fillRect(x - dw / 2 - 30, y - dh / 2 - 30, dw + 60, dh + 30);
    c.fillStyle = rg(c, x, y, 20, dh, [[0, '#eaffd0'], [.3, '#6aff4a'], [1, '#0a6a1a']]); c.fillRect(x - dw / 2, y - dh / 2, dw, dh);
    c.save(); c.translate(x - dw / 2, 0); c.scale(Math.max(.02, 1 - open), 1); c.fillStyle = lg(c, 0, 0, dw, 0, [[0, '#0f4a1a'], [1, '#1f7a2a']]); c.fillRect(0, y - dh / 2, dw, dh); c.strokeStyle = '#0a2a10'; c.lineWidth = 10; c.strokeRect(30, y - dh / 2 + 40, dw - 60, dh / 2 - 60); c.strokeRect(30, y + 20, dw - 60, dh / 2 - 60); c.fillStyle = '#b8ff8a'; circ(c, dw - 50, y, 14); c.fill(); c.restore();
    c.fillStyle = 'rgba(80,255,120,.15)'; poly(c, [[x - dw / 2, y + dh / 2], [x + dw / 2, y + dh / 2], [x + dw * 1.6, H + 100], [x - dw * 1.6, H + 100]]); c.fill();
  });
  drift(c, t, { n: 60, seed: 3, col: '#7dff9a', size: 2, glow: true, vy: -12, alpha: .4 });
};
SC.abyss = (c, p) => { // falling into the Below-Place: rings rush past; a.k = comic image of the One Below All shown huge
  const t = p.t, u = p.u, a = p.a; clear(c, '#000');
  for (let i = 0; i < 14; i++) { const z = ((i / 14 + t * .6) % 1), R = 40 + z * z * 1600; c.strokeStyle = `rgba(80,255,120,${.5 * z})`; c.lineWidth = 2 + z * 14; c.beginPath(); for (let k = 0; k <= 40; k++) { const an = k / 40 * TAU, rr2 = R * (1 + .1 * Math.sin(an * 5 + i)); k ? c.lineTo(W / 2 + Math.cos(an) * rr2, H / 2 + Math.sin(an) * rr2) : c.moveTo(W / 2 + rr2, H / 2); } c.stroke(); }
  if (a.k) { c.save(); c.globalAlpha = clamp(u * 1.5) * .9; c.globalCompositeOperation = 'screen'; drawImgBox(c, a.k, W * .15, H * .05, W * .7, H * .9, 1 + u * .08); c.restore(); }
  if (a.eye) { const q = clamp((t - .2) / .4); c.save(); c.globalAlpha = q; ell(c, W / 2, H / 2, 260, 110 * q); c.fillStyle = rg(c, W / 2, H / 2, 0, 260, [[0, '#ffffff'], [.25, '#7dff3a'], [1, '#063a10']]); c.fill(); c.fillStyle = '#000'; ell(c, W / 2, H / 2, 30, 100 * q); c.fill(); c.restore(); }
  speedLines(c, p.T, W / 2, H / 2, '#7dff9a', .3);
};
SC.parts = (c, p) => { // Hulk pieces crawl together at midnight: a.k cutout sliced into 4 strips that slide back together
  const t = p.t, u = p.u, a = p.a; stage(c, p, 'hell'); const q = E.inOutC ? 0 : 0, j = E.ioC(clamp(u * 1.25));
  const k = a.k || 'h_12', parts = 5;
  for (let i = 0; i < parts; i++) { c.save(); const off = (1 - j) * ((i % 2 ? 1 : -1) * 260 + (i - 2) * 80), offy = (1 - j) * (hash(i * 3) - .5) * 300; c.beginPath(); c.rect(0, H * (.05 + i * .19), W, H * .19 + 2); c.clip(); c.translate(off, offy); fig(c, k, W / 2, H * 1.0, H * .92, { t, rim: '#9dff5a', jitter: 0 }); c.restore(); }
  c.save(); c.strokeStyle = `rgba(160,255,100,${.8 * (1 - j)})`; c.lineWidth = 4; c.shadowColor = '#7dff3a'; c.shadowBlur = 20 * S; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(W / 2 + (hash(i) - .5) * 600 * (1 - j), H * (.1 + hash(i + 3) * .8)); c.bezierCurveTo(W / 2, H * .5, W / 2 + 100, H * .4, W / 2 + (hash(i + 9) - .5) * 300, H * hash(i + 5)); c.stroke(); } c.restore();
};
// ---------- Spider-Man ----------
SC.expo = (c, p) => { // science exhibition: radiation device beams; a.spider: spider descends on its thread (macro)
  const t = p.t, u = p.u, a = p.a; stage(c, p, 'lab');
  if (!a.spider) { cam(c, { z: lerp(1, 1.12, u) }, () => { c.fillStyle = '#1a2a30'; rr(c, W * .3, H * .45, W * .4, H * .35, 20); c.fill(); for (let i = 0; i < 2; i++) { c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = 'rgba(120,255,220,.7)'; c.lineWidth = 16; c.shadowColor = '#7fffe0'; c.shadowBlur = 40 * S; c.beginPath(); c.moveTo(W * (.36 + i * .28), H * .45); c.lineTo(W / 2, H * .25); c.stroke(); c.restore(); } glowSpot(c, W / 2, H * .25, 220, '#bfffef', .9); c.fillStyle = '#ffd23a'; circ(c, W / 2, H * .62, 70); c.fill(); c.fillStyle = '#111'; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(W / 2, H * .62); c.arc(W / 2, H * .62, 64, k * TAU / 3 - .5, k * TAU / 3 + .5); c.fill(); } for (let k = 0; k < 5; k++) man(c, 150 + k * 140 + (k > 2 ? 900 : 0), H * 1.03, 420, { col: '#04080a', rim: '#7fffe0', t, flip: k > 2 }); }); return; }
  const y = lerp(-100, H * .55, E.outC(u)); c.save(); c.strokeStyle = 'rgba(230,255,250,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, y - 60); c.stroke(); c.restore();
  glowSpot(c, W / 2, y, 420, '#7fffe0', .5 + .2 * Math.sin(t * 9)); c.save(); c.translate(W / 2, y); c.rotate(Math.sin(t * 2) * .2); c.fillStyle = '#120808';
  ell(c, 0, 0, 70, 90); c.fill(); ell(c, 0, -110, 50, 50); c.fill(); c.strokeStyle = '#120808'; c.lineWidth = 12; c.lineCap = 'round';
  for (let s = -1; s <= 1; s += 2) for (let l = 0; l < 4; l++) { c.beginPath(); c.moveTo(s * 30, -40 + l * 30); c.quadraticCurveTo(s * (140 + l * 10), -120 + l * 50 + Math.sin(t * 6 + l) * 10, s * (180 + l * 10), 40 + l * 50); c.stroke(); }
  c.fillStyle = '#ff2a2a'; for (let s = -1; s <= 1; s += 2) { circ(c, s * 18, -120, 9); c.fill(); } c.fillStyle = rgba('#7fffe0', .7); ell(c, 0, 10, 40, 50); c.fill(); c.restore();
};
SC.bite = (c, p) => { // the bite: hand macro, red pulse runs up the veins
  const t = p.t, u = p.u; sky(c, ['#101820', '#1a2830', '#0a1014']); cam(c, { z: lerp(1.2, 1, E.outX(clamp(t / .3))) }, () => {
    c.fillStyle = '#d9a888'; c.save(); c.translate(W * .3, H * .6); c.rotate(-.15); rr(c, -100, -110, 1500, 220, 100); c.fill(); c.restore();
    const q = clamp((t - .15) / .8); c.save(); c.strokeStyle = `rgba(255,40,40,${.9 * q})`; c.shadowColor = '#ff2a2a'; c.shadowBlur = 30 * S; c.lineWidth = 6; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(W * .42, H * .58); for (let s = 1; s < 10; s++) c.lineTo(W * .42 + s * 140 * q, H * .58 + Math.sin(s * 1.3 + k) * 40 - s * 8 * k); c.stroke(); } c.restore();
    glowSpot(c, W * .42, H * .58, 200, '#ff2a2a', .9 * Math.max(0, 1 - t * 2));
  });
};
SC.comet = (c, p) => { // the Uni-Power: white comet streaks across space toward Earth
  const t = p.t, u = p.u; stage(c, p, 'space', { neb: '#5a7aff' }); const x = lerp(-200, W * .78, E.ioQ(u)), y = lerp(H * .1, H * .6, E.ioQ(u));
  c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { c.strokeStyle = `rgba(200,230,255,${.25 - i * .03})`; c.lineWidth = 80 - i * 12; c.beginPath(); c.moveTo(x - 900, y - 380); c.lineTo(x, y); c.stroke(); } glowSpot(c, x, y, 300, '#ffffff', 1); c.restore();
  if (IMG.p_earth) { const R = 260, cx = W * .86, cy = H * .72; c.save(); circ(c, cx, cy, R); c.clip(); const d = IMGINDEX.p_earth, k = IMG.p_earth.width / d[0]; c.drawImage(IMG.p_earth, 224 * k, 271 * k, 600 * k, 600 * k, cx - R, cy - R, 2 * R, 2 * R); c.restore(); }
};
SC.xray = (c, p) => { // sees through walls: brick wall turns transparent revealing silhouettes
  const t = p.t, u = p.u; clear(c, '#0a0c18'); const q = E.ioQ(clamp(u * 1.4));
  for (let i = 0; i < 3; i++) man(c, W * (.3 + i * .2), H * .95, 500, { col: rgba('#9fd0ff', .9), rim: '#cfe6ff', pose: i === 1 ? 'gun' : 'stand', t });
  c.save(); c.globalAlpha = 1 - q * .85; for (let y = 0; y < H; y += 70) for (let x = -(y / 70 % 2) * 80; x < W; x += 160) { c.fillStyle = mix('#5a2a22', '#7a3a2a', hash(x + y)); c.fillRect(x + 3, y + 3, 154, 64); } c.restore();
  const sx = lerp(-200, W + 200, u); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = lg(c, sx - 200, 0, sx + 200, 0, [[0, 'rgba(160,200,255,0)'], [.5, 'rgba(200,230,255,.35)'], [1, 'rgba(160,200,255,0)']]); c.fillRect(sx - 200, 0, 400, H); c.restore();
};
SC.beam = (c, p) => { // figure fires a cosmic beam across the frame; a.k figure; a.target 'robot'|'none'
  const t = p.t, u = p.u, a = p.a, col = a.col || '#e8f4ff'; stage(c, p, a.set || 'night');
  if (a.target === 'robot' && IMGCUT.s_trisent) fig(c, 's_trisent', W * .78, H * 1.05, H * 1.0, { t, rim: '#ff3a3a', dark: .3, paper: 0 });
  const fx = W * (a.x ?? .25), fy = H * (a.fy ?? .45), q = clamp((t - (a.at ?? .15)) / .15);
  if (a.k) fig(c, a.k, fx, H * 1.02, H * (a.h ?? .8), { t, rim: col, aura: col });
  if (q > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const ex = lerp(fx, W + 100, q); for (let i = 0; i < 4; i++) { c.strokeStyle = rgba(col, .6 - i * .12); c.lineWidth = 120 - i * 26 + Math.sin(t * 40) * 10; c.beginPath(); c.moveTo(fx + 60, fy); c.lineTo(ex, fy + (ex - fx) * (a.slope ?? .05)); c.stroke(); } glowSpot(c, fx + 60, fy, 260, '#fff', 1); c.restore(); }
  if (a.target === 'robot' && t > (a.at ?? .15) + .3) { const b = clamp((t - (a.at ?? .15) - .3) / .9); burst(c, b, W * .78, H * .45, { n: 160, col: '#bbbbbb', speed: 1500, grav: 500, shard: true, size: 16 }); glowSpot(c, W * .78, H * .45, 1100 * b, '#fff0d0', .8 * (1 - b * .4)); }
};
SC.nyc = (c, p) => { // New York at night; a.giant: Tri-Sentinel looms; a.plant: nuclear plant with alarms
  const t = p.t, u = p.u, a = p.a; sky(c, ['#05061a', '#151a4a', '#3a2a5a']); stars(c, t, 2, 80, .5);
  cam(c, { z: lerp(1, 1.1, u), cy: H * .6 }, () => {
    if (a.giant && IMGCUT.s_trisent) fig(c, 's_trisent', W * .55, H * 1.1, H * lerp(1.0, 1.1, u), { t, rim: '#ff3a6a', dark: .55, paper: 0 });
    cityline(c, H * .95, '#0a0a22', 31, 520, .45, t); cityline(c, H * 1.0, '#03030c', 17, 300, .3, t);
    if (a.plant) { c.fillStyle = '#1a1c2a'; poly(c, [[W * .62, H], [W * .66, H * .55], [W * .76, H * .55], [W * .8, H]]); c.fill(); c.fillStyle = Math.floor(t * 4) % 2 ? '#ff2a2a' : '#5a0a0a'; circ(c, W * .71, H * .52, 14); c.fill(); glowSpot(c, W * .71, H * .52, 300, '#ff2a2a', Math.floor(t * 4) % 2 ? .6 : .1); }
  });
  if (a.eye) { glowSpot(c, W * .55, H * .28, 220, '#ff2a2a', .9); }
};
// ---------- Binary ----------
SC.jet = (c, p) => { // fighter jet among clouds, barrel roll
  const t = p.t, u = p.u; sky(c, ['#1a2a5a', '#5a7ab0', '#c0d0e0']);
  for (let i = 0; i < 8; i++) { const x = ((i * 397 - t * 900 * (1 + i % 3 * .4)) % (W + 800) + W + 800) % (W + 800) - 400, y = 200 + (i * 173 % 700); c.fillStyle = 'rgba(255,255,255,.75)'; for (let k = 0; k < 5; k++) { circ(c, x + k * 90, y + Math.sin(k) * 20, 90 + k % 2 * 30); c.fill(); } }
  c.save(); c.translate(W * .5 + Math.sin(t * 1.5) * 60, H * .5 + Math.cos(t * 1.2) * 30); c.rotate(-.1 + Math.sin(t * 2) * .1); c.scale(1, Math.cos(t * 2.4));
  c.fillStyle = '#3a4250'; poly(c, [[-300, 0], [200, -30], [330, 0], [200, 30]]); c.fill(); poly(c, [[-60, 0], [60, -260], [140, -260], [90, 0]]); c.fill(); poly(c, [[-60, 0], [60, 260], [140, 260], [90, 0]]); c.fill(); poly(c, [[-300, 0], [-260, -110], [-200, -110], [-200, 0]]); c.fill();
  c.fillStyle = '#9fd0ff'; ell(c, 170, -12, 60, 16); c.fill(); glowSpot(c, -320, 0, 120, '#ffb03a', .9); c.restore();
  speedLines(c, p.T, W / 2, H / 2, '#fff', .15);
};
SC.dna = (c, p) => { // DNA double helix: blue human strand mixes with red Kree strand
  const t = p.t, u = p.u; clear(c, '#05040e'); const mixq = E.ioQ(u);
  c.save(); c.translate(W / 2, H / 2); c.rotate(-.5);
  for (let i = -30; i <= 30; i++) { const x = i * 34, ph = i * .35 + t * 3, y1 = Math.sin(ph) * 160, y2 = Math.sin(ph + Math.PI) * 160, z1 = Math.cos(ph);
    c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y1); c.lineTo(x, y2); c.stroke();
    const ca = mix('#3a8aff', '#ff3a4a', hash(i) < mixq ? 1 : 0), cb = mix('#ff3a4a', '#3a8aff', hash(i + 50) < mixq ? .5 : 0);
    c.fillStyle = ca; circ(c, x, y1, 14 + z1 * 6); c.fill(); c.fillStyle = cb; circ(c, x, y2, 14 - z1 * 6); c.fill(); }
  c.restore(); glowSpot(c, W / 2, H / 2, 700, '#ff6a4a', .2 + mixq * .2);
};
SC.photos = (c, p) => { // memories scatter like photographs (real comic panels), camera passes through
  const t = p.t, u = p.u, a = p.a; stage(c, p, a.set || 'space', { neb: '#ff9a3a' }); const ks = a.ks, r = mulberry(5);
  ks.forEach((k, i) => { const ang = r() * TAU, sp = 300 + r() * 600, e = E.outC(u), x = W / 2 + Math.cos(ang) * sp * e * (a.out === false ? 0 : 1), y = H / 2 + Math.sin(ang) * sp * e * .7; const z = 1 + e * (r() * .6);
    c.save(); c.translate(x, y); c.scale(z, z); c.globalAlpha = a.fade ? 1 - u * .7 : 1; if (a.gray) c.filter = `grayscale(${u})`; card(c, k, 0, 0, 330, { rot: (r() - .5) * .6 + e * (r() - .5), paper: '#fff', border: 16 }); c.restore(); });
};
SC.pov = (c, p) => { // first-person: eyelids blink, blurry room, a stranger at the edge holds your memories (real panels)
  const t = p.t, u = p.u, a = p.a; c.save(); c.filter = `blur(${(3 + 3 * Math.sin(t * 2)) * S}px)`; sky(c, ['#5a4a5a', '#8a7070', '#4a3a40']); c.fillStyle = '#f0e0b8'; c.fillRect(W * .68, H * .16, 320, 420); glowSpot(c, W * .74, H * .3, 600, '#ffe8b0', .5);
  man(c, W * .1, H * 1.2, 1000, { col: '#1a1418', t, flip: true }); c.filter = 'none'; c.restore();
  if (a.k) { c.save(); c.filter = `blur(${(1.5 + Math.sin(t * 3)) * S}px)`; card(c, a.k, W * .48, H * .56, 560, { rot: -.06 + u * .05 }); c.restore(); }
  const bl = Math.max(0, Math.sin(t * 2.6)) ** 30, lid = .04 + bl * .55; c.fillStyle = '#000'; c.beginPath(); c.rect(0, 0, W, H); c.moveTo(W / 2 + W * .66, H / 2); c.ellipse(W / 2, H / 2, W * .66, Math.max(1, H * (.66 - lid)), 0, 0, TAU); c.fill('evenodd');
};
SC.lair = (c, p) => { // Brood hive: organic ribs, eggs, insect silhouettes (real Brood cutout)
  const t = p.t, u = p.u, a = p.a; clear(c, '#0a0a04'); glowSpot(c, W / 2, H * .4, 900, '#b8d03a', .22);
  cam(c, { z: lerp(1, 1.14, u) }, () => {
    for (let i = 0; i < 12; i++) { c.strokeStyle = '#2a2a0a'; c.lineWidth = 40; c.beginPath(); c.moveTo(i * 180, H); c.quadraticCurveTo(i * 180 + 90, H * .2, W / 2, -50); c.stroke(); }
    for (let i = 0; i < 8; i++) { c.fillStyle = rg(c, 160 + i * 230, H * .85, 10, 90, [[0, '#e8ff9a'], [1, '#4a5a10']]); ell(c, 160 + i * 230, H * .85, 60, 90); c.fill(); }
    if (IMGCUT.b_11) { fig(c, 'b_11', W * .3, H * 1.0, H * .7, { t, dark: .6, rim: '#d0ff3a', paper: 0 }); fig(c, 'b_11', W * .72, H * 1.02, H * .85, { t, flip: true, dark: .5, rim: '#d0ff3a', paper: 0, seed: 3 }); }
    if (a.k) fig(c, a.k, W * .5, H * .92, H * .55, { t, rim: '#ffd27a', tint: '#405a10', tintA: .3 });
  });
  drift(c, t, { n: 60, seed: 9, col: '#d0ff3a', size: 2, glow: true, vy: 10, alpha: .3 });
};
SC.holes = (c, p) => { // black hole swallows | white hole pours out; a.side 'both'|'white'
  const t = p.t, u = p.u, a = p.a; clear(c, '#020206'); stars(c, t, 3, 260, .8);
  const draw = (x, y, white) => { const R = 180;
    for (let i = 0; i < 160; i++) { const r = mulberry(i + (white ? 500 : 0)), an = r() * TAU, ph = (r() + t * (white ? .4 : -.4) + 10) % 1, rr2 = white ? R + ph * 700 : R + (1 - ph) * 700, aa = an + (white ? -1 : 1) * ph * 2; c.fillStyle = white ? `rgba(255,240,200,${1 - ph})` : `rgba(160,180,255,${ph})`; circ(c, x + Math.cos(aa) * rr2, y + Math.sin(aa) * rr2 * .55, 2 + r() * 3); c.fill(); }
    if (white) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, 0, R * 2.5, [[0, '#ffffff'], [.3, 'rgba(255,230,180,.9)'], [1, 'rgba(255,200,120,0)']]); circ(c, x, y, R * 2.5); c.fill(); c.restore(); }
    else { c.strokeStyle = 'rgba(255,170,80,.9)'; c.lineWidth = 14; c.shadowColor = '#ff9a3a'; c.shadowBlur = 40 * S; ell(c, x, y, R * 1.6, R * .45); c.stroke(); c.shadowBlur = 0; c.fillStyle = '#000'; circ(c, x, y, R); c.fill(); } };
  if (a.side === 'white') draw(W / 2, H / 2, true); else if (a.side === 'black') draw(W / 2, H / 2, false); else { draw(W * .28, H * .52, false); draw(W * .72, H * .52, true); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(W / 2 - 2, 0, 4, H); ctext(c, 'ҚАРА ТЕСІК', W * .28, H * .9, { size: 56, fam: F.body, w: 900, fill: '#aab8ff' }); ctext(c, 'АҚ ТЕСІК', W * .72, H * .9, { size: 56, fam: F.body, w: 900, fill: '#fff2c0' }); }
};
