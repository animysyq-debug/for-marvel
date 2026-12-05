"""List Mixkit music from a page's JSON-LD itemList. usage: mixkit_ld.py <url>..."""
import re,sys,json,time,urllib.request
UA={'User-Agent':'Mozilla/5.0'}
for u in sys.argv[1:]:
    try: h=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=40).read().decode('utf8','ignore')
    except Exception as e: print('ERR',u,e,file=sys.stderr); continue
    for m in re.finditer(r'\{"@id":"[^"]*","@type":"MusicRecording".*?"license":"[^"]*"',h):
        try: d=json.loads(m.group(0)+'}')
        except Exception: continue
        print(json.dumps({'name':d['name'],'by':d.get('byArtist'),'genre':d.get('genre'),'dur':d.get('duration'),'url':d['url'],'page':u}))
    time.sleep(4)
