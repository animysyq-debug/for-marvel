"""Index Mixkit free SFX / music category pages: id, title, duration, tags, preview URL."""
import re, sys, json, time, urllib.request
def get(u):
    req=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (compatible; video-sound-research)'})
    return urllib.request.urlopen(req,timeout=30).read().decode('utf8','ignore')
def parse(h, kind):
    out=[]
    for blk in h.split('data-controller="audio-player"')[1:]:
        m=re.search(r'preview-url-value="([^"]+)"',blk); i=re.search(r'item-id-value="(\d+)"',blk)
        t=re.search(r'card__title">\s*(.*?)\s*</h2>',blk,re.S); d=re.search(r'data-test-id="duration">\s*([\d:]+)',blk)
        tags=re.findall(r'meta-links__link" data-global--meta-links-target="link" href="[^"]+">([^<]+)<',blk)
        if m and i: out.append(dict(id=int(i.group(1)),kind=kind,title=t.group(1).strip() if t else '',dur=d.group(1) if d else '',tags=tags,preview=m.group(1)))
    return out
import os
res={it['id']:it for it in json.load(open(sys.argv[1]))} if os.path.exists(sys.argv[1]) else {}
for cat in sys.argv[2:]:
    kind='music' if 'music' in cat else 'sfx'
    for p in range(1,4):
        u=f'https://mixkit.co/{cat}/'+(f'?page={p}' if p>1 else '')
        h=None
        for k in range(5):
            try: h=get(u); break
            except Exception as e:
                if '404' in str(e): break
                time.sleep(20*(k+1))
        if h is None: print('fail',u,file=sys.stderr); break
        items=parse(h,kind)
        if not items: break
        for it in items: res[it['id']]=it
        time.sleep(4)
    print(cat,len(res),file=sys.stderr)
json.dump(list(res.values()),open(sys.argv[1],'w'),ensure_ascii=False,indent=0)
