"""List file names on Marvel Database by prefix. usage: fandom_search.py prefix [limit]"""
import json,sys,urllib.request,urllib.parse
UA={'User-Agent':'Mozilla/5.0'}
for pre in sys.argv[1].split('|'):
    u='https://marvel.fandom.com/api.php?'+urllib.parse.urlencode({'action':'query','list':'allimages','aiprefix':pre,'ailimit':sys.argv[2] if len(sys.argv)>2 else 60,'format':'json','aiprop':'size'})
    d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30))
    for i in d['query']['allimages']: print(i['name'],i.get('width'),i.get('height'))
