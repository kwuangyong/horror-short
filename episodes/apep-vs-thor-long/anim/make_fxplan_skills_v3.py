#!/usr/bin/env python3
"""Apep's five sourced skills FX layer for the v3 numbering -> fxplan-skills-v3.json (render with tools/anim/fx16.js into build-v3/fx2)"""
import json, os
EP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sh = {s['n']: s for s in json.load(open(f'{EP}/anim/shotmap-v3.json'))['shots']}
L = {}
def add(n, *f): L.setdefault(n, []).extend(f)
for n, x, y in ((102, .3, .4), (103, .5, .5), (104, .5, .5), (105, .35, .4)): add(n, dict(k='dim', a=0.5), dict(k='inflow', x=x, y=y, color='violet', n=90))
add(74, dict(k='dim', a=0.25), dict(k='inflow', x=.3, y=.4, color='violet', n=60))
add(81, dict(k='roar', x=.3, y=.35, dir=1)); add(82, dict(k='roar', x=.3, y=.35, dir=1, color='white')); add(83, dict(k='roar', x=.25, y=.38, dir=1)); add(84, dict(k='roar', x=.3, y=.4, dir=1))
add(85, dict(k='shock', x=.5, y=.85, color='violet', life=1.0), dict(k='roar', x=.3, y=.4, d=0.6))
for n, r, a in ((117, 300, .6), (118, 380, 1.0), (119, 900, 1.0), (120, 800, 1.0), (121, 700, .9), (122, 600, .7), (126, 500, .8), (127, 360, .9)): add(n, dict(k='spiral', x=.5, y=.45, r=r, a=a, dark=(n != 117)))
add(50, dict(k='impact', x=.5, y=.88, size=1.5, color='violet', debris=True, life=0.9), dict(k='shock', x=.5, y=.88, color='violet', life=1.0))
add(97, dict(k='speed', x=.5, y=.5, color='violet', a=0.8), dict(k='impact', x=.5, y=.7, size=1.5, color='white', debris=True))
add(38, dict(k='speed', x=.5, y=.5, color='violet', a=0.6))
for n in (123, 124, 125): add(n, dict(k='embers', x=.5, y=1.0, color='violet', n=40, a=0.6), dict(k='shock', x=.5, y=.9, color='violet', life=1.2))
add(20, dict(k='heal', x=.5, y=.55)); add(68, dict(k='heal', x=.4, y=.55)); add(69, dict(k='heal', x=.5, y=.5, r=200)); add(79, dict(k='glint', x=.5, y=.5, color='violet', r=400))
out = dict(fps=30, shots=[dict(n=n, frames=sh[n]['frames'], fx=f) for n, f in sorted(L.items()) if n in sh])
json.dump(out, open(f'{EP}/anim/fxplan-skills-v3.json', 'w')); print('skill fx shots', len(out['shots']))
