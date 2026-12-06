// main.js — frame compositor for «ең мықты нұсқалар». window.draw(frame) is a pure function of the frame number.
'use strict';
function R(t) { // original voice time -> edited time
  const sg = RETIME.segments;
  for (let i = 0; i < sg.length; i++) { const [a, b, n] = sg[i]; if (t < a) return i ? sg[i - 1][2] + (sg[i - 1][1] - sg[i - 1][0]) + 0 : 0; if (t <= b) return n + (t - a); }
  const l = sg[sg.length - 1]; return l[2] + (l[1] - l[0]);
}
const o = (t, off = 0) => R(t) + off;
let MAIN, BA, BB, BUF, SHOTS = [], FXT = [], DUR = 0, SECTIONS = [];
function buildTimeline() {
  const raw = TIMELINE();
  SECTIONS = raw.sections; SHOTS = raw.shots.sort((x, y) => x.at - y.at);
  DUR = RETIME.new_dur + 0.4;
  SHOTS.forEach((s, i) => { s.end = i + 1 < SHOTS.length ? SHOTS[i + 1].at : DUR; s.d = Math.max(.04, s.end - s.at); s.i = i; });
  FXT = raw.fx.sort((x, y) => x.at - y.at); CAPS = raw.caps || []; HUDS = raw.huds || []; CAPOFF = raw.capoff || (() => false);
}
function sectionAt(T) { let s = SECTIONS[0]; for (const x of SECTIONS) if (T >= x.at) s = x; return s; }
function renderShot(c, s, T) {
  const sec = sectionAt(s.at), pal = PAL2[s.pal || sec.pal];
  const t = Math.max(0, T - s.at), p = { t, d: s.d, u: clamp(t / s.d), a: s.a || {}, pal, T, sec, shot: s, v: (s.a && s.a.v) ?? s.i };
  c.save(); try { (SC[s.type] || SC.void)(c, p); } catch (e) { console.error(s.type, e.message); clear(c, '#f0f'); } c.restore();
}
function shotIndex(T) { let lo = 0, hi = SHOTS.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (SHOTS[m].at <= T) lo = m; else hi = m - 1; } return lo; }
function drawFrame(f) {
  const T = f / FPS, i = shotIndex(T), s = SHOTS[i], n = SHOTS[i + 1];
  let trShot = null;
  if (s.tr && T < s.at + (s.trd || .4) / 2 && i > 0) trShot = [SHOTS[i - 1], s];
  else if (n && n.tr && T >= n.at - (n.trd || .4) / 2) trShot = [s, n];
  if (trShot) {
    const [A, B] = trShot, trd = B.trd || .4, pr = clamp((T - (B.at - trd / 2)) / trd);
    renderShot(BA, A, Math.min(T, B.at + .2)); renderShot(BB, B, Math.max(T, B.at));
    clear(BUF); (TR[B.tr] || TR.cut)(BUF, BA, BB, pr, B.tro || {});
  } else renderShot(BUF, s, T);
  // camera shake + punch zoom from fx track
  let sh = 0, pz = 0; for (const e of FXT) { const dt = T - e.at; if (dt < 0 || dt > 1.2) continue; if (e.kind === 'shake' || e.shake) { const sd = e.sd || .45; if (dt < sd) sh = Math.max(sh, (e.amp || e.shake || 18) * (1 - dt / sd)); } if (e.punch && dt < .3) pz = Math.max(pz, e.punch * (1 - dt / .3)); }
  clear(MAIN);
  if (sh > 0 || pz > 0) { const z = 1 + sh / 500 + pz; cam(MAIN, { z, x: (hash(f * 1.3) - .5) * sh * 2, y: (hash(f * 2.7) - .5) * sh * 2 }, () => blit(MAIN, BUF)); } else blit(MAIN, BUF);
  let gl = 0, ca = 0;
  const sec = sectionAt(T), pal = PAL2[sec.pal];
  const look = Object.assign({ half: .22, vig: .5, paper: .14, grain: .08 }, sec.look || {}, s.look || {});
  overlays(MAIN, T, look);
  for (const e of FXT) {
    const dt = T - e.at, d = e.d || .7; if (dt < 0 || dt > d) continue; const u = dt / d;
    switch (e.kind) {
      case 'sfx': sfxWord(MAIN, e.txt, u, e.x ?? W / 2, e.y ?? H * .55, e); break;
      case 'kw': kw2(MAIN, e.txt, dt, d, e, pal); break;
      case 'flash': MAIN.save(); MAIN.globalCompositeOperation = e.op || 'source-over'; MAIN.fillStyle = e.col || '#fff'; MAIN.globalAlpha = (e.hold ? (u < e.hold ? 1 : 1 - (u - e.hold) / (1 - e.hold)) : 1 - u) * (e.a ?? 1); MAIN.fillRect(0, 0, W, H); MAIN.restore(); break;
      case 'invert': if (dt < (e.d || .1)) { MAIN.save(); MAIN.globalCompositeOperation = 'difference'; MAIN.fillStyle = '#fff'; MAIN.fillRect(0, 0, W, H); MAIN.restore(); } break;
      case 'black': MAIN.save(); MAIN.fillStyle = '#000'; MAIN.globalAlpha = (e.a ?? 1) * (e.fade ? Math.min(1, u / e.fade, (1 - u) / e.fade) : 1); MAIN.fillRect(0, 0, W, H); MAIN.restore(); break;
      case 'glitch': gl = Math.max(gl, (e.amt ?? 1) * Math.sin(u * Math.PI)); break;
      case 'chroma': ca = Math.max(ca, (e.amt ?? 10) * (1 - u)); break;
      case 'label': yearLabel(MAIN, e.txt, dt, d, pal, e); break;
      case 'lines': speedLines(MAIN, T, e.x ?? W / 2, e.y ?? H / 2, e.col || '#fff', .35 * (1 - u)); break;
    }
  }
  drawHUD(MAIN, T); drawCaption(MAIN, T, pal);
  if (ca > .5) chroma(MAIN, ca);
  if (gl > 0) glitch(MAIN, gl, f);
  if (T < .2) { MAIN.save(); MAIN.fillStyle = '#000'; MAIN.globalAlpha = 1 - T / .2; MAIN.fillRect(0, 0, W, H); MAIN.restore(); }
  if (T > DUR - .5) { MAIN.save(); MAIN.fillStyle = '#000'; MAIN.globalAlpha = clamp((T - DUR + .5) / .4); MAIN.fillRect(0, 0, W, H); MAIN.restore(); }
}
window.FPS = FPS;
window.draw = f => drawFrame(f);
window.ready = (async () => {
  const cv = document.getElementById('cv'); cv.width = W * S; cv.height = H * S; MAIN = cv.getContext('2d'); MAIN.setTransform(S, 0, 0, S, 0, 0);
  BA = mk(); BB = mk(); BUF = mk(); fxInit();
  const sample = 'ӘҒҚҢӨҰҮҺІәғқңөұүһі АБВ abc 0123%№!?«»';
  await Promise.all(Object.values(F).flatMap(fam => [400, 600, 700, 800, 900].map(w => document.fonts.load(`${w} 40px '${fam}'`, sample).catch(() => 0))));
  await document.fonts.ready;
  await loadImages();
  buildTimeline();
  window.FRAMES = Math.round(DUR * FPS);
  window.CUES = { shots: SHOTS.map(s => ({ at: s.at, end: s.end, type: s.type, tr: s.tr || null, sfx: s.sfx || null, sec: sectionAt(s.at).id })), fx: FXT.map(e => ({ at: e.at, kind: e.kind, txt: e.txt || null, d: e.d || null, snd: e.snd || null })), sections: SECTIONS.map(s => ({ at: s.at, id: s.id })), dur: DUR };
  window.__ok = true;
})();
