// sc_hook.js — hook: night store robbery, morgue, midnight clock, the sheet moves, Hulk rises through the wall.
'use strict';
// generic self-drawn human silhouette (no Marvel character), drawn as ONE solid shape with tapered limbs and a rim glow
// pose 'stand'|'gun'|'hands'|'run'; o:{rot,flip,col,rim,hood,t}
function man(c, x, y, h, o = {}) {
  const pose = o.pose || 'stand', t = o.t || 0, sw = pose === 'run' ? Math.sin(t * 9) : Math.sin(t * 1.3) * .08;
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(o.flip ? -h / 100 : h / 100, h / 100);
  const P = new Path2D();
  const seg = (x1, y1, x2, y2, w1, w2) => { const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    P.moveTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2); P.lineTo(x2 + nx * w2 / 2, y2 + ny * w2 / 2); P.lineTo(x2 - nx * w2 / 2, y2 - ny * w2 / 2); P.lineTo(x1 - nx * w1 / 2, y1 - ny * w1 / 2); P.closePath();
    P.moveTo(x2 + w2 / 2, y2); P.arc(x2, y2, w2 / 2, 0, TAU); P.moveTo(x1 + w1 / 2, y1); P.arc(x1, y1, w1 / 2, 0, TAU); };
  const limb = (a, b, cc, w1, w2, w3) => { seg(a[0], a[1], b[0], b[1], w1, w2); seg(b[0], b[1], cc[0], cc[1], w2, w3); };
  // head + neck (+hood)
  P.moveTo(6.6, -93); P.ellipse(0, -93, 6.4, 7.6, 0, 0, TAU); seg(0, -86, 0, -82, 5.5, 6);
  if (o.hood) { P.moveTo(-8, -84); P.bezierCurveTo(-11, -96, -6, -104, 1, -104); P.bezierCurveTo(8, -104, 11, -95, 8, -84); P.closePath(); }
  // torso (jacket) + hips
  P.moveTo(-13.5, -82); P.bezierCurveTo(-15, -70, -11.5, -58, -10.5, -46); P.lineTo(10.5, -46); P.bezierCurveTo(11.5, -58, 15, -70, 13.5, -82); P.bezierCurveTo(6, -85, -6, -85, -13.5, -82); P.closePath();
  // legs
  limb([-5, -47], [-6 - sw * 9, -24], [-6.5 - sw * 12, -3], 9.5, 7, 5); limb([5, -47], [6 + sw * 9, -24], [6.5 + sw * 12, -3], 9.5, 7, 5);
  P.moveTo(-6.5 - sw * 12 + 7, -1.5); P.ellipse(-4 - sw * 12, -1.5, 6.5, 2.6, 0, 0, TAU); P.moveTo(6.5 + sw * 12 + 9, -1.5); P.ellipse(9 + sw * 12, -1.5, 6.5, 2.6, 0, 0, TAU);
  // arms
  if (pose === 'gun') { limb([-12, -79], [-17, -62], [-12, -50], 6.5, 5.5, 4.5); limb([12, -79], [30, -77.5], [50, -77], 6.5, 5.5, 4.5);
    P.rect(47, -81.5, 21, 6.5); P.rect(49, -76, 5.5, 9); }
  else if (pose === 'hands') { limb([-12, -79], [-22, -88], [-23, -104], 6.5, 5.5, 4.5); limb([12, -79], [22, -88], [23, -104], 6.5, 5.5, 4.5); }
  else { limb([-12.5, -79], [-15.5 + sw * 10, -62], [-14.5 + sw * 14, -46], 6.5, 5.5, 4.5); limb([12.5, -79], [15.5 - sw * 10, -62], [14.5 - sw * 14, -46], 6.5, 5.5, 4.5); }
  const col = o.col || '#05030a';
  if (o.rim) { c.save(); c.shadowColor = o.rim; c.shadowBlur = 26 * S; c.fillStyle = o.rim; c.fill(P, 'nonzero'); c.restore(); c.save(); c.translate(o.flip ? -.9 : .9, .6); c.fillStyle = col; c.fill(P, 'nonzero'); c.restore(); }
  c.fillStyle = lg(c, 0, -104, 0, 0, [[0, mix(col, '#ffffff', .07)], [1, col]]); c.fill(P, 'nonzero');
  c.restore();
}
function rain(c, t, a = .35, n = 160, ang = .18) { const r = mulberry(5); c.save(); c.strokeStyle = `rgba(190,200,255,${a})`; c.lineWidth = 1.5; for (let i = 0; i < n; i++) { const x = (r() * (W + 300) + t * 300 * ang) % (W + 300) - 150, y = (r() * H + t * 1400 * (.7 + r() * .5)) % (H + 100) - 50; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 40 * ang, y + 40); c.stroke(); } c.restore(); }
function neon(c, txt, x, y, size, col, on) { c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; font(c, size, F.body, 900); c.shadowColor = col; c.shadowBlur = (on ? 40 : 4) * S; c.fillStyle = on ? '#fff' : rgba(col, .25); c.strokeStyle = col; c.lineWidth = 6; c.strokeText(txt, x, y); c.fillText(txt, x, y); c.restore(); }

SC.store = (c, p) => { // exterior / interior of the night store
  const t = p.t, u = p.u, v = p.a.view || 'out';
  if (v === 'out') {
    stage(c, p, 'night'); cam(c, { z: lerp(1, 1.12, u), cy: H * .55 }, () => {
      c.fillStyle = '#0c0a1c'; c.fillRect(W * .18, H * .3, W * .64, H * .62); // building
      const on = hash(Math.floor(t * 12)) > .12; neon(c, '24/7 ДҮКЕН', W / 2, H * .38, 96, '#ff2a6a', on);
      c.fillStyle = lg(c, 0, H * .5, 0, H * .92, [[0, 'rgba(255,220,150,.9)'], [1, 'rgba(255,170,90,.6)']]); c.fillRect(W * .26, H * .5, W * .48, H * .4);
      c.fillStyle = '#2a1c18'; for (let i = 0; i < 4; i++) c.fillRect(W * .28 + i * W * .12, H * .62, W * .09, H * .28);
      man(c, W * .62, H * .9, 300, { pose: 'stand', col: '#100a08', t }); glowSpot(c, W / 2, H * .7, 700, '#ffb070', .25);
    });
    rain(c, t);
  } else {
    sky(c, ['#1a1420', '#2a2028', '#100c10']); cam(c, { z: lerp(1.08, 1, u), x: lerp(-60, 60, u) }, () => {
      for (let s = 0; s < 4; s++) { const y = 260 + s * 170; c.fillStyle = '#3a2a22'; c.fillRect(0, y + 120, W, 16); for (let i = 0; i < 26; i++) { c.fillStyle = ['#c0392b', '#e8a948', '#3d7a5a', '#2a5aa0', '#d8d0c0'][(i * 7 + s * 3) % 5]; c.fillRect(30 + i * 74, y + 40 + (i % 3) * 8, 56, 80 - (i % 3) * 8); } }
      c.fillStyle = '#1a1210'; c.fillRect(W * .55, H * .68, W * .45, H * .32); c.fillStyle = '#2a2a30'; c.fillRect(W * .7, H * .58, 180, 110); c.fillStyle = '#7dff9a'; c.fillRect(W * .72, H * .6, 120, 30);
    });
    glowSpot(c, W * .5, 0, 900, '#fff2d0', .25 + .1 * (hash(Math.floor(t * 20)) > .9 ? 0 : 1));
  }
};
SC.robber = (c, p) => { // masked robber silhouette aims the gun, crash zoom; a.flash = muzzle flash
  const t = p.t, u = p.u, a = p.a; sky(c, ['#1a1018', '#2a1820', '#120a0e']);
  glowSpot(c, W * .3, H * .3, 900, '#ffcf8a', .25);
  const z = a.close ? lerp(1.6, 2.0, E.outC(u)) : lerp(1, 1.25, E.outX(clamp(u * 2)));
  cam(c, { z, cx: W * .62, cy: H * .45 }, () => { man(c, W * .42, H * 1.02, 760, { pose: 'gun', col: '#06040a', hood: true, rim: '#ff9a6a' }); });
  if (a.flash && t < .12) { c.save(); c.globalCompositeOperation = 'lighter'; const fx = W * .62 + (a.close ? 260 : 120); glowSpot(c, fx, H * .45, 700, '#fff1b0', 1); starburst(c, fx, H * .45, 40, 200, 9, t * 9, 'rgba(255,240,180,.9)'); c.restore(); }
};
SC.shell = (c, p) => { // slow-motion casing spinning down
  const t = p.t, u = p.u; sky(c, ['#0a0608', '#1a0f12', '#2a1418']); glowSpot(c, W * .5, H * .4, 600, '#ffb070', .2);
  const x = lerp(W * .35, W * .62, u), y = lerp(H * .2, H * .78, E.inQ(u)), r = t * 5;
  c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = lg(c, -60, 0, 60, 0, [[0, '#7a5a1a'], [.5, '#ffd77a'], [1, '#7a5a1a']]); rr(c, -26, -80, 52, 160, 10); c.fill(); c.fillStyle = '#5a3a10'; c.fillRect(-30, 64, 60, 18); c.restore();
  c.fillStyle = '#0d0a0a'; c.fillRect(0, H * .82, W, H * .18); drift(c, t, { n: 40, seed: 4, col: '#ffcf8a', size: 2, glow: true, vy: -10, alpha: .4 });
};
SC.fall = (c, p) => { // an ordinary man falls backwards, red light
  const t = p.t, u = p.u; sky(c, ['#2a0508', '#5a0a10', '#1a0204']); glowSpot(c, W * .5, H * .3, 800, '#ff2a2a', .3);
  const rot = -E.inQ(clamp(u * 1.3)) * 1.35; man(c, W * .52, H * .95, 640, { rot, col: '#060203', rim: '#ff3030', t: 0 });
  c.fillStyle = '#0a0203'; c.fillRect(0, H * .95, W, H * .05);
};
SC.ecg = (c, p) => { // heart monitor: beats then flatline
  const t = p.t, a = p.a; clear(c, '#020806'); c.strokeStyle = 'rgba(40,255,140,.12)'; c.lineWidth = 1; for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  const flat = a.flatAt ?? 1.0, head = (t * 700) % (W + 200);
  c.save(); c.strokeStyle = '#3aff8a'; c.shadowColor = '#3aff8a'; c.shadowBlur = 20 * S; c.lineWidth = 6; c.beginPath();
  for (let x = 0; x <= head && x <= W; x += 6) { const tt = x / 700; let y = H / 2; if (tt < flat) { const ph = (tt * 1.4) % 1; if (ph > .4 && ph < .44) y -= 260; else if (ph > .44 && ph < .48) y += 150; else if (ph > .5 && ph < .6) y -= 30 * Math.sin((ph - .5) * 31); } x ? c.lineTo(x, y) : c.moveTo(x, y); }
  c.stroke(); c.restore(); glowSpot(c, Math.min(head, W), H / 2, 80, '#3aff8a', .8);
  if (t > flat) ctext(c, '0', W * .86, H * .2, { size: 150, fam: F.body, w: 900, fill: '#3aff8a', shadow: false });
};
SC.dossier = (c, p) => { // paper dossier with photo, clip, typed lines, stamp
  const a = p.a, t = p.t, u = p.u, pal = p.pal; stage(c, p, a.set || 'red');
  cam(c, { z: lerp(1.05, 1.15, u), r: lerp(-2, 0, u) }, () => {
    c.save(); c.translate(W / 2, H * .55); c.rotate(-.04); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 50 * S; c.fillStyle = '#d9c9a3'; c.fillRect(-620, -380, 1240, 760); c.shadowColor = 'transparent'; c.globalAlpha = .25; c.drawImage(PAPERTEX.canvas, -620, -380, 1240, 760); c.globalAlpha = 1;
    card(c, a.k, -330, -20, 560, { rot: .03, maxW: 480 });
    c.fillStyle = '#888'; c.fillRect(-420, -330, 26, 90); // clip
    ctext(c, a.name || '', 40, -230, { size: 72, fam: F.body, w: 900, fill: '#1a1410', align: 'left', shadow: false, maxW: 540 });
    (a.lines || []).forEach((l, i) => { const q = clamp((t - .2 - i * .25) / .3); ctext(c, l.slice(0, Math.floor(l.length * q)), 40, -120 + i * 80, { size: 40, fam: F.mono, w: 400, fill: '#2a2018', align: 'left', shadow: false }); });
    c.restore();
  });
  if (a.stamp) stamp(c, a.stamp, W * .64, H * .74, clamp((t - (a.st ?? .6)) / .3), { size: 90 });
};
SC.morgue = (c, p) => { // corridor of ceiling lamps + gurney with a white sheet; a.off: lamp goes out
  const t = p.t, u = p.u, a = p.a; clear(c, '#05080a');
  const offAt = a.off ?? 99, dead = t > offAt, fl = t > offAt - .5 && t < offAt ? (hash(Math.floor(t * 30)) > .5) : !dead;
  cam(c, { z: lerp(1, 1.14, u), cy: H * .5 }, () => {
    c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#0f171b'], [.5, '#1c2a30'], [1, '#0a0f12']]); poly(c, [[0, 0], [W, 0], [W * .62, H * .42], [W * .38, H * .42]]); c.fill();
    c.fillStyle = '#141d21'; poly(c, [[0, H], [W, H], [W * .62, H * .58], [W * .38, H * .58]]); c.fill();
    c.fillStyle = '#0d1417'; poly(c, [[0, 0], [W * .38, H * .42], [W * .38, H * .58], [0, H]]); c.fill(); poly(c, [[W, 0], [W * .62, H * .42], [W * .62, H * .58], [W, H]]); c.fill();
    for (let i = 0; i < 5; i++) { const q = i / 5, y = lerp(40, H * .4, q), w = lerp(380, 60, q), on = i === 0 ? fl : !dead; c.fillStyle = on ? '#e8fff8' : '#1a2224'; c.fillRect(W / 2 - w / 2, y, w, 14 * (1 - q) + 3); if (on) glowSpot(c, W / 2, y + 40, 420 * (1 - q) + 60, '#cfffee', .22); }
    // gurney + sheet over a body
    const gy = H * .78; c.fillStyle = '#3a4548'; c.fillRect(W * .28, gy, W * .44, 16); c.fillRect(W * .3, gy, 10, 150); c.fillRect(W * .69, gy, 10, 150);
    c.fillStyle = fl ? '#e9f0ee' : '#5a6466'; c.beginPath(); c.moveTo(W * .27, gy + 6); c.bezierCurveTo(W * .3, gy - 70, W * .38, gy - 60, W * .42, gy - 76); c.bezierCurveTo(W * .5, gy - 70, W * .6, gy - 60, W * .73, gy + 6); c.closePath(); c.fill();
  });
  if (dead) { c.save(); c.fillStyle = `rgba(0,0,0,${clamp((t - offAt) / .2) * .9})`; c.fillRect(0, 0, W, H); c.restore(); }
};
SC.clock = (c, p) => { // midnight clock face macro; hands creep to 12; red moon light
  const t = p.t, u = p.u, a = p.a; stage(c, p, 'red', { mx: W * .85, my: 200, mr: 140 });
  const R = 400, cx = W * .46, cy = H * .55, tick = a.tick ? Math.floor(t * a.tick) : 0;
  cam(c, { z: lerp(a.z0 ?? 1, a.z1 ?? 1.15, E.sine(u)), cx, cy, r: lerp(-2, 2, u) }, () => {
    c.save(); c.shadowColor = '#000'; c.shadowBlur = 60 * S; c.fillStyle = '#e8dcc0'; circ(c, cx, cy, R); c.fill(); c.restore();
    c.strokeStyle = '#2a1a10'; c.lineWidth = 18; circ(c, cx, cy, R); c.stroke();
    for (let i = 0; i < 60; i++) { const an = i / 60 * TAU; c.lineWidth = i % 5 ? 3 : 10; c.beginPath(); c.moveTo(cx + Math.cos(an) * R * .86, cy + Math.sin(an) * R * .86); c.lineTo(cx + Math.cos(an) * R * (i % 5 ? .8 : .74), cy + Math.sin(an) * R * (i % 5 ? .8 : .74)); c.stroke(); }
    font(c, 70, F.body, 900); c.fillStyle = '#2a1a10'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) { const an = i / 12 * TAU - Math.PI / 2; c.fillText(String(i), cx + Math.cos(an) * R * .6, cy + Math.sin(an) * R * .6); }
    const mn = (a.m0 ?? 58) + (a.adv ? tick * .5 : u * 2), mA = mn / 60 * TAU - Math.PI / 2, hA = (11 + mn / 60) / 12 * TAU - Math.PI / 2;
    c.lineCap = 'round'; c.strokeStyle = '#120a06'; c.lineWidth = 22; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(hA) * R * .45, cy + Math.sin(hA) * R * .45); c.stroke();
    c.lineWidth = 12; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(mA) * R * .72, cy + Math.sin(mA) * R * .72); c.stroke();
    const sA = (a.sec0 ?? 50 + tick * 1) / 60 * TAU - Math.PI / 2 + (a.tick ? 0 : t * 1); c.strokeStyle = '#c0182a'; c.lineWidth = 5; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(sA) * R * .8, cy + Math.sin(sA) * R * .8); c.stroke();
    c.fillStyle = '#c0182a'; circ(c, cx, cy, 18); c.fill();
  });
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(200,30,40,.35)'; c.fillRect(0, 0, W, H); c.restore();
};
SC.sheet = (c, p) => { // close-up of the white sheet; something moves under it; a.hand: a green hand slides out
  const t = p.t, u = p.u, a = p.a; clear(c, '#05080a'); glowSpot(c, W * .5, H * .2, 900, '#9fc8c0', .18);
  cam(c, { z: lerp(1, 1.1, u) }, () => {
    const mv = a.move ? Math.sin(t * 5) * 18 * clamp(t / .4) : 0;
    c.fillStyle = lg(c, 0, H * .3, 0, H, [[0, '#d8e2e0'], [1, '#7a8886']]); c.beginPath(); c.moveTo(0, H * .55);
    for (let x = 0; x <= W; x += 40) { const y = H * .5 + Math.sin(x * .004 + 1) * 60 + (Math.abs(x - W * .55) < 260 ? -mv * Math.cos((x - W * .55) / 260 * Math.PI / 2) : 0); c.lineTo(x, y); }
    c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(80,100,100,.35)'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(i * 260, H); c.quadraticCurveTo(i * 260 + 90, H * .7, i * 260 + 40 + mv, H * .55); c.stroke(); }
    if (a.hand) { const q = E.outC(clamp(u * 1.4)), g = a.green ?? 0; const col = mix('#8a8a80', '#3a8a2a', g);
      c.save(); c.translate(W * .45 + q * 120, H * .66); c.rotate(-.2); c.fillStyle = col; rr(c, -260, -40, 260, 80, 30); c.fill();
      for (let f = 0; f < 4; f++) { const ln = 80 + f * 6 - (f === 3 ? 20 : 0), bend = a.flex ? Math.sin(t * 6 + f) * .3 : 0; c.save(); c.translate(-10, -30 + f * 22); c.rotate(bend); rr(c, 0, -9, ln, 18, 9); c.fill(); c.restore(); }
      if (g > 0) { c.strokeStyle = `rgba(160,255,90,${g})`; c.lineWidth = 3; c.shadowColor = '#7dff3a'; c.shadowBlur = 20 * S; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-250, -20 + k * 12); c.bezierCurveTo(-180, -40 + k * 20, -100, 10 + k * 5, -20, -20 + k * 15); c.stroke(); } }
      c.restore(); }
  });
};
SC.veins = (c, p) => { // macro dive: skin -> glowing gamma veins (reference-style inner glow)
  const t = p.t, u = p.u, a = p.a, col = a.col || '#7dff3a'; const g = a.g ?? u;
  clear(c, mix('#5a6a60', '#1a4a14', g)); cam(c, { z: lerp(1, 1.6, E.inQ(u)) }, () => {
    const r = mulberry(7); for (let i = 0; i < 26; i++) { c.save(); c.strokeStyle = rgba(col, .3 + .6 * g); c.shadowColor = col; c.shadowBlur = 30 * S * g; c.lineWidth = 4 + r() * 14; c.beginPath(); let x = r() * W, y = -50; c.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - .5) * 260; y += H / 7; c.lineTo(x, y); } c.stroke(); c.restore(); }
    glowSpot(c, W / 2, H / 2, 700 * (.5 + g), col, .5 * g);
  });
  c.fillStyle = rgba('#000', .15); for (let i = 0; i < 400; i++) { const r2 = mulberry(i); circ(c, r2() * W, r2() * H, 1 + r2() * 3); c.fill(); }
};
SC.grow = (c, p) => { // silhouette grows "two times, three times"; huge shadow on the wall
  const t = p.t, a = p.a, u = p.u; clear(c, '#0a0f0c'); c.fillStyle = lg(c, 0, 0, W, 0, [[0, '#101a14'], [1, '#1d2e22']]); c.fillRect(0, 0, W, H * .82); c.fillStyle = '#060a07'; c.fillRect(0, H * .82, W, H * .18);
  glowSpot(c, W * .2, H * .8, 700, '#7dff3a', .3);
  const s = lerp(a.s0 ?? 1, a.s1 ?? 2, E.outB(clamp(t / .35)));
  if (IMGCUT[a.k || 'h_12']) { c.save(); c.globalAlpha = .55; fig(c, a.k || 'h_12', W * .62, H * .82, H * .45 * s * 1.25, { dark: 1, paper: 0, flip: true, jitter: 0 }); c.restore(); }
  fig(c, a.k || 'h_12', W * .42, H * .9, H * .36 * s, { t, dark: .85, rim: '#7dff3a', paper: 0 });
};
SC.wall = (c, p) => { // morgue wall: cracks then explodes; green light pours through; a.boom time
  const t = p.t, u = p.u, a = p.a, boom = a.boom ?? 99, b = clamp((t - boom) / .9);
  clear(c, '#0b1210'); glowSpot(c, W / 2, H / 2, 900 * b + 1, '#7dff3a', .8 * b);
  const r = mulberry(3), bw = 160, bh = 70;
  for (let y = 0; y < H; y += bh) for (let x = -(y / bh % 2) * bw / 2; x < W; x += bw) {
    const dx = x + bw / 2 - W / 2, dy = y + bh / 2 - H / 2, d = Math.hypot(dx, dy), an = Math.atan2(dy, dx), fly = b > 0 ? E.outC(clamp(b * 1.5 - d / 1400)) * (1400 - d * .3) : 0;
    const sh = t < boom ? clamp(t / boom) * 3 * (hash(x + y + Math.floor(t * 20)) - .5) : 0;
    c.save(); c.translate(x + bw / 2 + Math.cos(an) * fly + sh, y + bh / 2 + Math.sin(an) * fly + fly * fly * .0004); c.rotate(fly * .003 * (r() - .5));
    c.fillStyle = mix('#3a4a44', '#5a6a60', r()); c.fillRect(-bw / 2 + 3, -bh / 2 + 3, bw - 6, bh - 6); c.restore();
  }
  if (t < boom) { c.save(); c.strokeStyle = `rgba(160,255,100,${clamp(t / boom)})`; c.shadowColor = '#7dff3a'; c.shadowBlur = 30 * S; c.lineWidth = 5; const rr2 = mulberry(9); for (let k = 0; k < 7; k++) { c.beginPath(); let x = W / 2, y = H / 2; c.moveTo(x, y); const an = k / 7 * TAU; for (let s = 0; s < 6 * clamp(t / boom + .2); s++) { x += Math.cos(an + (rr2() - .5)) * 90; y += Math.sin(an + (rr2() - .5)) * 90; c.lineTo(x, y); } c.stroke(); } c.restore(); }
  if (b > 0) { smoke(c, t, '#3a5a3a', .5 * b, 6, 5); burst(c, b, W / 2, H / 2, { n: 120, col: '#bbb', speed: 1500, grav: 600, shard: true, size: 10 }); }
};
SC.verbs = (c, p) => { // "shoot / cut / burn" against the Hulk: a.kind 'shot'|'blade'|'fire'
  const t = p.t, u = p.u, a = p.a; stage(c, p, a.kind === 'fire' ? 'hell' : 'gamma');
  cam(c, { z: lerp(1.15, 1, E.outC(u)), x: lerp(a.kind === 'blade' ? 80 : -80, 0, u) }, () => fig(c, a.k || 'h_12', W * .5, H * 1.02, H * .92, { t, rim: '#9dff5a' }));
  if (a.kind === 'shot') { for (let i = 0; i < 3; i++) { const q = clamp((t - i * .12) / .1); if (q > 0 && q < 1) { glowSpot(c, W * (.35 + i * .15), H * (.35 + i * .1), 300, '#fff4b0', 1 - q); burst(c, q, W * (.35 + i * .15), H * (.35 + i * .1), { n: 20, col: '#ffd27a', speed: 300, seed: i }); } } }
  if (a.kind === 'blade') { const q = clamp(t / .25); c.save(); c.strokeStyle = '#fff'; c.shadowColor = '#cfe8ff'; c.shadowBlur = 40 * S; c.lineWidth = 18 * (1 - clamp((t - .25) / .3)); c.beginPath(); c.moveTo(W * .1, H * .2); c.lineTo(lerp(W * .1, W * .9, E.outX(q)), lerp(H * .2, H * .8, E.outX(q))); c.stroke(); c.restore(); }
  if (a.kind === 'fire') { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 40; i++) { const r = mulberry(i), x = r() * W, ph = (t * (1 + r()) + r()) % 1, y = H - ph * H * .8; c.fillStyle = rg(c, x, y, 0, 160 * (1 - ph), [[0, `rgba(255,200,80,${.5 * (1 - ph)})`], [1, 'rgba(255,60,0,0)']]); circ(c, x, y, 160 * (1 - ph)); c.fill(); } c.restore(); }
};
SC.silhouetteRed = (c, p) => { // final teaser: only a red silhouette (Wanda) before a red moon, smoke, face hidden
  const t = p.t, u = p.u, a = p.a; stage(c, p, 'red', { mx: W / 2, my: H * .42, mr: 300 });
  cam(c, { z: lerp(a.z0 ?? 1, a.z1 ?? 1.12, E.sine(u)), cy: H * .45 }, () => { silh(c, a.k || 'w_wanda', W / 2, H * 1.04, H * .95, '#000', { t, rim: '#ff1a2a' }); });
  smoke(c, t, '#5a0a14', .45, 6, 4); drift(c, t, { n: 70, seed: 3, col: '#ff2a3a', size: 3, glow: true, vy: -30, alpha: .55 });
  if (a.eyes && t > a.eyes) { const q = clamp((t - a.eyes) / .15), z = lerp(a.z0 ?? 1, a.z1 ?? 1.12, E.sine(u)), ey = H * .45 + (H * 1.04 - H * .95 * (a.eyeY ?? .935) - H * .45) * z, ex = W / 2 + (a.eyeX ?? 0) * z; glowSpot(c, ex - 14 * z, ey, 34 * q * z, '#ff3050', 1); glowSpot(c, ex + 14 * z, ey, 34 * q * z, '#ff3050', 1); }
};
