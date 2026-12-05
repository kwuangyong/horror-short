#!/usr/bin/env python3
"""hydra-vs-karasu-tengu score + SFX (numpy/scipy, no samples) -> music.wav. Cues from words.json / sections.json. Run: python3 make_music.py"""
import json, os, wave
import numpy as np
from scipy.signal import lfilter
H = os.path.dirname(os.path.abspath(__file__)); SR = 44100
rng = np.random.default_rng(10)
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

# ---------- hydra / tengu SFX ----------
def bubbles(d, n, g=1.0):
    x = np.zeros(int(d*SR))
    for _ in range(n):
        f0 = 250+rng.random()*500; dd = 0.07+rng.random()*0.09; t = T(dd); i = int(rng.random()*(d-dd)*SR)
        x[i:i+len(t)] += np.sin(2*np.pi*np.cumsum(f0*(1+2.5*t/dd))/SR)*np.exp(-t/(dd*0.35))*(0.4+0.6*rng.random())
    return x*g
def sword_shing(d=1.1):
    t = T(d); n = hp(noise(d), 5000)*np.exp(-t/0.12)*0.7
    ring = sum(np.sin(2*np.pi*f*t)*np.exp(-t/dd) for f, dd in ((2400, .5), (3600, .35), (5100, .25)))*0.25
    return (n + ring)*np.minimum(t/0.004, 1)
def clang(d=1.2):
    t = T(d); return (sum(np.sin(2*np.pi*f*t)*np.exp(-t/dd)*a for f, dd, a in ((1180, .6, 1), (2210, .4, .6), (3340, .3, .4), (4900, .2, .25))) + hp(noise(d), 3500)*np.exp(-t/0.04)*0.6)*0.6
def sword_slash(d=0.35): return whoosh(d, 1200, 7000, 0.5)*0.9
def gust(d=1.6, g=1.0):
    t = T(d); n = noise(d); x = (lp(n, 900, 2)-lp(n, 200, 2))*7*np.sin(np.pi*t/d)**1.3*(0.8+0.2*np.sin(2*np.pi*3*t))
    return x*g
def flames(d=1.4):
    t = T(d); n = hp(noise(d), 1500)*(0.4+0.6*np.abs(lp(noise(d), 30, 1))*25)*np.sin(np.pi*t/d)**0.7
    return np.clip(n, -1, 1)*0.7
def poison_hiss(d=1.2): return hiss(d)*0.9 + bubbles(d, int(d*14), 0.25)
def stone_crack(d=2.0):
    t = T(d); return np.tanh((boom(d, 70, 28, 5, 0.5)*1.1 + lp(noise(d), 700, 2)*np.exp(-t/0.35)*3 + hp(noise(d), 2500)*np.exp(-t/0.05)*0.8)*1.4)*0.8
def whip_crack(d=0.9):
    t = T(d); return (hp(noise(d), 3000)*np.exp(-t/0.02)*1.2 + np.sin(2*np.pi*np.cumsum(2500*np.exp(-t*60)+300)/SR)*np.exp(-t/0.05)*0.8 + lp(noise(d), 400, 2)*np.exp(-t/0.3)*2.5)*0.8
def creak(d=1.2):
    t = T(d); f = 90+40*np.sin(2*np.pi*2.2*t)+30*np.sin(2*np.pi*5.7*t); return np.sin(2*np.pi*np.cumsum(f)/SR)*(hp(noise(d), 200)*0.3+0.7)*np.minimum(t/0.2, 1)*np.minimum((d-t)/0.3, 1)*0.5
def drip(f=900, d=0.25):
    t = T(d); return np.sin(2*np.pi*np.cumsum(f*(1+0.8*np.exp(-t*30)))/SR)*np.exp(-t/0.06)*0.7
def lens_crack(d=1.2):
    t = T(d); x = np.zeros(len(t))
    for k in range(7):
        i = int(rng.random()*0.25*SR); tt = T(0.05); x[i:i+len(tt)] += hp(noise(0.05), 2500)*np.exp(-tt/0.008)*(1-k*0.1)
    return x*0.9 + boom(d, 100, 34, 8, 0.35)*0.8 + hp(noise(d), 3500)*np.exp(-t/0.3)*0.25
# ---------- word-anchored times ----------
st = lambda p: sent(p)["start"]; en = lambda p: sent(p)["end"]
t_hy0 = st("I am the Lernaean"); t_hy_end = en("Tonight"); t_te0 = st("I am Karasu"); t_te_end = en("Nine breaths")
t_story = st("At dusk"); t_silent = st("Then the marsh went"); t_exp = st("The water exploded"); t_fw1 = st("I see you") - 0.35
t_land = st("Karasu-tengu landed"); t_steel = st("Steel met"); t_first = st("Tengu struck first"); t_fell = st("Three heads fell")
t_fan = st("He fanned"); t_nm = st("Nine mouths"); t_terr = st("Then the marsh itself"); t_pride = st("But pride"); t_ring = st("His blade rang")
t_cm = st("Cut more"); t_pois = st("Poison splashed"); t_b1 = en("Poison splashed"); t_dive = st("He lit another"); t_orbs = st("Then poison orbs")
t_burst = st("One orb burst"); t_b2 = en("One orb burst"); t_bait = st("So it feigned"); t_pd = st("Proud Tengu"); t_soak = st("But poison water")
t_coil = st("Then coils"); t_mist = st("Poison mist"); t_snap = st("So Tengu snapped"); t_gust = st("One last gust")
t_fw2 = st("Never drink") - 0.35; t_closed = st("Then the marsh closed"); t_thank = st("...Thank you"); t_feath = st("The kid took one")
t_sun = st("At sunrise"); t_brown = st("But the grass"); t_fw4 = st("Thirsty") ; t_cut = t_brown - 0.04
t_end = S["duration"]
def grid(n): return t_exp + n*BEAT
# ---------- bed ----------
fm = 44 + 3*np.sin(2*np.pi*0.05*t_all)
drone = np.sin(2*np.pi*np.cumsum(fm)/SR)*0.5 + 0.35*np.sin(2*np.pi*np.cumsum(fm*1.5*(1+0.002*np.sin(2*np.pi*0.11*t_all)))/SR) + 0.25*np.sin(2*np.pi*np.cumsum(fm*0.5)/SR)
dark = lp(noise(len(t_all)/SR), 480, 2)*7*(0.5+0.5*np.sin(2*np.pi*0.13*t_all+1))**1.5
lvl = np.interp(t_all, [0, 3, t_story, t_silent-0.3, t_silent, t_exp-0.1, t_exp, t_fw1-0.31, t_fw1-0.3, t_fw1+0.5, t_fw1+1.0, t_land, t_pois, t_b1-0.4, t_b1, t_b1+1.4, t_dive-0.2, t_burst, t_b2-0.1, t_b2, t_b2+1.7, t_bait, t_gust-0.1, t_fw2-0.3, t_fw2, t_closed, t_sun-0.5, t_sun, t_cut-0.3, t_cut, t_cut+0.03, TOTAL],
                      [0.5, .5, .45, .45, .0, .0, .75, .75, 0.0, .6, .6, .8, .8, .5, .15, .15, .7, .8, .5, .15, .15, .6, .7, .7, .15, .3, .3, .5, .5, .0, 0, 0])
buf += (drone*0.55 + dark*0.3)*lvl
# ---------- hook 0-3 : green orbs closing in on Tengu ----------
put(impact(), 0.0, 0.9); put(poison_hiss(2.0), 0.1, 0.7); put(bubbles(2.5, 40, 0.6), 0.2, 0.7)
put(charge(1.0, 300, 3200), 1.0, 0.6); put(rumble(2.2), 0.0, 0.5); put(sword_shing(0.9), 0.5, 0.3)
put(impact(), 2.0, 0.85); put(thunder(1.0), 2.0, 0.4); put(whoosh(0.6, 400, 5000, 0.85, rev=True), 2.55, 0.9)
# ---------- split-roll + intros ----------
def ratchet(t0, t1, iv=0.045):
    t = t0
    while t < t1: put(tick(2200+300*rng.random()), t, 0.9); iv = min(iv*1.06, 0.2); t += iv
ratchet(3.0, 4.1); put(boom(0.9, 110, 50), 4.1, 1.0); put(tick(900, 0.08), 4.1, 1.0); put(impact(), 4.1, 0.7)
put(bubbles(5.0, 70, 0.5), 4.3, 0.5); put(rumble(5, 0.7), 4.3, 0.5); put(hiss(1.3), 4.5, 0.4)
lockR = t_te0 - 0.1; ratchet(t_hy_end - 0.9, lockR); put(boom(0.9, 95, 45), lockR, 1.0); put(tick(700, 0.08), lockR, 1.0); put(impact(), lockR, 0.7)
put(gust(3.0, 0.8), lockR + 0.2, 0.6); put(boom(0.9, 70, 30), lockR + 0.1, 0.7); put(sword_shing(), lockR + 1.6, 0.35)
t_vs = t_te_end + 0.12; put(impact(), t_vs, 1.0); put(boom(2.5, 60, 24), t_vs, 0.8); put(lp(noise(3), 250, 2)*np.exp(-T(3)/1.2)*6, t_vs, 0.5)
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
drums(5.4, t_hy_end - 0.1, 0.25, 0.5); drums(t_te0 + 0.2, t_te_end - 0.1, 0.3, 0.6)
# ---------- story / act 1 ----------
put(impact(), t_story, 0.8)
put(poison_hiss(1.0), fw("melted", t_story)["start"] - 0.3, 0.6); put(bubbles(1.5, 14, 0.5), fw("floated")["start"], 0.5)
put(hp(noise(1.4), 3000)*np.exp(-T(1.4)/0.8)*0.3, fw("grass", 0) ["start"] if False else t_story + 9.0, 0.0)
put(bubbles(2.0, 8, 0.4), t_silent - 1.5, 0.4)                                   # last bubbles, then the silence (music drops out)
put(drip(700), t_silent + 1.2, 0.8); put(boom(1.4, 60, 28, 5, 0.6), t_silent + 1.5, 0.45)
put(rumble(1.8, 0.8), t_exp - 0.4, 0.6); put(whoosh(0.8, 3000, 300, 0.7), t_exp - 0.8, 0.5)
t_rose = fw("rose", t_exp)["start"]
put(impact(2.2), t_exp + 0.15, 0.95); put(bubbles(2.5, 60, 0.9), t_exp + 0.1, 0.8); put(whoosh(1.2, 200, 2500, 0.5), t_exp + 0.2, 0.7)
for j in range(9): put(boom(0.5, 85, 40, 8, 0.15), t_exp + 0.5 + j*0.17, 0.3)         # nine necks rise one by one
put(rumble(4.0, 1.0), t_exp, 0.6); put(rumble(3.0, 0.9), fw("hill")["start"] - 1.0, 0.5)
# FW1: 0.3 s silence (bed gated), then lens slam + crack + whisper
buf[int((t_fw1-0.3)*SR):int(t_fw1*SR)] = 0
put(lens_crack(), t_fw1, 1.0); put(impact(1.6), t_fw1, 0.6); put(hiss(1.0), t_fw1 + 0.1, 0.5)
put(whoosh(0.5, 3000, 300, 0.6), t_fw1 + 1.9, 0.6)
put((lp(noise(1.6), 600, 2)*(np.sin(np.pi*T(1.6)/1.6)**2)*3), t_fw1 + 3.0, 0.3)
t_eyes = fw("eyes", t_fw1)["start"]; put(bubbles(1.5, 30, 0.4), t_eyes - 0.5, 0.5)
# bed gets a pulse under the danger beats
t_p = t_eyes - 0.5
for j in range(int((t_land - t_p)/(BEAT*2))): put(boom(0.8, 70, 36, 7, 0.28), t_p + j*BEAT*2, 0.25 + 0.04*j)
put(whoosh(1.0, 6000, 400, 0.6), fw("tore")["start"] - 0.2, 0.7); put(hp(noise(1.4), 2500)*np.exp(-T(1.4)/0.5)*0.35, fw("tore")["start"], 0.7)  # cloud tear
put(gust(1.8, 1.0), t_land + 0.4, 0.8); put(impact(), fw("landed")["start"] + 0.5, 0.8); put(boom(1.2, 70, 30), fw("roof")["start"], 0.6)
put(clang(), t_steel + 0.1, 0.9); put(impact(), t_steel + 0.1, 0.8); put(whoosh(0.8, 200, 2000, 0.5), fw("ran")["start"], 0.5)
# ---------- fight ----------
skip = [(t_b1-0.4, t_b1+1.4), (t_b2-0.1, t_b2+1.7), (t_fw2-0.3, t_closed+8)]
drums(t_first - 0.3, t_gust - 0.1, 0.45, 0.95, skip=[(t_b1-0.4, t_b1+1.4), (t_b2-0.1, t_b2+1.7)])
# beat 1: sword melee-combo (draw, 3 slashes, severed spray), then fire fan
put(sword_shing(), t_first + 0.6, 0.8)
for j, dt in enumerate((1.5, 1.72, 1.95)): put(sword_slash(), t_first + dt, 0.8); put(clang(0.6), t_first + dt + 0.08, 0.35)
put(bubbles(1.2, 20, 0.7), t_first + 2.2, 0.6); put(impact(), t_first + 2.3, 0.6)
put(rumble(1.8, 0.9), t_fell + 0.4, 0.5); put(bubbles(1.8, 36, 0.8), t_fell + 0.5, 0.7)                          # regrow: stumps swell + screw out
put(charge(1.2, 120, 900), fw("two", t_fell)["start"] - 0.3, 0.5); put(boom(0.5, 80, 40), fw("grew")["end"], 0.6)
put(charge(1.3, 200, 1800), t_fan - 0.6, 0.55); put(gust(1.4, 0.9), t_fan + 0.6, 0.9); put(flames(2.4), t_fan + 0.9, 0.9)
put(whoosh(0.8, 300, 4000, 0.5), fw("stumps", t_fan)["start"], 0.7); put(hp(noise(1.5), 4000)*np.exp(-T(1.5)/0.5)*0.5, fw("grew", t_fan)["end"] if False else t_fan + 3.0, 0.5)  # steam
# beat 2: terrain, afterimage lash, immortal head, stone pillar
put(rumble(4.0, 1.2), t_terr, 0.7); put(bubbles(2.5, 50, 0.8), t_terr, 0.6); put(impact(2.5), fw("rose", t_terr)["start"], 0.9)
put(creak(2.0), t_terr + 1.8, 0.6); put(whip_crack(), t_terr + 4.1, 0.8); put(whoosh(0.7, 1500, 5000, 0.5), t_terr + 4.0, 0.5)                 # lash hits only smoke
put(sword_slash(0.35), t_pride + 0.9, 0.7); put(sword_slash(0.35), t_pride + 1.3, 0.7); put(hp(noise(0.5), 3000)*np.exp(-T(.5)/0.12)*0.5, t_pride + 2.0, 0.5)
put(clang(1.6), fw("middle", t_ring)["start"], 1.0); put(tick(4200, 0.04), fw("middle", t_ring)["start"] + 0.1, 0.8)
put(stone_crack(2.4), en("His blade rang") + 0.3, 1.0); put(rumble(2.0, 0.9), en("His blade rang") + 0.3, 0.6)                      # pillar slam
put(drip(500), t_cm + 0.2, 0.5); put(bubbles(1.5, 20, 0.5), t_cm - 0.3, 0.5)                                       # Hydra talk: water echo
# poison on fan, BREATH 1 (music down)
put(poison_hiss(1.8), fw("fan", t_pois)["start"], 0.8)
put(boom(0.9, 55, 30, 4, 0.5), t_b1, 0.4); put(drip(800), t_b1 + 0.9, 0.5)                                                    # silence + a drip for the breath
# beat 3: dive, orbs, hurt wing, BREATH 2
put(charge(1.0, 200, 1800), t_dive + 0.2, 0.5); put(flames(1.6), t_dive + 1.4, 0.8); put(gust(1.2, 0.8), t_dive + 1.4, 0.7)
put(hp(noise(1.6), 3000)*np.exp(-T(1.6)/0.6)*0.4, t_dive + 3.2, 0.5)
put(bubbles(2.0, 60, 0.9), t_orbs - 0.1, 0.8); put(charge(2.0, 150, 1400, 0.8), t_orbs, 0.7)
put(whoosh(0.9, 250, 3500, 0.5), t_orbs + 1.6, 0.8); put(whoosh(0.9, 250, 3500, 0.5), t_orbs + 1.9, 0.5)
put(impact(2.2), t_burst + 1.2, 0.9); put(poison_hiss(1.4), t_burst + 1.2, 0.9); put(whip_crack(0.5), t_burst + 1.25, 0.5)
put(boom(0.9, 55, 30, 4, 0.5), t_b2, 0.4); put(drip(650), t_b2 + 1.0, 0.45)
# bait + dive + wings stiffen + coils
put(bubbles(1.0, 14, 0.4), t_bait + 0.4, 0.5); put(whoosh(1.0, 200, 2800, 0.5), t_pd + 0.3, 0.8); put(poison_hiss(1.4), t_soak + 0.8, 0.8)
put(impact(1.8), t_coil + 0.2, 0.9); put(creak(2.0), t_coil + 0.4, 0.8); put(whip_crack(), t_coil + 0.3, 0.9); put(rumble(2.0, 1.0), t_coil + 0.2, 0.6)
put(hiss(2.0), t_mist, 0.5); put(bubbles(2, 20, 0.3), t_mist, 0.4)
put(clang(1.4), t_snap + 0.9, 1.0); put(tick(4500, 0.05), t_snap + 1.1, 0.8)
# IMPACT FRAME #72 + bass drop
t_if = t_gust + 0.55
put(whoosh(1.4, 300, 6000, 0.6, rev=True), t_if - 1.2, 0.8); put(charge(1.1, 150, 2600), t_if - 1.1, 0.7)
buf[int((t_if-0.08)*SR):int(t_if*SR)] *= 0.1
td = T(3.4); drop = np.sin(2*np.pi*np.cumsum(95*np.exp(-td/0.8)+26)/SR)*np.minimum(td/0.03, 1)*np.exp(-td/1.8)
put(drop, t_if, 1.5); put(impact(3.0), t_if, 1.0); put(gust(2.4, 1.2), t_if + 0.1, 0.9); put(rumble(BAR, 0.8), t_if, 0.5)
put(whoosh(1.2, 4000, 300, 0.4), t_if + 0.5, 0.5)
# ---------- aftermath ----------
buf[int((t_fw2-0.3)*SR):int(t_fw2*SR)] = 0                                     # beat of silence before FW2
put(padchord([110, 164.8, 220], t_closed - t_fw2 + 2, 0.7, 0.8), t_fw2 + 0.1, 0.5)                    # low, warm, tired
put(whoosh(0.6, 3500, 400, 0.6), t_fw2 + 3.0, 0.5); put(impact(1.2), t_closed - 0.2, 0.5)
put(bubbles(3.0, 24, 0.4), t_closed + 0.6, 0.4); put(gust(3.0, 0.5), t_closed + 0.2, 0.4)
put(padchord([146.8, 220, 293.7], t_sun - t_thank + 0.5, 0.8, 0.8), t_thank, 0.45)
# false calm: warm sunrise swell
put(padchord([261.6, 329.6, 392.0], t_brown - t_sun + 0.4, 1.0, 1.2), t_sun - 0.1, 0.7)
for dt, f in [(0.0, 523.25), (0.4, 659.25), (0.8, 783.99)]: put(padchord([f], 2.2, 0.3, 0.8), t_sun + 0.2 + dt, 0.45)
# ---------- HARD CUT before #79: dead silence, only drips, then the whisper ----------
buf[int(t_cut*SR):] = 0
d_hold = t_fw4 - t_brown
put(lp(noise(2.0), 60, 2)*np.hanning(int(2.0*SR))*8, t_brown + 0.6, 0.25)                           # sub murmur under the water
for k, dt in enumerate(np.arange(0.5, d_hold - 0.2, 0.9)): put(drip(520+60*(k % 3)), t_brown + dt, 0.5 + 0.08*k)
put(boom(1.5, 55, 28, 3, 0.8), t_brown + d_hold - 1.2, 0.35)                                       # heads rising
put(bubbles(0.8, 6, 0.3), t_fw4 - 0.8, 0.5)
put(drip(900), t_fw4 + 1.4, 0.5); put(bubbles(1.2, 5, 0.25), t_fw4 + 0.6, 0.5)
# ---------- out ----------
out = buf[:int(TOTAL*SR)]
out[-int(0.05*SR):] *= np.linspace(1, 0, int(0.05*SR))
pk = np.max(np.abs(out)); out = np.tanh(out/pk*1.4)/np.tanh(1.4)*0.9
x = np.clip(np.stack([out, out], 1), -1, 1)
with wave.open(f"{H}/music.wav", "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x*32767).astype("<i2").tobytes())
cues = dict(lockL=4.1, lockR=round(lockR, 2), T0=round(t_te0, 2), Tend=round(t_te_end, 2), VS=round(t_vs, 2), story=round(t_story, 2), silent=round(t_silent, 2), explode=round(t_exp, 2),
            fw1_slam=round(t_fw1, 2), land=round(t_land, 2), steel=round(t_steel, 2), first=round(t_first, 2), terrain=round(t_terr, 2), breath1=round(t_b1, 2), orbs=round(t_orbs, 2),
            breath2=round(t_b2, 2), coils=round(t_coil, 2), impact_frame_bass_drop=round(t_if, 2), fw2_slam=round(t_fw2, 2), sunrise=round(t_sun, 2), hard_cut=round(t_cut, 2), fw4_whisper=round(t_fw4, 2))
print("music.wav", round(len(out)/SR, 2)); print(json.dumps(cues)); json.dump(cues, open(f"{H}/cues.json", "w"), indent=1)
