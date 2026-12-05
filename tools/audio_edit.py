"""Voice edit: remove spoken stage directions ("Лонг пауза", "Эпик триумфант крещендо", "Bold title announcement",
a duplicated retake), insert dramatic pauses (A1-A5), high-pass the low-frequency bed, 15 ms crossfades.
Writes build/voice_edit.wav (48 kHz mono), build/retime.json and build/retime.js (orig -> edited time map)."""
import json, numpy as np, soundfile as sf, subprocess, os
from scipy.signal import butter, sosfiltfilt
SR = 48000
os.makedirs('build', exist_ok=True)
if not os.path.exists('build/voice48.wav'):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'input/voiceover.mp3', '-ar', str(SR), '-ac', '1', 'build/voice48.wav'], check=True)
x, _ = sf.read('build/voice48.wav')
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
    ('ins', 'A1 silence before «Хайль Гидра»', 24.75, 25.15, 1.5),
    ('ins', 'A2 bass drop + glitch after «Хайль Гидра»', 26.9, 27.7, 0.8),
    ('ins', 'A3 hook end riser + hit', 93.0, 94.2, 1.0),
    ('cut', 'spoken «Tense, quick» (direction)', 180.16, 180.5, 182.3, 182.6, 1.2),
    ('cut', 'spoken «Лонг пауза. Эпик триумфант крещендо»', 154.46, 155.1, 158.62, 159.6, 2.6),
    ('cut', 'spoken «Bold title announcement»', 174.46, 175.12, 176.42, 178.46, 3.4),
    ('cut', 'duplicated retake «Логан соны білді, таң атты, тыныштық»', 199.52, 200.3, 204.45, 204.74, 1.2),
    ('cut', 'spoken «Лонг пауза» 1', 348.68, 348.75, 349.9, 350.9, 1.8),
    ('cut', 'spoken «Лонг пауза» 2', 356.74, 357.3, 358.05, 359.1, 2.1),
    ('cut', 'spoken «Лонг пауза» 3', 376.14, 376.45, 377.22, 378.12, 2.1),
    ('cut', 'spoken «Лонг пауза» 4', 400.78, 401.9, 403.15, 403.96, 1.6),
    ('cut', 'spoken «Лонг пауза» 5', 411.5, 412.05, 413.1, 413.98, 1.6),
    ('cut', 'spoken «Лонг пауза» 6', 419.18, 420.05, 421.95, 422.98, 1.6),
    ('ins', 'A5 finale darkness + silence', 644.5, 645.8, 1.4),
    ('cut', 'spoken «Лонг пауза» 7', 668.36, 669.15, 669.85, 670.5, 1.6),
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
sf.write('build/voice_edit.wav', y.astype(np.float32), SR, subtype='FLOAT')
R = dict(segments=segmap, edits=[{k: (round(v, 3) if isinstance(v, float) else v) for k, v in e.items()} for e in edits], orig_dur=len(x) / SR, new_dur=len(y) / SR)
json.dump(R, open('build/retime.json', 'w'), ensure_ascii=False, indent=1)
open('build/retime.js', 'w').write('const RETIME=' + json.dumps(R, ensure_ascii=False) + ';\n')
print('orig %.2f -> new %.2f s' % (len(x) / SR, len(y) / SR))
for e in edits: print('%-55s cut %.3f-%.3f (%.2fs) + silence %.2fs  @new %.2f' % (e['name'], e['ca'], e['cb'], e['cb'] - e['ca'], e['sil'], e['new_at']))
