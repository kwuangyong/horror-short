#!/usr/bin/env python3
"""krampus-vs-ammit score + SFX (numpy/scipy, no samples) -> music.wav. Cues from words.json / sections.json. Run: python make_music.py"""
import json, os, wave
import numpy as np
from scipy.signal import lfilter
H = os.path.dirname(os.path.abspath(__file__)); SR = 44100
rng = np.random.default_rng(3)
W = json.load(open(f"{H}/words.json")); S = json.load(open(f"{H}/sections.json"))
TOTAL = S["duration"] + 2.0
BPM = 125; BEAT = 60/BPM; BAR = 4*BEAT
def T(n): return np.arange(int(n*SR))/SR
def lp(x, fc, order=2):
    a = np.exp(-2*np.pi*fc/SR)
    for _ in range(order): x = lfilter([1-a], [1, -a], x)
    return x
def hp(x, fc): return x - lp(x, fc, 1)
def noise(d): return rng.standard_normal(int(d*SR))
buf = np.zeros(int(TOTAL*SR)+SR*4); t_all = np.arange(len(buf))/SR
def put(x, t, g=1.0):
    i = int(t*SR)
    if i < 0 or i >= len(buf): return
    x = x[:len(buf)-i]; buf[i:i+len(x)] += x*g
def fw(word, after=0.0, nth=0):

    c = [w for w in W if w["word"].lower().strip(".,?!'\"") == word.lower() and w["start"] >= after]
    return c[nth]
def sent(prefix): return [s for s in S["sentences"] if s["text"].startswith(prefix)][0]
# ---------- SFX ----------
def boom(d=1.4, f0=80, f1=34, k=6, dec=0.4):
    t = T(d); f = f1 + (f0-f1)*np.exp(-t*k); ph = 2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-t/dec)*(1-np.exp(-t/0.004))
def impact(d=2.6):
    t = T(d); x = boom(d, 90, 28, 6, 0.5) + 0.7*lp(noise(d), 1800, 2)*np.exp(-t/0.3) + 0.3*np.sin(2*np.pi*140*t)*np.exp(-t/0.2)
    return np.tanh(x*1.6)*0.8
def tom(f=110, d=0.5): t = T(d); return (np.sin(2*np.pi*np.cumsum(f*(1+0.6*np.exp(-t*30)))/SR))*np.exp(-t/0.14)*0.9
def snare(d=0.3): t = T(d); return (hp(noise(d), 1500)*np.exp(-t/0.07)*0.8 + np.sin(2*np.pi*190*t)*np.exp(-t/0.06)*0.5)
def tick(f=2200, d=0.03): t = T(d); return (np.sin(2*np.pi*f*t) + 0.7*noise(d))*np.exp(-t/0.006)*0.5
def whoosh(d=0.9, f0=300, f1=4500, peak=0.5, rev=False):
    t = T(d); n = noise(d); out = np.zeros(len(t)); seg = 6
    for i in range(seg):
        a, b = int(i*len(t)/seg), int((i+1)*len(t)/seg); fc = f0*(f1/f0)**((i+.5)/seg)
        out[a:b] = (lp(n, fc*1.4, 2) - lp(n, fc*0.5, 2))[a:b]*(1.0+i*0.15)
    env = np.exp(-((t/d-peak)**2)/(2*0.18**2)); out = out*env*6
    return out[::-1] if rev else out
def charge(d=1.6, f0=180, f1=2600, g=1.0):
    t = T(d); f = f0*(f1/f0)**(t/d); ph = 2*np.pi*np.cumsum(f)/SR
    x = np.sin(ph) + 0.5*np.sin(2*ph) + 0.3*np.sin(3.01*ph)
    x *= (0.6+0.4*np.sin(2*np.pi*(8+14*t/d)*t)) * (t/d)**1.5
    fz = hp(noise(d), 3000)*(t/d)**2*0.7
    return (x*0.5 + fz)*np.minimum((d-t)/0.03, 1)*g
def fire_burst(d=1.2, f=1500):
    t = T(d); n = noise(d); x = lp(n, f, 2)*np.exp(-t/0.25)*3 + hp(n, 4000)*np.exp(-t/0.08)*0.8
    s = np.sin(2*np.pi*np.cumsum(900*np.exp(-t*5)+80)/SR)*np.exp(-t/0.3)
    return np.tanh((x + s + boom(d, 70, 30, 8, 0.4)*0.9)*1.3)*0.8
def beam_body(d, base=110, detune=0.0, g=1.0):
    t = T(d); ph = 2*np.pi*np.cumsum(base*(1+detune)+3*np.sin(2*np.pi*5*t))/SR
    x = sum(np.sin(h*ph)/h**0.5 for h in (1, 2, 3, 4, 5, 6, 7)) * (0.7+0.3*np.sin(2*np.pi*24*t))
    x = x*0.4 + hp(noise(d), 2500)*0.35*(0.6+0.4*np.sin(2*np.pi*17*t))
    return np.tanh(x*1.2)*np.minimum(t/0.08, 1)*np.minimum((d-t)/0.15, 1)*g
def thunder(d=2.2):
    t = T(d); n = lp(noise(d), 260, 2)*10; am = (0.5+0.5*np.sin(2*np.pi*3.1*t+1))**1.5
    return n*am*np.minimum(t/0.05, 1)*np.exp(-t/1.0)
def rumble(d, g=1.0):
    t = T(d); x = np.sin(2*np.pi*np.cumsum(34+5*np.sin(2*np.pi*0.9*t))/SR) + lp(noise(d), 120, 2)*14
    return x*(0.6+0.4*np.sin(2*np.pi*7*t))*np.minimum(t/0.6, 1)*np.minimum((d-t)/0.8, 1)*g
def hiss(d=1.0):
    t = T(d); n = hp(noise(d), 4500); return lp(n, 11000, 1)*(0.4+0.6*np.sin(np.pi*t/d)**2)*(0.75+0.25*np.sin(2*np.pi*14*t))*0.5
def padchord(freqs, d, g=1.0, bright=1.0):
    t = T(d); x = np.zeros(len(t))
    for f in freqs:
        for dt in (-0.004, 0.004):
            ph = 2*np.pi*f*(1+dt)*t; x += sum(np.sin(h*ph)/h for h in range(1, 6))*0.12*bright
    return x*np.minimum(t/(d*0.5), 1)*np.minimum((d-t)/(d*0.3), 1)*g
def gate(x_t0, x_t1, fo=0.03): pass
# ---------- self-synthesised extras (no samples; all CC0 by construction) ----------
def bell(f=1800, d=1.8, g=1.0):
    t = T(d); x = sum(np.sin(2*np.pi*f*m*t + 0.3*i)*a*np.exp(-t/(d*dd)) for i, (m, a, dd) in enumerate([(1, 1, .35), (2.76, .6, .22), (5.4, .35, .12), (8.93, .2, .08)]))
    return x*np.minimum(t/0.002, 1)*0.5*g
def jingle(d=1.6, g=1.0, n=14):
    x = np.zeros(int(d*SR)+SR)
    for k in range(n):
        t0 = rng.random()*d*0.85; b = bell(rng.choice([2093, 2637, 3136, 3520, 4186]), 0.5, 0.35); i = int(t0*SR); x[i:i+len(b)] += b
    return x[:int(d*SR)]*np.minimum((d-T(d))/0.2, 1)*g
def bigbell(d=6.0, f=196, g=1.0):   # tower bell, one toll
    t = T(d); x = sum(np.sin(2*np.pi*f*m*t)*a*np.exp(-t/(d*dd)) for m, a, dd in [(0.5, .8, .5), (1, 1, .4), (1.2, .5, .3), (2.0, .55, .22), (2.76, .35, .16), (4.1, .2, .1)])
    return x*np.minimum(t/0.003, 1)*0.6*g
def chain_rattle(d=0.8, g=1.0, dens=60):
    x = np.zeros(int(d*SR)+SR//4)
    for _ in range(int(dens*d)):
        t0 = rng.random()*d; f = rng.uniform(1800, 4200); tt = T(0.05); c = (np.sin(2*np.pi*f*tt) + 0.5*np.sin(2*np.pi*f*2.3*tt) + 0.6*noise(0.05))*np.exp(-tt/0.012)*0.35
        i = int(t0*SR); x[i:i+len(c)] += c
    return x[:int(d*SR)]*g
def crack(d=0.5, g=1.0):
    t = T(d); return (hp(noise(d), 2500)*np.exp(-t/0.05) + lp(noise(d), 500, 2)*np.exp(-t/0.12)*3)*0.9*g
def shards(d=1.0, g=1.0):
    x = np.zeros(int(d*SR))
    for _ in range(int(40*d)):
        t0 = rng.random()*d*rng.random(); f = rng.uniform(3000, 9000); tt = T(0.04); c = np.sin(2*np.pi*f*tt)*np.exp(-tt/0.008)*0.3; i = int(t0*SR); x[i:i+len(c)] += c[:len(x)-i]
    return x*g
def bassdrop(d=2.4, g=1.0):
    t = T(d); f = 70*np.exp(-t*2.2)+22; ph = 2*np.pi*np.cumsum(f)/SR
    return np.tanh(np.sin(ph)*2.2)*np.exp(-t/1.1)*np.minimum(t/0.002, 1)*g
def silence_gap(t0, t1, k=0.0):
    buf[int(t0*SR):int(t1*SR)] *= k
ev = {}
sS = lambda p: sent(p)["start"]; sE = lambda p: sent(p)["end"]
t_story = sS("On December fifth, a kid"); t_ash = fw("ash", 95)["start"]
t_lock = 11.5; t_cut = fw("midnight", 110)["start"]; t_bell = t_cut
t46 = fw("pushed", 70)["start"]; t64 = sS("The verdict") - 0.28
t66a = fw("devoured", 95)["start"]; t66b = t66a + 1.1; t67 = t66b + 0.15
# ---------- bed (dark drone; level map) ----------
fm = 46 + 3*np.sin(2*np.pi*0.05*t_all)
drone = np.sin(2*np.pi*np.cumsum(fm)/SR)*0.5 + 0.35*np.sin(2*np.pi*np.cumsum(fm*1.5*(1+0.002*np.sin(2*np.pi*0.11*t_all)))/SR) + 0.25*np.sin(2*np.pi*np.cumsum(fm*0.5)/SR)
dark = lp(noise(len(t_all)/SR), 500, 2)*7*(0.5+0.5*np.sin(2*np.pi*0.13*t_all+1))**1.5
lvl = np.interp(t_all, [0, 3, t_story, t_ash-0.1, t_ash+0.5, t_cut-0.3, t_cut, TOTAL], [0.5, .5, .5, .8, .35, .5, 0, 0])
buf += (drone*0.55 + dark*0.3)*lvl
# ---------- drums 125 BPM ----------
def drumhit(t, kind, g):
    if kind == "k": put(boom(0.9, 95, 46, 7, 0.28), t, g)
    elif kind == "t": put(tom(105 if int(t*10) % 2 else 140), t, g*0.7)
    elif kind == "s": put(snare(), t, g*0.5)
def drums(t0, t1, g0, g1, skip=()):
    t = t0; pat = ["k", None, "k", "k", "t", None, "k", "s"]; i = 0
    while t < t1:
        p = (t-t0)/max(t1-t0, 1e-6); k = pat[i % 8]
        if k and not any(a <= t < b for a, b in skip): drumhit(t, k, g0+(g1-g0)*p)
        if i % 8 == 7 and rng.random() < 0.5 and not any(a <= t+BEAT/4 < b for a, b in skip): drumhit(t+BEAT/4, "t", (g0+(g1-g0)*p)*0.8)
        i += 1; t += BEAT/2
tA_end = sE("Were you"); tM0 = sS("I am Ammit"); tM_end = sE("Your heart")
drums(5.0, tA_end - 0.1, 0.25, 0.5); drums(tM0 + 0.2, tM_end - 0.1, 0.3, 0.6)
drums(t_story + 0.5, t_ash - 0.1, 0.12, 0.7, skip=[(t66a-0.05, t66b), (t46-0.05, t46+0.3), (t64-0.1, t64+0.5)])
# aftermath: slow heartbeat (drums out)
tp = t_ash + 0.8; n = 0
while tp < t_cut - 0.3:
    put(boom(0.8, 75, 38, 7, 0.3), tp, 0.25 + 0.03*n); n += 1; tp += 2*BEAT
# ---------- hook 0-3 ----------
put(impact(), 0.0, 0.95); put(chain_rattle(1.6, 0.9), 0.05, 0.9); put(jingle(1.8, 0.8), 0.1, 0.7)
put(charge(1.0, 300, 3200), 1.0, 0.7); put(rumble(2.2), 0.0, 0.5)
put(impact(), 2.0, 0.85); put(boom(1.5, 80, 30), 2.0, 0.8)          # WHO SURVIVES slam
put(whoosh(0.6, 400, 5000, 0.85, rev=True), 2.55, 0.9)               # rewind
# ---------- split-roll ----------
def ratchet(t0, t1, iv=0.045):
    t = t0
    while t < t1: put(tick(2200+300*rng.random()), t, 0.9); iv = min(iv*1.06, 0.2); t += iv
ratchet(3.0, 4.1); put(boom(0.9, 110, 50), 4.1, 1.0); put(tick(900, 0.08), 4.1, 1.0); put(impact(), 4.1, 0.7)   # lock MONSTER
put(chain_rattle(2.5, 0.5), 4.3, 0.5); put(jingle(2.0, 0.5), 4.6, 0.5); put(rumble(4.5, 0.7), 4.3, 0.5)           # Krampus bed: chain + bells
put(whoosh(0.8, 300, 4000, 0.6), sS("On December fifth, I")-0.4, 0.4); put(jingle(1.2, 0.7), sS("Were you")-0.1, 0.7)
ratchet(10.8, t_lock); put(boom(0.9, 95, 45), t_lock, 1.0); put(tick(700, 0.08), t_lock, 1.0); put(impact(), t_lock, 0.7)  # lock GUARDIAN
put(padchord([110.0, 164.8, 220.0], tM_end - tM0 + 0.8, 0.9, 0.8), tM0 - 0.4, 0.5)   # temple pad under Ammit
put(bell(1100, 3.0, 0.6), tM0 + 0.05, 0.6); put(bell(1400, 3.0, 0.6), tM_end - 0.3, 0.5)
t_vs = tM_end + 0.16; put(impact(), t_vs, 1.0); put(boom(2.5, 60, 24), t_vs, 0.8); put(lp(noise(3), 250, 2)*np.exp(-T(3)/1.2)*6, t_vs, 0.5)
# ---------- story ----------
put(impact(), t_story, 0.8)
put(jingle(1.8, 1.0), fw("bells", 20)["start"], 0.8)                       # kid wakes at bells
t_b = fw("burst", 23)["start"]; put(shards(0.9, 1.0), t_b, 0.8); put(impact(), t_b, 0.9); put(crack(0.5), t_b, 0.9)       # window bursts
put(chain_rattle(1.4, 0.8), fw("dragged", 23)["start"], 0.7); put(whoosh(0.8, 200, 2500, 0.5), fw("dragged", 23)["start"] - 0.1, 0.5)
t_l = fw("lanterns", 28)["start"]
for j in range(7): put(tick(1400-90*j, 0.05), t_l + 0.35 + j*0.25, 0.5); put(boom(0.5, 60+5*j, 38, 8, 0.18), t_l + 0.35 + j*0.25, 0.3)   # lamps die one by one
put(crack(0.9), fw("split", 31)["start"], 1.0); put(shards(1.2), fw("split", 31)["start"], 0.7); put(padchord([392, 587, 784], 2.5, 0.7, 1.0), fw("split", 31)["start"], 0.6)
t_r = fw("rose", 33)["start"]; put(fire_burst(1.6, 900), t_r, 0.7); put(rumble(3.0, 0.9), t_r - 0.1, 0.5); put(impact(), t_r + 0.05, 0.8)
put(whoosh(0.9, 300, 3500, 0.7), fw("screamed", 34)["start"] - 0.2, 0.5)
put(bell(2637, 2.4, 0.6), fw("feather", 40)["start"], 0.7); put(bell(3520, 2.0, 0.4), fw("feather", 40)["start"] + 0.12, 0.5)         # glyph glint
t_c = fw("chain", 43)["start"]; put(chain_rattle(0.9, 0.9), t_c, 0.9); put(whoosh(0.7, 300, 3000, 0.6), t_c + 0.2, 0.7)
put(impact(), fw("caught", 45)["start"] + 0.1, 0.8); put(crack(0.4), fw("caught", 45)["start"] + 0.1, 0.8)
put(whoosh(0.8, 200, 2000, 0.5), fw("ran", 46)["start"], 0.5)
put(jingle(1.6, 1.0), fw("whirled", 50)["start"], 0.9); t_sh = fw("shot", 52)["start"]; put(chain_rattle(0.8, 1.0), t_sh, 1.0); put(whoosh(0.7, 400, 5000, 0.5), t_sh - 0.1, 0.8)
put(impact(), t_sh + 0.9, 0.7)
put(boom(0.9, 70, 30), fw("lion", 54)["start"], 0.7); put(rumble(1.0, 0.8), fw("lion", 54)["start"] - 0.1, 0.5)    # lion pounce
t_cr = fw("crushed", 56)["start"]; put(crack(0.5, 1.0), t_cr, 1.0); put(chain_rattle(0.5, 1.0), t_cr + 0.05, 0.9); put(impact(), t_cr, 0.8)
t_rod = fw("rod", 58)["start"]; put(whoosh(0.5, 800, 7000, 0.4), t_rod - 0.15, 0.8); put(crack(0.35), t_rod + 0.1, 1.0)    # birch whip
t_th = fw("thorns", 59)["start"]; put(rumble(2.0, 0.8), t_th, 0.6); put(shards(1.2), t_th, 0.5); put(boom(0.9, 80, 34), t_th, 0.7)
t_hp = fw("hippo", 62)["start"]; put(boom(1.2, 60, 26, 5, 0.5), t_hp + 0.1, 1.0); put(impact(), fw("shockwave", 63)["start"], 1.0)     # stomp
put(shards(1.4), fw("shattered", 64)["start"], 0.9); put(whoosh(0.9, 3000, 300, 0.5), fw("shattered", 64)["start"], 0.5)
t_hn = fw("horns", 66)["start"]; put(whoosh(0.8, 150, 2200, 0.7), t_hn, 0.7); put(impact(), fw("charged", 66)["start"] + 0.1, 0.9)
t_br = fw("breathed", 67)["start"]; put(charge(1.4, 150, 2800, 1.0), t_br, 1.0)                                        # coal breath charge
t_bm = fw("beam", 69)["start"]; put(fire_burst(1.6, 2000), t_bm, 1.0); put(impact(), t_bm, 0.7)
t_f = fw("fire", 70)["start"]; put(charge(1.0, 200, 3200, 1.0), t_f - 0.5, 0.9); put(fire_burst(1.8, 2600), t_f + 0.3, 1.0)  # Duat fire
tc0 = t_f + 0.3; put(beam_body(t46 - tc0 + 1.6, 120, 0.0, 0.9), tc0, 0.9); put(beam_body(t46 - tc0 + 1.6, 96, 0.015, 0.6), tc0, 0.6)   # beam-clash buzz
# IMPACT FRAME #46: bass drop
put(bassdrop(2.6), t46, 1.0); put(impact(3.0), t46, 1.0); put(crack(0.3), t46, 0.9)
t_cs = fw("snapped", 73)["start"]; put(chain_rattle(0.9, 1.0), t_cs - 0.3, 1.0); put(whoosh(0.6, 300, 3500, 0.5), t_cs - 0.2, 0.7)
put(tick(1800, 0.06), fw("jaws", 74)["start"], 0.8); put(impact(), fw("jaws", 74)["start"], 0.5)                 # jaws clamp
t_is = sS("Into the sack"); put(whoosh(0.9, 200, 1500, 0.5), t_is - 0.2, 0.6); put(boom(0.8, 70, 32), t_is, 0.7)
t_sk = fw("sack", 79)["start"]; put(jingle(1.6, 0.8), t_sk, 0.7); put(chain_rattle(1.2, 0.7), t_sk + 0.5, 0.5)
t_fl = fw("sack", 79, 1)["start"]; put(tick(900, 0.04), t_fl - 0.1, 0.9); put(tick(500, 0.06), t_fl + 0.05, 0.9)         # flashlight click, dies
# Ammit's scale
t_sc = fw("scale", 83)["start"]; put(charge(1.8, 200, 2400, 0.9), t_sc - 1.2, 0.8); put(padchord([392, 494, 587, 784], 3.2, 1.0, 1.2), t_sc, 0.8)
put(impact(), fw("rose", 84)["start"], 0.8); put(shards(1.2), fw("rose", 84)["start"], 0.4)
for j, f in enumerate([1046, 1319, 1568, 2093]): put(bell(f, 2.2, 0.5), t_sc + 0.2 + 0.18*j, 0.55)
t_wg = sS("The kid's heart"); put(beam_body(2.6, 280, 0.0, 0.7), t_wg - 0.1, 0.55); put(padchord([523, 659, 784, 1047], 3.0, 0.8, 1.0), t_wg + 0.4, 0.6)   # gold beam + light heart
t_sb = fw("sack", 90)["start"]; put(fire_burst(1.2, 3000), t_sb + 0.4, 0.7); put(shards(1.0), t_sb + 0.4, 0.8)
t_hv = fw("heavier", 94)["start"]; put(rumble(2.4, 0.9), t_hv - 0.2, 0.6); put(beam_body(2.2, 160, 0.01, 0.6), t_hv - 0.6, 0.7)
# IMPACT FRAME #64: bass drop
put(bassdrop(3.0), t64, 1.0); put(impact(3.5), t64, 1.0); put(crack(0.6), t64, 1.0); put(shards(1.6), t64 + 0.05, 0.8)
# chain bursts, SPEED RAMP #65-66
put(shards(0.8, 0.9), fw("snapped", 96)["start"], 0.7); put(whoosh(0.7, 400, 6000, 0.4), fw("snapped", 96)["start"], 0.8)
silence_gap(t66a - 0.02, t66b, 0.22)                                       # slow-mo dip
put(boom(1.6, 55, 24, 3, 0.9), t66a, 0.9); put(beam_body(t66b - t66a, 180, 0.0, 0.8), t66a, 0.55); put(whoosh(1.2, 4000, 200, 0.7, rev=True), t66a - 0.25, 0.6)
# IMPACT FRAME #67: bass drop
put(bassdrop(2.6), t67, 1.0); put(impact(3.0), t67, 1.0); put(whoosh(0.8, 5000, 300, 0.4), t67 + 0.1, 0.5)
# ash, bells die one by one
for j in range(7): put(bell(2200-170*j, 1.2, 0.5), t_ash - 0.4 + j*0.45, 0.5*(1-j*0.1))
put(lp(noise(2.5), 3000, 1)*np.exp(-T(2.5)/0.8)*3, t_ash, 0.5)
t_fe = fw("feather", 104)["start"]; put(bell(2093, 2.5, 0.5), t_fe, 0.6)
put(padchord([196, 247, 294], 4.0, 0.7, 0.8), sS("The kid stood"), 0.5)
# lanterns relit: warm swell
t_rl = fw("relit", 112)["start"]; put(padchord([261.6, 329.6, 392.0, 523.3], 3.4, 1.0, 1.0), t_rl, 0.8)
for j in range(5): put(bell(1568+260*j, 1.5, 0.35), t_rl + 0.1 + 0.35*j, 0.45)
# ---------- MIDNIGHT: music hard cut, stays off ----------
buf[int(t_cut*SR):] = 0                                                     # music off from the bell stroke
put(bigbell(7.0, 196, 1.0), t_cut, 1.0); put(bell(98, 5.0, 0.5), t_cut, 0.6)  # the toll (self-synth), then silence
# jingle line: faint, grows during the hold (#76-78); NOT music
tj = t_cut + 2.2
for j, k in enumerate(np.linspace(0.04, 0.6, 14)): put(jingle(0.9, 1.0), tj + j*0.34, k)
out_end = TOTAL
out = buf[:int(TOTAL*SR)]
out[-int(0.05*SR):] *= np.linspace(1, 0, int(0.05*SR))
pk = np.max(np.abs(out)); out = np.tanh(out/pk*1.4)/np.tanh(1.4)*0.9
x = np.stack([out, out], 1); x = np.clip(x, -1, 1)
with wave.open(f"{H}/music.wav", "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x*32767).astype("<i2").tobytes())
cues = dict(lockL=4.1, lockR=t_lock, VS=round(t_vs, 2), story=round(t_story, 2), beam_clash_impact_46=round(t46, 2), impact_64=round(t64, 2),
            speed_ramp_65_66=[round(t66a, 2), round(t66b, 2)], impact_67=round(t67, 2), ash=round(t_ash, 2), midnight_bell_music_cut=round(t_cut, 2),
            whisper=round(sS("We are many"), 2), duration=round(S["duration"], 2))
print("music.wav", round(len(out)/SR, 2)); print(json.dumps(cues)); json.dump(cues, open(f"{H}/cues.json", "w"), indent=1)
