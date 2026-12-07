"""maskcheck.py — per-100 ms levels of stems: where SFX or music crowd the voice (voice-active frames)."""
import soundfile as sf, numpy as np
SR=48000; hop=SR//10
def lev(f):
    x,_=sf.read(f,dtype='float32'); m=x.mean(1) if x.ndim>1 else x
    n=len(m)//hop; r=np.sqrt((m[:n*hop].reshape(n,hop)**2).mean(1)); return 20*np.log10(r+1e-9)
v,s,mu=[lev(f'project/build/stems/{k}.wav') for k in ('voice','sfx','music')]
n=min(len(v),len(s),len(mu)); act=v[:n]>-32
print('voice-active s', act.sum()/10)
for nm,x,th in (('sfx',s,4),('music',mu,8)):
    b=act&(x[:n]>v[:n]-th); print(nm,f'> voice-{th}: {b.sum()/10:.1f}s ({100*b.sum()/act.sum():.1f}%)')
    idx=np.where(act&(x[:n]>v[:n]))[0]; print(' louder than voice at:',[round(i/10,1) for i in idx][:60])
