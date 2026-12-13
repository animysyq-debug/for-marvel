import { createRequire } from 'node:module'; import { resolve } from 'node:path';
const require = createRequire(import.meta.url); let chromium; try { chromium = require('playwright').chromium; } catch { chromium = (await import('/usr/local/lib/node_modules/playwright/index.js')).chromium; }
const out = process.argv[2] || 'out/thumbnail_zulym.jpg', scale = +(process.argv[3] || 1.5);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: scale });
await p.goto('file://' + resolve('thumb/index.html')); await p.evaluate(() => window.__ok); await p.waitForTimeout(300);
await p.screenshot({ path: out, type: 'jpeg', quality: 90 }); await b.close(); console.log(out);
