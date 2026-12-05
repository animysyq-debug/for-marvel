"""Clean rembg cutouts for paper puppets: hard alpha, keep the largest connected figure, small feather.
-> build/img/<key>_cut.png (in place; original kept as <key>_cutraw.png)"""
import sys, os, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
for k in sys.argv[1:]:
    p=f'build/img/{k}_cut.png'; raw=f'build/img/{k}_cutraw.png'
    if not os.path.exists(raw): os.rename(p,raw)
    im=np.array(Image.open(raw).convert('RGBA')); a=im[...,3]
    m=a>110; m=ndimage.binary_opening(m,iterations=2)
    lab,n=ndimage.label(m)
    if n: sizes=ndimage.sum(m,lab,range(1,n+1)); keep=np.zeros(n+1,bool); big=sizes.max(); keep[1:]=sizes>=big*0.12; m=keep[lab]
    m=ndimage.binary_fill_holes(m) if k.startswith('p_') else m
    al=Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
    im[...,3]=np.array(al); Image.fromarray(im).save(p); print(k, n)
