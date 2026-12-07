"""project/assets/<group>/* -> project/build/img/<key>.jpg (+_bg.jpg) + index.json. Keeps alpha for png props as <key>_cut.png"""
from PIL import Image, ImageFilter, ImageEnhance
import glob, os, json
dst='project/build/img'; os.makedirs(dst,exist_ok=True)
idx_p=dst+'/index.json'; index=json.load(open(idx_p)) if os.path.exists(idx_p) else {}
files=[f for g in ['hulk','spider','binary','iron','thor','wanda','extra'] for f in glob.glob(f'project/assets/{g}/*') if not f.endswith('.src')]
for f in sorted(files):
    key=os.path.splitext(os.path.basename(f))[0]
    if key in index and os.path.exists(f'{dst}/{key}.jpg'): continue
    im0=Image.open(f); im0.load()
    if im0.mode in ('RGBA','LA','P') and 'A' in im0.convert('RGBA').getbands():
        a=im0.convert('RGBA')
        if a.getchannel('A').getextrema()[0]<200: a.thumbnail((1600,1600)); a.save(f'{dst}/{key}_cut.png')
    im=im0.convert('RGB'); im.thumbnail((1600,1600),Image.LANCZOS); im.save(f'{dst}/{key}.jpg',quality=90)
    b=im.copy(); b.thumbnail((480,480)); b=b.filter(ImageFilter.GaussianBlur(14)); b=ImageEnhance.Brightness(b).enhance(0.55); b=ImageEnhance.Color(b).enhance(0.6)
    b.save(f'{dst}/{key}_bg.jpg',quality=85); index[key]=[im.width,im.height]
json.dump(index,open(idx_p,'w'),indent=0); print(len(index))
