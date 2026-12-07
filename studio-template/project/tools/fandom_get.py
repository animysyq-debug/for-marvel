"""Download Marvel Database files by exact name. usage: fandom_get.py outdir prefix name1 name2 ... -> outdir/prefix_NN.jpg (max 1800px)"""
import json,sys,time,urllib.request,urllib.parse,os,io
from PIL import Image
UA={'User-Agent':'Mozilla/5.0'}; out,pre=sys.argv[1],sys.argv[2]; os.makedirs(out,exist_ok=True)
names=sys.argv[3:]
for i in range(0,len(names),40):
    chunk=names[i:i+40]
    u='https://marvel.fandom.com/api.php?'+urllib.parse.urlencode({'action':'query','titles':'|'.join('File:'+n for n in chunk),'prop':'imageinfo','iiprop':'url','format':'json'})
    d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60))
    urls={p['title'][5:].replace(' ','_'):p['imageinfo'][0]['url'] for p in d['query']['pages'].values() if p.get('imageinfo')}
    for n in chunk:
        k=n.replace(' ','_'); idx=names.index(n)
        if k not in urls: print('MISSING',n); continue
        try:
            b=urllib.request.urlopen(urllib.request.Request(urls[k],headers=UA),timeout=90).read()
            im=Image.open(io.BytesIO(b)).convert('RGB'); im.thumbnail((1800,1800),Image.LANCZOS)
            fn=f'{out}/{pre}_{idx:02d}.jpg'; im.save(fn,quality=90); open(fn+'.src','w').write(n)
            print(fn,im.size,flush=True)
        except Exception as e: print('ERR',n,e)
        time.sleep(.3)
