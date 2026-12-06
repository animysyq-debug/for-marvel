// tl_core.js — timeline authoring helpers. Shots are anchored to real script words (SWORDS = aligned to the voice),
// written in ORIGINAL voice time and moved by the retime map R(). Captions are generated from the same words.
'use strict';
const TL = {}, TLORDER = ['hook', 'hulk', 'spider', 'binary', 'iron', 'thor', 'wanda', 'outro'];
const norm = s => s.toLowerCase().replace(/[^a-zа-яәғқңөұүһіё0-9-]/g, '');
function w(word, hint, end) { // start (or end) time of the script word nearest `hint` (original seconds)
  const n = norm(word); let best = null, bd = 1e9;
  for (const x of SWORDS) { if (!norm(x[0]).startsWith(n)) continue; const d = Math.abs(x[1] - hint); if (d < bd) { bd = d; best = x; } }
  if (!best || bd > 6) { console.warn('word not found', word, hint); return hint; } return end ? best[2] : best[1];
}
const we = (word, hint) => w(word, hint, true);
function mkBuilder() {
  const B = { sections: [], shots: [], fx: [], huds: [], off: [], hi1: [], hi2: [] };
  B.sec = (t, id, pal, look) => B.sections.push({ at: t <= 0 ? 0 : R(t), id, pal: pal || id, look });
  B.s = (t, type, a = {}, o = {}) => { const s = Object.assign({ at: Math.max(0, R(t) + (o.off || 0)), type, a }, o); delete s.off; B.shots.push(s); return s; };
  B.f = (t, kind, o = {}) => { const e = Object.assign({ at: R(t) + (o.off || 0), kind }, o); delete e.off; B.fx.push(e); if (kind === 'kw' && !o.cap) B.off.push([e.at - .05, e.at + (e.d || .7)]); return e; };
  B.sfx = (t, txt, o = {}) => B.f(t, 'sfx', Object.assign({ txt, d: .7, shake: o.shake ?? 22 }, o));
  B.kw = (t, txt, d = 1.2, o = {}) => B.f(t, 'kw', Object.assign({ txt, d, shake: 16, punch: .05 }, o));
  B.flash = (t, o = {}) => B.f(t, 'flash', Object.assign({ d: .25 }, o));
  B.glitch = (t, d = .3, amt = 1, o = {}) => B.f(t, 'glitch', Object.assign({ d, amt, snd: 'glitch' }, o));
  B.shake = (t, amp = 22, sd = .45, o = {}) => B.f(t, 'shake', Object.assign({ amp, sd }, o));
  B.hud = (t0, t1, h) => B.huds.push(Object.assign({ t0: R(t0), t1: R(t1) }, h));
  B.nocap = (t0, t1) => B.off.push([R(t0), R(t1)]);
  B.hi = (a1, a2 = []) => { B.hi1.push(...a1.map(norm)); B.hi2.push(...a2.map(norm)); };
  return B;
}
function buildCaps(B) {
  const caps = [], ws = SWORDS; let i = 0;
  const hiOf = x => { const n = norm(x); if (B.hi2.some(h => h && n.startsWith(h))) return 2; if (B.hi1.some(h => h && n.startsWith(h))) return 1; return 0; };
  while (i < ws.length) {
    const ch = [ws[i]]; let len = ws[i][0].length;
    while (i + ch.length < ws.length) {
      const prev = ch[ch.length - 1], nx = ws[i + ch.length];
      if (nx[4] !== prev[4] || nx[3] !== prev[3]) break;                 // new sentence / section
      if (/[,—:;!?.…»]$/.test(prev[0]) && ch.length >= 2) break;         // phrase boundary
      if (ch.length >= 3 || len + nx[0].length > 22) break;
      if (nx[1] - prev[2] > .7) break;                                    // a pause: new caption
      ch.push(nx); len += nx[0].length + 1;
    }
    i += ch.length; caps.push(ch);
  }
  return caps.map((ch, k) => {
    const nx = caps[k + 1], t0 = R(ch[0][1]) - .06, t1 = Math.min(nx ? R(nx[0][1]) - .06 : 1e9, R(ch[ch.length - 1][2]) + .45);
    const words = ch.map(x => [x[0].toUpperCase().replace(/[«»"]/g, ''), R(x[1]) - .04, hiOf(x[0])]);
    const tot = words.reduce((s, x) => s + x[0].length, 0), lines = tot > 16 && words.length > 1 ? [words.slice(0, Math.ceil(words.length / 2)), words.slice(Math.ceil(words.length / 2))] : [words];
    return { t0, t1, lines, size: tot > 16 ? 72 : 84 };
  });
}
function TIMELINE() {
  const B = mkBuilder();
  for (const id of TLORDER) if (TL[id]) TL[id](B);
  const off = B.off.slice(); const caps = buildCaps(B);
  return { sections: B.sections.sort((a, b) => a.at - b.at), shots: B.shots, fx: B.fx, caps, huds: B.huds, capoff: T => off.some(r => T >= r[0] && T < r[1]) };
}
