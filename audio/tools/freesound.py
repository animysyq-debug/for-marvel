"""Search Freesound (CC0 only) via the public search page and download HQ previews.
usage: freesound.py <queries.json> <outdir>   queries.json: {"cat/slug": {"q": "...", "min":0.2, "max":10, "n":2}}"""
import re, sys, json, time, os, html, urllib.request, urllib.parse
UA={'User-Agent':'Mozilla/5.0 (compatible; sound-research)'}
def get(u, binary=False):
    for k in range(4):
        try:
            r=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read()
            return r if binary else r.decode('utf8','ignore')
        except Exception as e:
            print('retry',u,e,file=sys.stderr); time.sleep(5*(k+1))
    return None
def search(q):
    u='https://freesound.org/search/?'+urllib.parse.urlencode({'q':q,'f':'license:"Creative Commons 0"','s':'Downloads (most first)'})
    h=get(u) or ''
    res=[]
    for blk in h.split('class="bw-search__result"')[1:]:
        g=lambda k: (re.search(k+r'="([^"]*)"',blk) or [None,None])[1]
        lic=re.search(r'title="License: ([^"]+)"',blk)
        if not g('data-sound-id'): continue
        res.append(dict(id=int(g('data-sound-id')),user=html.unescape(g('data-username')),title=html.unescape(g('data-title') or ''),
            dur=float(g('data-duration') or 0),downloads=int(g('data-num-downloads') or 0),
            licence=lic.group(1) if lic else '?',mp3=g('data-mp3')))
    return res
qs=json.load(open(sys.argv[1])); out=sys.argv[2]; os.makedirs(out,exist_ok=True)
manp=os.path.join(out,'manifest.json'); man=json.load(open(manp)) if os.path.exists(manp) else {}
for key,spec in qs.items():
    if key in man: continue
    res=[r for r in search(spec['q']) if spec.get('min',0)<=r['dur']<=spec.get('max',30) and r['licence']=='Creative Commons 0']
    picks=res[:spec.get('n',2)]; man[key]=[]
    for r in picks:
        url=r['mp3'].replace('-lq.mp3','-hq.mp3')
        fn=os.path.join(out,f"{key.replace('/','__')}__fs{r['id']}.mp3")
        b=get(url,True)
        if b: open(fn,'wb').write(b); r.update(file=fn,url=url,page=f"https://freesound.org/people/{r['user']}/sounds/{r['id']}/"); man[key].append(r)
        time.sleep(1)
    print(key,[ (r['id'],r['title'][:40],r['dur']) for r in man[key]],file=sys.stderr)
    json.dump(man,open(manp,'w'),ensure_ascii=False,indent=1)
    time.sleep(1.5)
