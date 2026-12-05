"""Cut the main figure out of character images (rembg, isnet) for 2.5D parallax -> build/img/<key>_cut.png"""
import sys, os
from rembg import remove, new_session
from PIL import Image
s=new_session('isnet-general-use')
for key in sys.argv[1:]:
    out=f'build/img/{key}_cut.png'
    if os.path.exists(out): continue
    im=Image.open(f'build/img/{key}.jpg'); im.thumbnail((1100,1100))
    remove(im,session=s).save(out); print(key,flush=True)
