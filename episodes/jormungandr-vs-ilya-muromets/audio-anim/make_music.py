#!/usr/bin/env python3
"""jormungandr-vs-ilya score + SFX (numpy/scipy, no samples) -> music.wav. Cues from words.json / sections.json. Run: python make_music.py"""
import json, os, wave
import numpy as np
from scipy.signal import lfilter
H = os.path.dirname(os.path.abspath(__file__)); SR = 44100
rng = np.random.default_rng(3)
W = json.load(open(f"{H}/words.json")); S = json.load(open(f"{H}/sections.json"))
TOTAL = 140.0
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
# ---------- extra SFX (jormungandr / ilya) ----------
def hoof(d=0.22): t = T(d); return (np.sin(2*np.pi*np.cumsum(95*np.exp(-t*25)+55)/SR)*np.exp(-t/0.05)*0.9 + lp(noise(d), 900, 2)*np.exp(-t/0.02)*1.5)
def gallop(t0, t1, g=0.6, iv=0.17):
    t = t0; n = 0
    while t < t1: put(hoof(), t + (0.0 if n % 3 else 0.0), g*(0.6+0.4*((n % 3) == 0))); t += iv*(0.55 if n % 3 == 1 else 1.0 if n % 3 == 0 else 0.8); n += 1
def crack(d=0.5): t = T(d); return (hp(noise(d), 2500)*np.exp(-t/0.03)*1.2 + lp(noise(d), 700, 2)*np.exp(-t/0.12)*1.5 + boom(d, 120, 50, 12, 0.1)*0.6)
def icecreak(d=1.2): t = T(d); f = 380+160*np.sin(2*np.pi*3*t)*np.exp(-t/0.8)+90*rng.standard_normal(len(t))*0.02; return np.sin(2*np.pi*np.cumsum(f)/SR)*(0.5+0.5*np.sin(2*np.pi*23*t))*np.sin(np.pi*t/d)**2*0.35 + hp(noise(d), 3000)*(rng.random(len(t)) > 0.995)*0.6
def sea(d=3.0, g=1.0): t = T(d); return lp(noise(d), 700, 2)*8*np.sin(np.pi*t/d)**1.3*(0.7+0.3*np.sin(2*np.pi*0.7*t))*g
def venom(d=1.4):   # bubbling sizzle
    t = T(d); b = np.zeros(len(t))
    for _ in range(int(d*40)): i = rng.integers(0, len(t)-2300); tt = T(0.05); b[i:i+len(tt)] += np.sin(2*np.pi*np.cumsum(300+900*tt/0.05*rng.random())/SR)*np.exp(-tt/0.012)*0.3
    return (b + hp(noise(d), 5500)*0.35*np.sin(np.pi*t/d))*np.minimum((d-t)/0.1, 1)
def twang(d=0.9): t = T(d); return np.sin(2*np.pi*np.cumsum(190*(1+0.05*np.exp(-t*20)))/SR)*np.exp(-t/0.25)*0.7 + hp(noise(d), 3000)*np.exp(-t/0.02)*0.6
def clang(d=2.0, f=1180): t = T(d); return sum(np.sin(2*np.pi*f*r*t)*a for r, a in [(1, 1), (2.76, .6), (5.4, .35)])*np.exp(-t/0.6)*0.35
def shriek(d=1.8): t = T(d); f = 900+1400*np.sin(np.pi*t/d)+120*np.sin(2*np.pi*30*t); return (np.sin(2*np.pi*np.cumsum(f)/SR)*0.5 + hp(noise(d), 3000)*0.5)*np.sin(np.pi*t/d)**0.5*np.minimum(t/0.02, 1)*0.7
def drop(d=3.2, g=1.4): td = T(d); return np.sin(2*np.pi*np.cumsum(90*np.exp(-td/0.9)+28)/SR)*np.minimum(td/0.05, 1)*np.exp(-td/1.7)*g
# ---------- word-anchored times ----------
t_cut = sent("...Okay")["end"] + 0.3                         # hard music cut (before the under-ice silence #78 + final whispers)
t_wh = sent("...It's still")["start"]; t_wh2 = sent("I have not")["start"]
t_story = sent("A fishing")["start"]
tJ0 = sent("I am J")["start"]; tJe = sent("Let go")["end"]; tI0 = sent("I am Ilya")["start"]; tIe = sent("Then I shot")["end"]
t_end = S["duration"]; HOLD = 138.0
# impact-frame times (shots #37 and #68)
t_if1 = fw("shattered")["start"]; t_if2 = fw("serpent", 105)["start"]
t_rose = fw("rose", 26)["start"]
def grid(n): return t_story + n*BEAT
# ---------- bed ----------
fm = 44 + 3*np.sin(2*np.pi*0.05*t_all)
drone = np.sin(2*np.pi*np.cumsum(fm)/SR)*0.5 + 0.35*np.sin(2*np.pi*np.cumsum(fm*1.5*(1+0.002*np.sin(2*np.pi*0.11*t_all)))/SR) + 0.25*np.sin(2*np.pi*np.cumsum(fm*0.5)/SR)
dark = lp(noise(len(t_all)/SR), 500, 2)*7*(0.5+0.5*np.sin(2*np.pi*0.13*t_all+1))**1.5
t_quiet = sent("The sea went")["start"]; t_goh = sent("Go home")["start"]
lvl = np.interp(t_all, [0, 3, t_story, t_if1-0.05, t_if1, t_if1+1.5, t_quiet-0.2, t_quiet+1.0, t_goh, t_cut-0.5, t_cut, t_cut+0.03, TOTAL],
                      [0.5, .5, .5, .6, .1, .6, .7, .2, .35, .45, .45, 0, 0])
buf += (drone*0.55 + dark*0.3)*lvl
# ---------- hook 0-3 ----------
put(impact(), 0.0, 0.95); put(rumble(2.2), 0.0, 0.5)
for j in range(10): put(icecreak(0.5), 0.1+j*0.1, 0.4)                          # coils squeeze: creaking
for j in range(12): put(tick(2400+rng.random()*1800, 0.02), 1.0+j*0.07+rng.random()*0.04, 0.55)   # hoops crack, sparks crawl
put(crack(), 1.0, 0.7); put(charge(1.0, 300, 3200), 1.0, 0.7)
put(impact(), 2.0, 0.85); put(sea(1.2, 0.6), 1.9, 0.6)                          # WHO SURVIVES slam
put(whoosh(0.6, 400, 5000, 0.85, rev=True), 2.55, 0.9)                          # rewind
# ---------- split-roll ----------
def ratchet(t0, t1, iv=0.045):
    t = t0
    while t < t1: put(tick(2200+300*rng.random()), t, 0.9); iv = min(iv*1.06, 0.2); t += iv
ratchet(3.0, 4.1); put(boom(0.9, 110, 50), 4.1, 1.0); put(tick(900, 0.08), 4.1, 1.0); put(impact(), 4.1, 0.7)   # lock MONSTER
put(sea(5.0, 0.9), 4.2, 0.6); put(hiss(1.6), 4.5, 0.6); put(rumble(5.0, 0.7), 4.3, 0.5)                          # sea-echo bed under Jormungandr
put(hiss(1.2), 6.3, 0.35)
lockR = tI0 - 0.3
ratchet(tJe - 0.4, lockR); put(boom(0.9, 95, 45), lockR, 1.0); put(tick(700, 0.08), lockR, 1.0); put(impact(), lockR, 0.7)  # lock GUARDIAN
gallop(tI0 - 0.9, tI0 + 2.4, 0.5, 0.2); put(clang(1.8, 880), tI0 + 0.1, 0.4)                                        # hoofbeats under Ilya
t_vs = tIe + 0.12; put(impact(), t_vs, 1.0); put(boom(2.5, 60, 24), t_vs, 0.8)       # VS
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
drums(5.4, tJe - 0.1, 0.2, 0.4); drums(tI0 + 2.4, tIe - 0.1, 0.3, 0.55)
# ---------- story ----------
put(impact(), t_story, 0.8)                                         # shatter into story
put(sea(2.4, 0.7), fw("whispered")["start"] - 0.4, 0.6); put(hiss(1.0), fw("whispered")["start"], 0.5)
for j in range(5): put(tick(1500, 0.03), fw("whispered")["end"] + 0.2 + j*0.09, 0.4)        # window rattle
put(crack(), fw("ice", 20)["start"] - 0.1, 0.6); put(crack(), fw("crack")["start"], 0.8); put(boom(1.2, 70, 34), fw("crack")["start"], 0.7)
drums(grid(3), t_rose - 0.01, 0.1, 0.3)
put(rumble(3.4, 1.0), t_rose - 0.3, 0.7); put(impact(3.0), t_rose, 0.95); put(crack(), t_rose + 0.1, 0.8)   # coils burst the ice
put(sea(3.2, 0.9), fw("lifted")["start"] - 0.5, 0.7)
t_th = fw("thundered")["start"]; gallop(t_th - 0.1, t_th + 1.2, 0.6, 0.16)
t_fang = fw("fangs")["start"]; put(clang(1.2, 620), t_fang, 0.8); put(impact(), t_fang + 0.05, 0.9)   # lance catches the fangs
put(whoosh(0.7, 500, 3000, 0.7), fw("ran")["start"] - 0.2, 0.6)
# main body: drums from rose
t_hush = fw("waited", 96)["start"]; t_burst = fw("burst", 104)["start"]
drums_skip = [(t_if1 - 0.05, t_if1 + BEAT*2), (t_hush, t_if2 - 0.05), (t_if2 - 0.05, 1e9)]
drums(t_rose, t_if2 - 0.05, 0.4, 0.95, skip=drums_skip)
# drink -> power-up
t_dr = fw("drink")["start"] if False else fw("drink", 35)["start"]
for j in range(4): put(boom(0.3, 90, 60, 14, 0.06), t_dr + 0.2 + j*0.22, 0.4)                # gulps
t_turn = fw("turn", 40)["start"]; put(charge(0.8, 200, 2200), t_turn - 0.8, 0.8); put(fire_burst(1.4, 1600), t_turn, 0.9); put(impact(), t_turn, 0.9)
# sword + hoops
t_sw = fw("drew", 42)["start"]; put(clang(2.2, 1180), t_sw + 0.3, 0.8); put(whoosh(0.7, 300, 4000, 0.5), fw("sword", 42)["end"] - 0.3, 0.7)
t_hoop = fw("hoops", 42)["start"]
for j in range(4): put(clang(0.8, 520+j*90), t_hoop + j*0.13, 0.7)
put(impact(), t_hoop, 0.7)
# seized, hurled
t_sz = fw("seized")["start"]; put(boom(0.9, 80, 38), t_sz + 0.2, 0.7); put(whoosh(0.9, 200, 3500, 0.55), fw("hurled")["start"] - 0.1, 0.9)
put(impact(), fw("hurled")["start"] + 0.3, 0.8)
# IMPACT FRAME #37: duck then BASS DROP + wall explosion
buf[int((t_if1-0.06)*SR):int(t_if1*SR)] *= 0.0
put(drop(3.4, 1.5), t_if1, 1.0); put(impact(3.0), t_if1, 1.0); put(crack(), t_if1 + 0.05, 1.0); put(fire_burst(1.4, 800), t_if1 + 0.05, 0.7)
# sea answers
put(rumble(3.6, 1.1), fw("answered")["start"] - 0.2, 0.8); put(crack(), fw("answered")["end"], 0.8); put(impact(2.6), fw("answered")["end"] + 0.1, 0.8)
# gray cat: eerie
t_cat = fw("cat")["start"]; put(padchord([392.0, 415.3, 587.3], 3.0, 0.6, 1.0), t_cat - 0.2, 0.5); put(hiss(1.2), t_cat + 0.3, 0.4)
put(whoosh(1.2, 4000, 300, 0.6), fw("hesitated")["start"] - 0.4, 0.5)
t_ser = fw("serpent", 64)["start"]; put(boom(0.9, 80, 34), t_ser, 0.8); put(hiss(0.9), t_ser, 0.6)
t_cr = fw("crushed")["start"]; put(impact(2.0), t_cr, 0.9)
for j in range(6): put(icecreak(0.5), t_cr + j*0.12, 0.5)                                       # coils crushing
# venom beam
t_v = fw("blew")["start"]; put(charge(t_v - fw("stared")["start"] + 0.3, 150, 1200, 0.7), fw("stared")["start"], 0.7)
put(venom(1.6), t_v, 0.9); put(beam_body(1.2, 70, 0.0, 0.7), t_v + 0.05, 0.6); put(impact(), t_v + 0.2, 0.8)
t_vn = fw("veins", 68)["start"]
for j in range(5): put(boom(0.5, 70, 40, 8, 0.15), t_vn + 0.1 + j*0.22, 0.3)
put(shriek(1.7), fw("shriek")["start"] - 0.1, 0.8); put(rumble(2.5, 0.7), fw("shriek")["start"], 0.5)                   # horse kneels
put(hiss(1.6), sent("Thor died")["start"], 0.5)
# tsunami
t_th2 = fw("thrashed")["start"]; put(boom(1.2, 70, 30), t_th2, 0.9); put(sea(4.2, 1.5), t_th2 + 0.1, 0.9); put(rumble(4.0, 1.0), t_th2 + 0.3, 0.6)
put(impact(2.8), fw("rushed")["start"], 0.8)
# arrow into rock / stone splits wave
t_sh = fw("shot", 81)["start"]; put(charge(0.7, 200, 2400), t_sh - 0.4, 0.6); put(twang(), t_sh, 0.8); put(whoosh(0.7, 500, 5000, 0.4), t_sh + 0.1, 0.7)
t_rk = fw("rock")["start"]; put(impact(2.0), t_rk, 0.9); put(crack(), t_rk, 0.8)
put(crack(), fw("split", 82)["start"], 0.9); put(sea(2.4, 0.9), fw("split", 82)["start"] - 0.2, 0.7)
# ice spire + arrow breaks in four
put(rumble(1.8, 0.6), fw("spire")["start"] - 0.2, 0.6)
t_ar = fw("arrow", 89)["start"]; put(twang(), t_ar - 0.1, 0.8); put(whoosh(0.5, 600, 5000, 0.5), t_ar, 0.7)
t_br = fw("broke")["start"]
for j in range(4): put(crack(), t_br + j*0.1, 0.8 - 0.1*j)
put(impact(), t_br, 0.9)
# beam-clash
t_vf = fw("Venom", 93)["start"]; t_fi = fw("fire", 93)["start"]; t_sk = fw("shook")["end"]
put(charge(1.1, 150, 1500, 0.9), t_vf - 0.1, 0.8); put(charge(1.1, 190, 2600, 0.9), t_vf - 0.05, 0.8)
put(fire_burst(1.4, 1800), t_fi + 0.1, 1.0); put(impact(), t_fi + 0.1, 0.9)
d_cl = t_sk + 1.0 - t_fi; put(beam_body(d_cl, 98, 0.0, 0.7), t_fi + 0.2, 0.8); put(beam_body(d_cl, 130, 0.012, 0.6), t_fi + 0.2, 0.7); put(venom(d_cl), t_fi + 0.2, 0.5)
for j in range(6): put(icecreak(0.5), t_fi + 0.3 + j*0.2, 0.4)                                      # ice cracks in a star
# climb + hush: drums stop; heartbeat
for j in range(5): put(boom(0.7, 70, 36, 8, 0.22), t_hush - 0.5 + j*0.85, 0.35 + 0.1*j)
put(charge(sent("One arrow")["start"] - t_hush + 0.8, 120, 2000, 0.8), t_hush, 0.6)          # draw / venom swell
put(boom(0.7, 80, 40), sent("One arrow")["start"], 0.5)
t_lo = fw("loosed")["start"]; put(twang(1.2), t_lo, 1.0); put(whoosh(0.8, 400, 6000, 0.5), t_lo + 0.1, 0.9); put(beam_body(1.4, 120, 0.0, 0.8), t_lo + 0.1, 0.7)
put(venom(1.4), t_lo, 0.5)
# pierce + IMPACT FRAME #68
put(crack(), t_burst, 1.0); put(impact(), t_burst, 0.9)
buf[int((t_if2-0.06)*SR):int(t_if2*SR)] *= 0.0
put(drop(3.6, 1.6), t_if2, 1.0); put(impact(3.5), t_if2, 1.0); put(shriek(2.2), t_if2 + 0.05, 0.9); put(whoosh(1.4, 4000, 200, 0.6), t_if2 + 0.4, 0.5)
put(rumble(4.0, 1.0), t_if2 + 0.4, 0.7)                                                          # coils collapse
put(sea(3.4, 0.9), t_if2 + 1.2, 0.6)                                                             # sinks, ice seals
put(crack(), t_if2 + 2.6, 0.7)
# quiet shore: wind + soft sad pad; kid
put(padchord([130.8, 155.6, 196.0], t_cut - t_quiet - 1.5, 0.9, 0.8), t_quiet + 0.5, 0.55)
put(padchord([261.6, 311.1, 392.0], 5.0, 0.4, 0.8), t_goh, 0.55)
put(padchord([261.6, 329.6, 392.0, 493.9], t_cut - 122.8 + 0.2, 0.5, 0.9), 122.6, 0.5)           # false peace: soft major
for dt, f in [(0.0, 523.25), (0.5, 659.25), (1.0, 783.99)]: put(padchord([f], 2.0, 0.25, 0.8), 122.9 + dt, 0.5)
# ---------- HARD CUT (music/pads off) ----------
buf[int(t_cut*SR):] = 0
# under-ice silence: only diegetic creak, no music
for tt, g in [(t_cut + 0.3, 0.7), (t_cut + 1.4, 0.8)]: put(icecreak(1.4), tt, g)
put(icecreak(1.6), 127.6, 0.8); put(icecreak(1.8), 129.6, 0.9); put(boom(1.2, 60, 30, 5, 0.6), 130.2, 0.4)   # coil circles / tightens
put(boom(1.2, 50, 28, 5, 0.6), 131.4, 0.6)                                                    # eye opens: single sub thump
put(rumble(HOLD - 133.7, 0.5), 133.7, 0.35)                                                    # last hold: low drone under the eye
out = buf[:int(HOLD*SR)]
out[-int(0.5*SR):] *= np.linspace(1, 0, int(0.5*SR))
pk = np.max(np.abs(out)); out = np.tanh(out/pk*1.4)/np.tanh(1.4)*0.9
x = np.stack([out, out], 1); x = np.clip(x, -1, 1)
with wave.open(f"{H}/music.wav", "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x*32767).astype("<i2").tobytes())
cues = dict(lockL=4.1, lockR=round(lockR, 2), jorm_start=round(tJ0, 2), ilya_start=round(tI0, 2), VS=round(t_vs, 2), story=round(t_story, 2), rise=round(t_rose, 2),
            impact_frame_1=round(t_if1, 2), impact_frame_2=round(t_if2, 2), venom_beam=round(t_v, 2), stone_arrow=round(t_sh, 2), beam_clash=round(t_fi, 2),
            hush=round(t_hush, 2), loose=round(t_lo, 2), pierce=round(t_burst, 2), music_cut=round(t_cut, 2), kid_whisper=round(t_wh, 2), final_whisper=round(t_wh2, 2), total=HOLD)
print("music.wav", round(len(out)/SR, 2)); print(json.dumps(cues)); json.dump(cues, open(f"{H}/cues.json", "w"), indent=1)
