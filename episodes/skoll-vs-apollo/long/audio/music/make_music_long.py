#!/usr/bin/env python3
"""Sköll vs Apollo LONG 16:9 v2 (408.2 s): 4 procedural music cues + draft. numpy + ffmpeg only.
Usage: python3 make_music_long.py [outdir]   (default: dir of this file)"""
import os, re, subprocess, sys, json
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else HERE
SR = 48000
TOTAL = 408.2
TARGET_LUFS = -20.0
TP_LIMIT = 0.80   # linear (~ -1.9 dBFS) so true-peak stays <= -1.5 dBTP
rng = np.random.default_rng(2026)
f32 = np.float32

# ---------------------------------------------------------------- timeline (ledger v2)
T = dict(hook_end=20.4, intro_end=47.0, c1_end=78.7, c2_end=104.9, c3_end=162.2,
         clash_hit=10.2, drop1=12.4, rewind=14.0,
         kid_land=55.2, kid_sil_end=56.7, eclipse=206.2, beam_hit=213.6, fade0=234.2, sil0=240.2, sil1=243.2,
         lyre_in=250.0, rebuild=274.0, charge=289.2, presil=305.4, clash=306.2, beam_clash=308.6,
         ramp=326.8, sdrop=328.8, drop=332.2, dawn=343.0, c6_end=356.2,
         fake_end=390.2, cut=393.2, drone_in=397.2, whisper=403.2, sting=405.6, end=408.2)
PRE, TAIL = 2.0, 4.0
TARGET_LUFS = -20.0
TP_LIMIT = 0.80
f32 = np.float32
def mf(m): return 440.0 * 2 ** ((m - 69) / 12.0)

# ---------------------------------------------------------------- tools
class Track:
    def __init__(s, t0, t1):
        s.t0, s.n = t0, int((t1 - t0) * SR)
        s.b = np.zeros((2, s.n), f32)
    def add(s, t, sig, pan=0.0, g=1.0):
        i = int(round((t - s.t0) * SR)); sig = sig.astype(f32)
        if i < 0: sig = sig[-i:]; i = 0
        L = min(len(sig), s.n - i)
        if L <= 0: return
        a = (pan + 1) * np.pi / 4
        s.b[0, i:i+L] += sig[:L] * np.cos(a) * g
        s.b[1, i:i+L] += sig[:L] * np.sin(a) * g
    def addst(s, t, st, g=1.0):
        i = int(round((t - s.t0) * SR))
        L = min(st.shape[1], s.n - i)
        if L > 0 and i >= 0: s.b[:, i:i+L] += st[:, :L] * g

def tt(d): return np.arange(int(d * SR), dtype=f32) / SR
def noise(d): return rng.standard_normal(int(d * SR)).astype(f32)

def fband(x, lo, hi, slope=40.0):
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR)
    m = np.ones_like(fr)
    if lo: m *= 1 / (1 + (lo / np.maximum(fr, 1e-3)) ** 4)
    if hi: m *= 1 / (1 + (fr / hi) ** 4)
    return np.fft.irfft(X * m, len(x)).astype(f32)

def adsr(n_s, a, r):
    t = tt(n_s); e = np.minimum(t / max(a, 1e-3), 1) * np.clip((n_s - t) / max(r, 1e-3), 0, 1)
    return e.astype(f32)

def reverb(b, tau=2.2, wet=0.3, hp=200, seed=1):
    r = np.random.default_rng(seed); out = np.zeros_like(b)
    for c in range(2):
        L = int(tau * 3 * SR); ir = r.standard_normal(L).astype(f32) * np.exp(-tt(tau * 3) / (tau / 2.2))
        ir = fband(ir, hp, 6500); ir /= np.sqrt((ir ** 2).sum()) + 1e-9
        n = len(b[c]) + L; N2 = 1 << (n - 1).bit_length()
        y = np.fft.irfft(np.fft.rfft(b[c], N2) * np.fft.rfft(ir, N2), N2)[:len(b[c])]
        out[c] = y
    return (b * (1 - wet * 0.5) + out * wet).astype(f32)

# ---------------------------------------------------------------- instruments (mono)
def lyre(f, d=3.0, g=0.3):
    t = tt(d); s = np.zeros_like(t)
    for n, a in enumerate([1, .55, .33, .2, .12, .07], 1):
        s += a * np.sin(2 * np.pi * f * n * (1 + 0.0006 * n * n) * t) * np.exp(-t * (1.6 + 1.3 * n))
    s += 0.25 * fband(noise(0.02), 2000, 7000).repeat(1)[:0].sum() if False else 0
    click = np.zeros_like(t); k = int(0.012 * SR); click[:k] = fband(noise(0.012), 1500, 6000)[:k] * np.linspace(1, 0, k) * 0.5
    return (s * g + click * g * 0.4)

def brass(f, d, g=0.2, o0=0.45, o1=0.92, a=0.12, r=0.15):
    t = tt(d); s = np.zeros_like(t)
    op = o0 + (o1 - o0) * np.minimum(t / max(a * 2.5, 1e-3), 1)
    vib = 1 + 0.0035 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(t / 0.5, 1)
    for n in range(1, 13):
        s += (n ** -1.1) * (op ** (n - 1)) * np.sin(2 * np.pi * f * n * vib * t)
    return s * adsr(d, a, r) * g

def padn(f, d, g=0.1, a=1.5, r=1.8):
    t = tt(d); s = np.zeros_like(t)
    for dc in (-7, 0, 7):
        fr = f * 2 ** (dc / 1200.0); ph = rng.uniform(0, 6.28)
        for n in range(1, 9):
            s += (n ** -1.3) * np.sin(2 * np.pi * fr * n * t + ph * n)
    return s * adsr(d, min(a, d / 2.5), min(r, d / 2.5)) * g / 3

def choir(f, d, g=0.1, a=1.2, r=1.5):
    t = tt(d); s = np.zeros_like(t)
    for dc in (-9, 9):
        fr = f * 2 ** (dc / 1200.0) * (1 + 0.004 * np.sin(2 * np.pi * 5.0 * t + dc))
        for n in range(1, 30):
            fq = f * n
            if fq > 3200: break
            w = np.exp(-((fq - 700) / 260) ** 2) + 0.7 * np.exp(-((fq - 1150) / 300) ** 2) + 0.15 * np.exp(-((fq - 2600) / 400) ** 2) + 0.05 / n
            s += w * np.sin(2 * np.pi * fr * n * t)
    s += 0.05 * fband(noise(d), 800, 3000)
    return s * adsr(d, min(a, d / 2.5), min(r, d / 2.5)) * g / 4

def sub(f, d, g=0.3, a=0.01, r=0.1):
    t = tt(d)
    return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)) * adsr(d, a, r) * g

def kick(g=0.5, d=0.35):
    t = tt(d); return g * np.sin(2 * np.pi * (42 + 90 * np.exp(-t * 28)) * t) * np.exp(-t * 9) 
def tom(f=80, g=0.5, d=0.7):
    t = tt(d); return g * (np.sin(2 * np.pi * (f + 0.5 * f * np.exp(-t * 14)) * t) * np.exp(-t * 5.5)
                           + 0.18 * fband(noise(d), 200, 2500) * np.exp(-t * 30))
def snare(g=0.3, d=0.3):
    t = tt(d); return g * (fband(noise(d), 1200, 8000) * np.exp(-t * 16) + 0.35 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 20))
def hat(g=0.1, d=0.06): t = tt(d); return g * fband(noise(d), 6000, 0) * np.exp(-t * 70)
def hit(g=0.8, d=1.6, f0=120, f1=26):
    t = tt(d)
    return g * (np.sin(2 * np.pi * (f1 + (f0 - f1) * np.exp(-t * 8)) * t) * np.exp(-t * 2.6)
                + 0.35 * fband(noise(d), 40, 500) * np.exp(-t * 6) + 0.2 * fband(noise(d), 3000, 9000) * np.exp(-t * 25))
def riser(d, g=0.3, f0=200, f1=2400):
    t = tt(d); e = (t / d) ** 2.2
    fr = f0 * (f1 / f0) ** (t / d); ph = 2 * np.pi * np.cumsum(fr) / SR
    return g * e * (0.5 * np.sin(ph) + 0.5 * fband(noise(d), 600, 9000))
def swell(d, g=0.2, lo=60, hi=400, p=2.0):
    t = tt(d); return g * ((t / d) ** p) * np.clip((d - t) / 0.4, 0, 1) * fband(noise(d), lo, hi)

# ---------------------------------------------------------------- stems
class Cue:
    def __init__(s, name, a, b, pre=PRE, tail=TAIL):
        s.name, s.a, s.b_, s.pre, s.tail = name, a, b, pre, tail
        s.t0, s.t1 = a - pre, b + tail
        s.st = {k: Track(s.t0, s.t1) for k in ('drums', 'bass', 'pad')}
    def render(s):
        mix = sum(v.b for v in s.st.values())
        # fades baked in
        n = mix.shape[1]; fi = int(s.pre * SR) if s.pre else 0
        env = np.ones(n, f32)
        if fi: env[:fi] = np.linspace(0, 1, fi) ** 1.5
        ft = int(s.tail * SR); env[-ft:] *= np.linspace(1, 0, ft) ** 1.5
        return {k: (v.b * env) for k, v in s.st.items()}

def chord_notes(root, kind):
    return {'m': [0, 3, 7], 'M': [0, 4, 7], 'sus': [0, 5, 7]}[kind] and [root + x for x in {'m': [0, 3, 7], 'M': [0, 4, 7], 'sus': [0, 5, 7]}[kind]]


class Cue:
    def __init__(s, name, a, b, pre=PRE, tail=TAIL):
        s.name, s.a, s.b_, s.pre, s.tail = name, a, b, pre, tail
        s.t0, s.t1 = a - pre, b + tail
        s.st = {k: Track(s.t0, s.t1) for k in ('drums', 'bass', 'pad')}
    def render(s):
        n = s.st['pad'].n; fi = int(s.pre * SR) if s.pre else 0
        env = np.ones(n, f32)
        if fi: env[:fi] = np.linspace(0, 1, fi) ** 1.5
        ft = int(s.tail * SR); env[-ft:] *= np.linspace(1, 0, ft) ** 1.5
        return {k: (v.b * env) for k, v in s.st.items()}

def taiko(g=0.6, d=1.4, f=52):
    t = tt(d); return g * (np.sin(2 * np.pi * (f + 0.9 * f * np.exp(-t * 18)) * t) * np.exp(-t * 3.2)
                           + 0.25 * fband(noise(d), 150, 1800) * np.exp(-t * 22))
def stac(f, g=0.1, d=0.16):   # staccato string (saw-ish)
    t = tt(d); s = sum((n ** -1.0) * np.sin(2 * np.pi * f * n * (1 + 0.003 * np.sin(40 * t)) * t) for n in range(1, 9))
    return s * adsr(d, 0.006, 0.07) * g
def gate_zero(c, s0, s1, fo=0.06):
    for s in c.st.values():
        i0, i1 = int((s0 - c.t0) * SR), int((s1 - c.t0) * SR)
        k = int(fo * SR)
        if i0 - k >= 0: s.b[:, i0 - k:i0] *= np.linspace(1, 0, k)
        s.b[:, max(i0, 0):i1] = 0

# ================================================================ CUE 1  (75 BPM drone + taiko, 0..104.9)
def cue1():
    c = Cue('cue1-drone-lyre-75', 0.0, T['c2_end'], pre=0.0)
    D = 38; P, B, Dr = c.st['pad'], c.st['bass'], c.st['drums']
    beat = 60 / 75.0; e = beat / 2; bar = 4 * beat
    d = tt(c.t1)
    drone = (0.5 * np.sin(2 * np.pi * mf(D) * d + 0.6 * np.sin(2 * np.pi * 0.11 * d))
             + 0.25 * np.sin(2 * np.pi * mf(D + 7) * d) + 0.12 * np.sin(2 * np.pi * mf(D + 12) * d + 0.3))
    lvl = np.interp(d, [0, 10, 20, 47, 78, 105, 109], [0.7, 0.85, 0.75, 0.5, 0.6, 0.6, 0.0])
    B.add(0, drone * lvl * 0.35, 0)
    # --- hook 0..20.4: setup (0-10.2) taiko 75 BPM builds tension; hit at beam-clash 10.2
    for k in range(int(10.2 / beat)):
        tm = k * beat
        g = 0.28 + 0.5 * (tm / 10.2) ** 1.5
        Dr.add(tm, taiko(g, 1.3, 50), 0)
        if tm > 3.0: Dr.add(tm + e, taiko(g * 0.55, 0.9, 62), 0.2)
    P.add(0.0, swell(2.8, 0.3, 50, 300, 1.5), 0)                       # wind-up under wolf dash
    Dr.add(2.8, hit(0.7, 1.8, 120, 30))                               # bite crunch (shot 3)
    P.add(4.4, swell(5.8, 0.35, 60, 500, 2.2), 0)                      # dread under Delphi / the kid
    for tm in (8.2, 8.8, 9.4): Dr.add(tm, stac(mf(38), 0.2, 0.2) * 0, 0)
    P.add(8.2, riser(2.0, 0.26, 200, 1800), 0)                         # Apollo draws the bow
    Dr.add(T['clash_hit'], hit(1.0, 2.2, 135, 24)); P.add(T['clash_hit'], choir(mf(50), 2.4, 0.16, 0.05, 1.2), 0)
    Dr.add(T['drop1'], hit(1.0, 2.6, 140, 22)); B.add(T['drop1'], sub(mf(26), 2.2, 0.5, 0.004, 1.2), 0)   # bass drop (impact frame)
    P.add(14.0 + 0.0, riser(1.4, 0.2, 900, 140)[::-1].copy(), 0)       # rewind sweep
    for tm, g in [(15.4, .4), (17.0, .5), (18.4, .6), (19.0, .65), (19.6, .75)]:
        Dr.add(tm, tom(70, g, 1.1), 0)
    P.add(18.4, riser(2.0, 0.3, 180, 2400), 0)
    Dr.add(20.4, hit(0.55, 1.6, 100, 30))
    # --- intro + C1 + C2 lyre arps on a 75 BPM grid
    chords = [(50, [0, 7, 12, 15, 19, 24]), (46, [0, 7, 12, 16, 19, 24]), (43, [0, 7, 12, 15, 19, 24]), (45, [0, 7, 12, 16, 19, 24])]
    nb = int((T['c2_end'] - T['hook_end']) / bar) + 1
    for b in range(nb):
        tb = T['hook_end'] + b * bar
        if tb >= T['c2_end']: break
        r, iv = chords[(b // 2) % 4]
        phase = 0 if tb < T['intro_end'] else (1 if tb < T['c1_end'] else 2)
        dens = [0.5, 0.65, 0.9][phase]
        P.add(tb, padn(mf(r - 12), bar + 2.0, 0.12 if phase < 2 else 0.15), 0)
        P.add(tb, padn(mf(r - 5), bar + 2.0, 0.07), 0.3)
        if phase == 2: P.add(tb, choir(mf(r), bar + 1.5, 0.05, 1.5, 1.5), -0.2)
        B.add(tb, sub(mf(r - 24), bar * 0.95, 0.22, 0.3, 0.6), 0)
        # taiko heartbeat under everything (beats 1 and 3)
        Dr.add(tb, taiko(0.22 + 0.08 * phase, 1.2, 50), 0); Dr.add(tb + 2 * beat, taiko(0.16 + 0.08 * phase, 1.0, 55), 0.1)
        if phase == 2:
            Dr.add(tb + beat, taiko(0.14, 0.8, 60), -0.1); Dr.add(tb + 3 * beat, taiko(0.14, 0.8, 60), 0.1)
        for k in range(8):
            if rng.random() > dens: continue
            if phase == 0 and k % 2: continue
            m = r + iv[(k * 2 + (b % 3)) % len(iv)] if phase == 2 else r + iv[[0, 2, 3, 1, 4, 2, 3, 5][k] % len(iv)]
            P.add(tb + k * e, lyre(mf(m + (12 if phase == 2 and k % 4 == 3 else 0)), 3.2, 0.22), -0.5 + (k % 5) * 0.25)
        if phase == 2 and b % 2 == 1: P.add(tb + bar - e, lyre(mf(r + 24), 4, 0.16), 0.4)
    P.add(T['hook_end'] + 0.0, swell(1.2, 0.2, 60, 300, 1.0), 0)
    # fear seeds: shot 25 dread (52..55.2), landing 55.2 then 1.5 s music silence, C2 growl at shot 35, C1 seed
    P.add(52.0, swell(3.2, 0.5, 40, 220, 2.5), 0); Dr.add(T['kid_land'], hit(0.9, 1.4, 110, 26))
    P.add(81.3, swell(3.2, 0.55, 50, 260, 2.0) * (1 + 0.5 * np.sin(2 * np.pi * 9 * tt(3.2))), 0)
    P.add(95.5, riser(9.4, 0.18, 300, 1800), 0)                         # tension into cue2
    gate_zero(c, T['kid_land'] + 0.35, T['kid_sil_end'])
    return c

# ================================================================ CUE 2  (112 BPM ostinato, 104.9..162.2)
def cue2():
    a, b = T['c2_end'], T['c3_end']
    c = Cue('cue2-ostinato-112', a, b)
    P, B, Dr = c.st['pad'], c.st['bass'], c.st['drums']
    beat = 60 / 112.0; e = beat / 2; bar = 4 * beat
    nbars = int(round((b - a) / bar))
    prog = [(38, 'm'), (38, 'm'), (34, 'M'), (36, 'M')]
    osti = [0, 0, 7, 0, 10, 0, 7, 0]
    for bi in range(nbars):
        tb = a + bi * bar
        r, kind = prog[bi % 4]
        triad = [r + x for x in ([0, 3, 7] if kind == 'm' else [0, 4, 7])]
        lvl = 0 if bi < 2 else 1 if bi < 5 else 2 if bi < 11 else 3
        for k in range(8):
            B.add(tb + k * e, sub(mf(r), e * 0.85, 0.28 if k % 4 else 0.34, 0.01, 0.12), 0)
            m = r + 12 + osti[k] if kind == 'm' else r + 12 + [0, 0, 7, 0, 7, 0, 4, 0][k]
            P.add(tb + k * e, padn(mf(m + 12), e * 0.9, 0.11, 0.015, 0.06), -0.3 + 0.1 * (k % 4))
        if lvl >= 1:
            Dr.add(tb, tom(60, 0.45, 1.0), 0); Dr.add(tb + 2 * beat, tom(60, 0.35, 1.0), 0)
            Dr.add(tb, taiko(0.3, 1.2, 48), 0)
            P.add(tb, padn(mf(triad[0] + 24), bar + 1, 0.09), 0)
            for x in triad[1:]: P.add(tb, padn(mf(x + 24), bar + 1, 0.06), 0.3)
        if lvl >= 2:
            for off, dd in ((0, beat * 1.5), (2.5 * beat, beat)):
                for x in (triad[0] + 12, triad[2] + 12, triad[0] + 24):
                    P.add(tb + off, brass(mf(x), dd, 0.07, 0.35, 0.95, 0.04, 0.2), 0.1)
            Dr.add(tb + beat, snare(0.22), 0.1); Dr.add(tb + 3 * beat, snare(0.26), -0.1)
            for k in range(8): Dr.add(tb + k * e, hat(0.07 if k % 2 == 0 else 0.11), 0.4)
        if lvl >= 3:
            for k in range(4):
                mel = [triad[2] + 24, triad[1] + 24, triad[0] + 24 + 5 * (k % 2), triad[2] + 24][k]
                P.add(tb + k * beat, brass(mf(mel), beat * 0.95, 0.075, 0.4, 0.95, 0.06, 0.15), 0.3)
            Dr.add(tb + 0.5 * beat, kick(0.5), 0)
        if bi >= 4:
            for k in range(4): Dr.add(tb + k * beat, kick(0.55 if k % 2 == 0 else 0.4), 0)
    # arrows: shots 44-45 (108.9) accent, shot 50 dash (127.2): taiko roll
    for k in range(6): Dr.add(127.2 + k * 0.12, tom(80 + 6 * k, 0.25, 0.4), 0)
    P.add(152.6, swell(3.4, 0.5, 35, 180, 2.0), 0)                      # fear seed shot 58
    rs = b - 2 * bar                                                     # ratchet into mid-roll cut (shot 60)
    n = int(2 * bar / (e / 2))
    for k in range(n): Dr.add(rs + k * e / 2, snare(0.08 + 0.2 * k / n), 0)
    P.add(b - 5.0, riser(5.0, 0.28, 220, 2800), 0)
    Dr.add(b, hit(0.95, 2.5, 125, 26)); P.add(b, brass(mf(50), 2.0, 0.2, 0.4, 0.9, 0.02, 1.2), 0)
    gate_zero(c, b - 0.0, b + 0.0)
    return c

# ================================================================ CUE 3  (150 BPM, denser, 162.2..356.2)
def cue3():
    a, b = T['c3_end'], T['c6_end']
    c = Cue('cue3-drums-150', a, b)
    P, B, Dr = c.st['pad'], c.st['bass'], c.st['drums']
    beat = 60 / 150.0; e = beat / 2; bar = 4 * beat
    nbars = int((b - a) / bar) + 1
    rel = [(0, 'm'), (0, 'm'), (-4, 'M'), (-2, 'M')]
    def key_at(t): return 38 if t < T['eclipse'] else 39    # D -> Eb at total eclipse
    def inten(t):
        if t < 177.6: return 1
        if t < T['eclipse']: return 2
        if t < T['fade0']: return 3.5
        if t < T['lyre_in']: return 0
        if t < T['rebuild']: return 0.5
        if t < T['charge']: return 1.5
        if t < T['presil']: return 2.5
        if t < T['clash']: return 0
        if t < T['sdrop']: return 3.5
        if t < T['drop']: return 0
        if t < T['dawn']: return 1.2
        return 0
    for bi in range(nbars):
        tb = a + bi * bar
        if tb >= b: break
        iv = inten(tb)
        off, kind = rel[bi % 4]; r = key_at(tb) + off
        triad = [r + x for x in ([0, 3, 7] if kind == 'm' else [0, 4, 7])]
        if iv >= 1:
            for k in range(8): B.add(tb + k * e, sub(mf(r), e * 0.9, 0.34 if k % 4 == 0 else 0.26, 0.008, 0.1), 0)
            Dr.add(tb, kick(0.65), 0); Dr.add(tb + 2 * beat, kick(0.55), 0)
            Dr.add(tb + beat, tom(75, 0.45), -0.3); Dr.add(tb + 3 * beat, tom(95, 0.4), 0.3)
            Dr.add(tb + 2.5 * beat, tom(60, 0.4), 0)
            Dr.add(tb, taiko(0.5, 1.4, 48), 0)                                  # taiko layer
        if iv >= 2:
            Dr.add(tb + 1.5 * beat, kick(0.5), 0)
            Dr.add(tb + beat, snare(0.22), 0.1); Dr.add(tb + 3 * beat, snare(0.28), -0.1)
            for k in range(8): Dr.add(tb + k * e, hat(0.09 if k % 2 == 0 else 0.13), 0.4)
            Dr.add(tb + 0.75 * beat, taiko(0.35, 0.9, 58), 0.2); Dr.add(tb + 3.5 * beat, taiko(0.4, 0.9, 54), -0.2)
            for k in range(16):                                                   # staccato strings 16ths
                m = triad[[0, 2, 1, 2][k % 4]] + 24
                P.add(tb + k * e / 2, stac(mf(m), 0.07 if k % 4 else 0.1), -0.3 + 0.04 * (k % 8))
            for x in triad:
                P.add(tb, brass(mf(x + 24), beat * 1.6, 0.075, 0.35, 0.95, 0.03, 0.2), 0.15)
                P.add(tb + 2.5 * beat, brass(mf(x + 12), beat * 1.2, 0.06, 0.35, 0.95, 0.03, 0.2), 0.0)
        if iv >= 3:
            for x in triad: P.add(tb, choir(mf(x + 24), bar + 0.8, 0.075, 0.6, 1.0), -0.2)
            for k in range(16): Dr.add(tb + k * e / 2, hat(0.05), 0.5)
            for k in range(8):
                if k % 2: Dr.add(tb + k * e, kick(0.3), 0)
            for x in triad: P.add(tb + 3 * beat, brass(mf(x + 24), beat * 0.45, 0.1, 0.4, 0.95, 0.01, 0.1), 0.2)   # brass stab pickup
        if iv >= 3.5:
            for k in range(4): Dr.add(tb + k * beat, kick(0.8), 0)
            Dr.add(tb + 2 * beat, taiko(0.55, 1.0, 44), 0)
            P.add(tb, brass(mf(r + 36), bar, 0.07, 0.4, 0.95, 0.05, 0.3), 0.3)
            for x in triad: P.add(tb + 0.0, brass(mf(x + 12), beat * 0.5, 0.12, 0.45, 0.97, 0.008, 0.12), 0.0)       # stab on 1
        if iv == 1.5:
            Dr.add(tb, taiko(0.55, 1.4, 46), 0); Dr.add(tb + 2 * beat, taiko(0.4, 1.2, 52), 0)
            P.add(tb, padn(mf(r + 12), bar + 2, 0.1, 1.5, 2.0), 0)
        if iv == 2.5:
            for k in range(8): Dr.add(tb + k * e, taiko(0.25 + 0.04 * k, 0.5, 55 + 2 * k), 0)
            for x in triad: P.add(tb, brass(mf(x + 12), beat * 1.5, 0.08, 0.35, 0.95, 0.04, 0.2), 0.1)
            Dr.add(tb, kick(0.7), 0); Dr.add(tb + 2 * beat, kick(0.6), 0)
        if iv == 1.2:
            Dr.add(tb, kick(0.7)); Dr.add(tb + 2 * beat, snare(0.3)); Dr.add(tb, taiko(0.5, 1.4, 44), 0)
            P.add(tb, padn(mf(r + 12), bar + 2, 0.12, 1.5, 2.0), 0)
    # ---- set pieces ----
    Dr.add(a, hit(0.9, 2.0, 120, 26))
    Dr.add(T['eclipse'] - 15.0 if False else 191.8, taiko(0.5, 1.2, 50), 0)
    P.add(191.8, riser(14.4, 0.30, 160, 3000), 0)                               # build to total eclipse (shot 70 -> 74)
    for k in range(36): Dr.add(191.8 + k * 0.4, tom(70 + k, 0.2 + k * 0.012, 0.5), 0)
    for k in range(10): Dr.add(204.2 - 0.0 + k * 0.2, snare(0.06 + 0.02 * k), 0) if False else None
    Dr.add(T['eclipse'] - 0.0, hit(1.0, 3.5, 110, 22)); B.add(T['eclipse'], sub(mf(27), 4.0, 0.5, 0.01, 1.5), 0)
    P.add(T['eclipse'], choir(mf(51), 6.0, 0.2, 0.3, 2.5), 0); P.add(T['eclipse'], choir(mf(58), 6.0, 0.14, 0.3, 2.5), 0.3)
    P.add(T['eclipse'], brass(mf(39 + 12), 3.0, 0.2, 0.4, 0.97, 0.02, 0.8), 0)        # key change Eb: brass fanfare
    Dr.add(T['beam_hit'], hit(1.0, 3.0, 120, 22)); P.add(T['beam_hit'], choir(mf(63), 5.0, 0.2, 0.2, 2.0), 0.1)   # eclipse beam hits Apollo
    # fade-out of the whole bed 234.2 -> 240.2, then true silence 240.2-243.2 (+ keep music out until lyre_in)
    for s in c.st.values():
        i0, i1 = int((T['fade0'] - c.t0) * SR), int((T['sil0'] - c.t0) * SR)
        s.b[:, i0:i1] *= np.linspace(1, 0, i1 - i0) ** 1.5
    # lyre pivot 250 -> (Eb) warm, sparse, no drums
    rt = [(51, [0, 7, 11, 14, 19]), (47, [0, 7, 11, 14, 19]), (46, [0, 7, 12, 14, 19]), (49, [0, 7, 11, 14, 19])]
    l0 = T['lyre_in']; lb = 4 * 60 / 66.0; k = 0
    while l0 + k * lb < T['presil']:
        tb = l0 + k * lb; r, ivs = rt[k % 4]
        for j in range(8):
            tm = tb + j * lb / 8
            if tm >= T['presil']: break
            if j % 2 and tm < l0 + 8: continue
            P.add(tm, lyre(mf(r + ivs[[0, 1, 2, 3, 4, 3, 2, 1][j]]), 3.0, 0.22 if tm < T['rebuild'] else 0.15), -0.4 + 0.2 * (j % 5))
        P.add(tb, padn(mf(r - 12), lb + 2.0, 0.1, 1.2, 1.5), 0); P.add(tb, padn(mf(r + 7 - 12), lb + 2.0, 0.06, 1.2, 1.5), 0.2)
        k += 1
    P.add(T['charge'], riser(T['presil'] - T['charge'], 0.32, 200, 3200), 0)
    for kk in range(int((T['presil'] - T['charge']) / 0.8)): Dr.add(T['charge'] + kk * 0.8, taiko(0.3 + 0.02 * kk, 1.0, 46), 0)
    # clash entrance + beam impact
    Dr.add(T['clash'], hit(1.0, 2.2, 135, 24)); P.add(T['clash'], choir(mf(63), 8, 0.22, 0.2, 2), 0)
    Dr.add(T['beam_clash'], hit(0.8, 1.8, 120, 26)); P.add(T['beam_clash'], brass(mf(51 + 12), 2.0, 0.15, 0.4, 0.97, 0.02, 0.8), 0)
    # speed ramp ratchet 326.8 -> 328.8, then "sound drop": drums stop, only a high shiver pad until the drop
    for kk in range(int(2.0 / 0.1)): Dr.add(T['ramp'] + kk * 0.1, snare(0.1 + 0.014 * kk), 0)
    gate_zero(c, T['sdrop'], T['drop'] - 0.3)
    P.add(T['sdrop'], padn(mf(87), 3.0, 0.07, 0.6, 0.4), 0.2)
    Dr.add(T['drop'], hit(1.0, 4.5, 140, 20)); B.add(T['drop'], sub(mf(26), 4.0, 0.7, 0.005, 1.8), 0)    # BASS DROP (impact frame, shot 106)
    P.add(T['drop'], choir(mf(51), 8.0, 0.22, 0.05, 3.0), 0)
    for x in (39, 46, 51, 56): P.add(T['drop'] + 5, padn(mf(x), (b - T['drop'] - 5) + 3, 0.1, 3.0, 4.0), 0.2 * (x % 3 - 1))
    P.add(T['drop'] + 6.4, lyre(mf(75), 5.0, 0.2), 0.3); P.add(T['drop'] + 10.0, lyre(mf(70), 5.0, 0.16), -0.3)
    # hard gates (true silence)
    gate_zero(c, T['sil0'], T['lyre_in'] - 0.0) if False else gate_zero(c, T['sil0'], T['sil1'] + 0.0)
    gate_zero(c, T['presil'], T['clash'])
    gate_zero(c, T['drop'] - 0.35, T['drop'])
    return c

# ================================================================ CUE 4  (kết lửng 356.2..408.2)
def cue4():
    a, b = T['c6_end'], T['end']
    c = Cue('cue4-cliffhanger', a, b, tail=2.0)
    P, B, Dr = c.st['pad'], c.st['bass'], c.st['drums']
    cut = T['cut']; di = T['drone_in']
    beat = 1.0; bar = 4.0
    ch = [(50, 'M'), (55, 'M'), (47, 'm'), (52, 'sus')]
    k = 0
    while a + k * bar < cut - 0.01:
        tb = a + k * bar; r, kind = ch[k % 4]
        third = 4 if kind == 'M' else 3 if kind == 'm' else 5
        notes = [r, r + third, r + 7, r + 12]
        dur = min(bar + 2, cut - tb)
        warm = tb < T['fake_end'] - 6
        P.add(tb, padn(mf(r - 12), dur, 0.14, 2.0, 2.0), 0); P.add(tb, padn(mf(r), dur, 0.08, 2.0, 2.0), 0.3)
        P.add(tb, choir(mf(r + 12 + third), dur, 0.05, 2.0, 2.0), -0.2)
        B.add(tb, sub(mf(r - 24), min(bar, cut - tb) * 0.95, 0.18 if warm else 0.1, 0.4, 0.6), 0)
        for j in range(8):
            tm = tb + j * 0.5
            if tm >= cut - 0.2: break
            m = notes[[0, 1, 2, 3, 2, 1, 2, 3][j]] + 12 if warm else notes[[0, 2, 3, 2, 0, 2, 3, 2][j]] + 12
            if not warm and j == 6: m = r + 13
            P.add(tm, lyre(mf(m), 3.0, 0.2 if warm else 0.16), -0.4 + 0.15 * j)
        k += 1
    P.add(cut - 5.0, padn(mf(51), 5.0, 0.05, 4.0, 0.1), 0)
    Dr.add(a + 0.2, hit(0.35, 2.0, 90, 30))
    gate = np.ones(c.st['pad'].n, f32)
    i0 = int((cut - c.t0) * SR); kk = int(0.06 * SR)
    gate[i0 - kk:i0] = np.linspace(1, 0, kk); gate[i0:] = 0
    for s in c.st.values(): s.b *= gate
    air = fband(noise(di - cut + 0.5), 300, 2500) * 0.0045 * np.clip(tt(di - cut + 0.5) / 0.5, 0, 1)
    P.add(cut, air, 0)
    # horror drone from 397.2: D1 + Eb1 beating, breath, shiver; swells under HOLD; ducks to a bed for the whisper; low sting cut at 405.6
    dl = T['sting'] - di; t = tt(dl)
    sw = np.minimum(t / 4.5, 1.0) ** 1.5
    d1 = np.sin(2 * np.pi * mf(26) * t) + 0.5 * np.sin(2 * np.pi * mf(27) * t * (1 + 0.0008 * np.sin(2 * np.pi * 0.2 * t))) \
         + 0.3 * np.sin(2 * np.pi * mf(38) * t + 1.2 * np.sin(2 * np.pi * 0.5 * t))
    B.add(di, d1 * sw * 0.22, 0)
    P.add(di, fband(noise(dl), 80, 500) * (0.55 + 0.45 * np.sin(2 * np.pi * t / 4.0)) * sw * 0.2, 0)
    P.add(di + 1.0, (np.sin(2 * np.pi * mf(91) * t) + np.sin(2 * np.pi * (mf(91) * 1.0165) * t))[:len(t) - int(SR)] * 0.025 * np.minimum(t[:len(t) - int(SR)] / 5, 1) ** 2, 0.4)
    P.add(di + 0.5, swell(5.5, 0.3, 45, 300, 3.0), 0)
    Dr.add(T['sting'], hit(0.9, 2.4, 70, 30)); B.add(T['sting'], sub(mf(26), 2.0, 0.4, 0.004, 0.8), 0)     # low sting cut (CTA)
    # music bed ends 408.2 (with 1 s fade baked into cue render)
    return c

# ---------------------------------------------------------------- output / loudness
def run(cmd, **k): return subprocess.run(cmd, check=True, capture_output=True, text=True, **k)

def write_wav(path, st, gain=1.0, limit=True):
    x = (st * gain).astype(f32)
    tmp = path + '.f32'
    x.T.copy().tofile(tmp)
    flt = f"alimiter=limit={TP_LIMIT}:attack=3:release=60:level=disabled" if limit else "anull"
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', tmp,
         '-af', flt, '-c:a', 'pcm_s24le', path])
    os.remove(tmp)

def measure(path):
    r = subprocess.run(['ffmpeg', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    S = r[r.rfind('Summary:'):]
    g = lambda p: float(re.search(p + r'\s+(-?[\d.]+|-inf)', S).group(1))
    return g(r'I:'), g(r'LRA:'), g(r'Peak:')

def lufs_arr(st):
    tmp = os.path.join(OUT, '_m.f32'); st.T.copy().astype(f32).tofile(tmp)
    r = subprocess.run(['ffmpeg', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', tmp,
                        '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    os.remove(tmp); S = r[r.rfind('Summary:'):]
    return float(re.search(r'I:\s+(-?[\d.]+)', S).group(1))

def main():
    os.makedirs(OUT, exist_ok=True)
    cues = [cue1(), cue2(), cue3(), cue4()]
    info = []; draft = np.zeros((2, int((T['end'] + 1.0) * SR)), f32)
    for c in cues:
        stems = c.render(); mix = sum(stems.values())
        g = 10 ** ((TARGET_LUFS - lufs_arr(mix)) / 20.0)
        write_wav(f"{OUT}/{c.name}.wav", mix, g)
        for k, v in stems.items(): write_wav(f"{OUT}/{c.name}.stem-{k}.wav", v, g, limit=False)
        i0 = int(round(c.t0 * SR)); i0c = max(i0, 0)
        seg = (mix * g)[:, i0c - i0:]
        L = min(seg.shape[1], draft.shape[1] - i0c); draft[:, i0c:i0c + L] += seg[:, :L]
        I, LRA, P = measure(f"{OUT}/{c.name}.wav")
        info.append((c, I, LRA, P, mix.shape[1] / SR))
        print(f"{c.name}: {mix.shape[1]/SR:.1f}s  LUFS {I}  LRA {LRA}  TP {P}")
    g = 10 ** ((TARGET_LUFS - lufs_arr(draft)) / 20.0)
    write_wav(f"{OUT}/music-full-draft.wav", draft, g)
    I, LRA, P = measure(f"{OUT}/music-full-draft.wav")
    print(f"draft: {draft.shape[1]/SR:.1f}s LUFS {I} LRA {LRA} TP {P}")
    json.dump({'T': T, 'cues': [dict(name=c.name, start=c.t0, end=c.t1, lufs=I_, lra=L_, tp=P_) for c, I_, L_, P_, _ in info],
               'draft': dict(lufs=I, lra=LRA, tp=P)}, open(f"{OUT}/measure.json", 'w'), indent=1)

if __name__ == '__main__':
    main()
