#!/usr/bin/env python3
"""design.py — build the sound design (audio/design.json) from the picture's cues (build/cues.json).
Every sound is a real recording from build/sfx_raw (Freesound CC0) or Mixkit music (build/music_mk).
usage: design.py build/cues.json audio/design.json
"""
import json, sys, glob, os, zlib
cues = json.load(open(sys.argv[1])); out = sys.argv[2]
RET = json.load(open('build/retime.json'))
SFX = {}
for f in sorted(glob.glob('build/sfx_raw/*.mp3')):
    b = os.path.basename(f).split('__'); SFX.setdefault(b[0] + '/' + b[1], []).append(f)
EXCLUDE = set(json.load(open('audio/sfx_exclude.json'))) if os.path.exists('audio/sfx_exclude.json') else set()
for k in SFX: SFX[k] = [f for f in SFX[k] if os.path.basename(f) not in EXCLUDE] or SFX[k]
ev = []
def pick(cat, key):
    fs = SFX.get(cat) or []
    return fs[zlib.crc32(str(key).encode()) % len(fs)] if fs else None
def put(cat, at, g=-12, key=None, **kw):
    f = pick(cat, key if key is not None else at)
    if f: ev.append(dict(file=f, at=round(at, 3), gain_db=g, bus='sfx', **kw))
def bed(cat, a, b, g=-22, fi=.4, fo=.4, idx=0, **kw):
    fs = SFX.get(cat) or []
    if fs and b - a > .1: ev.append(dict(file=fs[idx % len(fs)], at=a, len=b - a + fo, gain_db=g, bus='amb', loop=True, src=kw.pop('src', 2.0), fade_in=fi, fade_out=fo, **kw))
def mus(f, src, a, b, g=-14, fi=.05, fo=.4):
    ev.append(dict(file=f, at=a, src=src, len=b - a + fo, gain_db=g, bus='music', fade_in=fi, fade_out=fo))
def ins(name):  # edited-time [start, end] of an inserted pause
    e = [x for x in RET['edits'] if x['name'].startswith(name)][0]; return e['new_at'], e['new_at'] + e['sil']

# ---- transitions: whoosh family + per-character signatures (peak lands on the cut)
TR = {'whip': [('sfx/whoosh', -13)], 'flash': [('sfx/impact_cine', -17), ('sfx/whoosh_deep', -20)], 'panel': [('sfx/paper_slide', -14), ('sfx/swish', -18)],
      'benday': [('sfx/swish', -15)], 'ink': [('sfx/whoosh_deep', -14)], 'page': [('sfx/page_flip', -11)], 'iris': [('sfx/whoosh_deep', -15)],
      'dip': [('sfx/whoosh_deep', -19)], 'glitch': [('sfx/glitch', -14)], 'shield': [('sfx/swish', -12), ('sfx/metal_slam', -17)],
      'claw': [('sfx/blade_unsheath', -12), ('sfx/sword_hit', -16)], 'redflash': [('sfx/impact_cine', -14)], 'gamma': [('sfx/boom_sub', -11), ('sfx/crack_ground', -16)],
      'hex': [('sfx/power_up', -15), ('sfx/servo', -18)], 'repulsor': [('sfx/laser', -14)], 'data': [('sfx/glitch', -15), ('sfx/typewriter', -22)],
      'ooze': [('sfx/ooze', -13)], 'bite': [('sfx/flesh_tear', -13)], 'mandala': [('sfx/magic_shimmer', -13)], 'rewind': [('sfx/tape_rewind', -12)],
      'shatter': [('sfx/glass_shatter', -11)], 'portal': [('sfx/portal', -12)], 'stamp': [('sfx/stamp', -11)], 'burn': [('sfx/whoosh_deep', -15)],
      'zoom': [('sfx/whoosh', -15)], 'fade': [], 'cut': []}
for s in cues['shots']:
    for cat, g in TR.get(s['tr'] or 'cut', []): put(cat, s['at'], g, key=(s['at'], cat), align='peak')
    if s['sfx']: put('sfx/' + s['sfx'], s['at'], -14)
    t, a = s['type'], s['at']
    if t == 'claws': put('sfx/blade_unsheath', a + .2, -10, key='claws' + str(a))
    if t == 'xfall': put('sfx/body_fall', a + .6, -16); put('live/scream_male', a + .3, -24)
    if t == 'money': put('sfx/cash_register', a + .3, -15); put('sfx/coins', a + 1.0, -18)
    if t == 'screens': put('sfx/notification', a + .2, -18); put('sfx/notification', a + .8, -20, key='n2')
    if t == 'comments': [put('sfx/notification', a + .15 + k * .42, -21, key=('c', k)) for k in range(5)]; bed('live/crowd_angry', a, s['end'], -27)
    if t == 'fan': put('sfx/page_flip', a + .1, -14, key=('fan', a))
    if t == 'cards': [put('sfx/page_flip', a + .1 + k * .68, -16, key=('card', k)) for k in range(7)]
    if t == 'mystery': put('sfx/heartbeat', a, -16)
    if t == 'cover': put('sfx/page_flip', a + .5, -10, key='cover' + str(a)); put('sfx/impact_cine', a, -12)
    if t == 'multiverse': put('sfx/portal', a, -18, key=('mv', a))
    if t == 'crumple': put('sfx/paper_slide', a + .1, -14)
    if t == 'scales': put('sfx/metal_slam', a + 1.0, -20)
    if t == 'shadowself': put('sfx/whoosh_deep', a + .5, -20)
# ---- fx track
for e in cues['fx']:
    k, a = e['kind'], e['at']
    if k == 'sfx': put('sfx/punch', a, -11, key=(a, 'p')); put('sfx/impact_cine', a, -15, key=(a, 'i'))
    if k == 'kw' and e['txt'] and len(e['txt']) > 5 and e['txt'] != 'ХАЙЛЬ ГИДРА': put('sfx/impact_cine', a, -12, key=(a, 'kw'))
    if k == 'glitch': put('sfx/glitch', a, -12, key=(a, 'g'))
    if k == 'stamp': put('sfx/stamp', a + .3, -9, key=(a, 's'))
# ---- hook specials: «Хайль Гидра» silence (wind + plane only), bass drop, riser + hit
a1, b1 = ins('A1'); a2, b2 = ins('A2'); a3, b3 = ins('A3')
put('sfx/boom_sub', a2 + .02, -6, key='drop'); put('sfx/braam', a2 + .02, -10, key='drop_braam')
put('sfx/riser', b3, -9, key='hook_riser', align='end'); put('sfx/impact_cine', b3, -7, key='hook_hit'); put('sfx/boom_sub', b3, -8, key='hook_boom')
put('sfx/reverse_cymbal', a2, -16, align='end')
# ---- ambience (hook): plane / wind beds over the plane scenes
sk = cues['shots']; plane_end = [s for s in sk if s['type'] == 'hydra'][0]['at']
bed('amb/prop_plane', 0, plane_end, -15, fi=.3, fo=.6)
bed('amb/wind_strong', 0, plane_end, -19, fi=.3, fo=.6, idx=1)
bed('amb/plane_cabin', 1.9, plane_end, -20, fi=.6)
bed('amb/wind_strong', a1 - .05, b1, -12, fi=.15, fo=.25)  # wind swells in the silence
bed('amb/space_drone', a1, b1 + .3, -16, fi=.3, fo=.3)
for s in sk:
    if s['type'] == 'sky' and s['at'] < 30: bed('amb/wind_strong', s['at'], s['end'], -18, fi=.2, fo=.2)
# ---- music: dark pulse -> cut to silence -> drop -> epic -> drone at the end -> riser
M = 'build/music_mk/'
mus(M + 'mk678.mp3', 0.0, 0.0, a1, -12, fi=1.5, fo=.06)
mus(M + 'mk677.mp3', 57.9, a2 + .02, 76.0, -7, fi=.01, fo=.8)
mus(M + 'mk686.mp3', 31.4, 76.0, 92.7, -8, fi=.6, fo=.5)
bed('amb/space_drone', 92.5, b3, -20, fi=.6, fo=.1)
json.dump(dict(dur=cues['dur'], voice=dict(file='build/voice_edit.wav', gain_db=0), events=ev, duck={'music': -8, 'amb': -5}), open(out, 'w'), indent=0)
print('events', len(ev))
