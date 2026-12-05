"""Fetch item/prop images from Marvel Database (fandom) pageimages. usage: fandom_props.py key=Title ..."""
import json,sys,time,urllib.request,urllib.parse,os
UA={'User-Agent':'Mozilla/5.0'}
os.makedirs('assets/img/props',exist_ok=True)
for kv in sys.argv[1:]:
    k,t=kv.split('=',1)
    u='https://marvel.fandom.com/api.php?'+urllib.parse.urlencode({'action':'query','titles':t,'prop':'pageimages','piprop':'original','format':'json','redirects':1})
    d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA)))
    for p in d['query']['pages'].values():
        src=p.get('original',{}).get('source')
        print(k,t,src)
        if src:
            b=urllib.request.urlopen(urllib.request.Request(src,headers=UA)).read()
            ext=os.path.splitext(urllib.parse.urlparse(src).path)[1] or '.png'
            open(f'assets/img/props/{k}{ext}','wb').write(b)
    time.sleep(1)
