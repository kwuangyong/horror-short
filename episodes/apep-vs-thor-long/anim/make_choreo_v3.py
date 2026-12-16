#!/usr/bin/env python3
"""choreo-v3.json: posed-cel (sticker) shots for the v3 cut (224 shots).
1) re-uses the fight choreography of choreo-16x9.json (v1 numbering) mapped to v3 shot numbers, time-scaled to the shorter v3 shots;
2) adds new sticker shots: ancient kid with torch (walk / run cycles), scarab, villagers, Thor run/jump, flashes and squash on hits."""
import json, os, math, copy
EP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
old = json.load(open(f'{EP}/anim/choreo-16x9.json'))
smo = {s['n']: s['frames'] for s in json.load(open(f'{EP}/anim/shotmap-16x9.json'))['shots']}
smn = {s['n']: s['frames'] for s in json.load(open(f'{EP}/anim/shotmap-v3.json'))['shots']}
BGDIR = old['bgdir']
SH = {}

# old (v1) shot -> new (v3) shot with the same story beat
MAP = {60: 45, 61: 46, 62: 47, 63: 48, 65: 50, 66: 51, 67: 54, 69: 56, 70: 58, 71: 59, 72: 64, 73: 65, 74: 66, 75: 67, 76: 68, 77: 69,
       92: 81, 93: 82, 94: 83, 95: 84, 96: 85, 97: 94, 98: 95, 100: 97, 101: 98, 102: 99, 103: 100, 105: 102, 108: 105, 109: 106, 110: 107,
       111: 108, 112: 111, 113: 112, 114: 113, 116: 115, 118: 117, 122: 122, 123: 123, 124: 124, 125: 125, 126: 126, 128: 128, 129: 129,
       130: 130, 131: 132, 132: 133, 133: 134, 134: 135, 135: 136, 136: 139, 138: 141, 139: 142, 142: 147, 149: 155, 150: 156, 151: 157,
       152: 158, 153: 159, 154: 160, 156: 168, 161: 173, 163: 175, 164: 176, 165: 177, 166: 178, 167: 179, 168: 180, 169: 181, 170: 184,
       171: 187, 175: 191, 176: 193, 178: 195, 179: 197, 180: 198, 182: 200, 184: 204, 185: 205, 186: 206, 190: 212}
for o, n in MAP.items():
    c = copy.deepcopy(old['shots'][str(o)]) if str(o) in old['shots'] else None
    if not c or n not in smn: continue
    f = smn[n] / smo[o]
    for a in c['actors']:
        for k in a['keys']: k['t'] = round(k['t'] * f, 3)
        if a.get('shake'): a['shake'] = [round(a['shake'][0] * f, 3), round(a['shake'][1] * f, 3), a['shake'][2]]
    SH[str(n)] = c

# ---------------------------------------------------------------- helpers
A0 = (1250, 2100, 0.95); T0 = (3050, 1960, 0.95)
CAMS = {'w': (1.0, 1.06, (.5, .55), (.5, .55)), 'wi': (1.0, 1.12, (.5, .55), (.5, .52)), 'v': (1.04, 1.12, (.52, .55), (.5, .53)),
        't': (1.1, 1.18, (.62, .58), (.64, .56)), 'a': (1.1, 1.18, (.4, .45), (.38, .43)), 'l': (1.06, 1.12, (.5, .6), (.5, .58)),
        'k': (1.1, 1.2, (.5, .62), (.5, .62))}


def cam(c): z0, z1, f0, f1 = CAMS[c]; return dict(z=[z0, z1], f=[list(f0), list(f1)], ease='smooth', dutch=0)
def K(b, t, pose, dx=0, dy=0, s=1.0, rot=0, e='io', a=1, flip=1): return dict(t=t, pose=pose, x=b[0] + dx, y=b[1] + dy, s=round(b[2] * s, 4), rot=rot, e=e, a=a, flip=flip)
def ap(*ks, **kw): return dict(id='apep', keys=[K(A0, *k) for k in ks], **kw)
def th(*ks, **kw): return dict(id='thor', keys=[K(T0, *k) for k in ks], **kw)
def hammer(t0, t1, p0, p1, s=0.6, a0=1, a1=1, arc=0):
    ks = []; n = max(2, int((t1 - t0) * 12))
    for i in range(n + 1):
        u = i / n; ks.append(dict(t=round(t0 + (t1 - t0) * u, 3), pose='H01' + 'abcd'[i % 4], x=p0[0] + (p1[0] - p0[0]) * u, y=p0[1] + (p1[1] - p0[1]) * u + arc * math.sin(u * math.pi), s=s, a=a0 + (a1 - a0) * u, e='lin', rot=0, flip=1))
    return dict(id='hammer', breathe=False, keys=ks)


def shot(n, bg, c, *actors): SH[str(n)] = dict(bg=bg, cam=cam(c), actors=list(actors))


def cycle(aid, poses, t0, t1, x0, x1, y, s, fps=8.0, y0=None, flip=1, bob=0, front=False, e='lin', yarc=0):
    """sticker walk/run: poses cycle at fps, x slides x0->x1, optional bounce (bob px) and arc"""
    ks = []; n = max(2, int(round((t1 - t0) * fps)))
    for i in range(n + 1):
        u = i / n; ks.append(dict(t=round(t0 + (t1 - t0) * u, 3), pose=poses[i % len(poses)], x=x0 + (x1 - x0) * u,
                                  y=(y if y0 is None else y0 + (y - y0) * u) - bob * abs(math.sin(i * math.pi / 2)) - yarc * math.sin(u * math.pi), s=s, a=1, e=e, rot=0, flip=flip))
    return dict(id=aid, breathe=False, front=front, keys=ks)


def stay(aid, pose, x, y, s, t=0, a=1, flip=1, **kw): return dict(id=aid, keys=[dict(t=t, pose=pose, x=x, y=y, s=s, a=a, e='lin', rot=0, flip=flip)], **kw)


def scarab(t0, t1, x0, x1, y, s=1.4, wob=120):
    ks = []; n = int((t1 - t0) * 12)
    for i in range(n + 1):
        u = i / n; ks.append(dict(t=round(t0 + (t1 - t0) * u, 3), pose='SC' + '123'[i % 3], x=x0 + (x1 - x0) * u, y=y - wob * math.sin(u * 7), s=s, a=1, e='lin', rot=0, flip=1))
    return dict(id='scarab', breathe=False, keys=ks)


# ---------------------------------------------------------------- opening: the ancient child with the torch (stickers)
shot(6, 'BG01', 'l', cycle('kid', ['KR1', 'KR2', 'KR3', 'KR4'], 0, 0.9, 500, 1900, 2000, 1.35, bob=26), scarab(0, 1.4, 1100, 2700, 1350))
shot(8, 'BG08', 'k', cycle('kid', ['KW1', 'KW2', 'KW3', 'KW4'], 0, 1.4, 700, 1750, 1900, 2.1, fps=7, bob=10), scarab(0, 1.4, 1500, 2300, 1250, 1.8, 90))
shot(29, 'BG01', 'v', stay('kid', 'K10', 2900, 2000, 1.6, flash=[(0, 0.1)], squash=[(0.0, 0.5)]), th((0, 'T01', 120)), ap((0, 'P03', 0, 0, 1)))
shot(30, 'BG01', 'w', cycle('kid', ['KB1', 'KB2'], 0, 1.2, 3000, 3400, 1850, 1.5, y0=2050, fps=8, bob=14), scarab(0, 1.2, 2800, 3400, 1500, 1.3, 60))
shot(214, 'BG06', 'w', cycle('v1', ['V10'], 0, 1.2, 400, 2000, 2080, 1.0, bob=34), cycle('v2', ['V11'], 0.1, 1.2, 150, 1700, 2100, 1.0, bob=30), cycle('v3', ['V12'], 0.2, 1.2, -150, 1450, 2060, 1.0, bob=36), stay('kid', 'K12', 3000, 2060, 1.4))
shot(215, 'BG06', 'k', stay('kid', 'K12', 2800, 2060, 1.6, breathe=True), cycle('v1', ['V10'], 0, 0.4, 600, 2300, 2080, 1.2, e='out'))
shot(208, 'BG06', 'k', stay('kid', 'K14', 2800, 2060, 1.6), scarab(0, 1.1, 2200, 2800, 1700))
shot(211, 'BG06', 'k', stay('kid', 'K12', 2700, 2060, 1.7, squash=[(0.1, 0.3)]), th((0, 'T30', -400, 0, 1)))

# ---------------------------------------------------------------- first clash with Thor: the strike
shot(22, 'BG01', 'v', ap((0, 'P01'), (0.15, 'P03', 600, 0, 1, 0, 'out'), (0.9, 'P03', 560), (1.6, 'P02', 200), (2.5, 'P02', 160)), stay('kid', 'K10', 3150, 2040, 1.5, flash=[(0.2, 0.1)]))
shot(23, 'BG01', 't', ap((0, 'P03', 560)), dict(id='cart', breathe=False, keys=[dict(t=0, pose='G01', x=3900, y=1700, s=0.7, a=1, e='out', rot=0, flip=1), dict(t=0.6, pose='G03', x=3000, y=1960, s=0.7, a=1, e='bounce', rot=0, flip=1), dict(t=1.2, pose='G03', x=3000, y=1960, s=0.7, a=0, e='lin', rot=0, flip=1)]),
     th((0.7, 'T08', 0, 0, 1, 0, 'out', 0), (0.75, 'T08', 0, 0, 1, 0, 'io', 1), (1.2, 'T01')))
shot(24, 'BG01', 'v', ap((0, 'P03', 480), shake=[0, 1.1, 16]), th((0, 'T22', -140)))
shot(25, 'BG01', 'v', ap((0, 'P03', 480), (0.4, 'P07', 330, 0, 1, 0, 'out'), (1.1, 'P07', 260)), th((0, 'T22', -140), (0.3, 'T05', -140)))
shot(26, 'BG01', 'v', ap((0, 'P07', 260), (0.5, 'P02', 220), (1.2, 'P02', 220)), th((0, 'T05', -140), (0.6, 'T01', -80)))
# ---- coil lash (v3 #38-#42)
shot(38, 'BG01', 'l', ap((0, 'P09'), (0.35, 'P10', 160, 0, 1, 0, 'out'), (1.0, 'P11', 60)), th((0, 'T01')))
shot(39, 'BG01', 't', ap((0, 'P11', 60), (1.1, 'P11', 70)), th((0, 'T01'), (0.1, 'T22', -20, 0, 1, 0, 'out'), (1.1, 'T22', -20), shake=[0.0, 0.5, 20], flash=[(0.05, 0.1)]))
shot(40, 'BG01', 'w', ap((0, 'P11', 70), (1.2, 'P01', 0)), th((0, 'T22', -20), (0.2, 'T24', 120, 0, 1, 0, 'out'), (1.2, 'T24', 400, 0, 1, 0, 'io')))
shot(41, 'BG01', 't', ap((0, 'P01')), th((0, 'T24', 400), (0.4, 'T01', 380, 0, 1, 0, 'out'), (1.1, 'T01', 280)))
shot(42, 'BG01', 'a', ap((0, 'P16', 40), (1.1, 'P16', 60)), th((0, 'T01', 260)))
# ---- Thor leaps onto the hood and slams it (v3 #60-#63)
shot(60, 'BG01', 'v', ap((0, 'P02'), (0.6, 'P02', 40), (1.1, 'P01', 0)), th((0, 'T06', -200, -200, 1, 0, 'out'), (1.1, 'T06', -1100, -500, 1, 0, 'io')))
shot(61, 'BG01', 'a', ap((0, 'P02', 40)), th((0, 'T06', -1100, -500), (1.5, 'T09', -1450, -650, 1, 0, 'io')))
shot(62, 'BG01', 'a', ap((0, 'P02', 40), (0.55, 'P07', 0, 40, 1, 0, 'out'), (1.5, 'P07', 0, 0), shake=[0.5, 1.5, 28], flash=[(0.55, 0.1)]), th((0, 'T09', -1450, -650), (0.5, 'T29', -1400, -520, 1, 0, 'in'), (1.5, 'T29', -1380, -480)))
shot(63, 'BG01', 'w', ap((0, 'P07'), (0.6, 'P20', 0, 150, 1, 0, 'io'), (2.3, 'P20', 0, 260)), th((0, 'T29', -1380, -480), (0.5, 'T11', -1500, -150, 1, 0, 'out'), (1.4, 'T12', -1100, 0), (2.3, 'T12', -900, 0)))
# ---- two more stickers: second throw dodge and stalk
shot(163, 'BG01', 'w', ap((0, 'P02', 40)), cycle('thor', ['TR1', 'TR2', 'TR3', 'TR4'], 0, 1.2, 3100, 2300, 1960, 0.95, fps=8, bob=22, front=True))
shot(56, 'BG07', 'v', ap((0, 'P03', -100, -50, .85)), dict(id='cart', breathe=False, keys=[dict(t=0, pose='G01', x=3700, y=1950, s=0.7, a=1, e='io', rot=0, flip=1), dict(t=1.1, pose='G01', x=2100, y=1950, s=0.7, a=1, e='io', rot=0, flip=1)]))


# ---------------------------------------------------------------- Thor run / jump / stagger in many more fight shots
TRR = ['TR1', 'TR2', 'TR3', 'TR4']
def run_l(aid, t0, t1, x0, x1, y=1960, s=0.95, front=True, bob=24): return cycle(aid, TRR, t0, t1, x0, x1, y, s, fps=8, bob=bob, front=front)
def stag(aid, t0, t1, x0, x1, y=1960, s=0.95, flip=1): return cycle(aid, ['TW1', 'TW2'], t0, t1, x0, x1, y, s, fps=6, bob=14, flip=flip)
def jump(t, dx0, dx1, dy=-320, dur=0.9, y=0):  # keys for Thor jump: crouch -> up -> land (relative to T0)
    return [(t, 'TJ1', dx0, y, 1, 0, 'out'), (t + 0.18, 'TJ2', (dx0 + dx1) / 2, y + dy, 1, 0, 'io'), (t + dur * 0.62, 'TJ2', dx1 - (dx1 - dx0) * 0.15, y + dy * 0.4, 1, 0, 'in'), (t + dur, 'TJ3', dx1, y, 1, 0, 'out')]

shot(37, 'BG01', 'w', ap((0, 'P13', 0, 0, 1), (2.0, 'P13', 80)), run_l('thor', 0, 1.6, 3450, 2900))
shot(41, 'BG01', 't', ap((0, 'P01')), run_l('thor', 0, 0.8, 3200, 2950, front=False))
shot(52, 'BG07', 'v', ap((0, 'P02', -150, -50, .85)), stag('thor', 0, 1.1, 2700, 2300, y=1900, s=0.8))
shot(53, 'BG07', 'v', ap((0, 'P02', -150, -50, .85)), th(*jump(0, -600, -950, -300, 1.0, -60)))
shot(80, 'BG07', 'w', ap((0, 'P02', -250, -50, .8)), run_l('thor', 0, 1.1, 3300, 2400, y=1930, s=0.6, bob=14))
shot(101, 'BG01', 'v', ap((0, 'P09'), (0.8, 'P10', 120, 0, 1, 0, 'out'), (1.5, 'P11', 40)), th(*jump(0.4, -40, -400, -300, 1.2)))
shot(109, 'BG01', 'v', ap((0, 'P22', 40)), th((0, 'T22', -120), (1.3, 'T24', 100, 0, 1, 0, 'lin')))
shot(135, 'BG01', 'w', ap((0, 'P02', 60)), stag('thor', 0, 1.6, 2600, 3050))
shot(138, 'BG01', 'v', ap((0, 'P02'), (0.3, 'P03', 560, 0, 1, 0, 'out'), (1.0, 'P03', 500), (1.4, 'P02', 200)), th((0, 'T13', 200), (0.2, 'TJ1', 100, 0, 1, 0, 'out'), (0.4, 'TJ2', -60, -240, 1, 0, 'io'), (0.8, 'TJ3', -220, 0, 1, 0, 'out'), (1.4, 'T13', -220)))
shot(148, 'BG01', 'w', ap((0, 'P22', 40)), th((0, 'T13', 200), (0.3, 'TJ2', 120, -200, 1, 0, 'out'), (0.9, 'TJ3', 60, 0, 1, 0, 'out')))
shot(162, 'BG01', 'v', ap((0, 'P02', 40)), th((0, 'T21', 30), (1.0, 'T21', 20)))
shot(164, 'BG01', 'v', ap((0, 'P02', 60), (0.4, 'P07', -40, 0, 1, 0, 'out')), th((0, 'T02', -20), (0.15, 'T03', -80, 0, 1, 0, 'out'), (1.1, 'T04', -90)), hammer(0.15, 0.7, (2700, 1250), (1650, 1500), 0.7))
shot(165, 'BG01', 'a', ap((0, 'P12', 80), (0.4, 'P07', 60, 0, 1, 0, 'out'), shake=[0.35, 1.0, 26], flash=[(0.4, 0.1)]), th((0, 'TJ1', -700, 0, 1, 0, 'out'), (0.25, 'TJ2', -1100, -260, 1, 0, 'io'), (0.55, 'T29', -1400, -140, 1, 0, 'in'), (1.3, 'T29', -1400, -140)))
shot(186, 'BG01', 'v', ap((0, 'P09'), (0.4, 'P10', 140, 0, 1, 0, 'out'), (1.1, 'P11', 40)), th(*jump(0.2, 400, -200, -260, 1.0)))
shot(198, 'BG06', 'w', stag('thor', 0, 1.6, 2400, 3300, y=2010, s=0.95, flip=-1))
shot(199, 'BG06', 'w', stag('thor', 0, 2.7, 2900, 3500, y=2010, s=0.95, flip=-1))
shot(200, 'BG06', 'w', stag('thor', 0, 2.7, 3000, 3600, y=2010, s=0.95, flip=-1))
shot(213, 'BG06', 'w', dict(id='cart', breathe=False, keys=[dict(t=0, pose='G04', x=3000, y=1700, s=0.8, a=1, e='in', rot=0, flip=1), dict(t=1.6, pose='G04', x=3900, y=500, s=0.5, a=1, e='in', rot=0, flip=1)]))

# Apep head sway / tongue flick: any held P01 segment becomes AP1-AP3 sway (+ AP5 tongue)
def sway(keys, end):
    out = []
    for i, k in enumerate(keys):
        nxt = keys[i + 1] if i + 1 < len(keys) else None
        t_end = nxt['t'] if nxt else end
        if k['pose'] == 'P01' and t_end - k['t'] >= 0.45:
            seq = ['AP1', 'AP2', 'AP3', 'AP2', 'AP1', 'AP5']
            n = max(2, int((t_end - k['t']) * 5)); same = (nxt is None or nxt['pose'] == 'P01')
            for j in range(n):
                u = j / n; q = dict(k); q['t'] = round(k['t'] + (t_end - k['t']) * u, 3); q['pose'] = seq[j % len(seq)]
                if nxt and same: q['x'] = k['x'] + (nxt['x'] - k['x']) * u; q['y'] = k['y'] + (nxt['y'] - k['y']) * u
                q['e'] = 'lin'; out.append(q)
        else: out.append(k)
    return out
for n, c in SH.items():
    for a in c['actors']:
        if a['id'] == 'apep': a['keys'] = sway(a['keys'], smn[int(n)] / 30)

# hit flashes / squash on the copied fight shots (sticker feel)
for n, who, t in ((47, 'apep', 0.1), (66, 'apep', 0.05), (100, 'apep', 0.05), (111, 'apep', 0.08), (132, 'apep', 0.05), (159, 'apep', 0.2), (84, 'thor', 0.25), (112, 'thor', 0.1)):
    c = SH.get(str(n))
    if not c: continue
    for a in c['actors']:
        if a['id'] == who:
            a.setdefault('flash', []).append((t, 0.1)); a.setdefault('squash', []).append((t, 0.35))

SH = {k: v for k, v in SH.items() if int(k) in smn}
for c in SH.values():
    for a in c['actors']:
        if 'flash' in a: a['flash'] = [list(x) for x in a['flash']]
        if 'squash' in a: a['squash'] = [list(x) for x in a['squash']]
json.dump(dict(bgdir=BGDIR, shots=SH), open(f'{EP}/anim/choreo-v3.json', 'w'))
print('v3 cel shots', len(SH))
