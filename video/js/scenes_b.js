// scenes_b.js — hook extras + Logan / Maestro / Superior Iron Man scenes.
'use strict';
SC.shieldshot = (c, p) => { // shield close-up, rotation + glint
  const t = p.t, u = p.u; clear(c, '#1a1410'); c.fillStyle = rg(c, W / 2, H / 2, 0, 1000, [[0, '#5a3a22'], [1, '#0c0806']]); c.fillRect(0, 0, W, H);
  rays(c, W / 2, H / 2, t, '#ffcf7a', 14, 1400, .14); drawShield(c, W / 2, H / 2, 470 + u * 40, (-3 + u * 6) * Math.PI / 180, false);
  const gx = lerp(W * .25, W * .75, E.ioQ(u)); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = lg(c, gx - 120, 0, gx + 120, 0, [[0, 'rgba(255,255,255,0)'], [.5, 'rgba(255,250,230,.55)'], [1, 'rgba(255,255,255,0)']]); circ(c, W / 2, H / 2, 510); c.fill(); c.restore();
  glowSpot(c, W / 2 - 60, H / 2 - 150, 120, '#ffffff', .6 * Math.abs(Math.sin(t * 3)));
};
SC.money = (c, p) => { // golden armour HUD with money / bills
  const t = p.t, u = p.u; clear(c, '#0d0f16'); c.fillStyle = rg(c, W / 2, H / 2, 0, 1000, [[0, '#3a3420'], [1, '#07080c']]); c.fillRect(0, 0, W, H);
  hud(c, t, '#f0c75e');
  for (let i = 0; i < 9; i++) { const x = W * (.12 + i * .1), y = ((t * 260 + hash(i) * H) % (H + 200)) - 100; c.save(); c.translate(x, y); c.rotate(Math.sin(t + i)); c.fillStyle = '#7aa06a'; rr(c, -80, -38, 160, 76, 8); c.fill(); ctext(c, '₸', 0, 0, { size: 50, fam: F.title, fill: '#e9f2d0', shadow: false }); c.restore(); }
  const n = Math.floor(lerp(0, 999999, E.outC(u))); ctext(c, n.toLocaleString('ru') + ' ₸', W / 2, H / 2, { size: 150, fam: F.title, fill: '#ffe39a', stroke: '#2a2210', sw: 8 });
  ctext(c, 'ЖАЗЫЛЫМ / АЙ', W / 2, H / 2 + 130, { size: 50, fam: F.title, w: 500, fill: '#f0c75e', shadow: false });
};
function hud(c, t, col) { // HUD rings, ticks, scanlines
  c.save(); c.strokeStyle = rgba(col, .6); c.lineWidth = 3; c.translate(W / 2, H / 2);
  for (let i = 0; i < 3; i++) { c.save(); c.rotate(t * (i % 2 ? -.4 : .3) + i); c.setLineDash([40 + i * 20, 22]); circ(c, 0, 0, 300 + i * 110); c.stroke(); c.restore(); }
  c.setLineDash([]); for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; c.beginPath(); c.moveTo(Math.cos(a) * 560, Math.sin(a) * 560); c.lineTo(Math.cos(a) * (i % 5 ? 575 : 600), Math.sin(a) * (i % 5 ? 575 : 600)); c.stroke(); }
  c.restore(); c.save(); c.fillStyle = rgba(col, .05); for (let y = (t * 120) % 6; y < H; y += 6) c.fillRect(0, y, W, 2); c.restore();
  c.save(); font(c, 26, F.mono, 400); c.fillStyle = rgba(col, .75); c.textAlign = 'left'; ['EXTREMIS v2.0', 'SYS: ONLINE', 'КЛИЕНТТЕР: ' + Math.floor(t * 12345 % 99999), 'ТӨЛЕМ: КҮТІЛУДЕ'].forEach((s, i) => c.fillText(s, 70, 90 + i * 38)); c.restore();
}
const WMASK = [
'                                                            ',
'          XXXXXXXX  XX          XXX   XXXXXXXXXXXXXXX       ',
'   XXXXXXXXXXXXXXXXXXX  XX      XXXXXXXXXXXXXXXXXXXXXXXXX    ',
'  XXXXXXXXXXXXXXXXXXX  XXXX   XXXXXXXXXXXXXXXXXXXXXXXXXXXXX  ',
'     XXXXXXXXXXXXXXX    X   XXXXXXXXXXXXXXXXXXXXXXXXXXXXX   ',
'      XXXXXXXXXXXXX        XXXXXXXXXXXXXXXXXXXXXXXXXXXXX     ',
'       XXXXXXXXXXX         XXX XXXXXXXXXXXXXXXXXXXXXXX       ',
'        XXXXXXXXX         XXXXXXXXXXXXXXXXXXXXXXXXXX         ',
'         XXXXXX          XXXXXXXXXXXXXXXXXXXXXXXXX  X        ',
'          XXXX           XXXXXXXXXX XXXXXXXXXXXXX           ',
'            XXX          XXXXXXXXXXX  XXXXX  XXXX           ',
'              XXXXX       XXXXXXXXXX    XXX    XX X         ',
'              XXXXXXX       XXXXXXX     X       XXX         ',
'              XXXXXXXX      XXXXXXX               XX X      ',
'               XXXXXXX      XXXXXX              XXXXXX      ',
'                XXXXX       XXXXX              XXXXXXXX     ',
'                XXXX         XXX                XXXXXX      ',
'                XXX          XX                   XX     X  ',
'                XX                                       X  ',
'                 X                                          ',
'                                                            '];
SC.worldmap = (c, p) => { // halftone dot-matrix world being "re-written" by the Maker (cold blue scan line)
  const t = p.t, u = p.u, q = E.ioQ(u); clear(c, '#07101e'); glowSpot(c, W * .45, H * .45, 1100, '#1d4a8a', .35);
  c.strokeStyle = 'rgba(80,140,220,.12)'; c.lineWidth = 1; for (let i = 0; i < 40; i++) { c.beginPath(); c.moveTo(0, i * 30); c.lineTo(W, i * 30); c.stroke(); c.beginPath(); c.moveTo(i * 50, 0); c.lineTo(i * 50, H); c.stroke(); }
  const sx = lerp(-100, W + 100, q), cols = WMASK[0].length, rows = WMASK.length, cw = W * .82 / cols, ox = W * .06 + Math.sin(t * .4) * 10, oy = H * .12;
  cam(c, { z: 1.02 + u * .08, cx: W * .45, cy: H * .45 }, () => {
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) if (WMASK[r][k] === 'X') {
      const x = ox + k * cw, y = oy + r * cw * 1.25, done = x < sx, d = Math.abs(x - sx);
      const rr = cw * (done ? .36 : .3) * (1 + (d < 80 ? (80 - d) / 80 * .8 : 0));
      c.fillStyle = done ? (hash(r * 61 + k) < .12 ? '#ff4a3a' : '#5fb0ff') : '#3a4a60'; circ(c, x, y, rr); c.fill();
    }
  });
  c.save(); c.strokeStyle = '#ffffff'; c.shadowColor = '#7fc0ff'; c.shadowBlur = 24 * S; c.lineWidth = 4; c.beginPath(); c.moveTo(sx, 0); c.lineTo(sx, H); c.stroke(); c.restore();
  if (IMGCUT.maker) puppet(c, 'maker', W * .84, H * 1.12, H * 1.05, { t, rim: '#6fb8ff', dark: .35, flip: true });
  drift(c, t, { n: 50, seed: 8, col: '#9fd4ff', size: 2, glow: true, alpha: .4 });
};
SC.fan = (c, p) => { // real covers fan out like cards; a:{ks, open}
  const t = p.t, u = p.u, a = p.a; clear(c, '#1a1410'); c.fillStyle = rg(c, W / 2, H * .7, 0, 1100, [[0, '#4a3624'], [1, '#0c0806']]); c.fillRect(0, 0, W, H);
  const n = a.ks.length, sp = a.open ? 1 : E.outB(clamp(t / .9));
  cam(c, { z: (a.open ? 1.12 : 1) + u * .08, cy: H * .6 }, () => a.ks.forEach((k, i) => { const ang = (i - (n - 1) / 2) * .17 * sp; c.save(); c.translate(W / 2, H * 1.15); c.rotate(ang); c.translate(0, -620); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30 * S; c.fillStyle = '#f3ead6'; c.fillRect(-190, -280, 380, 560); c.shadowColor = 'transparent'; drawCover(c, k, -180, -270, 360, 540); c.restore(); }));
};
// ============================ LOGAN ============================
SC.mansion = (c, p) => { // night school mansion; a:{alarm, enter}
  const t = p.t, u = p.u, a = p.a; nightSky(c, t, '#070b16', '#1c2438', true, W * .8, H * .18);
  cloudBank(c, t, H * .3, .5, 'rgba(40,48,70,.6)', 'rgba(70,80,100,.6)', 20, 4);
  cam(c, { z: 1 + u * .1, cy: H * .6 }, () => {
    ground(c, H * .78, '#141a12', '#06080a'); c.fillStyle = '#10121a';
    poly(c, [[W * .22, H * .78], [W * .22, H * .4], [W * .32, H * .3], [W * .42, H * .4], [W * .42, H * .34], [W * .5, H * .22], [W * .58, H * .34], [W * .58, H * .4], [W * .68, H * .3], [W * .78, H * .4], [W * .78, H * .78]]); c.fill();
    for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) { const x = W * .25 + i * 58, y = H * .45 + j * 85; const on = hash2(i, j) < .55; c.fillStyle = a.alarm ? (Math.sin(t * 10) > 0 ? '#ff3030' : '#5a1010') : (on ? '#ffd27a' : '#1c2030'); rr(c, x, y, 30, 50, 12); c.fill(); }
    c.fillStyle = '#2a1e14'; rr(c, W * .47, H * .62, 110, 160, 50); c.fill();
    for (let i = 0; i < 6; i++) { c.fillStyle = '#05070a'; poly(c, [[i * 330 - 40, H * .8], [i * 330 + 60, H * .4 + hash(i) * 80], [i * 330 + 160, H * .8]]); c.fill(); }
    if (a.enter) for (let i = 0; i < 5; i++) { const q = clamp(u * 1.5 - i * .12); person(c, lerp(W * .1 + i * 60, W * .5, E.ioQ(q)), H * .8, { k: ['c_hydra_agent','c_mysterio','c_redskull','c_hydra_agent'][i % 4], h: 220, col: '#030305', rim: '#ff4a3a', pose: 'run', ph: t * 9 + i, hat: i === 1, coat: i === 3 }); }
  });
  if (a.alarm) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,30,30,${.25 * Math.max(0, Math.sin(t * 10))})`; c.fillRect(0, 0, W, H); c.restore(); }
};
SC.siren = (c, p) => { const t = p.t; clear(c, '#120405'); const on = Math.sin(t * 12) > 0; glowSpot(c, W / 2, H / 2, 900, '#ff2020', on ? .8 : .2);
  c.save(); c.translate(W / 2, H / 2); c.rotate(t * 6); c.fillStyle = `rgba(255,60,40,${on ? .4 : .15})`; poly(c, [[0, 0], [1400, -200], [1400, 200]]); c.fill(); poly(c, [[0, 0], [-1400, -200], [-1400, 200]]); c.fill(); c.restore();
  c.fillStyle = '#c01818'; ell(c, W / 2, H / 2, 170, 120); c.fill(); c.fillStyle = '#ff8a7a'; ell(c, W / 2 - 50, H / 2 - 40, 60, 30); c.fill(); c.fillStyle = '#2a2a30'; c.fillRect(W / 2 - 220, H / 2 + 100, 440, 60); };
SC.eye = (c, p) => { // extreme close-up of eyes from an image, graded; a:{k, col}
  const t = p.t, u = p.u, a = p.a; clear(c, '#000'); const f = FOCUS[a.k] || [.3, .1, .7, .4]; const r = zoomRectOf([f[0], f[1], f[2], f[1] + (f[3] - f[1]) * .6], 1 + u * .25 + (a.z || 0));
  c.save(); c.translate(0, 0); drawCover(c, a.k, 0, -60, W, H + 120, r); c.restore();
  c.save(); c.globalCompositeOperation = a.op || 'multiply'; c.fillStyle = a.col || '#ff6a4a'; c.globalAlpha = .55; c.fillRect(0, 0, W, H); c.restore();
  c.fillStyle = lg(c, 0, 0, 0, H, [[0, 'rgba(0,0,0,.95)'], [.3, 'rgba(0,0,0,0)'], [.7, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.95)']]); c.fillRect(0, 0, W, H);
};
SC.slash = (c, p) => { // three fast fight cuts: a:{i} silhouette slashes an enemy, red night
  const t = p.t, u = p.u, a = p.a, i = a.i || 0; clear(c, '#14060a'); c.fillStyle = rg(c, W / 2, H * .5, 0, 1100, [[0, ['#6a1018', '#3a1a40', '#5a2a10'][i]], [1, '#050203']]); c.fillRect(0, 0, W, H);
  speedLines(c, t, W / 2, H / 2, '#ffd0c0', .25);
  const lx = W * (.35 + i * .1), push = E.outC(clamp(u * 2));
  person(c, lx + push * 120, H * .92, { k: 'c_wolverine', h: 700, col: '#050304', rim: '#ffb347', claws: true, pose: 'slash', ph: push * 1.6, facing: i % 2 ? -1 : 1 });
  person(c, W - lx + push * 200 * (i % 2 ? -1 : 1), H * .92, { k: ['c_cyclops','c_storm','c_nightcrawler','c_colossus','c_nightcrawler','c_sue'][i % 6], h: 620, col: '#0a0507', rim: '#ff3a3a', pose: 'fall', ph: u * 3, facing: i % 2 ? 1 : -1, rot: push * .6 * (i % 2 ? -1 : 1), hat: i === 1, coat: i === 2 });
  c.save(); c.strokeStyle = '#fff'; c.lineWidth = 16 * (1 - u); c.shadowColor = '#ffd27a'; c.shadowBlur = 30 * S; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(W * .3 + k * 60, H * .2 + k * 30); c.lineTo(W * .3 + k * 60 + 700 * E.outC(clamp(u * 3)), H * .2 + k * 30 + 500 * E.outC(clamp(u * 3))); c.stroke(); } c.restore();
};
SC.timelapse = (c, p) => { // moon sets, sun rises, silhouettes fight on the horizon
  const t = p.t, u = p.u; const k = E.ioQ(u); c.fillStyle = lg(c, 0, 0, 0, H, [[0, mix('#070b16', '#e8a060', k)], [1, mix('#1c2438', '#ffd9a0', k)]]); c.fillRect(0, 0, W, H);
  const mx = W * .8, my = lerp(H * .2, H * 1.1, k); c.fillStyle = '#e9ecf2'; circ(c, mx, my, 60); c.fill();
  const sx = W * .2, sy = lerp(H * 1.1, H * .3, k); glowSpot(c, sx, sy, 500, '#ffd27a', .7 * k); c.fillStyle = '#fff3c0'; circ(c, sx, sy, 80); c.fill();
  ground(c, H * .8, '#140c08', '#050302');
  for (let i = 0; i < 8; i++) person(c, W * (.1 + i * .11) + Math.sin(t * 7 + i) * 30, H * .82, { k: ['c_wolverine','c_mysterio','c_redskull','c_wolverine','c_hydra_agent'][i % 5], h: 180, col: '#050302', pose: i % 2 ? 'slash' : 'run', ph: t * 10 + i, claws: i === 3, facing: i % 2 ? 1 : -1 });
};
SC.dawn = (c, p) => { // dawn, Logan stands, silent; dust
  const t = p.t, u = p.u, a = p.a; c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#d8a870'], [1, '#f3d9a8']]); c.fillRect(0, 0, W, H); glowSpot(c, W * .2, H * .55, 900, '#fff3d0', .6);
  ground(c, H * .82, '#6a4a2e', '#2a1a10');
  for (let i = 0; i < 7; i++) { c.save(); c.translate(W * (.15 + i * .12), H * .86 + (i % 2) * 20); c.rotate(i % 2 ? 1.5 : -1.5); person(c, 0, 0, { k: ['c_cyclops','c_storm','c_nightcrawler','c_colossus','c_nightcrawler','c_sue'][i % 6], h: 170, col: '#3a2416', ears: i === 2, cape: i === 4 }); c.restore(); }
  cam(c, { z: 1 + u * .12, cx: W * .6, cy: H * .6 }, () => person(c, W * .62, H * 1.3, { k: 'c_oml_stand', h: 1000, col: '#2a1a10', rim: '#fff0c8', claws: a.claws !== false, ears: true }));
  drift(c, t, { n: 80, seed: 9, col: '#fff0d0', size: 2.5, vx: 30, vy: -8, alpha: .5 });
};
SC.melt = (c, p) => { // illusion dissolves: scene liquefies in vertical drips, reveals truth
  const t = p.t, u = p.u, a = p.a; clear(TMP2); SC.dawn(TMP2, { ...p, a: {} });
  clear(c, '#1a0a0c'); c.fillStyle = rg(c, W / 2, H / 2, 0, 1000, [[0, '#4a1a20'], [1, '#0a0405']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) { c.save(); c.translate(W * (.15 + i * .14), H * .86); c.rotate(i % 2 ? 1.5 : -1.5); person(c, 0, 0, { k: ['c_cap_ohotmu2','c_cyclops','c_nightcrawler','c_storm','c_sue','c_colossus'][i % 6], h: 220, col: '#0a0405', rim: '#ff4a3a', ears: i === 2, cape: i === 4, helmet: i === 0 ? 'cap' : null }); c.restore(); }
  const q = E.inQ(u), sw = 24;
  for (let x = 0; x < W; x += sw) { const dy = q * (H * 1.3) * (.4 + hash(x) * .9) + Math.sin(x * .03 + t * 3) * 40 * q; const off = Math.sin(t * 6 + x * .02) * 30 * q; c.globalAlpha = 1 - q * .6; c.drawImage(TMP2.canvas, x * S, 0, sw * S, H * S, x + off, dy, sw, H); }
  c.globalAlpha = 1; drift(c, t, { n: 60, seed: 5, col: '#7dff8a', size: 3, glow: true, alpha: .4 * q });
};
SC.bodies = (c, p) => { // X-men silhouettes lying on the floor (no blood), slow pan
  const t = p.t, u = p.u; clear(c, '#0d0a0c'); c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#2a1e1c'], [1, '#0a0606']]); c.fillRect(0, 0, W, H); glowSpot(c, W * .5, H * .1, 800, '#ffe2b0', .25);
  cam(c, { x: lerp(200, -200, E.ioQ(u)) }, () => { c.fillStyle = '#1a1210'; c.fillRect(-400, H * .7, W + 800, H); const r = mulberry(5);
    for (let i = 0; i < 8; i++) { c.save(); c.translate(-200 + i * 300 + r() * 60, H * .78 + r() * 120); c.rotate(Math.PI / 2 + (r() - .5) * .5); person(c, 0, 0, { k: ['c_cyclops','c_cap_ohotmu2','c_storm','c_nightcrawler','c_sue','c_colossus'][i % 6], h: 300, col: '#050304', ears: i === 3, cape: i === 5, helmet: i === 1 ? 'cap' : null, pose: i % 2 ? 'fall' : 'stand', ph: i }); c.restore(); } });
  c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(0, 0, W, H * .12); c.fillRect(0, H * .88, W, H * .12);
};
SC.stamps = (c, p) => { // hero dossiers getting "ҚАЗА ТАПТЫ" stamps; a:{ks}
  const t = p.t, u = p.u, a = p.a; clear(c, '#2a2119'); c.save(); c.globalAlpha = .5; c.drawImage(PAPERTEX.canvas, 0, 0, W, H); c.restore();
  a.ks.forEach((k, i) => { const x = W * (.2 + i * .3), y = H * .5 + (i % 2) * 30; c.save(); c.translate(x, y); c.rotate((i - 1) * .06); c.fillStyle = PAPER; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 25 * S; c.fillRect(-260, -380, 520, 760); c.shadowColor = 'transparent'; drawCover(c, k, -230, -350, 460, 480, FOCUS[k] ? zoomRectOf(FOCUS[k], .6) : null); c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = '#000'; c.fillRect(-230, -350, 460, 480); c.restore();
    for (let j = 0; j < 4; j++) { c.fillStyle = '#3a3026'; c.fillRect(-230, 170 + j * 40, 400 - j * 60, 16); } stamp(c, 'ҚАЗА ТАПТЫ', 0, 40, clamp((t - .15 - i * (p.d / 3.6)) / .45), { size: 72, rot: -14, maxW: 440 }); c.restore(); });
};
SC.fist = (c, p) => { // claws retract into a clenched fist (vow) / or slam on a table; a:{mode}
  const t = p.t, u = p.u, a = p.a;
  if (a.mode === 'retract') { SC.pclaws(c, { ...p, a: { at: 2, bg: '#1a120c', glowc: '#ffcf7a' } }); const q = E.inQ(clamp(u * 1.3)); c.save(); c.fillStyle = `rgba(26,18,12,${q})`; c.fillRect(0, 0, W, H * .66); c.restore(); return; }
  clear(c, '#0d100c'); c.fillStyle = rg(c, W / 2, H * .3, 0, 1000, [[0, '#3a4a2a'], [1, '#050604']]); c.fillRect(0, 0, W, H);
  c.fillStyle = '#2a1e14'; poly(c, [[0, H * .78], [W, H * .78], [W, H], [0, H]]); c.fill();
  const hit = E.inC(clamp(t / .35)); puppet(c, 'maestro', W / 2, lerp(-H * .2, H * .98, hit), H * 1.0, { t, rim: '#7dff3a', bend: hit < 1 ? -.15 : .12, hinge: .45 });
  if (t > .35) { glowSpot(c, W / 2, H * .8, 700, '#7dff3a', .5 * (1 - clamp((t - .35) / .8))); burst(c, clamp((t - .35) / .6), W / 2, H * .8, { n: 60, col: '#c9a66b', speed: 900, size: 8, seed: 2, shard: true, grav: 600 }); }
};
SC.farm = (c, p) => { // desert farm: old Logan + family silhouettes, windmill, dust
  const t = p.t, u = p.u, a = p.a; c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#e2b878'], [1, '#c98a4a']]); c.fillRect(0, 0, W, H); glowSpot(c, W * .78, H * .25, 500, '#fff3c0', .6); c.fillStyle = '#fff3d0'; circ(c, W * .78, H * .25, 70); c.fill();
  cam(c, { x: lerp(120, -120, E.ioQ(u)), z: 1.05 }, () => {
    c.fillStyle = '#b07040'; poly(c, [[-300, H * .72], [W * .3, H * .66], [W * .7, H * .7], [W + 300, H * .66], [W + 300, H], [-300, H]]); c.fill(); ground(c, H * .78, '#8a5630', '#4a2a14');
    c.fillStyle = '#5a3a22'; c.fillRect(W * .12, H * .48, 360, 230); poly(c, [[W * .12 - 30, H * .48], [W * .12 + 180, H * .36], [W * .12 + 390, H * .48]]); c.fill(); c.fillStyle = '#ffd27a'; c.fillRect(W * .12 + 60, H * .55, 60, 60);
    c.save(); c.translate(W * .82, H * .7); c.fillStyle = '#3a2416'; poly(c, [[-12, 0], [12, 0], [6, -360], [-6, -360]]); c.fill(); c.translate(0, -360); c.rotate(t * 1.2); for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); c.fillRect(0, -10, 140, 20); } c.restore();
    if (a.family !== false && !a.beat) { person(c, W * .62, H * .8, { k: 'c_ashley', h: 560, rim: '#ffe2b0', pdark: .9 }); person(c, W * .7, H * .8, { k: 'c_sue', h: 300, pose: 'walk', ph: t * 4, pdark: .9, rim: '#ffe2b0' }); person(c, W * .76, H * .8, { k: 'c_storm', h: 250, pdark: .9, rim: '#ffe2b0' }); person(c, W * .42, H * 1.28, { k: 'c_oml_stand', h: 1000, rim: '#ffe2b0' }); }
    if (a.beat) { const hit = Math.sin(t * 5) > .3; person(c, W * .66, H * .82, { k: 'hulk_classic', h: 820, facing: -1, rot: Math.sin(t * 5) * .06, tint: '#3a5a1a', tintA: .3 }); person(c, W * .36, H * 1.3, { k: 'c_oml_stand', h: 1000, rim: '#ffe2b0', rot: hit ? -.1 : 0 }); }
  });
  drift(c, t, { n: 70, seed: 4, col: '#fff0d0', size: 2.5, vx: 60, vy: -6, alpha: .5 });
};
SC.familyblack = (c, p) => { // family silhouettes, light dies -> black
  const t = p.t, u = p.u; const k = E.inQ(u); c.fillStyle = lg(c, 0, 0, 0, H, [[0, mix('#c98a4a', '#000000', k)], [1, mix('#e2b878', '#050202', k)]]); c.fillRect(0, 0, W, H);
  ground(c, H * .8, mix('#6a4020', '#000000', k), '#000');
  [[.36, 560], [.46, 320], [.53, 260], [.62, 600]].forEach(([x, h], i) => person(c, W * x, H * .84, { k: ['c_ashley','c_sue','c_storm','c_tony'][i], h, pdark: .92, rim: '#ffcf7a', alpha: 1 - k }));
  glowSpot(c, W * .2, H * .3, 600, '#ffcf7a', .4 * (1 - k));
};
// ============================ MAESTRO ============================
SC.nuke = (c, p) => { // mushroom cloud + shockwave
  const t = p.t, u = p.u; const q = E.outC(clamp(t / 2)); c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#2a2a20'], [1, '#8a6a3a']]); c.fillRect(0, 0, W, H);
  glowSpot(c, W / 2, H * .7, 1600 * q, '#fff0b0', .9 * (1 - q * .6));
  const cx = W / 2, by = H * .78; c.fillStyle = mix('#ffd27a', '#6a5040', q); rr(c, cx - 80 - q * 40, by - 600 * q, 160 + q * 80, 600 * q, 60); c.fill();
  for (let i = 0; i < 10; i++) { const an = i / 10 * TAU + t * .3, R = 260 * q; c.fillStyle = mix('#fff0a0', '#5a4030', q * .9 + hash(i) * .1); ell(c, cx + Math.cos(an) * R, by - 650 * q + Math.sin(an) * R * .4, 220 * q, 150 * q); c.fill(); }
  c.strokeStyle = `rgba(255,240,200,${1 - q})`; c.lineWidth = 30; ell(c, cx, by, 2000 * q, 300 * q); c.stroke();
  skyline(c, H * .84, '#120c08', 51); drift(c, t, { n: 80, seed: 3, col: '#ffcf7a', size: 3, vx: 300, vy: -30, alpha: .5 });
};
SC.ash = (c, p) => { // ash city with ash rain; a:{debris}
  const t = p.t, u = p.u, a = p.a; c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#3a3832'], [1, '#77705e']]); c.fillRect(0, 0, W, H);
  cam(c, { x: lerp(80, -80, u) }, () => { const r = mulberry(14); for (let i = 0; i < 14; i++) { const x = i * 150 - 100, h = 200 + r() * 400; c.fillStyle = mix('#2a2822', '#4a463c', r()); poly(c, [[x, H * .85], [x, H * .85 - h], [x + 40, H * .85 - h - 30 * r()], [x + 90, H * .85 - h + 60], [x + 140, H * .85 - h * .6], [x + 140, H * .85]]); c.fill(); }
    ground(c, H * .82, '#4a463c', '#1c1a16');
    if (a.debris) { drawShield(c, W * .38, H * .86, 110, .6, false); c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = '#000'; c.globalAlpha = .6; circ(c, W * .38, H * .86, 112); c.fill(); c.restore(); c.fillStyle = '#7a1a1a'; rr(c, W * .58, H * .84, 160, 90, 40); c.fill(); c.fillStyle = '#c9a03a'; rr(c, W * .6, H * .855, 60, 22, 8); c.fill(); }
  });
  drift(c, t, { n: 200, seed: 8, col: '#cfc8b8', size: 2.5, vx: 15, vy: 60, alpha: .6 });
};
SC.giant = (c, p) => { // green-glowing giant silhouette grows
  const t = p.t, u = p.u, a = p.a; clear(c, '#0a0f08'); c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#1a2414'], [1, '#050704']]); c.fillRect(0, 0, W, H);
  const g = lerp(.5, 1.1, E.ioQ(u)); glowSpot(c, W / 2, H * .55, 1000 * g, '#7dff3a', .5);
  if (IMGCUT[a.k || 'maestro']) { const sil = silhouette(a.k || 'maestro', '#081004'); const h2 = H * 1.3 * g, w2 = h2 * sil.width / sil.height; c.save(); c.shadowColor = '#9dff5a'; c.shadowBlur = 60 * S; c.drawImage(sil, W / 2 - w2 / 2, H + 80 - h2, w2, h2); c.restore(); }
  else person(c, W / 2, H, { k: 'maestro', h: 900 * g, col: '#081004', glow: '#9dff5a', glowR: 80 });
  drift(c, t, { n: 70, seed: 6, col: '#9dff5a', size: 3, glow: true, alpha: .5 });
};
SC.dystopia = (c, p) => { // futuristic city on ruins, searchlights; camera rises
  const t = p.t, u = p.u; c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#0a120c'], [1, '#2a3424']]); c.fillRect(0, 0, W, H);
  cam(c, { y: lerp(220, -40, E.ioQ(u)), z: 1.05 }, () => {
    for (let i = 0; i < 4; i++) { const a = Math.sin(t * .6 + i * 1.7) * .5; c.save(); c.translate(W * (.15 + i * .25), H * .8); c.rotate(a - Math.PI / 2); c.globalCompositeOperation = 'lighter'; c.fillStyle = lg(c, 0, 0, 1400, 0, [[0, 'rgba(190,255,150,.35)'], [1, 'rgba(190,255,150,0)']]); poly(c, [[0, 0], [1400, -120], [1400, 120]]); c.fill(); c.restore(); }
    c.fillStyle = '#0c140c'; for (let i = 0; i < 7; i++) { const x = W * (.1 + i * .13), h = 300 + hash(i) * 400; poly(c, [[x - 80, H * .9], [x - 40, H * .9 - h], [x, H * .9 - h - 120], [x + 40, H * .9 - h], [x + 80, H * .9]]); c.fill(); for (let k = 0; k < 8; k++) { c.fillStyle = '#7dff3a'; c.globalAlpha = .5; c.fillRect(x - 20, H * .9 - h + k * 40, 40, 6); c.globalAlpha = 1; c.fillStyle = '#0c140c'; } }
    puppet(c, 'maestro', W * .5, H * .9, H * .95, { t, dark: .6, rim: '#7dff3a', glow: '#3a8a1a' });
    ground(c, H * .88, '#1a1c14', '#050604');
  });
};
function hulkFist(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); glowSpot(c, 0, 0, 400, '#7dff3a', .4); c.fillStyle = '#16240e'; rr(c, -200, -140, 400, 280, 70); c.fill(); c.strokeStyle = '#7dff3a'; c.lineWidth = 8; c.stroke(); c.restore(); }
SC.trophy = (c, p) => { // trophy hall: shield, helmet, cape behind glass, lateral pan
  const t = p.t, u = p.u; clear(c, '#0b0d0a'); c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#1a2016'], [1, '#050604']]); c.fillRect(0, 0, W, H);
  cam(c, { x: lerp(400, -400, E.ioQ(u)) }, () => { for (let i = 0; i < 5; i++) { const x = -300 + i * 600; glowSpot(c, x + 200, H * .2, 500, '#cfffb0', .2); c.fillStyle = 'rgba(140,200,160,.12)'; c.fillRect(x, H * .2, 400, 600); c.strokeStyle = 'rgba(200,255,220,.4)'; c.lineWidth = 4; c.strokeRect(x, H * .2, 400, 600); c.fillStyle = '#1e241a'; c.fillRect(x - 20, H * .2 + 600, 440, 80);
    const P = [['p_hammer1', -1.2, 300], ['p_shield4', 0, 300], ['p_simarmor', 0, 520], ['p_shield1', .1, 340], ['c_oml_stand', 0, 0]][i];
    if (P[2]) prop(c, P[0], x + 200, H * .5 + Math.sin(t * 1.5 + i) * 8, P[2], { rot: P[1] + Math.sin(t + i) * .03, glow: 'rgba(200,255,200,.35)' });
    else puppet(c, 'c_wolverine', x + 200, H * .8, 520, { t, dark: .5, rim: '#cfffb0' });
    c.fillStyle = 'rgba(255,255,255,.08)'; poly(c, [[x, H * .2], [x + 120, H * .2], [x, H * .5]]); c.fill(); } });
};
SC.dust = (c, p) => { // rebels' silhouettes disintegrate into dust
  const t = p.t, u = p.u; clear(c, '#0d100c'); c.fillStyle = rg(c, W / 2, H * .5, 0, 1000, [[0, '#2a3420'], [1, '#050604']]); c.fillRect(0, 0, W, H); ground(c, H * .82, '#1a1c14', '#050604');
  for (let i = 0; i < 5; i++) { const q = clamp(u * 1.6 - i * .12); const x = W * (.2 + i * .15); if (q < .5) person(c, x, H * .84, { k: ['c_cyclops','c_storm','c_hydra_agent','c_sue','c_nightcrawler'][i % 5], h: 380, col: '#06080a', rim: '#9dff5a', alpha: 1 - q * 2 }); burst(c, q, x, H * .7, { n: 60, col: '#9a9a80', speed: 400, size: 5, seed: i + 3, grav: -200 }); }
  hulkFist(c, W * .5, H * .1, .3, t);
};
SC.bunker = (c, p) => { // rebels in a basement around a lamp
  const t = p.t, u = p.u; clear(c, '#0c0906'); const sw = Math.sin(t * 1.4) * .15; c.save(); c.translate(W / 2, 0); c.rotate(sw); c.strokeStyle = '#3a2a1a'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 260); c.stroke(); glowSpot(c, 0, 280, 900, '#ffcf7a', .55); c.fillStyle = '#ffe0a0'; ell(c, 0, 275, 40, 26); c.fill(); c.restore();
  ground(c, H * .82, '#2a1e12', '#0a0604');
  cam(c, { z: 1 + u * .1 }, () => [[.25, 1, 400], [.4, -1, 360], [.62, 1, 380], [.76, -1, 420]].forEach(([x, f, h], i) => person(c, W * x, H * .86, { k: ['c_storm','c_cyclops','c_sue','c_nightcrawler'][i % 4], h, col: '#120c08', rim: '#ffcf7a', facing: f, coat: i % 2 === 0, hat: i === 3 })));
};
SC.clash = (c, p) => { // two giants collide, ground cracks
  const t = p.t, u = p.u; clear(c, '#0e120a'); c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#2a3020'], [1, '#5a5038']]); c.fillRect(0, 0, W, H);
  const q = E.inC(clamp(t / .5)); ground(c, H * .82, '#4a4030', '#1a160e');
  person(c, lerp(W * .1, W * .4, q), H * .86, { k: 'hulk_classic', h: 720, col: '#1a3a10', rim: '#9dff5a', pose: q < 1 ? 'run' : 'push', ph: t * 8 });
  person(c, lerp(W * .9, W * .6, q), H * .86, { k: 'maestro', h: 760, col: '#2a2a18', rim: '#c8ff9a', pose: q < 1 ? 'run' : 'push', ph: t * 8 + 1, facing: -1 });
  if (q >= 1) { const k = clamp((t - .5) / 1); glowSpot(c, W / 2, H * .4, 900 * E.outC(k), '#ffffff', (1 - k)); c.strokeStyle = '#0a0806'; c.lineWidth = 14; const r = mulberry(4); for (let j = 0; j < 5; j++) { c.beginPath(); let x = W / 2, y = H * .85; c.moveTo(x, y); for (let i = 0; i < 8; i++) { x += (j - 2) * 60 * E.outC(k) + (r() - .5) * 40; y += 20 + r() * 20; c.lineTo(x, y); } c.stroke(); } burst(c, k, W / 2, H * .82, { n: 70, col: '#7a6a4a', speed: 900, size: 10, seed: 6, shard: true, grav: 800 }); }
};
SC.bomb = (c, p) => { // desert test site, gamma bomb tower, countdown
  const t = p.t, u = p.u; c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#3a5070'], [1, '#e8c890']]); c.fillRect(0, 0, W, H); ground(c, H * .75, '#c9a066', '#7a5a34');
  cam(c, { z: 1 + u * .2, cy: H * .6 }, () => { c.strokeStyle = '#3a2a1a'; c.lineWidth = 8; const x = W / 2; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(x - 90 + i * 4, H * .76 - i * 40); c.lineTo(x + 90 - i * 4, H * .76 - i * 40 - 40); c.stroke(); } c.beginPath(); c.moveTo(x - 90, H * .76); c.lineTo(x - 40, H * .28); c.moveTo(x + 90, H * .76); c.lineTo(x + 40, H * .28); c.stroke(); c.fillStyle = '#5a6a4a'; rr(c, x - 80, H * .2, 160, 100, 30); c.fill(); });
  const n = Math.max(0, 3 - Math.floor(u * 3.2)); ctext(c, String(n), W * .85, H * .18, { size: 180, fam: F.mono, w: 400, fill: '#ff3a2a', stroke: '#111', sw: 6 });
};
// ============================ SUPERIOR IRON MAN ============================
SC.mask = (c, p) => { // PNG Superior armour paper puppet: extreme close-up on the helmet, eyes glow, cold glint; a:{dim}
  const t = p.t, u = p.u, a = p.a; clear(c, '#0c0e14'); c.fillStyle = rg(c, W / 2, H / 2, 0, 1000, [[0, a.dim ? '#14161e' : '#2a2c38'], [1, '#06070a']]); c.fillRect(0, 0, W, H); if (!a.dim) hud(c, t, '#f0c75e');
  const hh = H * 3.6, z = 1 + u * .1; c.save(); c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45);
  puppet(c, 'p_simarmor', W * (a.x ?? .63), H * .38 + hh * .9, hh, { t, rim: a.dim ? '#3a4a6a' : '#f0c75e', dark: a.dim ? .75 : 0, jitter: .6 });
  c.restore();
  if (!a.dim) { const gx = lerp(-W * .3, W * 1.3, (t * .5) % 1); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = lg(c, gx - 120, 0, gx + 120, 0, [[0, 'rgba(255,255,255,0)'], [.5, 'rgba(255,250,230,.25)'], [1, 'rgba(255,255,255,0)']]); c.fillRect(0, 0, W, H); c.restore(); }
};
SC.contract = (c, p) => { // a hand offers a contract: "ҚОЛ ҚОЙ" blinking
  const t = p.t, u = p.u, a = p.a; clear(c, '#0e0f14'); c.fillStyle = rg(c, W / 2, H / 2, 0, 1000, [[0, '#3a3424'], [1, '#07080b']]); c.fillRect(0, 0, W, H);
  const q = E.outC(clamp(t / .6)); c.save(); c.translate(lerp(W * 1.2, W * .55, q), H * .55); c.rotate(-.08);
  c.fillStyle = lg(c, 0, -60, 0, 60, [[0, '#f4f2ec'], [1, '#a0a6b2']]); rr(c, 200, -70, 900, 140, 60); c.fill(); c.fillStyle = '#c9a03a'; rr(c, 120, -90, 160, 180, 50); c.fill();
  c.fillStyle = PAPER; c.save(); c.rotate(.05); c.fillRect(-420, -300, 560, 640); c.fillStyle = '#2a2018'; ctext(c, 'КЕЛІСІМ-ШАРТ', -140, -240, { size: 46, fam: F.title, fill: '#2a2018', shadow: false });
  for (let i = 0; i < 9; i++) { c.fillStyle = '#7a6a58'; c.fillRect(-380, -170 + i * 40, 480 - (i % 3) * 60, 12); }
  const bl = a.blink ? (Math.sin(t * 8) > 0 ? 1 : .3) : 1; c.globalAlpha = bl; c.strokeStyle = '#c0392b'; c.lineWidth = 6; c.strokeRect(-380, 220, 480, 80); ctext(c, 'ҚОЛ ҚОЙ ✍', -140, 262, { size: 48, fam: F.title, fill: '#c0392b', shadow: false }); c.restore();
  c.restore();
};
SC.spell = (c, p) => { // giant spell circle in the sky over hero/villain silhouettes; a:{invert}
  const t = p.t, u = p.u, a = p.a; nightSky(c, t, '#0a0a18', '#2a1a3a', false); skyline(c, H * .9, '#0a0a12', 61);
  drawSigil(c, W / 2, H * .35, 520 + u * 60, t * .6, .9, '#ffcf6a');
  const flip = a.invert ? E.ioC(clamp((u - .2) * 1.6)) : 0;
  for (let i = 0; i < 8; i++) { const good = i < 4, warm = good ? '#ffcf7a' : '#ff3030', cold = good ? '#ff3030' : '#ffcf7a', col = flip > .5 ? cold : warm; const x = W * (.12 + i * .108);
    c.save(); c.translate(x, H * .9); c.scale(1, Math.abs(Math.cos(flip * Math.PI)) * (flip > .5 ? -1 : 1) || .02); person(c, 0, 0, { k: ['c_cap_ohotmu2','m_hydra_cap_06','c_wolverine','c_redskull','c_storm','c_mysterio','c_thor'][i % 7], h: 300, col: '#050308', rim: col, glow: col, glowR: 20, helmet: i === 1 ? 'cap' : null, cape: i === 6, ears: i === 2 }); c.restore(); }
};
SC.bridge = (c, p) => { // Golden-Gate-like bridge in neon night
  const t = p.t, u = p.u; nightSky(c, t, '#05070f', '#1c2240', false); cam(c, { x: lerp(150, -150, E.ioQ(u)) }, () => {
    skyline(c, H * .7, '#0d1020', 81, t, { win: '#ffe39a', lit: .5 }); c.fillStyle = '#0a0c18'; c.fillRect(-300, H * .72, W + 600, H);
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,220,150,${.3 * hash(i)})`; c.fillRect(-300 + i * 70, H * .74 + Math.sin(t * 2 + i) * 6, 40, 3); }
    c.strokeStyle = '#c0442a'; c.lineWidth = 22; [W * .3, W * .7].forEach(x => { c.beginPath(); c.moveTo(x, H * .78); c.lineTo(x, H * .2); c.stroke(); }); c.lineWidth = 8; c.beginPath(); c.moveTo(-300, H * .6); c.quadraticCurveTo(W * .3, H * .18, W * .5, H * .5); c.quadraticCurveTo(W * .7, H * .18, W + 300, H * .6); c.stroke();
    c.fillStyle = '#c0442a'; c.fillRect(-300, H * .62, W + 600, 20); for (let i = 0; i < 30; i++) { const x = -300 + ((i * 140 + t * 300) % (W + 600)); glowSpot(c, x, H * .615, 30, i % 2 ? '#ffffff' : '#ff3030', .8); } });
};
SC.billboard = (c, p) => { // giant EXTREMIS billboard + crowd
  const t = p.t, u = p.u; nightSky(c, t, '#06070e', '#1c2038', false); skyline(c, H * .85, '#0c0e18', 91, t, { win: '#ffe39a', lit: .3 });
  cam(c, { z: 1 + u * .1, cy: H * .45 }, () => { c.fillStyle = '#1c1e28'; c.fillRect(W * .2 - 20, H * .1 - 20, W * .6 + 40, H * .5 + 40); c.fillStyle = lg(c, W * .2, 0, W * .8, 0, [[0, '#f0c75e'], [1, '#fff3c8']]); c.fillRect(W * .2, H * .1, W * .6, H * .5);
    ctext(c, 'ЭКСТРЕМИС', W * .5, H * .28, { size: 170, fam: F.title, fill: '#1a1408', shadow: false }); ctext(c, 'ЖАҢА СЕН. БІРІНШІ КҮНІ — ТЕГІН', W * .5, H * .46, { size: 50, fam: F.title, w: 500, fill: '#3a2a10', shadow: false });
    glowSpot(c, W * .5, H * .35, 900, '#fff1c0', .3 + .1 * Math.sin(t * 5)); });
  for (let i = 0; i < 46; i++) { const x = (i / 46) * W + hash(i) * 20, y = H + 30 + hash(i * 3) * 80; c.fillStyle = '#050508'; ell(c, x, y - 140, 30, 36); c.fill(); rr(c, x - 52, y - 108, 104, 200, 36); c.fill(); if (i % 4 === 0) { c.fillStyle = '#ffe39a'; c.globalAlpha = .7; c.fillRect(x + 20, y - 230 - Math.abs(Math.sin(t * 3 + i)) * 20, 26, 44); c.globalAlpha = 1; } }
};
SC.phone = (c, p) => { // phone UI: subscribe button pressed / invoices / notifications; a:{mode:'join'|'bill'|'subs'}
  const t = p.t, u = p.u, a = p.a; clear(c, '#0e0f14'); c.fillStyle = rg(c, W / 2, H / 2, 0, 1000, [[0, a.mode === 'bill' ? '#4a1414' : '#2a2a3a'], [1, '#05060a']]); c.fillRect(0, 0, W, H);
  const z = (a.mode === 'subs' ? 1.25 - u * .35 : 1 + u * .08); c.save(); c.translate(W / 2, H / 2 + 20); c.scale(z, z);
  c.fillStyle = '#111318'; rr(c, -270, -480, 540, 960, 60); c.fill(); c.fillStyle = '#f2efe8'; rr(c, -245, -440, 490, 880, 30); c.fill();
  if (a.mode === 'join') { ctext(c, 'ЭКСТРЕМИС', 0, -320, { size: 70, fam: F.title, fill: '#c9a03a', shadow: false }); ['✓ Аурудан айығу', '✓ Әдемі жүз', '✓ Жас дене'].forEach((s, i) => ctext(c, s, -200, -180 + i * 80, { size: 44, fam: F.body, w: 700, fill: '#2a2a30', shadow: false, align: 'left' }));
    const pr = t > p.d * .45; c.fillStyle = pr ? '#2a8a4a' : '#c9a03a'; rr(c, -200, 160, 400, 120, 30); c.fill(); ctext(c, pr ? 'ҚОСЫЛДЫ ✓' : 'ҚОСЫЛУ', 0, 220, { size: 60, fam: F.title, fill: '#fff', shadow: false });
    const fx2 = lerp(300, 40, E.ioQ(clamp(t / (p.d * .45)))), fy2 = lerp(500, 240, E.ioQ(clamp(t / (p.d * .45)))); c.fillStyle = 'rgba(230,190,160,.95)'; rr(c, fx2 - 40, fy2, 90, 300, 40); c.fill(); if (pr) { c.strokeStyle = '#2a8a4a'; c.lineWidth = 6; circ(c, 0, 220, 60 + (t - p.d * .45) * 600); c.globalAlpha = Math.max(0, 1 - (t - p.d * .45) * 2); c.stroke(); c.globalAlpha = 1; } }
  if (a.mode === 'bill') { ctext(c, 'ШОТ', 0, -340, { size: 90, fam: F.title, fill: '#c0392b', shadow: false }); ['Жүз: 2 990 ₸/күн', 'Дене: 4 990 ₸/күн', 'Денсаулық: 9 990 ₸/күн'].forEach((s, i) => { const q = clamp((t - i * .3) / .3); c.globalAlpha = q; ctext(c, s, -200, -200 + i * 90, { size: 40, fam: F.body, w: 700, fill: '#2a2a30', shadow: false, align: 'left', maxW: 400 }); c.globalAlpha = 1; });
    c.fillStyle = '#c0392b'; rr(c, -200, 160, 400, 120, 30); c.fill(); ctext(c, 'ТӨЛЕ', 0, 220, { size: 70, fam: F.title, fill: '#fff', shadow: false }); }
  if (a.mode === 'subs') { for (let i = 0; i < 7; i++) { const q = clamp((t - i * .25) / .25); if (q <= 0) continue; c.save(); c.globalAlpha = q; c.translate(0, -380 + i * 115 + (1 - E.outB(q)) * -40); c.fillStyle = '#fff'; c.shadowColor = 'rgba(0,0,0,.2)'; c.shadowBlur = 10 * S; rr(c, -225, 0, 450, 100, 20); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = ['#c0392b', '#3d5a80', '#c9a03a', '#2a8a4a'][i % 4]; rr(c, -205, 20, 60, 60, 14); c.fill();
      ctext(c, ['Жазылым ұзартылды', 'Төлем: 4 990 ₸', 'Premium+ қосылды', 'Шотыңыз дайын', 'Автотөлем қосулы', 'Баға өсті +20%', 'Жазылымды тоқтату?'][i], -125, 50, { size: 30, fam: F.body, w: 700, fill: '#2a2a30', shadow: false, align: 'left', maxW: 330 }); c.restore(); } }
  c.restore();
};
SC.windows = (c, p) => { // city windows light up in a wave (gold) or black out; a:{mode:'on'|'off'}
  const t = p.t, u = p.u, a = p.a; nightSky(c, t, '#05060c', '#141828', false);
  const cols = 34, rows = 18, gw = W / cols, gh = H * .8 / rows;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const d = Math.hypot(i - cols / 2, j - rows) / 30; let on = a.mode === 'on' ? u * 1.4 > d + hash2(i, j) * .2 : !(t > .35 + hash2(i, j) * .3); if (a.mode === 'on' && hash2(i * 3, j) < .15) on = false;
    c.fillStyle = on ? (a.mode === 'on' ? '#ffd86a' : '#ffd86a') : '#10121c'; c.fillRect(i * gw + 6, H * .2 + j * gh + 6, gw - 12, gh - 12); if (on) glowSpot(c, i * gw + gw / 2, H * .2 + j * gh + gh / 2, 40, '#ffd86a', .15); }
  if (a.mode === 'off' && t > .3) { c.fillStyle = `rgba(0,0,0,${clamp((t - .3) * 1.5) * .6})`; c.fillRect(0, 0, W, H); }
};
SC.strings = (c, p) => { // people as puppets on gold strings from a gauntlet above
  const t = p.t, u = p.u; clear(c, '#0b0c12'); c.fillStyle = rg(c, W / 2, 0, 0, 1200, [[0, '#3a3420'], [1, '#06070a']]); c.fillRect(0, 0, W, H);
  c.fillStyle = lg(c, 0, -60, 0, 60, [[0, '#f4f2ec'], [1, '#a0a6b2']]); rr(c, W * .25, 60, W * .5, 120, 50); c.fill();
  for (let i = 0; i < 7; i++) { const x = W * (.15 + i * .117), sway = Math.sin(t * 2 + i) * 20, y = H * .9 + Math.sin(t * 3 + i) * 15; c.strokeStyle = 'rgba(255,220,130,.7)'; c.lineWidth = 2; [[-.05, -.82], [.05, -.82], [0, -.95]].forEach(([dx, dy]) => { c.beginPath(); c.moveTo(W * .3 + i * W * .067, 170); c.lineTo(x + sway + dx * 360, y + dy * 360); c.stroke(); }); person(c, x + sway, y, { k: ['c_storm','c_cyclops','c_sue','c_nightcrawler'][((x / 300) | 0) % 4], h: 360, col: '#06070a', rim: '#ffd27a', pose: 'hang', rot: sway * .004 }); }
};
SC.palm = (c, p) => { // PNG armour: camera on the raised open palm, repulsor charging (no shot fired)
  const t = p.t, u = p.u; clear(c, '#0c0e14'); c.fillStyle = rg(c, W / 2, H / 2, 0, 1000, [[0, '#2a2c38'], [1, '#06070a']]); c.fillRect(0, 0, W, H); hud(c, t, '#cfe8ff');
  const hh = H * 3.0, z = 1 + u * .14; c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2);
  puppet(c, 'p_simarmor', W * .2, H * .2 + hh * .92, hh, { t, rim: '#cfe8ff', jitter: .6 });
  c.restore();
  const g = .5 + .3 * Math.sin(t * 5) + u * .3; glowSpot(c, W * .6, H * .3, 380 + u * 200, '#cfe8ff', .5 * g); c.fillStyle = `rgba(240,250,255,${.6 * g})`; circ(c, W * .6, H * .3, 30 + u * 20); c.fill();
};
