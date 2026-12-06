"""Labelled thumbnail sheet. usage: sheet.py out.jpg files..."""
import sys,os
from PIL import Image, ImageDraw
fs=sys.argv[2:]; cols=8; tw,th=240,300; rows=(len(fs)+cols-1)//cols
s=Image.new('RGB',(cols*tw,rows*th),'white'); d=ImageDraw.Draw(s)
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGB'); W0,H0=im.size; im.thumbnail((tw-6,th-24)); x,y=(i%cols)*tw,(i//cols)*th
    s.paste(im,(x+3,y+3)); d.text((x+4,y+th-18),os.path.basename(f).rsplit('.',1)[0]+f' {W0}x{H0}',fill='black')
s.save(sys.argv[1],quality=80)
