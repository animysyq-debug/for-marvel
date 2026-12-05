// main.js — frame compositor: shots + transitions + fx track + overlays. window.draw(frame) is pure.
'use strict';
// orig voice time -> edited time (RETIME from build/retime.js)
function R(t) {
  const sg = RETIME.segments;
  for (let i = 0; i < sg.length; i++) { const [a, b, n] = sg[i]; if (t < a) return i ? sg[i - 1][2] + (sg[i - 1][1] - sg[i - 1][0]) : 0; if (t <= b) return n + (t - a); }
  const l = sg[sg.length - 1]; return l[2] + (l[1] - l[0]);
}
const o = (t, off = 0) => R(t) + off;
let NOWT = 0;
let MAIN, BA, BB, BUF, SHOTS = [], FXT = [], DUR = 0;
function buildTimeline() {
  const raw = TIMELINE(); // [{at (edited s), type, a, tr, trd, look, sec}]
  SHOTS = raw.shots.map(s => ({ ...s })).sort((x, y) => x.at - y.at);
  DUR = RETIME.new_dur + 0.6;
  SHOTS.forEach((s, i) => { s.end = i + 1 < SHOTS.length ? SHOTS[i + 1].at : DUR; s.d = s.end - s.at; });
  FXT = raw.fx.sort((x, y) => x.at - y.at);
}
function sectionAt(T) { const ss = SECTIONS; let s = ss[0]; for (const x of ss) if (T >= x.at) s = x; return s; }
function renderShot(c, s, T) {
  const sec = sectionAt(s.at), pal = PAL[s.pal || sec.pal];
  const t = Math.max(0, T - s.at), p = { t, d: s.d, u: clamp(t / s.d), a: s.a || {}, pal, T, sec, shot: s };
  NOWT = T; c.save(); try { (SC[s.type] || SC.void)(c, p); } catch (e) { console.error(s.type, e); clear(c, '#f0f'); } c.restore();
}
function shotIndex(T) { let lo = 0, hi = SHOTS.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (SHOTS[m].at <= T) lo = m; else hi = m - 1; } return lo; }
function drawFrame(f) {
  const T = f / FPS, i = shotIndex(T), s = SHOTS[i], n = SHOTS[i + 1];
  // transition window: shot k's tr runs over [at - trd/2, at + trd/2]
  let trShot = null;
  if (s.tr && T < s.at + (s.trd || .4) / 2 && i > 0) trShot = [SHOTS[i - 1], s];
  else if (n && n.tr && T >= n.at - (n.trd || .4) / 2) trShot = [s, n];
  if (trShot) {
    const [A, B] = trShot, trd = B.trd || .4, pr = clamp((T - (B.at - trd / 2)) / trd);
    renderShot(BA, A, T); renderShot(BB, B, Math.max(T, B.at));
    clear(BUF); (TR[B.tr] || TR.cut)(BUF, BA, BB, pr, B.tro || {});
  } else { renderShot(BUF, s, T); }
  // camera shake from fx track
  let sh = 0; for (const e of FXT) { if (e.kind !== 'shake' && !e.shake) continue; const dt = T - e.at; if (dt >= 0 && dt < (e.sd || .45)) sh = Math.max(sh, (e.amp || e.shake || 18) * (1 - dt / (e.sd || .45))); }
  clear(MAIN); if (sh > 0) { MAIN.save(); const z = 1 + sh / 600; cam(MAIN, { z, x: (hash(f * 1.3) - .5) * sh * 2, y: (hash(f * 2.7) - .5) * sh * 2 }, () => blit(MAIN, BUF)); MAIN.restore(); } else blit(MAIN, BUF);
  // fx overlays (words, keywords, stamps, flashes)
  let gl = 0;
  for (const e of FXT) {
    const dt = T - e.at, d = e.d || .7; if (dt < 0 || dt > d) continue; const u = dt / d;
    switch (e.kind) {
      case 'sfx': sfxWord(MAIN, e.txt, u, e.x ?? W / 2, e.y ?? H / 2, e); break;
      case 'kw': keyword(MAIN, e.txt, dt, d, e); break;
      case 'stamp': stamp(MAIN, e.txt, e.x ?? W / 2, e.y ?? H / 2, clamp(dt / .45), e); break;
      case 'news': newsBar(MAIN, e.txt, e.sub || '', u); break;
      case 'flash': MAIN.save(); MAIN.globalCompositeOperation = e.op || 'lighter'; MAIN.fillStyle = e.col || '#fff'; MAIN.globalAlpha = (1 - u) * (e.a ?? 1); MAIN.fillRect(0, 0, W, H); MAIN.restore(); break;
      case 'black': MAIN.save(); MAIN.fillStyle = '#000'; MAIN.globalAlpha = e.a ?? 1; MAIN.fillRect(0, 0, W, H); MAIN.restore(); break;
      case 'glitch': gl = Math.max(gl, (e.amt ?? 1) * Math.sin(u * Math.PI)); break;
    }
  }
  const sec = sectionAt(T), look = Object.assign({}, sec.look || {}, s.look || {});
  overlays(MAIN, T, look);
  if (gl > 0) glitch(MAIN, gl, f);
  // global fade in at start / out at end
  if (T < .25) { MAIN.save(); MAIN.fillStyle = '#000'; MAIN.globalAlpha = 1 - T / .25; MAIN.fillRect(0, 0, W, H); MAIN.restore(); }
}
window.FPS = FPS;
window.draw = f => drawFrame(f);
window.ready = (async () => {
  const cv = document.getElementById('cv'); cv.width = W * S; cv.height = H * S; MAIN = cv.getContext('2d'); MAIN.setTransform(S, 0, 0, S, 0, 0);
  BA = mk(); BB = mk(); BUF = mk(); fxInit();
  const sample = 'ӘҒҚҢӨҰҮҺІәғқңөұүһі АБВ abc 0123%№!?«»';
  await Promise.all(Object.values(F).flatMap(fam => [300, 400, 500, 600, 700, 800, 900].map(w => document.fonts.load(`${w} 40px '${fam}'`, sample).catch(() => 0))));
  await document.fonts.ready;
  await loadImages();
  buildTimeline();
  window.FRAMES = Math.round(DUR * FPS);
  window.CUES = exportCues();
  window.__ok = true;
})();
function exportCues() { return { shots: SHOTS.map(s => ({ at: s.at, end: s.end, type: s.type, tr: s.tr || null, trd: s.trd || null, sfx: s.sfx || null, a: s.a && s.a.k ? { k: s.a.k } : null, sec: sectionAt(s.at).id })), fx: FXT.map(e => ({ at: e.at, kind: e.kind, txt: e.txt || null, d: e.d || null, snd: e.snd || null })), sections: SECTIONS.map(s => ({ at: s.at, id: s.id })), dur: DUR }; }
