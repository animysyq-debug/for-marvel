#!/usr/bin/env python3
"""design2.py — sound design for «Марвел батырларының ең мықты нұсқалары» from the picture's cues.
Every sound is a real recording: build/sfx_raw (Freesound CC0) and build/music_mk (Mixkit Free License).
Cue times are edited-film seconds; R(t) maps an original voice time to edited time (project/build/retime.json).
usage: python3 project/tools/design2.py project/build/cues.json project/audio/design.json
"""
import json, sys, glob, os, zlib
cues = json.load(open(sys.argv[1])); out = sys.argv[2]
RET = json.load(open('project/build/retime.json'))
def R(t):
    sg = RET['segments']
    for i, (a, b, n) in enumerate(sg):
        if t < a: return sg[i - 1][2] + (sg[i - 1][1] - sg[i - 1][0]) if i else 0
        if t <= b: return n + (t - a)
    a, b, n = sg[-1]; return n + (t - a)
def ins(name):
    e = [x for x in RET['edits'] if x['name'].startswith(name)][0]; return e['new_at'], e['new_at'] + e['sil']
# synthetic / non-fitting files never used here (live sounds must be real recordings; music atmos excluded)
EXCL = {'live__battle_crowd__fs594223.mp3', 'live__laugh_sitcom__fs165291.mp3', 'live__laugh_track__fs347547.mp3', 'sfx__door_bell__fs444918.mp3'}
if os.path.exists('audio/sfx_exclude.json'): EXCL |= set(json.load(open('audio/sfx_exclude.json')))
SFX = {}
for f in sorted(glob.glob('build/sfx_raw/*.mp3')):
    if os.path.basename(f) in EXCL: continue
    b = os.path.basename(f).split('__'); SFX.setdefault(b[0] + '/' + b[1], []).append(f)
MAXLEN = {'sfx/explosion': 6, 'sfx/thunder': 6, 'sfx/thunder_crack': 6, 'sfx/braam': 5, 'sfx/riser': 6, 'sfx/impact_cine': 4.5, 'sfx/siren': 3, 'sfx/clock_tick': 3,
          'sfx/rumble': 5, 'sfx/heartbeat': 3.6, 'sfx/war_drums': 6, 'sfx/power_down': 3.5, 'sfx/debris': 4, 'sfx/tv_static': 4, 'sfx/ecg': 4, 'sfx/insect_swarm': 4,
          'sfx/stone_crumble': 3, 'sfx/disintegrate': 3, 'live/monster_growl': 3, 'sfx/gunshot': 1.6, 'sfx/anvil': 1.4, 'sfx/camera_shutter': 1.2}
ev = []
def pick(cat, key):
    fs = SFX.get(cat) or []
    return fs[zlib.crc32(str(key).encode()) % len(fs)] if fs else None
def put(cat, at, g=-12, key=None, **kw):
    f = pick(cat, key if key is not None else (cat, round(at, 2)))
    if not f: print('missing', cat); return
    kw.setdefault('len', MAXLEN.get(cat, 3.5)); kw.setdefault('fade_out', .35)
    ev.append(dict(file=f, at=round(at, 3), gain_db=g, bus='sfx', **kw))
def bed(cat, a, b, g=-22, fi=.4, fo=.4, idx=0, **kw):
    fs = SFX.get(cat) or []
    if fs and b - a > .1: ev.append(dict(file=fs[idx % len(fs)], at=round(a, 3), len=b - a + fo, gain_db=g, bus='amb', loop=True, src=kw.pop('src', 1.0), fade_in=fi, fade_out=fo, **kw))
M = 'build/music_mk/'
def mus(f, src, a, b, g=-8, fi=.05, fo=.4):
    if b - a > .05: ev.append(dict(file=M + f, at=round(a, 3), src=src, len=b - a + fo, gain_db=g, bus='music', fade_in=fi, fade_out=fo))
SH = cues['shots']
SEC = {s['id']: s['at'] for s in cues['sections']}

# ---------------- transitions (peak on the cut) + Thor's lightning
TR = {'whip': [('sfx/whoosh', -13)], 'flash': [('sfx/impact_cine', -19), ('sfx/whoosh_deep', -21)], 'panel': [('sfx/paper_slide', -15), ('sfx/swish', -18)],
      'benday': [('sfx/swish', -15)], 'ink': [('sfx/whoosh_deep', -14)], 'page': [('sfx/page_flip', -11)], 'iris': [('sfx/whoosh_deep', -15)],
      'dip': [('sfx/whoosh_deep', -21)], 'glitch': [('sfx/glitch', -14)], 'redflash': [('sfx/impact_cine', -16)], 'gamma': [('sfx/boom_sub', -12), ('sfx/crack_ground', -18)],
      'hex': [('sfx/power_up', -16), ('sfx/servo', -19)], 'repulsor': [('sfx/laser', -14)], 'mandala': [('sfx/magic_shimmer', -14), ('sfx/whoosh_deep', -20)],
      'rewind': [('sfx/tape_rewind', -12)], 'shatter': [('sfx/glass_shatter', -11)], 'portal': [('sfx/whoosh_deep', -12), ('sfx/reverse_cymbal', -16)],
      'burn': [('sfx/fire_burst', -15), ('sfx/whoosh_deep', -19)], 'zoom': [('sfx/whoosh', -15)], 'bolt': [('sfx/thunder_crack', -13), ('sfx/electric_zap', -18)],
      'ooze': [('sfx/whoosh_deep', -16)], 'fade': [], 'cut': [], None: []}
for s in SH:
    for cat, g in TR.get(s['tr'], []):
        put(cat, s['at'], g, key=(s['at'], cat), align='end' if cat == 'sfx/reverse_cymbal' else 'peak')

# ---------------- what is seen is heard (real recordings only)
SCN = {
 'shell': [('sfx/shell_casing', .35, -12), ('sfx/shell_casing', .7, -16)], 'fall': [('sfx/body_fall', .45, -13)], 'morgue': [('sfx/metal_door', .2, -20)],
 'sheet': [('sfx/bone_crack', .6, -17)], 'veins': [('sfx/heartbeat', 0, -15), ('sfx/bone_crack', .5, -20)],
 'grow': [('sfx/bone_crack', .15, -13), ('sfx/bone_crack', .8, -14), ('live/monster_growl', 1.0, -15)], 'wall': [('sfx/debris', .2, -11), ('sfx/explosion', .25, -12)],
 'energy': [('sfx/power_up', 0, -16), ('sfx/rumble', .2, -19)], 'ship': [('sfx/whoosh_deep', .2, -16), ('sfx/rumble', .3, -19)],
 'meteor': [('sfx/fire_burst', .1, -15), ('sfx/explosion', .9, -11)], 'crack': [('sfx/crack_ground', .15, -11), ('sfx/rumble', .3, -15)],
 'door': [('sfx/metal_door', .2, -15)], 'abyss': [('sfx/whoosh_deep', .1, -14)], 'parts': [('sfx/bone_crack', .3, -15), ('sfx/bone_crack', 1.0, -16)],
 'expo': [('sfx/electric_zap', .3, -18)], 'bite': [('sfx/heartbeat', 0, -14), ('sfx/electric_zap', .4, -18)], 'comet': [('sfx/whoosh_deep', .05, -13), ('sfx/power_up', .3, -17)],
 'xray': [('sfx/power_up', .1, -17)], 'beam': [('sfx/energy_charge', 0, -14), ('sfx/laser', .4, -15)], 'dna': [('sfx/magic_shimmer', .2, -18)],
 'photos': [('sfx/paper_slide', .1, -15), ('sfx/paper_slide', .7, -16)], 'pov': [('sfx/heartbeat', 0, -15)], 'holes': [('sfx/rumble', 0, -15)],
 'chest': [('sfx/heartbeat', 0, -13)], 'blueprint': [('sfx/paper_slide', .1, -16)], 'futures': [('sfx/glitch', .1, -17), ('sfx/tick_click', .9, -15)],
 'finger': [('sfx/piano_note', .2, -16)], 'hud': [('sfx/servo', .15, -18)], 'storm': [('sfx/thunder_crack', .1, -14)],
 'bifrost': [('sfx/whoosh_deep', 0, -12), ('sfx/explosion', .3, -12), ('sfx/thunder', .3, -15)], 'forge': [('sfx/power_up', .1, -17)],
 'dust': [('sfx/disintegrate', .3, -15), ('sfx/disintegrate', 1.0, -17)], 'titan': [('sfx/rumble', 0, -20)], 'drop': [], 'council': [],
 'chaos': [('sfx/magic_shimmer', .05, -15)], 'dome': [('sfx/magic_shimmer', .2, -16), ('sfx/rumble', .2, -20)], 'multi': [('sfx/whoosh_deep', .1, -14), ('sfx/whoosh_deep', 1.0, -15)],
 'reality': [('sfx/magic_shimmer', .3, -16), ('sfx/magic_shimmer', .85, -17), ('sfx/magic_shimmer', 1.4, -16)],
 'cover': [('sfx/page_flip', .45, -10), ('sfx/braam', .05, -14)], 'montage': [('sfx/page_flip', .1, -15), ('sfx/page_flip', .45, -16), ('sfx/page_flip', .8, -15)],
 'idcard': [('sfx/glitch', 0, -13), ('sfx/whoosh_deep', .05, -15), ('sfx/stamp', .7, -11)], 'freeze': [('sfx/glitch', 0, -13), ('sfx/reverse_cymbal', .1, -18)],
 'pages': [('sfx/page_flip', .1, -14), ('sfx/page_flip', .5, -15), ('sfx/page_flip', .9, -14)], 'title': [('sfx/glass_shatter', .5, -10), ('sfx/braam', .5, -11)],
 'split': [('sfx/whoosh', .1, -17)], 'cta': [('sfx/click', .1, -11), ('sfx/click', 1.0, -11), ('sfx/click', 1.9, -11)], 'dossier': [('sfx/paper_slide', .1, -14), ('sfx/stamp', 1.2, -12)],
 'panels': [('sfx/paper_slide', .1, -16)], 'robber': [], 'monitors': [('sfx/beep_countdown', 0, -22)], 'jet': [('sfx/whoosh_deep', .3, -15)],
 'lair': [('live/monster_growl', .8, -21)], 'clock': [('sfx/clock_tick', 0, -15)], 'press': [], 'cave': [], 'gauntlet': [('sfx/magic_shimmer', .1, -17)],
 'reactor': [], 'tv': [], 'counter': [], 'life': [], 'shatter2': [],
}
for s in SH:
    a, d, t, A = s['at'], s['end'] - s['at'], s['type'], s.get('a') or {}
    for cat, off, g in SCN.get(t, []):
        if off < d + .2: put(cat, a + off, g, key=(t, round(a, 2), cat, off))
    if t == 'pup' and A.get('act') == 'slam': put('sfx/impact_cine', a + .3, -14, key=('slam', a)); put('sfx/boom_sub', a + .3, -17, key=('slamb', a))
    if t == 'press': [put('sfx/camera_shutter', a + .1 + k * .37, -17 - (k % 2) * 2, key=('cam', a, k)) for k in range(int(d / .37))]
    if t == 'cave' and A.get('weld'): put('sfx/anvil', a + .04, -8, key=('anvil', a)); put('sfx/electric_zap', a + .15, -20, key=('weld', a))
    if t == 'cave' and A.get('burst') is not None: put('sfx/explosion', a + A['burst'], -10, key=('caveb', a)); put('sfx/debris', a + A['burst'] + .1, -14, key=('caved', a))
    if t == 'gauntlet' and A.get('nano'): put('sfx/mech_transform', a + .1, -14, key=('nano', a))
    if t == 'gauntlet' and A.get('out'): put('sfx/whoosh_deep', a + .4, -14, key=('gout', a))
    if t == 'reactor': put('sfx/power_down', a + A.get('off', 1) - .3, -14, key=('rdown', a)); put('sfx/heartbeat', a, -17, key=('rhb', a))
    if t == 'hud' and A.get('alert'): put('sfx/beep_countdown', a, -19, key=('alert', a))
    if t == 'shatter2': put('sfx/glass_shatter', a + A.get('at', .6), -9, key=('sh2', a)); put('sfx/metal_slam', a + A.get('at', .6), -13, key=('sh2m', a))
    if t == 'drop': T = A.get('T', 1.6); put('sfx/water_drop', a + T, -9, key=('drop', a))
    if t == 'life' and A.get('at', 999) < 5: bed('amb/birds_morning', a + .3, s['end'], -21, fi=1.0, fo=.6)
    if t == 'chaos' and A.get('burst') is not None: put('sfx/boom_sub', a + A['burst'], -12, key=('cb', a)); put('sfx/impact_cine', a + A['burst'], -15, key=('cbi', a))
    if t == 'counter': [put('sfx/tick_click', a + .3 + k * .11, -19, key=('cnt', k % 2)) for k in range(int(min(d - .6, A.get('dur', 1.6)) / .11))]
    if t == 'tv': bed('sfx/tv_static', a, s['end'], -27, fi=.1, fo=.2)
    if t == 'tv' and A.get('k') == 'w_13' and not A.get('color'): put('live/laugh_track', a + .4, -20, key=('laugh', a), len=min(3.2, d))
    if t == 'meter':
        fe = A.get('fillT', 1.2); n = 12
        for k in range(n): put('sfx/tick_click', a + fe * (1 - (1 - k / n) ** 1.6), -14 - (n - k) * .4, key=('tick', k % 2))
        put('sfx/impact_cine', a + fe, -8, key=('meter_hit', a)); put('sfx/boom_sub', a + fe, -10, key=('meter_boom', a))
        if A.get('brk'): put('sfx/glass_shatter', a + fe, -8, key='meterbrk'); put('sfx/riser', a + fe, -12, align='end', key='meterr')
    if t == 'portal': put('sfx/whoosh_deep', a + .1, -14, key=('portal', a)); put('sfx/reverse_cymbal', s['end'], -15, align='end', key=('pr', a))
    if t == 'split' and A.get('crackT'): put('sfx/glass_shatter', a + A['crackT'], -12, key=('spc', a))
    if t == 'cards': [put('sfx/page_flip', a + .1 + k * max(.12, A.get('per', .3)), -17, key=('card', k)) for k in range(6 if A.get('per', 0) > .05 else 1)]
    if t == 'robber' and A.get('flash') is not None: put('sfx/gunshot', a + A['flash'], -8, key=('gun', a))

# ---------------- fx track: comic SFX words, keywords, glitches
def sec_of(t):
    best = 'hook'
    for k, v in SEC.items():
        if v <= t + .01 and v >= SEC.get(best, 0): best = k
    return best
QUIET = ('МЕН — ТЕМІР АДАММЫН', 'МУТАНТТАР', 'БҰДАН БЫЛАЙ', 'БОЛМАСЫН', 'ЕҢ ҮЛКЕН КҮШ', 'ЕҢ ҮЛКЕН БАҒА', 'ЕНДІ ОЙЛАП КӨР', 'КЕЛЕСІ ВИДЕОДА КЕЗДЕСЕМІЗ', 'ТОР ШЫДАДЫ', 'ӨМІР БЕРЕ АЛАДЫ')
for e in cues['fx']:
    k, a, txt, sc = e['kind'], e['at'], (e.get('txt') or ''), sec_of(e['at'])
    if k == 'sfx':
        w = txt.strip('!').upper()
        if w == 'ТАРС' and sc == 'hook': put('sfx/gunshot', a, -7, key=(a, 'gs'))
        elif w == 'ТАРС': put('sfx/punch', a, -10, key=(a, 'p')); put('sfx/impact_cine', a, -15, key=(a, 'i'))
        elif w == 'ГҮРС': put('sfx/explosion', a, -11, key=(a, 'e')); put('sfx/boom_sub', a, -12, key=(a, 'b'))
        elif w == 'ЖАРҚ': put('sfx/thunder_crack' if sc == 'thor' else 'sfx/electric_zap', a, -11, key=(a, 'z')); put('sfx/impact_cine', a, -15, key=(a, 'zi'))
        elif w == 'ДҮҢК' and sc == 'iron': put('sfx/anvil', a - .02, -9, key=(a, 'an'))
        elif w == 'ДҮҢК': put('sfx/metal_slam', a, -11, key=(a, 'ms')); put('sfx/boom_sub', a, -13, key=(a, 'msb'))
        elif w == 'ШАРТ' and sc == 'iron': put('sfx/finger_snap', a - .1, -6, key=(a, 'snap')); put('sfx/boom_sub', a, -10, key=(a, 'snapb'))
        elif w == 'ШАРТ' and sc == 'thor': pass  # the hammer shatter already carries it
        elif w == 'ШАРТ': put('sfx/bone_crack', a, -10, key=(a, 'bc')); put('sfx/impact_cine', a, -16, key=(a, 'bci'))
        elif w == '?': put('sfx/impact_cine', a, -13, key=(a, 'q'))
        else: put('sfx/punch', a, -11, key=(a, 'p')); put('sfx/impact_cine', a, -15, key=(a, 'i'))
    if k == 'kw':
        if any(txt.startswith(q) for q in QUIET): continue
        if txt[:4].isdigit(): put('sfx/stamp', a, -10, key=(a, 'yr')); put('sfx/boom_sub', a, -14, key=(a, 'yrb')); continue
        put('sfx/impact_cine', a, -12, key=(a, 'kw')); put('sfx/braam', a, -16, key=(a, 'kwb'))
    if k == 'glitch': put('sfx/glitch', a, -13, key=(a, 'g'))

# ---------------- ambience beds by scene / stage set (real recordings)
AMB = {'store': [('amb/rain_night', -20, 0)], 'robber': [('amb/rain_night', -22, 0)], 'shell': [('amb/rain_night', -24, 0)], 'fall': [('amb/rain_night', -24, 0)],
       'ecg': [('sfx/ecg', -18, 0)], 'morgue': [('amb/room_tone_hum', -22, 0)], 'sheet': [('amb/room_tone_hum', -24, 0)], 'clock': [('amb/room_tone_hum', -26, 0)],
       'desert': [('amb/desert_wind', -18, 0)], 'nyc': [('amb/city_night', -19, 0)], 'jet': [('amb/jet_flyby', -17, 0)], 'lair': [('sfx/insect_swarm', -22, 0)],
       'cave': [('amb/fire', -19, 0)], 'forge': [('amb/fire', -18, 0), ('amb/space_drone', -20, 0)], 'titan': [('amb/wind_strong', -22, 1)], 'storm': [('amb/wind_strong', -19, 0)],
       'life': [('amb/desert_wind', -21, 1)], 'drop': [('amb/desert_wind', -24, 1)], 'council': [('amb/room_tone_hum', -24, 0)], 'dome': [('amb/night_crickets', -22, 0)],
       'planet': [('amb/space_drone', -18, 0)], 'portal': [('amb/space_drone', -17, 0)], 'abyss': [('amb/space_drone', -17, 1)], 'holes': [('amb/space_drone', -17, 0)],
       'comet': [('amb/space_drone', -19, 0)], 'multi': [('amb/space_drone', -18, 1)], 'silhouetteRed': [('amb/wind_strong', -23, 1)], 'reality': [('amb/night_crickets', -24, 0)]}
SETAMB = {'desert': ('amb/desert_wind', -21, 0), 'space': ('amb/space_drone', -21, 0), 'battle': ('amb/fire', -22, 0), 'night': ('amb/city_night', -23, 0),
          'deadearth': ('amb/desert_wind', -21, 1), 'asgard': ('amb/wind_strong', -24, 0), 'red': ('amb/wind_strong', -25, 1), 'cave': ('amb/fire', -21, 0)}
for s in SH:
    A = s.get('a') or {}
    lst = list(AMB.get(s['type'], []))
    if not lst and A.get('set') in SETAMB: lst = [SETAMB[A['set']]]
    for cat, g, idx in lst: bed(cat, s['at'] - .1, s['end'] + .1, g, fi=.25, fo=.3, idx=idx, src=1.0 + (s['at'] * 7.3) % 10)
    if s['type'] == 'dust' and A.get('army'): bed('live/crowd_angry', s['at'], s['end'], -25, fi=.3, fo=.4)
    if s['type'] == 'nyc' and A.get('plant'): put('sfx/siren', s['at'] + .2, -19)

# ---------------- music edit (Mixkit) — section beds; hard stops at the intrigue points
a1, b1 = ins('A1'); a2, b2 = ins('A2'); a3, b3 = ins('A3'); a6, b6 = ins('A6'); a7, b7 = ins('A7'); a8, b8 = ins('A8a'); a8b, b8b = ins('A8b'); a9, b9 = ins('A9')
END = cues['dur']
# hook: night store -> heart stops (silence) -> morgue piano -> drums build -> riser + hit
mus('mk892.mp3', 0.0, 0.0, a1 - .05, -13, fi=1.0, fo=.06)
bed('amb/space_drone', a1, b1 + .4, -22, fi=.1, fo=.4)
mus('mk671.mp3', 2.0, b1 + .3, R(48.0), -12, fi=1.2, fo=.6)
mus('mk677.mp3', 40.0, R(48.0), a2, -8, fi=.4, fo=.08)
put('sfx/riser', a2 + .02, -9, align='end', key='hook_riser'); put('sfx/impact_cine', b2 - .05, -7, key='hook_hit'); put('sfx/boom_sub', b2 - .05, -8, key='hook_boom')
# 1 Hulk
H0 = SEC['hulk']
mus('mk678.mp3', 30.0, b2, a3 - .05, -9, fi=.02, fo=.05)
put('sfx/boom_sub', a3 - .05, -8, key='zhark'); bed('amb/desert_wind', a3, b3 + .2, -17, fi=.05, fo=.3)
mus('mk680.mp3', 10.0, b3, R(168.0), -9, fi=.3, fo=.5)
mus('mk677.mp3', 70.0, R(168.0), R(190.0), -8, fi=.3, fo=.5)
mus('mk871.mp3', 10.0, R(190.0), R(232.0), -10, fi=.8, fo=.8)
# 2 Spider-Man (music stops at Uncle Ben)
mus('mk76.mp3', 0.0, R(232.0), R(267.5), -9, fi=.2, fo=.8)
mus('mk188.mp3', 30.0, R(268.5), R(284.0), -15, fi=1.2, fo=.8)
mus('mk32.mp3', 0.0, R(284.0), R(340.0), -9, fi=.4, fo=.6)
mus('mk679.mp3', 30.0, R(340.0), R(394.0), -8, fi=.4, fo=.8)
# 3 Binary
mus('mk846.mp3', 0.0, R(394.5), R(470.0), -9, fi=.3, fo=.6)
mus('mk686.mp3', 10.0, R(470.0), R(514.4), -9, fi=.4, fo=.4)
bed('amb/space_drone', R(514.4), R(516.6), -19, fi=.2, fo=.3)
mus('mk680.mp3', 40.0, R(516.4), R(541.0), -8, fi=.3, fo=.8)
# 4 Iron Man — silence at «Шертеді», before «Мен — Темір адаммын», after the final snap
mus('mk706.mp3', 0.0, R(541.0), R(600.0), -11, fi=.4, fo=.6)
mus('mk677.mp3', 30.0, R(600.0), R(656.8), -8, fi=.3, fo=.08)
bed('amb/space_drone', R(656.9), R(661.0), -19, fi=.1, fo=.5); put('sfx/heartbeat', R(658.0), -15, key='ironhb')
mus('mk614.mp3', 10.0, R(661.0), a6, -11, fi=.8, fo=.08)
bed('amb/space_drone', a6, R(675.0), -21, fi=.05, fo=.6)
mus('mk680.mp3', 70.0, R(675.0), R(680.75), -8, fi=.2, fo=.05)
put('sfx/boom_sub', R(680.8), -7, key='snapdrop'); bed('amb/wind_strong', a7, b7 + .5, -22, fi=.2, fo=.5)
mus('mk188.mp3', 50.0, b7 + .2, R(705.0), -12, fi=1.5, fo=.8)
# 5 Thor
mus('mk678.mp3', 60.0, R(705.4), R(756.0), -9, fi=.2, fo=.5)
mus('mk680.mp3', 20.0, R(756.0), R(776.4), -8, fi=.3, fo=.4)
mus('mk679.mp3', 40.0, R(776.4), R(792.0), -7, fi=.2, fo=.8)
mus('mk184.mp3', 30.0, R(792.0), R(809.6), -11, fi=1.0, fo=.6)
mus('mk677.mp3', 60.0, R(809.6), R(826.3), -8, fi=.4, fo=.8)
mus('mk188.mp3', 10.0, R(826.3), R(845.0), -12, fi=1.0, fo=.6)
bed('amb/space_drone', R(845.0), R(852.2), -18, fi=.4, fo=.4)
# 6 Scarlet Witch — the three words: music stops, only heart and silence
mus('mk892.mp3', 40.0, R(852.0), R(890.0), -10, fi=.3, fo=.6)
mus('mk871.mp3', 50.0, R(890.0), R(921.0), -9, fi=.3, fo=.4)
mus('mk680.mp3', 30.0, R(921.0), R(942.6), -8, fi=.3, fo=1.2)
put('sfx/heartbeat', R(945.2), -14, key='whb1'); put('sfx/heartbeat', R(947.0), -15, key='whb2')
put('sfx/sub_drop', b8b - .9, -9, key='mutsub'); put('sfx/boom_sub', b8b - .9, -12, key='mutboom')
mus('mk614.mp3', 40.0, R(954.7), R(971.0), -12, fi=1.5, fo=.6)
mus('mk64.mp3', 0.0, R(971.0), R(999.2), -13, fi=.6, fo=.6)
mus('mk677.mp3', 0.0, R(999.2), R(1025.4), -7, fi=.3, fo=.8)
# outro — price (soft), A9 silence, question, CTA
mus('mk76.mp3', 60.0, R(1025.4), R(1044.8), -11, fi=.5, fo=.6)
mus('mk184.mp3', 60.0, R(1044.8), a9 - .05, -12, fi=1.0, fo=.3)
bed('amb/space_drone', a9, R(1063.2), -21, fi=.2, fo=.4)
mus('mk846.mp3', 90.0, R(1063.0), END, -11, fi=.6, fo=2.0)
put('sfx/braam', END - 3.0, -12, key='finalbraam')
for e in ev:  # gentle stereo spread for SFX without explicit pan (voice stays centre)
    if e.get('bus', 'sfx') == 'sfx' and 'pan' not in e: e['pan'] = ((zlib.crc32((e['file'] + str(round(e['at'], 2))).encode()) % 9) - 4) * .09
json.dump(dict(dur=END, voice=dict(file='project/build/voice_edit.wav', gain_db=0), events=ev, duck={'music': -10, 'amb': -6, 'sfx': -6}, bus_gain={'music': 2.0}), open(out, 'w'), indent=0)
print('events', len(ev))
