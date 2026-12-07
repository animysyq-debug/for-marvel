"""Align script.txt words to ASR words (build/words.json) -> build/script_words.json
each: [word(script spelling), t0, t1, section, sentence_index]  (original voice time)"""
import json,re,difflib
W=json.load(open('project/build/words.json'))
def norm(s):
    s=s.lower().replace('ё','е')
    tr=str.maketrans({'ә':'а','ғ':'г','қ':'к','ң':'н','ө':'о','ұ':'у','ү':'у','һ':'х','і':'и','ы':'и','й':'и','э':'е'})
    s=re.sub(r'[^\w]','',s.translate(tr)); return s
toks=[]; sec=None; si=0
for line in open('project/script.txt',encoding='utf8'):
    line=line.strip()
    if not line: continue
    if line.startswith('#'): sec=line[1:].strip(); continue
    for sent in re.split(r'(?<=[.!?…])\s+',line):
        for w in sent.split():
            if norm(w): toks.append([w,None,None,sec,si])
        si+=1
A=[norm(t[0]) for t in toks]; B=[norm(w[2]) for w in W]
# fuzzy match: SequenceMatcher on 3-char prefixes, then on whole
key=lambda s:s[:4]
sm=difflib.SequenceMatcher(None,[key(a) for a in A],[key(b) for b in B],autojunk=False)
for blk in sm.get_matching_blocks():
    for k in range(blk.size): toks[blk.a+k][1]=W[blk.b+k][0]; toks[blk.a+k][2]=W[blk.b+k][1]
# second pass: within gaps, align greedily by similarity
known=[i for i,t in enumerate(toks) if t[1] is not None]
# interpolate unknown
for i,t in enumerate(toks):
    if t[1] is None:
        p=max([k for k in known if k<i],default=None); n=min([k for k in known if k>i],default=None)
        if p is None: t[1]=0; t[2]=.3; continue
        if n is None: t[1]=toks[p][2]+.1; t[2]=t[1]+.3; continue
        a,b=toks[p][2],toks[n][1]; f=(i-p)/(n-p); t[1]=round(a+(b-a)*f,2); t[2]=round(t[1]+max(.15,(b-a)/(n-p)*.8),2)
json.dump(toks,open('project/build/script_words.json','w'),ensure_ascii=False)
print(len(toks),'matched',len(known))
