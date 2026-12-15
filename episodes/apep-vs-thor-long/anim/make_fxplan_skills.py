#!/usr/bin/env python3
"""Apep's five sourced skills (research table A1-A5) as FX layer: A1 devours light, A2 roar thunder/earthquake, A3 hypnotic gaze, A4 constricting coils, A5 immortal. -> fxplan-skills-16x9.json"""
import json, os
EP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sh = {s['n']: s for s in json.load(open(f'{EP}/anim/shotmap-16x9.json'))['shots']}
L = {}
def add(n, *f): L.setdefault(n, []).extend(f)
# A1 swallow the sun / devour light (105-108, FB-1 31-32)
for n, x, y in ((105, .3, .4), (106, .5, .5), (107, .5, .5), (108, .35, .4)):
    add(n, dict(k='dim', a=0.5), dict(k='inflow', x=x, y=y, color='violet', n=90))
add(31, dict(k='dim', a=0.25), dict(k='inflow', x=.3, y=.4, color='violet', n=60))
# A2 roar -> thunder + earthquake (92-96)
add(92, dict(k='roar', x=.3, y=.35, dir=1)); add(93, dict(k='roar', x=.3, y=.35, dir=1, color='white'))
add(94, dict(k='roar', x=.25, y=.38, dir=1)); add(95, dict(k='roar', x=.3, y=.4, dir=1)); add(96, dict(k='shock', x=.5, y=.85, color='violet', life=1.0), dict(k='roar', x=.3, y=.4, d=0.6))
# A3 hypnotic gaze (118-122, 126-127, 140)
add(118, dict(k='spiral', x=.5, y=.4, r=300, a=0.6, dark=False)); add(119, dict(k='spiral', x=.5, y=.45, r=380, a=1.0)); add(120, dict(k='spiral', x=.5, y=.5, r=900, a=1.0))
add(121, dict(k='spiral', x=.5, y=.5, r=700, a=0.9)); add(122, dict(k='spiral', x=.5, y=.5, r=600, a=0.7)); add(126, dict(k='spiral', x=.5, y=.45, r=500, a=0.8)); add(127, dict(k='spiral', x=.5, y=.5, r=360, a=0.9))
add(139, dict(k='spiral', x=.5, y=.45, r=300, a=0.5)); add(140, dict(k='spiral', x=.5, y=.5, r=500, a=0.6))
# A4 constricting coils / sand-dune bridge (65, 88, 100, 123-125)
add(65, dict(k='impact', x=.5, y=.88, size=1.5, color='violet', debris=True, life=0.9), dict(k='shock', x=.5, y=.88, color='violet', life=1.0))
add(88, dict(k='impact', x=.5, y=.88, size=1.2, color='violet', debris=True), dict(k='shock', x=.4, y=.88, color='violet', life=0.9))
add(100, dict(k='speed', x=.5, y=.5, color='violet', a=0.8), dict(k='impact', x=.5, y=.7, size=1.5, color='white', debris=True))
for n in (123, 124, 125): add(n, dict(k='embers', x=.5, y=1.0, color='violet', n=40, a=0.6), dict(k='shock', x=.5, y=.9, color='violet', life=1.2))
# A5 immortal: knits shut (16, 76, 77, 36)
add(16, dict(k='heal', x=.5, y=.55)); add(76, dict(k='heal', x=.4, y=.55)); add(77, dict(k='heal', x=.5, y=.5, r=200)); add(36, dict(k='glint', x=.5, y=.5, color='violet', r=400))
out = dict(fps=30, shots=[dict(n=n, frames=sh[n]['frames'], fx=f) for n, f in sorted(L.items()) if n in sh])
json.dump(out, open(f'{EP}/anim/fxplan-skills-16x9.json', 'w')); print('skill fx shots', len(out['shots']))
