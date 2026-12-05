"""Download named files from Marvel Database. usage: fandom_files.py outdir key=File_name ..."""
import json,sys,time,urllib.request,urllib.parse,os
UA={'User-Agent':'Mozilla/5.0'}; out=sys.argv[1]; os.makedirs(out,exist_ok=True)
for kv in sys.argv[2:]:
    k,t=kv.split('=',1)
    u='https://marvel.fandom.com/api.php?'+urllib.parse.urlencode({'action':'query','titles':'File:'+t,'prop':'imageinfo','iiprop':'url','format':'json'})
    d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA)))
    for p in d['query']['pages'].values():
        ii=p.get('imageinfo'); 
        if not ii: print('MISSING',k,t); continue
        src=ii[0]['url']; b=urllib.request.urlopen(urllib.request.Request(src,headers=UA)).read()
        ext=os.path.splitext(t)[1].lower(); open(f'{out}/{k}{ext}','wb').write(b); print(k,len(b))
    time.sleep(.7)
