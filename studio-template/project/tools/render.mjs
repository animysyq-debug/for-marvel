#!/usr/bin/env node
// render.mjs — render video/index.html (canvas engine) with headless Chromium.
//   node tools/render.mjs stills  <outdir> <t1,t2,...> [--scale .5]           (seconds, edited timeline)
//   node tools/render.mjs sheet   <out.jpg> <t0> <t1> <every> [--scale .5]     contact sheet with timestamps
//   node tools/render.mjs video   <out.mp4> <t0> <t1> [--scale 1] [--workers 4] [--crf 18]
import http from 'node:http';
import { readFileSync, existsSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { chromium = require('playwright').chromium; } catch { chromium = (await import('/usr/local/lib/node_modules/playwright/index.js')).chromium; }
const ROOT = resolve(new URL('../..', import.meta.url).pathname);
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i < 0 ? d : args[i + 1]; };
const mode = args[0], scale = parseFloat(opt('--scale', mode === 'video' ? '1' : '.5'));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => { const p = join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(ROOT) || !existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[extname(p)] || 'application/octet-stream' }); r.end(readFileSync(p)); });
await new Promise(r => server.listen(0, r)); const port = server.address().port;
const browser = await chromium.launch({ args: ['--disable-gpu-vsync', '--force-color-profile=srgb'] });
async function openPage() {
  const page = await browser.newPage({ viewport: { width: Math.round(1920 * scale), height: Math.round(1080 * scale) } });
  const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(`http://127.0.0.1:${port}/project/video/index.html?scale=${scale}`); await page.waitForFunction(() => window.__ok === true, null, { timeout: 120000 });
  return { page, errs };
}
const grab = (page, f, q = .92) => page.evaluate(([f, q]) => { window.draw(f); return document.getElementById('cv').toDataURL('image/jpeg', q).split(',')[1]; }, [f, q]);
const { page, errs } = await openPage(); const info = await page.evaluate(() => ({ FRAMES: window.FRAMES, FPS: window.FPS, CUES: window.CUES }));
if (mode === 'cues') { writeFileSync(args[1], JSON.stringify(info.CUES, null, 0)); console.log('cues ->', args[1], info.FRAMES); }
if (mode === 'stills') { const dir = args[1]; mkdirSync(dir, { recursive: true }); for (const t of args[2].split(',').map(Number)) { const f = Math.round(t * 30); writeFileSync(join(dir, `t${t.toFixed(2).padStart(7, '0')}.jpg`), Buffer.from(await grab(page, f), 'base64')); } console.log('stills ->', dir); }
if (mode === 'sheet') {
  const [out, t0, t1, ev] = [args[1], +args[2], +args[3], +args[4]]; const tmp = out + '_tmp'; mkdirSync(tmp, { recursive: true }); let i = 0;
  for (let t = t0; t < t1; t += ev) { const b64 = await page.evaluate(([f]) => { window.draw(f); const s = document.getElementById('cv'), c = document.createElement('canvas'); c.width = s.width; c.height = s.height; const x = c.getContext('2d'); x.drawImage(s, 0, 0); const z = s.width / 16; x.fillStyle = 'rgba(0,0,0,.7)'; x.fillRect(0, 0, z * 3.4, z * 1.2); x.fillStyle = '#ff0'; x.font = `700 ${z * .75}px monospace`; x.fillText((f / 30).toFixed(1) + 's', z * .2, z * .85); return c.toDataURL('image/jpeg', .85).split(',')[1]; }, [Math.round(t * 30)]);
    writeFileSync(join(tmp, `f${String(i++).padStart(4, '0')}.jpg`), Buffer.from(b64, 'base64')); }
  const cols = 6, rows = Math.ceil(i / cols); execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', join(tmp, 'f%04d.jpg'), '-vf', `scale=320:-2,tile=${cols}x${rows}:padding=4:color=white`, '-frames:v', '1', '-q:v', '3', out]); rmSync(tmp, { recursive: true }); console.log('sheet', out, i);
}
if (mode === 'video') {
  const [out, t0, t1] = [args[1], +args[2], +args[3] || info.FRAMES / 30]; const f0 = Math.round(t0 * 30), f1 = Math.min(info.FRAMES, Math.round(t1 * 30)); const nw = +opt('--workers', '4'), crf = opt('--crf', '18');
  const chunk = Math.ceil((f1 - f0) / nw), parts = []; const t00 = Date.now();
  await Promise.all(Array.from({ length: nw }, async (_, w) => {
    const a = f0 + w * chunk, b = Math.min(f1, a + chunk); if (a >= b) return; const part = `${out}.part${w}.mp4`; parts[w] = part;
    const pg = w === 0 ? page : (await openPage()).page;
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', crf, '-pix_fmt', 'yuv420p', '-r', '30', part], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise(r => ff.on('close', r));
    for (let f = a; f < b; f++) { const buf = Buffer.from(await grab(pg, f, .94), 'base64'); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if (w === 0 && (f - a) % 300 === 0) console.log(`w0 ${f - a}/${b - a}  ${((Date.now() - t00) / 1000).toFixed(0)}s`); }
    ff.stdin.end(); await done;
  }));
  const list = out + '.txt'; writeFileSync(list, parts.filter(Boolean).map(p => `file '${resolve(p)}'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', out]); parts.filter(Boolean).forEach(p => rmSync(p)); rmSync(list);
  console.log('video', out, f1 - f0, 'frames in', ((Date.now() - t00) / 1000).toFixed(0), 's');
}
if (errs.length) console.log('PAGE ERRORS:', [...new Set(errs)].slice(0, 20).join('\n'));
await browser.close(); server.close();
