"""Check every cutout: whole figure? head kept? not fragmented?
Writes project/build/cutcheck.json {key:{cov,aspect,top,comps,fill,flags}} and a labelled sheet
project/build/cutcheck.jpg (red label = flagged). The final allowlist is project/build/img/cut_ok.json,
written after looking at the sheet (python3 cutcheck.py --ok key1 key2 ...)."""
import sys, os, json, glob, numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
D = 'project/build/img'
if sys.argv[1:2] == ['--ok']:
    json.dump(sorted(sys.argv[2:]), open(f'{D}/cut_ok.json', 'w'), indent=0); print('ok list', len(sys.argv) - 2); sys.exit()
res = {}
for f in sorted(glob.glob(f'{D}/*_cut.png')):
    k = os.path.basename(f)[:-8]; a = np.array(Image.open(f))[..., 3] > 128; h, w = a.shape
    ys, xs = np.nonzero(a)
    if not len(ys): res[k] = dict(flags=['EMPTY']); continue
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max(); bh, bw = y1 - y0 + 1, x1 - x0 + 1
    lab, n = ndimage.label(a); sz = ndimage.sum(a, lab, range(1, n + 1)); comps = int((sz > a.sum() * .03).sum())
    r = dict(cov=round(a.sum() / (h * w), 3), aspect=round(bh / bw, 2), top=round(a[0].mean(), 3), side=round(max(a[:, 0].mean(), a[:, -1].mean()), 3),
             comps=comps, fill=round(a.sum() / (bh * bw), 2), hfrac=round(bh / h, 2))
    fl = []
    if r['cov'] < .06: fl.append('TINY')            # a head / fragment only
    if r['top'] > .04: fl.append('TOPCUT')          # figure runs off the top: head may be cut
    if r['side'] > .25: fl.append('SIDECUT')
    if r['comps'] > 3: fl.append('BROKEN')
    if r['hfrac'] < .5: fl.append('SHORT')          # figure fills less than half the height
    if r['fill'] > .92: fl.append('BOX')            # background kept (rectangle)
    r['flags'] = fl; res[k] = r
json.dump(res, open('project/build/cutcheck.json', 'w'), indent=1)
keys = list(res); cols = 8; tw, th = 210, 300; sheet = Image.new('RGB', (cols * tw, ((len(keys) + cols - 1) // cols) * th), '#222')
try: fnt = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 13)
except Exception: fnt = None
for i, k in enumerate(keys):
    im = Image.open(f'{D}/{k}_cut.png').convert('RGBA'); im.thumbnail((tw - 10, th - 40))
    bg = Image.new('RGBA', im.size, (60, 140, 60, 255)); bg.alpha_composite(im)
    x, y = (i % cols) * tw, (i // cols) * th; sheet.paste(bg.convert('RGB'), (x + 5, y + 5))
    fl = res[k].get('flags', []); ImageDraw.Draw(sheet).text((x + 5, y + th - 32), k + ('  ' + ','.join(fl) if fl else '  ok'), fill='#ff5050' if fl else '#e0ffe0', font=fnt)
sheet.save('project/build/cutcheck.jpg', quality=85)
for k, r in res.items():
    if r.get('flags'): print(k, r)
