#!/usr/bin/env python3
"""mixdown.py — deterministic mixer: voice + placed real-recording SFX + ambience beds + music, with voice ducking.
usage: mixdown.py <design.json> <out.wav> [--t0 0 --t1 62] [--stems DIR]
design: {dur, voice:{file,gain_db}, events:[{file,at,gain_db,src,len,fade_in,fade_out,bus,pan,align}], duck:{music,amb}}
  align: 'start' (default) | 'peak' (the sample's loudest point lands on `at`) | 'end' (sample end lands on `at`)
  bus: sfx | amb | music | voice.  Times in edited-film seconds. All files are decoded once to 48k stereo (cache).
"""
import json, os, sys, subprocess, hashlib
import numpy as np, soundfile as sf
from scipy import signal
SR = 48000
CACHE = 'build/acache'

def load(fn):
    os.makedirs(CACHE, exist_ok=True)
    h = hashlib.md5((fn + str(os.path.getmtime(fn))).encode()).hexdigest()[:12]
    cp = os.path.join(CACHE, h + '.npy')
    if os.path.exists(cp): return np.load(cp, mmap_mode='r')
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', fn, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(-1, 2).copy(); np.save(cp, a); return a

def onset(a, rel_db=-30):
    m = np.abs(a).max(1); pk = m.max() + 1e-9; i = np.argmax(m > pk * 10 ** (rel_db / 20)); return max(0, i - int(.008 * SR))

def env(n, fi, fo):
    e = np.ones(n, np.float32)
    a = min(n, int(fi * SR)); b = min(n, int(fo * SR))
    if a > 0: e[:a] = np.linspace(0, 1, a) ** 1.5
    if b > 0: e[n - b:] *= np.linspace(1, 0, b) ** 1.5
    return e

def main():
    args = sys.argv[1:]; D = json.load(open(args[0])); out = args[1]
    opt = lambda k, d: float(args[args.index(k) + 1]) if k in args else d
    stems = args[args.index('--stems') + 1] if '--stems' in args else None
    dur = D['dur']; N = int(dur * SR) + SR
    bus = {k: np.zeros((N, 2), np.float32) for k in ('voice', 'sfx', 'amb', 'music')}
    v = load(D['voice']['file']); n = min(len(v), N); bus['voice'][:n] += v[:n] * 10 ** (D['voice'].get('gain_db', 0) / 20)
    for e in D['events']:
        a = load(e['file']); s0 = int(e.get('src', 0) * SR)
        if e.get('trim', True) and e.get('src') is None: s0 = onset(a)
        L = int(e['len'] * SR) if e.get('len') else len(a) - s0
        if e.get('loop') and L > len(a) - s0:  # loop bed with 1 s crossfade
            seg = a[s0:]; xf = int(SR * 1.0); outb = seg.copy()
            while len(outb) < L:
                t = np.linspace(0, 1, xf)[:, None]; outb[-xf:] = outb[-xf:] * (1 - t) + seg[:xf] * t; outb = np.concatenate([outb, seg[xf:]])
            x = outb[:L].copy()
        else: x = np.array(a[s0:s0 + L], np.float32)
        if e.get('rate'): x = signal.resample(x, int(len(x) / e['rate'])).astype(np.float32)
        if e.get('lp'): x = signal.sosfilt(signal.butter(2, e['lp'], 'low', fs=SR, output='sos'), x, axis=0).astype(np.float32)
        if e.get('hp'): x = signal.sosfilt(signal.butter(2, e['hp'], 'high', fs=SR, output='sos'), x, axis=0).astype(np.float32)
        x = x * env(len(x), e.get('fade_in', .005), e.get('fade_out', .03))[:, None]
        if e.get('norm', True) and e.get('bus', 'sfx') == 'sfx': x = x / (np.abs(x).max() + 1e-9) * .5
        g = 10 ** (e.get('gain_db', 0) / 20); pan = e.get('pan', 0)
        x = x * g * np.array([min(1, 1 - pan), min(1, 1 + pan)], np.float32)
        al = e.get('align', 'start'); at = e['at']
        if al == 'peak': at -= np.argmax(np.abs(x).max(1)) / SR
        elif al == 'end': at -= len(x) / SR
        i0 = int(at * SR); j0 = 0
        if i0 < 0: j0 = -i0; i0 = 0
        m = min(len(x) - j0, N - i0)
        if m > 0: bus[e.get('bus', 'sfx')][i0:i0 + m] += x[j0:j0 + m]
    # ducking from voice envelope
    vm = np.abs(bus['voice']).max(1); hop = 480
    rms = np.sqrt(np.convolve(vm[:len(vm) // hop * hop].reshape(-1, hop).mean(1) ** 2, np.ones(3) / 3, 'same'))
    act = (20 * np.log10(rms + 1e-9) > -38).astype(float)
    sm = np.zeros_like(act); s = 0
    for i, a_ in enumerate(act):  # attack 40 ms, release 450 ms (frames of 10 ms)
        s = s + (a_ - s) * (.25 if a_ > s else .022); sm[i] = s
    g_env = np.repeat(sm, hop); g_env = np.pad(g_env, (0, N - len(g_env)), 'edge')[:N]
    for b, db in D.get('duck', {'music': -9, 'amb': -4}).items(): bus[b] *= (10 ** (db * g_env / 20))[:, None]
    for b, db in D.get('bus_gain', {}).items(): bus[b] *= 10 ** (db / 20)
    for b, w in D.get('widen', {'amb': 1.6, 'music': 1.35}).items():  # mid/side width
        m = (bus[b][:, 0] + bus[b][:, 1]) / 2; sd = (bus[b][:, 0] - bus[b][:, 1]) / 2 * w; bus[b] = np.stack([m + sd, m - sd], 1)
    mix = sum(bus.values())
    t0, t1 = opt('--t0', 0), opt('--t1', dur); a0, a1 = int(t0 * SR), int(t1 * SR)
    sf.write(out, mix[a0:a1], SR, subtype='FLOAT')
    if stems:
        os.makedirs(stems, exist_ok=True)
        for k, x in bus.items(): sf.write(os.path.join(stems, k + '.wav'), x[a0:a1], SR, subtype='FLOAT')
    print('mix', out, round((a1 - a0) / SR, 2), 's  peak', round(20 * np.log10(np.abs(mix[a0:a1]).max() + 1e-9), 1), 'dBFS')

if __name__ == '__main__': main()
