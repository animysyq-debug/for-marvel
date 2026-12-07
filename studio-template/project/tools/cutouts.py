"""rembg cutouts -> project/build/img/<key>_cut.png, cleaned (largest figure kept, holes kept for figures)"""
import sys, os, numpy as np
from rembg import remove, new_session
from PIL import Image, ImageFilter
from scipy import ndimage
s=new_session(os.environ.get('RM','isnet-general-use'))
for key in sys.argv[1:]:
    out=f'project/build/img/{key}_cut.png'
    if os.path.exists(out) and not os.environ.get('FORCE'): continue
    if not os.path.exists(f'project/build/img/{key}.jpg'): print('MISSING',key); continue
    im=Image.open(f'project/build/img/{key}.jpg'); im.thumbnail((int(os.environ.get('SIZE','1400')),)*2)
    r=np.array(remove(im,session=s).convert('RGBA')); a=r[...,3]
    m=a>100; m=ndimage.binary_opening(m,iterations=1); lab,n=ndimage.label(m)
    if n: sz=ndimage.sum(m,lab,range(1,n+1)); keep=np.zeros(n+1,bool); keep[1:]=sz>=sz.max()*float(os.environ.get('KEEP','0.08')); m=keep[lab]
    if key.startswith('p_') or os.environ.get('FILL'): m=ndimage.binary_fill_holes(m)
    al=np.array(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0)))
    r[...,3]=np.minimum(a.astype(int)+0, al).astype(np.uint8) if os.environ.get('SOFT') else al
    Image.fromarray(r).save(out); print(key,n,flush=True)
