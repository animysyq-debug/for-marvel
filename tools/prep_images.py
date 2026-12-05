"""Resize source images for the canvas engine (max 1600px) and make blurred dark backdrops. -> build/img/"""
from PIL import Image, ImageFilter, ImageEnhance
import glob, os, json
src='assets/img'; dst='build/img'; os.makedirs(dst,exist_ok=True)
index={}
for f in sorted(glob.glob(src+'/*.webp')+glob.glob(src+'/montage/*/*.webp')+glob.glob(src+'/cast/*')+glob.glob(src+'/props/*')):
    key=os.path.splitext(f[len(src)+1:])[0].replace('montage/','m_').replace('cast/','c_').replace('props/','p_').replace('/','_')
    im=Image.open(f).convert('RGB'); im.thumbnail((1600,1600),Image.LANCZOS)
    im.save(f'{dst}/{key}.jpg',quality=90)
    b=im.copy(); b.thumbnail((480,480)); b=b.filter(ImageFilter.GaussianBlur(14)); b=ImageEnhance.Brightness(b).enhance(0.55); b=ImageEnhance.Color(b).enhance(0.6)
    b.save(f'{dst}/{key}_bg.jpg',quality=85)
    index[key]=[im.width,im.height]
json.dump(index,open(dst+'/index.json','w'),indent=0)
print(len(index), list(index)[:90])
