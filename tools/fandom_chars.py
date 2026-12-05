"""Fetch page main images for character pages. usage: fandom_chars.py outdir key=Page ..."""
import json,sys,time,urllib.request,urllib.parse,os
UA={'User-Agent':'Mozilla/5.0'}; out=sys.argv[1]; os.makedirs(out,exist_ok=True)
for kv in sys.argv[2:]:
    k,t=kv.split('=',1)
    u='https://marvel.fandom.com/api.php?'+urllib.parse.urlencode({'action':'query','titles':t,'prop':'pageimages','piprop':'original','format':'json','redirects':1})
    try:
        d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30))
        for p in d['query']['pages'].values():
            src=p.get('original',{}).get('source')
            if not src: print('NONE',k,t); continue
            b=urllib.request.urlopen(urllib.request.Request(src,headers=UA),timeout=60).read()
            ext=os.path.splitext(urllib.parse.urlparse(src).path)[1].lower() or '.jpg'
            open(f'{out}/{k}{ext}','wb').write(b); print(k,len(b),src.split('/')[7][:70])
    except Exception as e: print('ERR',k,e)
    time.sleep(.7)
