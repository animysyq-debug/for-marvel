// paper.js — "paper cut-out puppet" style: real comic figures (rembg cutouts) become paper puppets with a white
// paper border, a cast shadow, paper grain, stop-motion jitter (12 fps) and hinge motion (bend at the waist / nod).
'use strict';
const PAPERSPR = {};
function paperSprite(k, border = 9) { // cached: figure + cream paper border + grain
  const key = k + '|' + border; if (PAPERSPR[key]) return PAPERSPR[key];
  const im = IMGCUT[k]; if (!im) return null;
  const pad = border + 4, cv = document.createElement('canvas'); cv.width = im.width + pad * 2; cv.height = im.height + pad * 2;
  const x = cv.getContext('2d');
  // border: the silhouette stamped around a circle, filled cream
  const sil = document.createElement('canvas'); sil.width = im.width; sil.height = im.height; const sx = sil.getContext('2d');
  sx.drawImage(im, 0, 0); sx.globalCompositeOperation = 'source-in'; sx.fillStyle = '#f3ead6'; sx.fillRect(0, 0, sil.width, sil.height);
  for (let a = 0; a < 24; a++) { const an = a / 24 * Math.PI * 2; x.drawImage(sil, pad + Math.cos(an) * border, pad + Math.sin(an) * border); }
  for (let a = 0; a < 12; a++) { const an = a / 12 * Math.PI * 2; x.drawImage(sil, pad + Math.cos(an) * border * .5, pad + Math.sin(an) * border * .5); }
  // thin dark cut edge
  x.save(); x.globalCompositeOperation = 'source-atop'; x.strokeStyle = 'rgba(60,45,30,.0)'; x.restore();
  x.drawImage(im, pad, pad);
  // paper grain + slight warm print tone over everything
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = .18; x.drawImage(PAPERTEX.canvas, 0, 0, cv.width, cv.height); x.restore();
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = .1; x.fillStyle = patt(x, DOTS); x.fillRect(0, 0, cv.width, cv.height); x.restore();
  PAPERSPR[key] = { cv, pad, w: im.width, h: im.height }; return PAPERSPR[key];
}
// bounding box of the opaque figure (so h means the figure's height, feet at y)
const PBOX = {};
function paperBox(k) {
  if (PBOX[k]) return PBOX[k]; const im = IMGCUT[k]; if (!im) return null;
  const s = 120 / Math.max(im.width, im.height), w = Math.max(1, Math.round(im.width * s)), h = Math.max(1, Math.round(im.height * s));
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); x.drawImage(im, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 40) { x0 = Math.min(x0, i); x1 = Math.max(x1, i); y0 = Math.min(y0, j); y1 = Math.max(y1, j); }
  return (PBOX[k] = [x0 / w, y0 / h, (x1 + 1) / w, (y1 + 1) / h]);
}
const stepT = (t, fps = 12) => Math.floor(t * fps) / fps; // stop-motion time
// puppet(c, k, x, y, h, o): feet (bottom of figure) at (x, y), figure height h.
// o: {t, flip, rot, hinge: .45 (fraction from top), bend (rad, upper part), nod, bob, walk, jitter, shadow, tint, tintA, dark, rim, alpha, glow, eyes}
function puppet(c, k, x, y, h, o = {}) {
  const sp = paperSprite(k, o.border || 9); if (!sp) return false; const bx = paperBox(k);
  const t = o.t || 0, ts = stepT(t, o.fps || 12), j = o.jitter ?? 1, sd = (o.seed || 1) * 7.1;
  const fh = (bx[3] - bx[1]) * sp.h, sc = h / fh, fcx = (bx[0] + bx[2]) / 2 * sp.w, fby = bx[3] * sp.h;
  let rot = (o.rot || 0) + (hash(ts * 13 + sd) - .5) * .012 * j, bob = 0, bend = o.bend || 0;
  if (o.walk) { const ph = t * (o.walk === true ? 2.2 : o.walk) * Math.PI * 2; bob = -Math.abs(Math.sin(ph)) * h * .025; rot += Math.sin(ph) * .035; }
  if (o.breathe !== false) bob += Math.sin(t * 1.7 + sd) * h * .004;
  if (o.bob) bob += Math.sin(t * o.bob) * h * .02;
  const jx = (hash(ts * 3.3 + sd) - .5) * 2 * j, jy = (hash(ts * 5.7 + sd) - .5) * 2 * j;
  c.save(); c.globalAlpha *= o.alpha ?? 1; c.translate(x + jx, y + bob + jy); c.rotate(rot); c.scale((o.flip ? -1 : 1) * sc, sc);
  const ox = -fcx - sp.pad, oy = -fby - sp.pad; // sprite origin so feet-centre is (0,0)
  const drawAll = (ctx, img) => {
    if (!o.hinge && !bend && !o.nod) { ctx.drawImage(img, ox, oy); return; }
    const hy = (o.hinge || .45) * fh, cutY = -fh + hy; // hinge line in local coords (0 = feet)
    // lower part
    ctx.save(); ctx.beginPath(); ctx.rect(ox - 50, cutY - 6, sp.cv.width + 100, sp.cv.height); ctx.clip(); ctx.drawImage(img, ox, oy); ctx.restore();
    // upper part rotates about the hinge (overlap hides the seam)
    ctx.save(); ctx.translate(0, cutY); ctx.rotate(bend + (o.nod ? Math.sin(t * o.nod) * .03 : 0)); ctx.translate(0, -cutY);
    ctx.beginPath(); ctx.rect(ox - 50, oy - 50, sp.cv.width + 100, cutY + 6 - oy + 50); ctx.clip(); ctx.drawImage(img, ox, oy); ctx.restore();
  };
  // cast shadow on the backdrop (offset, soft)
  if (o.shadow !== false) { c.save(); c.translate(18 / sc, 12 / sc); c.globalAlpha *= .45; c.filter = `brightness(0) blur(${6 * S}px)`; drawAll(c, sp.cv); c.filter = 'none'; c.restore(); }
  // rim light: a coloured copy offset behind
  if (o.rim) { const rc = tinted(sp, o.rim); c.save(); c.translate(-8 / sc, -4 / sc); c.globalAlpha *= .9; drawAll(c, rc); c.restore(); }
  if (o.glow) { c.save(); c.shadowColor = o.glow; c.shadowBlur = 40 * S; drawAll(c, sp.cv); c.restore(); }
  drawAll(c, sp.cv);
  if (o.tint || o.dark) { const tc = tinted(sp, o.dark ? '#050306' : o.tint); c.save(); c.globalAlpha *= o.dark || o.tintA || .4; if (!o.dark) c.globalCompositeOperation = 'multiply'; drawAll(c, tc); c.restore(); }
  c.restore();
  return true;
}
const TINTC = {};
function tinted(sp, col) { const key = sp.cv.width + 'x' + sp.cv.height + col + (sp.id || (sp.id = Math.random())); if (TINTC[key]) return TINTC[key];
  const cv = document.createElement('canvas'); cv.width = sp.cv.width; cv.height = sp.cv.height; const x = cv.getContext('2d'); x.drawImage(sp.cv, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, cv.width, cv.height); return (TINTC[key] = cv); }
// a paper prop (shield, hammer...) spinning / flying; centre at (x, y), size = longest side
function prop(c, k, x, y, size, o = {}) {
  const sp = paperSprite(k, o.border || 7); if (!sp) return false; const bx = paperBox(k);
  const fw = (bx[2] - bx[0]) * sp.w, fh = (bx[3] - bx[1]) * sp.h, sc = size / Math.max(fw, fh), cx = (bx[0] + bx[2]) / 2 * sp.w + sp.pad, cy = (bx[1] + bx[3]) / 2 * sp.h + sp.pad;
  c.save(); c.globalAlpha *= o.alpha ?? 1; c.translate(x, y); c.rotate(o.rot || 0); c.scale(sc * (o.sx ?? 1), sc * (o.sy ?? 1));
  if (o.shadow !== false) { c.save(); c.translate(14 / sc, 10 / sc); c.globalAlpha *= .4; c.filter = `brightness(0) blur(${5 * S}px)`; c.drawImage(sp.cv, -cx, -cy); c.filter = 'none'; c.restore(); }
  if (o.glow) { c.shadowColor = o.glow; c.shadowBlur = 50 * S; }
  c.drawImage(sp.cv, -cx, -cy); c.restore(); return true;
}
