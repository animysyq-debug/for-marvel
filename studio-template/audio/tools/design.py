#!/usr/bin/env python3
"""design.py — build the sound design (audio/design.json) from the picture's cues (build/cues.json).
Every sound is a real recording: build/sfx_raw (Freesound CC0) and build/music_mk (Mixkit Free License).
Times: cues are edited-film seconds; R(t) maps an original voice time to edited time (build/retime.json).
usage: design.py build/cues.json audio/design.json
"""
import json, sys, glob, os, zlib
cues = json.load(open(sys.argv[1])); out = sys.argv[2]
RET = json.load(open('build/retime.json'))
def R(t):
    sg = RET['segments']
    for i, (a, b, n) in enumerate(sg):
        if t < a: return sg[i - 1][2] + (sg[i - 1][1] - sg[i - 1][0]) if i else 0
        if t <= b: return n + (t - a)
    a, b, n = sg[-1]; return n + (b - a)
SFX = {}
for f in sorted(glob.glob('build/sfx_raw/*.mp3')):
    b = os.path.basename(f).split('__'); SFX.setdefault(b[0] + '/' + b[1], []).append(f)
EXCLUDE = set(json.load(open('audio/sfx_exclude.json'))) if os.path.exists('audio/sfx_exclude.json') else set()
for k in SFX: SFX[k] = [f for f in SFX[k] if os.path.basename(f) not in EXCLUDE]
MAXLEN = {'sfx/explosion': 7, 'sfx/thunder': 6, 'sfx/braam': 5, 'sfx/riser': 6, 'sfx/impact_cine': 4.5, 'sfx/siren': 3, 'sfx/clock_tick': 3, 'sfx/chalk': 2.5,
          'sfx/rumble': 5, 'sfx/beep_countdown': 6, 'live/crowd_cheer': 4, 'live/marching': 4, 'sfx/heartbeat': 3.6, 'sfx/war_drums': 6, 'sfx/power_down': 3.5}
ev = []
def pick(cat, key):
    fs = SFX.get(cat) or []
    return fs[zlib.crc32(str(key).encode()) % len(fs)] if fs else None
def put(cat, at, g=-12, key=None, **kw):
    f = pick(cat, key if key is not None else (cat, round(at, 2)))
    if not f: return
    kw.setdefault('len', MAXLEN.get(cat, 3.5)); kw.setdefault('fade_out', .35)
    ev.append(dict(file=f, at=round(at, 3), gain_db=g, bus='sfx', **kw))
def bed(cat, a, b, g=-22, fi=.4, fo=.4, idx=0, **kw):
    fs = SFX.get(cat) or []
    if fs and b - a > .1: ev.append(dict(file=fs[idx % len(fs)], at=round(a, 3), len=b - a + fo, gain_db=g, bus='amb', loop=True, src=kw.pop('src', 1.0), fade_in=fi, fade_out=fo, **kw))
M = 'build/music_mk/'
def mus(f, src, a, b, g=-8, fi=.05, fo=.4):
    if b - a > .05: ev.append(dict(file=M + f, at=round(a, 3), src=src, len=b - a + fo, gain_db=g, bus='music', fade_in=fi, fade_out=fo))
def ins(name):
    e = [x for x in RET['edits'] if x['name'].startswith(name)][0]; return e['new_at'], e['new_at'] + e['sil']
SH = cues['shots']
def shots(t): return [s for s in SH if s['type'] == t]

# ---------------- transitions: whoosh family + per-character signatures (peak on the cut)
TR = {'whip': [('sfx/whoosh', -13)], 'flash': [('sfx/impact_cine', -18), ('sfx/whoosh_deep', -20)], 'panel': [('sfx/paper_slide', -15), ('sfx/swish', -18)],
      'benday': [('sfx/swish', -15)], 'ink': [('sfx/whoosh_deep', -14)], 'page': [('sfx/page_flip', -11)], 'iris': [('sfx/whoosh_deep', -15)],
      'dip': [('sfx/whoosh_deep', -20)], 'glitch': [('sfx/glitch', -14)], 'shield': [('sfx/swish', -12), ('sfx/metal_slam', -19)],
      'claw': [('sfx/blade_unsheath', -12), ('sfx/sword_hit', -16)], 'redflash': [('sfx/impact_cine', -15)], 'gamma': [('sfx/boom_sub', -11), ('sfx/crack_ground', -17)],
      'hex': [('sfx/power_up', -16), ('sfx/servo', -19)], 'repulsor': [('sfx/laser', -14)], 'data': [('sfx/glitch', -15), ('sfx/typewriter', -21)],
      'ooze': [('sfx/ooze', -12), ('sfx/whoosh_deep', -19)], 'bite': [('sfx/flesh_tear', -14)], 'mandala': [('sfx/magic_shimmer', -14), ('sfx/whoosh_deep', -20)],
      'rewind': [('sfx/tape_rewind', -12)], 'shatter': [('sfx/glass_shatter', -11)], 'portal': [('sfx/whoosh_deep', -12), ('sfx/reverse_cymbal', -16)],
      'stamp': [('sfx/stamp', -11)], 'burn': [('sfx/whoosh_deep', -16)], 'zoom': [('sfx/whoosh', -15)], 'fade': [], 'cut': []}
for s in SH:
    for cat, g in TR.get(s['tr'] or 'cut', []):
        put(cat, s['at'], g, key=(s['at'], cat), align='end' if cat == 'sfx/reverse_cymbal' else 'peak')
    if s['sfx']: put('sfx/' + s['sfx'], s['at'], -14)

# ---------------- per-scene sound (what is seen is heard)
SCN = {
 'claws': [('sfx/blade_unsheath', .15, -10)], 'pclaws': [('sfx/blade_unsheath', .12, -10), ('sfx/whoosh_deep', .3, -16)], 'xfall': [('sfx/body_fall', .6, -16), ('live/scream_male', .3, -24)], 'money': [('sfx/cash_register', .3, -15), ('sfx/coins', 1.0, -18)],
 'screens': [('sfx/notification', .2, -18), ('sfx/notification', .8, -20)], 'fan': [('sfx/page_flip', .1, -14)], 'mystery': [('sfx/heartbeat', 0, -17)],
 'cover': [('sfx/page_flip', .45, -10), ('sfx/braam', .05, -14)], 'multiverse': [('sfx/whoosh_deep', .2, -18)], 'crumple': [('sfx/paper_slide', .1, -14)],
 'scales': [('sfx/metal_slam', 1.0, -21)], 'shadowself': [('sfx/whoosh_deep', .5, -20)],
 'intro': [('sfx/glitch', 0, -12), ('sfx/whoosh_deep', .05, -14), ('sfx/page_flip', .25, -16), ('sfx/page_flip', .6, -17), ('sfx/stamp', 1.9, -12)],
 'cube': [('sfx/magic_shimmer', .1, -15)], 'inkredraw': [('sfx/whoosh_deep', .3, -18)], 'oldphoto': [('sfx/clock_tick', 0, -26)],
 'mirror': [('sfx/heartbeat', 0, -15), ('sfx/glass_shatter', 2.0, -17)], 'usmap': [('sfx/whoosh_deep', .3, -18)], 'rally': [('live/crowd_cheer', 0, -22)],
 'cage': [('sfx/metal_slam', .45, -11)], 'carriers': [('sfx/rumble', 0, -18)], 'cityboom': [('sfx/explosion', .45, -8), ('sfx/boom_sub', .45, -10)],
 'ember': [('sfx/magic_shimmer', .3, -20)], 'hammer': [('sfx/thunder', .2, -14)], 'meter': [('sfx/riser', 1.6, -17)], 'portal': [('sfx/whoosh_deep', .4, -15)],
 'siren': [('sfx/siren', 0, -16)], 'eye': [('sfx/heartbeat', 0, -18)], 'slash': [('sfx/sword_hit', .15, -12), ('sfx/body_fall', .45, -18)],
 'timelapse': [('sfx/whoosh', .4, -18), ('sfx/whoosh', 1.2, -19), ('sfx/sword_hit', 1.6, -20)], 'melt': [('sfx/reverse_cymbal', 1.8, -15)],
 'bodies': [('sfx/boom_sub', .2, -18)], 'stamps': [('sfx/stamp', .3, -12), ('sfx/stamp', .8, -13), ('sfx/stamp', 1.3, -12), ('sfx/stamp', 1.8, -13)],
 'fist': [('sfx/blade_unsheath', .3, -16)], 'nuke': [('sfx/explosion', .2, -7), ('sfx/boom_sub', .2, -9), ('sfx/rumble', .8, -16)],
 'giant': [('sfx/rumble', 0, -17), ('live/monster_growl', 1.4, -20)], 'dystopia': [('sfx/rumble', 0, -22)], 'dust': [('sfx/swish', .5, -18), ('sfx/swish', 1.2, -19)],
 'clash': [('sfx/explosion', .55, -9), ('sfx/crack_ground', .6, -12), ('sfx/rumble', .7, -15)], 'bomb': [('sfx/beep_countdown', 0, -18)],
 'mask': [('sfx/servo', .3, -18)], 'contract': [('sfx/paper_slide', .3, -15)], 'spell': [('sfx/magic_shimmer', .1, -14), ('sfx/boom_sub', .5, -15)],
 'billboard': [('live/crowd_murmur', 0, -22)], 'palm': [('sfx/servo', .3, -18)], 'strings': [('sfx/neon_buzz', 0, -24)],
 'formulas': [('sfx/chalk', .1, -18)], 'numbers': [('sfx/typewriter', .3, -18), ('sfx/glitch', 1.8, -15)], 'histline': [('sfx/power_down', .6, -18)],
 'roundtable': [('sfx/boom_sub', .1, -20)], 'chess': [('sfx/tick_click', .9, -10)], 'history': [('sfx/page_flip', .1, -15), ('sfx/page_flip', .45, -16), ('sfx/page_flip', .8, -15)],
 'zwave': [('live/zombie_growl', .4, -18), ('live/monster_growl', 1.6, -22)], 'infect': [('sfx/punch', .05, -14), ('sfx/punch', 1.2, -13), ('sfx/punch', 2.4, -12)],
 'bubbles': [('sfx/click', .05, -12), ('sfx/click', 1.3, -12), ('sfx/click', 2.6, -12)], 'galmachine': [('sfx/rumble', 0, -16)],
 'surfer': [('sfx/whoosh_deep', .2, -14), ('sfx/metal_slam', 1.15, -13)], 'swarm': [('live/eating_crunch', .3, -16), ('live/zombie_growl', .9, -20)],
 'cosmicglow': [('sfx/power_up', 0, -15)], 'flower': [('sfx/piano_note', .3, -16)], 'rewind': [('sfx/tape_rewind', 0, -13)],
 'sphere': [('sfx/crack_ground', .3, -16)], 'tentacles': [('sfx/whoosh_deep', .2, -14), ('sfx/whoosh_deep', 1.4, -15), ('sfx/whoosh_deep', 2.6, -14)],
 'whitelight': [('sfx/piano_note', .4, -18)], 'shatterall': [('sfx/glass_shatter', 0, -10), ('sfx/boom_sub', 0, -12)], 'triple': [('sfx/glass_shatter', .35, -12)],
 'ashout': [('sfx/reverse_cymbal', 0, -16)], 'poll': [('sfx/click', .1, -14), ('sfx/click', .4, -15), ('sfx/click', .7, -14)],
 'cta': [('sfx/click', .6, -10), ('sfx/whoosh', .1, -16)], 'coverclose': [('sfx/page_flip', .3, -10), ('sfx/braam', .6, -11)], 'strike': [('sfx/swish', .45, -14), ('sfx/swish', 1.15, -14)],
 'cityfight': [('sfx/punch', .3, -12), ('sfx/sword_hit', .7, -15)], 'veins': [('sfx/crack_ground', .4, -21)],
}
for s in SH:
    a, d, t = s['at'], s['end'] - s['at'], s['type']
    if t == 'mask' and (s.get('a') or {}).get('dim'): continue  # long pauses: ambience only
    if t == 'fist' and (s.get('a') or {}).get('mode') == 'slam': put('sfx/impact_cine', a + .35, -9, key=('slam', a)); put('sfx/rumble', a + .4, -15, key=('slamr', a)); continue
    for cat, off, g in SCN.get(t, []):
        if off < d + .2: put(cat, a + off, g, key=(t, round(a, 2), cat, off))
    if t == 'comments': [put('sfx/notification', a + .15 + k * .42, -21, key=('c', k)) for k in range(5)]; bed('live/crowd_angry', a, s['end'], -24)
    if t == 'cards': [put('sfx/page_flip', a + .1 + k * .68, -16, key=('card', k)) for k in range(7)]
    if t == 'meter':  # tick-tick fill -> hit at fillEnd
        fe = min(d * .62, 1.7); n = 12
        for k in range(n): put('sfx/tick_click', a + fe * (1 - (1 - k / n) ** 1.6), -14 - (n - k) * .4, key=('tick', k % 2))
        put('sfx/impact_cine', a + fe, -8, key=('meter_hit', a)); put('sfx/boom_sub', a + fe, -10, key=('meter_boom', a))
    if t == 'portal': put('sfx/reverse_cymbal', s['end'], -15, align='end', key=('pr', a))
    if t == 'windows': put('sfx/power_up' if a < R(391) else 'sfx/power_down', a + .2, -14, key=('win', a))
    if t == 'planetboom':
        if a < R(466): put('sfx/explosion', a + 1.1, -9, key=('pb', a))
        else: put('sfx/reverse_cymbal', s['end'], -16, align='end')
    if t == 'road' and R(587) < a < R(588): put('sfx/tire_screech', a, -14); put('sfx/car_crash', a + .3, -9, key='crash')
    if t == 'split': put('sfx/whoosh', a + .1, -17, key=('sp', a))
    if t == 'phone':
        if a < R(385): put('sfx/click', a + d * .45, -10, key=('join', a))
        elif a < R(402): put('sfx/cash_register', a + .4, -14, key=('bill', a))
        else: [put('sfx/notification', a + k * .25 + .05, -19 - k * .3, key=('subs', k % 2)) for k in range(7)]
    if t == 'img' and s['a'] and s['a'].get('k') == 'm_hydra_cap_03': bed('live/marching', a, s['end'], -20)
# ---------------- fx track: comic SFX words, keywords, glitches, stamps
QUIET_KW = ('ХАЙЛЬ ГИДРА', 'ЕҢ КҮШТІ.', 'ЕҢ ЖАЛҒЫЗ.', 'СҮЙГЕНІ ҮШІН', 'СОҢЫНА ДЕЙІН ҚАЛ', 'ЕЛУ ЖЫЛ ӨТТІ', 'ШЫНДЫҚТЫ ҚАЙТА ЖАЗУ')
for e in cues['fx']:
    k, a = e['kind'], e['at']
    if k == 'sfx': put('sfx/punch', a, -11, key=(a, 'p')); put('sfx/impact_cine', a, -14, key=(a, 'i'))
    if k == 'kw' and e['txt'] and len(e['txt']) > 5 and e['txt'] not in QUIET_KW:
        put('sfx/impact_cine', a, -11, key=(a, 'kw')); put('sfx/braam', a, -15, key=(a, 'kwb'))
    if k == 'kw' and e['txt'] == 'ШЫНДЫҚТЫ ҚАЙТА ЖАЗУ': put('sfx/typewriter', a, -16); put('sfx/typewriter', a + 1.0, -17, key='tw2')
    if k == 'kw' and e['txt'] == 'ЕЛУ ЖЫЛ ӨТТІ': put('sfx/clock_tick', a, -16)
    if k == 'kw' and e['txt'] == 'СҮЙГЕНІ ҮШІН': put('sfx/heartbeat', a, -15)
    if k == 'glitch': put('sfx/glitch', a, -12, key=(a, 'g'))
    if k == 'stamp': put('sfx/stamp', a + .3, -9, key=(a, 's'))

# ---------------- ambience beds by scene type (real recordings)
AMB = {'sky': [('amb/wind_strong', -16, 0)], 'cabin': [('amb/plane_cabin', -19, 0), ('amb/prop_plane', -20, 0)], 'profile': [('amb/plane_cabin', -21, 0)],
       'mansion': [('amb/night_crickets', -20, 0), ('amb/wind_strong', -26, 1)], 'siren': [('amb/night_crickets', -24, 0)], 'timelapse': [('amb/wind_strong', -22, 0)],
       'dawn': [('amb/birds_morning', -19, 0), ('amb/desert_wind', -24, 0)], 'farm': [('amb/desert_wind', -18, 0)], 'ash': [('amb/desert_wind', -18, 1)],
       'nuke': [('amb/desert_wind', -22, 1)], 'dystopia': [('amb/city_night', -22, 0)], 'dust': [('amb/desert_wind', -21, 0)], 'bomb': [('amb/desert_wind', -19, 0)],
       'bridge': [('amb/city_night', -18, 1)], 'billboard': [('amb/city_night', -20, 1)], 'windows': [('amb/city_night', -20, 0)], 'street': [('amb/city_night', -18, 1)],
       'emptycity': [('amb/wind_strong', -19, 1)], 'cityboom': [('amb/fire', -20, 0)], 'ember': [('amb/fire', -24, 0)],
       'lonespace': [('amb/space_drone', -17, 0)], 'planetboom': [('amb/space_drone', -19, 0)], 'earth': [('amb/space_drone', -16, 0)], 'galmachine': [('amb/space_drone', -17, 0)],
       'surfer': [('amb/space_drone', -19, 0)], 'swarm': [('amb/space_drone', -19, 0)], 'cosmicglow': [('amb/space_drone', -19, 0)], 'sphere': [('amb/space_drone', -18, 0)],
       'road': [('amb/wind_strong', -22, 1), ('amb/city_night', -24, 0)], 'flower': [('amb/wind_strong', -21, 1)], 'portal': [('amb/space_drone', -18, 0)],
       'tentacles': [('amb/space_drone', -17, 0)], 'whitelight': [('amb/room_tone_hum', -30, 0)], 'zwave': [('amb/wind_strong', -24, 1)], 'rally': [('amb/wind_strong', -24, 1)],
       'carriers': [('amb/wind_strong', -20, 1)], 'bunker': [('amb/room_tone_hum', -24, 0)]}
for s in SH:
    for cat, g, idx in AMB.get(s['type'], []): bed(cat, s['at'] - .1, s['end'] + .1, g, fi=.25, fo=.3, idx=idx, src=1.0 + (s['at'] * 7.3) % 10)

# ---------------- hook specials: «Хайль Гидра» silence, bass drop, riser + hit
a1, b1 = ins('A1'); a2, b2 = ins('A2'); a3, b3 = ins('A3'); a5, b5 = ins('A5')
put('sfx/boom_sub', a2 + .02, -6, key='drop'); put('sfx/braam', a2 + .02, -10, key='drop_braam'); put('sfx/reverse_cymbal', a2, -16, align='end')
put('sfx/riser', b3, -9, key='hook_riser', align='end'); put('sfx/impact_cine', b3, -7, key='hook_hit'); put('sfx/boom_sub', b3, -8, key='hook_boom')
plane_end = shots('hydra')[0]['at']
bed('amb/prop_plane', 0, plane_end, -15, fi=.3, fo=.6); bed('amb/wind_strong', 0, plane_end, -19, fi=.3, fo=.6, idx=1)
bed('amb/wind_strong', a1 - .05, b1, -12, fi=.15, fo=.25); bed('amb/space_drone', a1, b1 + .3, -16, fi=.3, fo=.3)
bed('amb/space_drone', R(92.5), b3, -20, fi=.6, fo=.1)
# ---------------- music edit (Mixkit): section beds, stops at intrigue points
mus('mk678.mp3', 0.0, 0.0, a1, -12, fi=1.5, fo=.06)
mus('mk677.mp3', 57.9, a2 + .02, R(73.8), -7, fi=.01, fo=.3)
mus('mk686.mp3', 31.4, R(73.8), R(90.4), -8, fi=.05, fo=.6)
# 1 Hydra
mus('mk680.mp3', 19.1, b3, R(125.0), -9, fi=.02, fo=.08)
bed('amb/space_drone', R(125.0), R(131.6), -17, fi=.1, fo=.3)
mus('mk680.mp3', 54.3, R(131.6), R(146.3), -8, fi=.05, fo=.5)
put('sfx/choir', R(149.4), -18); bed('amb/space_drone', R(146.3), R(154.4), -18, fi=.4, fo=.4)
mus('mk679.mp3', 24.8, R(154.4) - .6, R(174.4), -7, fi=1.0, fo=.6)
mus('mk686.mp3', 44.2, R(174.4), R(178.46) - .8, -12, fi=.05, fo=.5)
# 2 Logan
mus('mk678.mp3', 19.1, R(178.46), R(196.3), -8, fi=.05, fo=.25)
put('sfx/war_drums', R(191.1) - .2, -16)
bed('amb/space_drone', R(205.0), R(209.0), -20, fi=.6, fo=.3)
mus('mk671.mp3', 0.0, R(209.0), R(220.6), -10, fi=.6, fo=.5)
put('sfx/war_drums', R(220.6), -12); mus('mk676.mp3', 31.4, R(220.6), R(232.0), -9, fi=.2, fo=.6)
mus('mk188.mp3', 20.0, R(232.0), R(245.0), -12, fi=1.0, fo=.6)
put('sfx/heartbeat', R(248.9), -14); put('sfx/riser', R(251.7), -11, align='end')
put('sfx/braam', R(251.75), -9); mus('mk677.mp3', 27.9, R(251.75), R(262.65) - .8, -8, fi=.02, fo=.5)
# 3 Maestro
mus('mk686.mp3', 1.7, R(262.65), R(277.1), -8, fi=.05, fo=.2)
mus('mk184.mp3', 10.0, R(279.8), R(289.2), -11, fi=1.0, fo=.4)
mus('mk680.mp3', 63.1, R(289.2), R(311.4), -8, fi=.1, fo=.6)
bed('amb/room_tone_hum', R(311.4), R(314.0), -24)
mus('mk677.mp3', 48.7, R(314.0), R(332.3), -7, fi=.3, fo=.4)
bed('amb/space_drone', R(339.1), R(343.7), -17, fi=.6, fo=.4)
mus('mk686.mp3', 80.0, R(343.7), R(346.25) - .8, -12, fi=.1, fo=.4)
# 4 Superior Iron Man (cold electronic; nothing but city hum in the long pauses)
P = [(R(348.68), R(348.68) + 1.8), (R(356.74), R(356.74) + 2.1), (R(376.14), R(376.14) + 2.1), (R(400.78), R(400.78) + 1.6), (R(411.5), R(411.5) + 1.6), (R(419.18), R(419.18) + 1.6)]
segs = [(R(346.25), P[0][0]), (P[0][1], P[1][0]), (P[1][1], P[2][0]), (P[2][1], R(391.4)), (R(396.7), P[3][0]), (P[3][1], P[4][0]), (P[4][1], P[5][0])]
off = 0
for a, b in segs: mus('mk140.mp3', 8.0 + off, a, b, -9, fi=.3, fo=.3); off += b - a
for a, b in P: bed('amb/city_night', a - .1, b + .1, -22, fi=.2, fo=.3)
bed('amb/room_tone_hum', R(391.4), R(396.7), -28)
mus('mk686.mp3', 80.0, P[5][1], R(423.3) - .8, -12, fi=.1, fo=.4)
# 5 Maker
mus('mk188.mp3', 60.0, R(423.3), R(463.9), -10, fi=.6, fo=.3)
put('sfx/explosion', R(465.0), -8, key='planet'); bed('amb/space_drone', R(466.7), R(472.2), -16, fi=.3, fo=.4)
mus('mk614.mp3', 20.0, R(472.2), R(499.95) - .8, -10, fi=.8, fo=.5)
# 6 Zombies
mus('mk871.mp3', 0.0, R(499.95), R(545.9), -9, fi=.05, fo=.08)
put('sfx/braam', R(538.4), -11, key='galshadow')
mus('mk677.mp3', 60.7, R(548.4), R(567.1) - .8, -8, fi=.02, fo=.5)
# 7 Strange
mus('mk846.mp3', 0.0, R(567.1), R(587.4), -9, fi=.3, fo=.15)
mus('mk846.mp3', 40.0, R(588.3), R(600.9), -12, fi=.6, fo=.4)
put('sfx/riser', R(600.9), -12, align='end', key='loopriser')
mus('mk614.mp3', 60.0, R(600.9), R(609.7), -11, fi=.4, fo=.4)
mus('mk680.mp3', 0.0, R(609.7), R(621.4), -9, fi=.3, fo=.1)
put('sfx/braam', R(616.7), -9, key='supreme'); put('sfx/choir', R(616.7), -15, key='supchoir')
bed('amb/room_tone_hum', R(621.4), R(626.8), -30)
mus('mk679.mp3', 63.3, R(626.8), R(636.2), -8, fi=.02, fo=1.0)
bed('amb/space_drone', R(636.2), a5, -17, fi=.6, fo=.8)
# A5: total silence — then one heavy hit on the 99% meter (meter rule above)
mus('mk846.mp3', 70.0, R(646.7), R(668.36), -11, fi=.8, fo=.6)
mus('mk76.mp3', 0.0, R(670.5), cues['dur'], -10, fi=.3, fo=1.2)
for e in ev:  # gentle stereo spread for SFX that have no explicit pan (voice stays centre)
    if e.get('bus', 'sfx') == 'sfx' and 'pan' not in e: e['pan'] = ((zlib.crc32((e['file'] + str(round(e['at'], 2))).encode()) % 9) - 4) * .09
json.dump(dict(dur=cues['dur'], voice=dict(file='build/voice_edit.wav', gain_db=0), events=ev, duck={'music': -8, 'amb': -5}), open(out, 'w'), indent=0)
print('events', len(ev))
