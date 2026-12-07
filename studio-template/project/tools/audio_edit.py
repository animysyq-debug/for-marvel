"""Voice edit: remove spoken stage directions ("Лонг пауза", "Эпик триумфант крещендо", "Bold title announcement",
a duplicated retake), insert dramatic pauses (A1-A5), high-pass the low-frequency bed, 15 ms crossfades.
Writes build/voice_edit.wav (48 kHz mono), build/retime.json and build/retime.js (orig -> edited time map)."""
import json, numpy as np, soundfile as sf, subprocess, os
from scipy.signal import butter, sosfiltfilt
SR = 48000
os.makedirs('project/build', exist_ok=True)
if not os.path.exists('project/build/voice48.wav'):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'project/input/voiceover.mp3', '-ar', str(SR), '-ac', '1', 'project/build/voice48.wav'], check=True)
x, _ = sf.read('project/build/voice48.wav')
x = sosfiltfilt(butter(4, 95, 'high', fs=SR, output='sos'), x)  # remove the ~59 Hz bed baked into the voiceover

hop = int(SR * .005)
env = np.sqrt(np.convolve(x ** 2, np.ones(hop * 4) / (hop * 4), 'same'))
def quiet_point(a, b):
    """lowest-energy instant in [a,b] (s)"""
    i0, i1 = int(a * SR), int(b * SR)
    return (i0 + int(np.argmin(env[i0:i1]))) / SR

# ops in ORIGINAL time. cut: (a, b, pause_total) remove [a,b] (snapped to quiet points) and make the gap between
# prev word end pe and next word start ns equal pause_total. ins: (t, dur) insert silence at quiet point near t.
OPS = [
    ('ins', 'A1 heart stops', 13.22, 13.5, 0.6),
    ('ins', 'A2 hook end riser + hit', 87.1, 87.95, 1.0),
    ('ins', 'A3 after «Жарқ»', 120.5, 121.15, 0.6),
    ('cut', 'spoken «Transition»', 225.11, 225.67, 226.07, 226.9, 0.7),
    ('cut', 'spoken «Лонг пауза» 1', 514.21, 514.77, 515.43, 516.0, 1.4),
    ('cut', 'spoken «Лонг пауза» 2 + breath', 531.71, 532.28, 535.24, 535.38, 1.4),
    ('ins', 'A6 silence before «Мен — Темір адаммын»', 672.05, 672.8, 1.2),
    ('ins', 'A7 after the snap', 681.15, 681.3, 1.0),
    ('ins', 'A8a silence before «Мутанттар…»', 948.55, 949.0, 1.2),
    ('ins', 'A8b silence after «…болмасын»', 951.35, 951.9, 1.0),
    ('ins', 'A9 after «нәрселер»', 1058.4, 1058.68, 0.8),
]
# Each op becomes: remove [ca,cb] (ca==cb for ins) and insert silence of length `sil`
edits = []
for op in OPS:
    if op[0] == 'ins':
        _, name, a, b, dur = op; q = quiet_point(a, b); edits.append(dict(name=name, ca=q, cb=q, sil=dur))
    else:
        _, name, pe, sa, sb, ns, total = op
        ca = quiet_point(pe + .03, sa + .02); cb = quiet_point(sb - .02, ns - .03)
        sil = max(.2, total - (ca - pe) - (ns - cb)); edits.append(dict(name=name, ca=ca, cb=cb, sil=sil))
edits.sort(key=lambda e: e['ca'])
XF = int(SR * .015)
def fade(seg, fin, fout):
    seg = seg.copy()
    if fin: seg[:XF] *= np.linspace(0, 1, XF)
    if fout: seg[-XF:] *= np.linspace(1, 0, XF)
    return seg
out, pos, segmap, newpos = [], 0.0, [], 0.0
for e in edits:
    piece = x[int(pos * SR):int(e['ca'] * SR)]
    out.append(fade(piece, pos > 0, True)); segmap.append([pos, e['ca'], newpos]); newpos += len(piece) / SR
    out.append(np.zeros(int(e['sil'] * SR))); e['new_at'] = round(newpos, 3); newpos += int(e['sil'] * SR) / SR
    pos = e['cb']
piece = x[int(pos * SR):]; out.append(fade(piece, True, False)); segmap.append([pos, len(x) / SR, newpos]); newpos += len(piece) / SR
y = np.concatenate(out)
sf.write('project/build/voice_edit.wav', y.astype(np.float32), SR, subtype='FLOAT')
R = dict(segments=segmap, edits=[{k: (round(v, 3) if isinstance(v, float) else v) for k, v in e.items()} for e in edits], orig_dur=len(x) / SR, new_dur=len(y) / SR)
json.dump(R, open('project/build/retime.json', 'w'), ensure_ascii=False, indent=1)
open('project/build/retime.js', 'w').write('const RETIME=' + json.dumps(R, ensure_ascii=False) + ';\n')
print('orig %.2f -> new %.2f s' % (len(x) / SR, len(y) / SR))
for e in edits: print('%-55s cut %.3f-%.3f (%.2fs) + silence %.2fs  @new %.2f' % (e['name'], e['ca'], e['cb'], e['cb'] - e['ca'], e['sil'], e['new_at']))
