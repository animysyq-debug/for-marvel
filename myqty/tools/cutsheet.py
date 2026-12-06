"""checkerboard sheet of cutouts with bbox info"""
import sys,os,glob
from PIL import Image, ImageDraw
fs=sys.argv[2:]; cols=8; tw,th=240,320; rows=(len(fs)+cols-1)//cols
s=Image.new('RGB',(cols*tw,rows*th),'white'); d=ImageDraw.Draw(s)
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGBA'); im.thumbnail((tw-6,th-24)); x,y=(i%cols)*tw,(i//cols)*th
    bg=Image.new('RGBA',im.size,(60,140,60,255)); bd=ImageDraw.Draw(bg)
    for yy in range(0,im.size[1],12):
        for xx in range(0,im.size[0],12):
            if (xx//12+yy//12)%2: bd.rectangle([xx,yy,xx+11,yy+11],fill=(90,170,90,255))
    bg.alpha_composite(im); s.paste(bg.convert('RGB'),(x+3,y+3)); d.text((x+4,y+th-18),os.path.basename(f).replace('_cut.png',''),fill='black')
s.save(sys.argv[1],quality=80)
