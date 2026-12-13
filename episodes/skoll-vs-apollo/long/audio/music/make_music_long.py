#!/usr/bin/env python3
"""Sköll vs Apollo LONG 16:9 (510 s): 4 procedural music cues + draft. numpy + ffmpeg only.
Usage: python3 make_music_long.py [outdir]   (default: dir of this file)"""
import os, re, subprocess, sys, json
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else HERE
SR = 48000
TOTAL = 510.0
TARGET_LUFS = -20.0
TP_LIMIT = 0.80   # linear (~ -1.9 dBFS) so true-peak stays <= -1.5 dBTP
rng = np.random.default_rng(2026)
f32 = np.float32

# ---------------------------------------------------------------- timeline (PLAN §2)
T = dict(hook_end=25, intro_end=65, c1_end=115, c2_end=155, c3_end=235,
         eclipse=278.5, despair=292.0, c5=320.0, sil0=320.8, sil1=325.5, lyre_in=325.5,
         rebuild=343.5, preclash=389.0, clash=390.0, drop=418.5, c6_end=445.0,
         dawn_end=485.0, fake_end=490.0, drone_in=497.0, end=510.0)
# Mốc khớp shot-ledger-long.csv: nhật thực shot 69 (278.5), impact frame shot 102 (418.5), lặng C5 320-325.5, tắt phụt 490, thì thầm 497
PRE, TAIL = 2.0, 4.0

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

# ================================================================ CUE 1
def cue1():
    c = Cue('cue1-ambient-lyre', 0.0, T['c2_end'], pre=0.0)
    D = 38  # D2
    P, B, Dr = c.st['pad'], c.st['bass'], c.st['drums']
    # continuous drone 0..155 (swells by section)
    t0 = 0.0
    d = tt(c.t1)
    drone = (0.5 * np.sin(2 * np.pi * mf(D) * d + 0.6 * np.sin(2 * np.pi * 0.11 * d))
             + 0.25 * np.sin(2 * np.pi * mf(D + 7) * d) + 0.12 * np.sin(2 * np.pi * mf(D + 12) * d + 0.3))
    lvl = np.interp(d, [0, 25, 40, 65, 115, 155, 159], [0.55, 0.7, 0.5, 0.45, 0.6, 0.55, 0.0])
    B.add(0, drone * lvl * 0.35, 0)
    # hook bed 0-25: bass drop, reverse sweep, teaser hits, riser
    Dr.add(3.0, hit(0.95, 2.4, 130, 24))   # bass drop ở shot 2 (3.0 s)
    P.add(1.8, riser(1.2, 0.22, 900, 140)[::-1].copy(), 0)
    for tm, g in [(8.0, .35), (13.5, .4), (17.0, .45), (19.5, .55), (21.5, .65), (23.0, .75)]:
        Dr.add(tm, tom(70, g, 1.1), 0)
    P.add(20.0, riser(5.0, 0.28, 180, 2200), 0)
    Dr.add(24.9, hit(0.5, 1.6, 100, 30))
    # intro + C1 + C2: lyre arps on slow 66 BPM grid starting at 25
    beat = 60 / 66.0; e = beat / 2
    chords = [(D + 12, [0, 7, 12, 15, 19]), (D + 10, [0, 7, 12, 14, 19]),  # Dm, Bb
              (D + 5, [0, 7, 12, 15, 19]), (D + 7, [0, 7, 12, 16, 19])]    # Gm, A
    # note: chord = (root_midi, intervals over root) ; Dm ,Bb(maj) ,Gm, A
    chords = [(50, [0, 7, 12, 15, 19, 24]), (46, [0, 7, 12, 16, 19, 24]), (43, [0, 7, 12, 15, 19, 24]), (45, [0, 7, 12, 16, 19, 24])]
    bar = 4 * beat; nb = int((T['c2_end'] - 25) / bar) + 1
    for b in range(nb):
        tb = 25 + b * bar
        if tb >= T['c2_end']: break
        r, iv = chords[(b // 2) % 4]
        phase = 0 if tb < T['intro_end'] else (1 if tb < T['c1_end'] else 2)
        dens = [0.45, 0.6, 0.9][phase]
        P.add(tb, padn(mf(r - 12), bar + 2.0, 0.12 if phase < 2 else 0.15), 0)
        P.add(tb, padn(mf(r - 5), bar + 2.0, 0.07), 0.3)
        if phase == 2:
            P.add(tb, choir(mf(r), bar + 1.5, 0.05, 1.5, 1.5), -0.2)
        B.add(tb, sub(mf(r - 24), bar * 0.95, 0.22, 0.3, 0.6), 0)
        for k in range(8):
            if rng.random() > dens: continue
            if phase == 0 and k % 2: continue
            m = r + iv[(k * 2 + (b % 3)) % len(iv)] if phase == 2 else r + iv[[0, 2, 3, 1, 4, 2, 3, 5][k] % len(iv)]
            pan = -0.5 + (k % 5) * 0.25
            P.add(tb + k * e, lyre(mf(m + (12 if phase == 2 and k % 4 == 3 else 0)), 3.2, 0.22), pan)
        if phase == 2 and b % 2 == 1:
            P.add(tb + bar - e, lyre(mf(r + 24), 4, 0.16), 0.4)  # melody ping
    # fear seeds: C1 ~100 (bite of sun), C2 ~135 (distant growl)
    P.add(97.5, swell(3.0, 0.5, 40, 220, 2.5), 0); Dr.add(100.5, hit(0.45, 1.6, 70, 28))
    P.add(133.0, swell(3.2, 0.55, 50, 260, 2.0) * (1 + 0.5 * np.sin(2 * np.pi * 9 * tt(3.2))), 0)
    # last C2 bar tension riser into cue2
    P.add(146.0, riser(9.0, 0.16, 300, 1800), 0)
    return c

# ================================================================ CUE 2
def cue2():
    a, b = T['c2_end'], T['c3_end']
    c = Cue('cue2-ostinato-90', a, b)
    P, B, Dr = c.st['pad'], c.st['bass'], c.st['drums']
    beat = 60 / 90.0; e = beat / 2; bar = 4 * beat
    nbars = int(round((b - a) / bar))   # 30
    prog = [(38, 'm'), (38, 'm'), (34, 'M'), (36, 'M')]  # D2 Dm, Dm, Bb, C
    osti = [0, 0, 7, 0, 10, 0, 7, 0]
    for bi in range(nbars):
        tb = a + bi * bar
        r, kind = prog[bi % 4]
        triad = [r + x for x in ([0, 3, 7] if kind == 'm' else [0, 4, 7])]
        lvl = 0 if bi < 4 else 1 if bi < 8 else 2 if bi < 16 else 3
        # bass pulse + low strings ostinato
        for k in range(8):
            B.add(tb + k * e, sub(mf(r + (0 if k % 2 == 0 or bi < 8 else 0)), e * 0.85, 0.28 if k % 4 else 0.34, 0.01, 0.12), 0)
            m = r + 12 + osti[k] if kind == 'm' else r + 12 + [0, 0, 7, 0, 7, 0, 4, 0][k]
            P.add(tb + k * e, padn(mf(m + 12), e * 0.9, 0.11, 0.015, 0.06) , -0.3 + 0.1 * (k % 4))
        if lvl >= 1:
            Dr.add(tb, tom(60, 0.45, 1.0), 0); Dr.add(tb + 2 * beat, tom(60, 0.35, 1.0), 0)
            P.add(tb, padn(mf(triad[0] + 24), bar + 1, 0.09), 0)
            for x in triad[1:]: P.add(tb, padn(mf(x + 24), bar + 1, 0.06), 0.3)
        if lvl >= 2:
            # brass stabs on 1 and "and of 3", held fifth
            for off, dd in ((0, beat * 1.5), (2.5 * beat, beat)):
                for x in (triad[0] + 12, triad[2] + 12, triad[0] + 24):
                    P.add(tb + off, brass(mf(x), dd, 0.07, 0.35, 0.95, 0.04, 0.2), 0.1)
            Dr.add(tb + beat, snare(0.22), 0.1); Dr.add(tb + 3 * beat, snare(0.26), -0.1)
            for k in range(8): Dr.add(tb + k * e, hat(0.07 if k % 2 == 0 else 0.11), 0.4)
        if lvl >= 3:
            for k in range(0, 4):  # melody line over brass
                mel = [triad[2] + 24, triad[1] + 24, triad[0] + 24 + 5 * (k % 2), triad[2] + 24][k]
                P.add(tb + k * beat, brass(mf(mel), beat * 0.95, 0.075, 0.4, 0.95, 0.06, 0.15), 0.3)
            Dr.add(tb + 0.5 * beat, kick(0.5), 0)
    for bi in range(nbars):  # kick on every beat from bar 8
        if bi >= 8:
            for k in range(4): Dr.add(a + bi * bar + k * beat, kick(0.55 if k % 2 == 0 else 0.4), 0)
    # last 3 bars: snare 16th ratchet + riser; clean stop with hit at b
    rs = b - 3 * bar
    for k in range(int(3 * bar / (e / 2))):
        Dr.add(rs + k * e / 2, snare(0.08 + 0.2 * k / (3 * bar / (e / 2))), 0)
    P.add(b - 6 * bar * 0.5 - 4, riser(3 * bar + 4, 0.28, 220, 2800), 0)
    Dr.add(b, hit(0.9, 2.5, 120, 26)); P.add(b, brass(mf(50), 2.0, 0.2, 0.4, 0.9, 0.02, 1.2), 0)
    # fear seed ~205: red-eyes growl in the bar, ducked
    P.add(204.0, swell(2.6, 0.5, 35, 180, 2.0), 0)
    # clean in/out: mute everything between last hit and tail except natural ring
    return c

# ================================================================ CUE 3
def cue3():
    a, b = T['c3_end'], T['c6_end']
    c = Cue('cue3-drums-125', a, b)
    P, B, Dr = c.st['pad'], c.st['bass'], c.st['drums']
    beat = 60 / 125.0; e = beat / 2; bar = 4 * beat
    nbars = int((b - a) / bar) + 1
    rel = [(0, 'm'), (0, 'm'), (-4, 'M'), (-2, 'M')]  # i i VI VII
    def key_at(t): return 38 if t < T['eclipse'] else 39  # D -> Eb at total eclipse
    silent = [(T['sil0'], T['sil1']), (T['preclash'], T['clash'])]
    drop = T['drop']
    def issil(t): return any(s0 <= t < s1 for s0, s1 in silent)
    def inten(t):
        if t < 250: return 1
        if t < T['eclipse'] - 1: return 2
        if t < T['c5']: return 3
        if t < T['sil1']: return 0
        if t < T['rebuild']: return 0.5      # lyre pivot, no drums
        if t < T['preclash']: return 2
        if t < drop: return 3.5
        if t < drop + 6: return 1.2          # half-time release
        return 0
    for bi in range(nbars):
        tb = a + bi * bar
        if tb >= b: break
        iv = inten(tb)
        if issil(tb) and tb < T['clash'] and tb >= T['sil0'] and tb < T['sil1']: continue
        off, kind = rel[bi % 4]; r = key_at(tb) + off
        triad = [r + x for x in ([0, 3, 7] if kind == 'm' else [0, 4, 7])]
        if iv >= 1:
            # bass 8ths, accents
            for k in range(8):
                B.add(tb + k * e, sub(mf(r), e * 0.9, 0.34 if k % 4 == 0 else 0.26, 0.008, 0.1), 0)
            Dr.add(tb, kick(0.65), 0); Dr.add(tb + 2 * beat, kick(0.55), 0)
            Dr.add(tb + beat, tom(75, 0.45), -0.3); Dr.add(tb + 3 * beat, tom(95, 0.4), 0.3)
            Dr.add(tb + 2.5 * beat, tom(60, 0.4), 0)
        if iv >= 2:
            Dr.add(tb + 1.5 * beat, kick(0.5), 0)
            Dr.add(tb + beat, snare(0.22), 0.1); Dr.add(tb + 3 * beat, snare(0.28), -0.1)
            for k in range(8): Dr.add(tb + k * e, hat(0.09 if k % 2 == 0 else 0.13), 0.4)
            for x in triad:
                P.add(tb, brass(mf(x + 24), beat * 1.6, 0.075, 0.35, 0.95, 0.03, 0.2), 0.15)
                P.add(tb + 2.5 * beat, brass(mf(x + 12), beat * 1.2, 0.06, 0.35, 0.95, 0.03, 0.2), 0.0)
        if iv >= 3:
            for x in triad: P.add(tb, choir(mf(x + 24), bar + 0.8, 0.075, 0.6, 1.0), -0.2)
            for k in range(16): Dr.add(tb + k * e / 2, hat(0.05), 0.5)
            for k in range(8): Dr.add(tb + k * e, kick(0.3), 0) if k % 2 else None
        if iv >= 3.5:
            for k in range(4): Dr.add(tb + k * beat, kick(0.8), 0)
            P.add(tb, brass(mf(r + 36), bar, 0.07, 0.4, 0.95, 0.05, 0.3), 0.3)
        if iv == 1.2:
            Dr.add(tb, kick(0.7)); Dr.add(tb + 2 * beat, snare(0.3))
            P.add(tb, padn(mf(r + 12), bar + 2, 0.12, 1.5, 2.0), 0)
        if iv == 1 and bi % 2 == 0:
            P.add(tb, padn(mf(r + 12), 2 * bar + 1, 0.1), 0)
        if iv == 0.5:   # lyre pivot (post-silence): sparse arps in key, warm
            pass
    # --- sections' set pieces ---
    Dr.add(a, hit(0.8, 2.0, 115, 28))                     # entry hit after mid-roll gap
    P.add(T['eclipse'] - 15.0, riser(14.0 + 0.0, 0.30, 160, 3000), 0)   # build to eclipse
    for k in range(32): Dr.add(266 + k * 0.42 / 1 if False else T['eclipse'] - 18 + k * 0.5, tom(70 + k, 0.2 + k * 0.01, 0.5), 0)
    # one-beat dropout right before the eclipse then massive hit + key change
    Dr.add(T['eclipse'], hit(1.0, 3.5, 110, 22)); B.add(T['eclipse'], sub(mf(27), 4.0, 0.5, 0.01, 1.5), 0)
    P.add(T['eclipse'], choir(mf(51), 6.0, 0.2, 0.3, 2.5), 0); P.add(T['eclipse'], choir(mf(58), 6.0, 0.14, 0.3, 2.5), 0.3)
    # despair peak ~300: snare roll then big hit
    n_roll = 40
    for k in range(n_roll): Dr.add(T['despair'] - 4 + k * 0.1, snare(0.06 + 0.22 * k / n_roll), 0)
    Dr.add(T['despair'], hit(1.0, 3.0, 120, 22)); P.add(T['despair'], choir(mf(63), 5.0, 0.22, 0.2, 2.0), 0.1)
    # C5 start: final crash then SILENCE 321-326 (everything cut; tail ring killed by gate below)
    Dr.add(T['c5'], hit(0.9, 1.0, 100, 26))
    # lyre breaks the spell (warm, Eb Lydian-ish) from 326
    rt = [(51, [0, 7, 11, 14, 19]), (47, [0, 7, 11, 14, 19]), (46, [0, 7, 12, 14, 19]), (49, [0, 7, 11, 14, 19])]
    l0 = T['lyre_in']; lb = 4 * 60 / 66.0
    k = 0
    while l0 + k * lb < T['preclash']:
        tb = l0 + k * lb; r, ivs = rt[(k // 1) % 4]
        if tb >= T['rebuild'] - 2: pass
        for j in range(8):
            tm = tb + j * lb / 8
            if tm >= T['preclash'] - 1: break
            if j % 2 and tm < l0 + 6: continue
            P.add(tm, lyre(mf(r + ivs[[0, 1, 2, 3, 4, 3, 2, 1][j]]), 3.0, 0.22 if tm < T['rebuild'] else 0.15), -0.4 + 0.2 * (j % 5))
        P.add(tb, padn(mf(r - 12), lb + 2.0, 0.1, 1.2, 1.5), 0); P.add(tb, padn(mf(r + 7 - 12), lb + 2.0, 0.06, 1.2, 1.5), 0.2)
        k += 1
    # rebuild: single taiko per bar building from 345 (rút Plague Arrow), riser 380-389
    for kk in range(int((T['preclash'] - T['rebuild']) / 1.92)):
        Dr.add(T['rebuild'] + kk * 1.92, tom(55, 0.35 + 0.015 * kk, 1.2), 0)
    P.add(T['preclash'] - 12.0, riser(11.5, 0.3, 200, 3200), 0)
    # beam-clash entrance + climax bass drop
    Dr.add(T['clash'], hit(0.9, 2.0, 130, 26)); P.add(T['clash'], choir(mf(63), 8, 0.2, 0.2, 2), 0)
    for kk in range(16): Dr.add(drop - 3 + kk * 0.2, snare(0.1 + 0.018 * kk), 0)   # speed-ramp ratchet
    # near-silence 1 beat before drop
    Dr.add(drop, hit(1.0, 4.5, 140, 20)); B.add(drop, sub(mf(26), 4.0, 0.7, 0.005, 1.8), 0)
    P.add(drop, choir(mf(51), 8.0, 0.22, 0.05, 3.0), 0)
    # release: unresolved sus chord (chưa trọn), sustained to 445
    for x in (39, 46, 51, 56): P.add(drop + 5, padn(mf(x), (b - drop - 5) + 3, 0.1, 3.0, 4.0), 0.2 * (x % 3 - 1))
    P.add(drop + 7, lyre(mf(75), 5.0, 0.2), 0.3); P.add(drop + 11, lyre(mf(70), 5.0, 0.16), -0.3)
    # --- apply hard gates (clean silence) ---
    gate = np.ones(c.st['pad'].n, f32)
    def zero(s0, s1, fo=0.08, fi=0.0):
        i0, i1 = int((s0 - c.t0) * SR), int((s1 - c.t0) * SR)
        gate[i0:i1] = 0
        k = int(fo * SR); gate[i0 - k:i0] = np.minimum(gate[i0 - k:i0], np.linspace(1, 0, k))
    zero(T['sil0'], T['sil1'])
    zero(T['preclash'], T['clash'])
    # pre-drop 0.5 s near-silence for contrast
    zero(drop - 0.35, drop)
    for s in c.st.values(): s.b *= gate
    return c

# ================================================================ CUE 4
def cue4():
    a, b = T['c6_end'], T['end']
    c = Cue('cue4-cliffhanger', a, b, tail=3.0)
    P, B, Dr = c.st['pad'], c.st['bass'], c.st['drums']
    cut = T['fake_end']; di = T['drone_in']
    # warm dawn D major, 60 BPM lyre
    beat = 1.0; bar = 4.0
    ch = [(50, 'M'), (55, 'M'), (47, 'm'), (52, 'sus')]
    k = 0
    while a + k * bar < cut - 0.01:
        tb = a + k * bar; r, kind = ch[k % 4]
        third = 4 if kind == 'M' else 3 if kind == 'm' else 5
        notes = [r, r + third, r + 7, r + 12]
        dur = min(bar + 2, cut - tb)
        warm = tb < T['dawn_end']
        P.add(tb, padn(mf(r - 12), dur, 0.14, 2.0, 2.0), 0)
        P.add(tb, padn(mf(r), dur, 0.08, 2.0, 2.0), 0.3)
        P.add(tb, choir(mf(r + 12 + third), dur, 0.05, 2.0, 2.0), -0.2)
        B.add(tb, sub(mf(r - 24), min(bar, cut - tb) * 0.95, 0.18 if warm else 0.1, 0.4, 0.6), 0)
        for j in range(8):
            tm = tb + j * 0.5
            if tm >= cut - 0.2: break
            m = notes[[0, 1, 2, 3, 2, 1, 2, 3][j]] + 12 if warm else notes[[0, 2, 3, 2, 0, 2, 3, 2][j]] + 12
            if not warm and j == 6: m = r + 13  # creeping b9 detune (fake peace cracks)
            P.add(tm, lyre(mf(m), 3.0, 0.2 if warm else 0.16), -0.4 + 0.15 * j)
        k += 1
    P.add(cut - 5.0, padn(mf(51), 6.0, 0.05, 4.0, 0.1), 0)   # Eb creeping under D (min2 clash)
    Dr.add(a + 0.2, hit(0.35, 2.0, 90, 30))
    # hard cut at `cut` (nhạc tắt phụt): gate music, then true silence with only -45 dB air
    gate = np.ones(c.st['pad'].n, f32)
    i0 = int((cut - c.t0) * SR); k = int(0.06 * SR)
    gate[i0 - k:i0] = np.linspace(1, 0, k); gate[i0:] = 0
    for s in c.st.values(): s.b *= gate
    # -45 dB air 491-496 (no bass, no pulse)
    air = fband(noise(di - cut + 1.0), 300, 2500) * 0.0045
    air *= np.clip(tt(di - cut + 1.0) / 0.5, 0, 1)
    P.add(cut + 0.0, air, 0)
    # horror drone 496..: D1 + Eb1 beating, breath noise, thin high shiver, slow swell to 510
    dl = b + c.tail - di; t = tt(dl)
    sw = np.minimum(t / 5.0, 1.0) ** 1.5
    d1 = np.sin(2 * np.pi * mf(26) * t) + 0.5 * np.sin(2 * np.pi * mf(27) * t * (1 + 0.0008 * np.sin(2 * np.pi * 0.2 * t))) \
         + 0.3 * np.sin(2 * np.pi * mf(38) * t + 1.2 * np.sin(2 * np.pi * 0.5 * t))
    B.add(di, d1 * sw * 0.22, 0)
    br = fband(noise(dl), 80, 500) * (0.55 + 0.45 * np.sin(2 * np.pi * t / 4.0)) * sw * 0.25
    P.add(di, br, 0)
    th = (np.sin(2 * np.pi * mf(91) * t) + np.sin(2 * np.pi * (mf(91) * 1.0165) * t)) * 0.025 * np.minimum(t / 8, 1) ** 2
    P.add(di + 2, th[:len(th) - int(2 * SR)], 0.4)
    P.add(di + 8.2, swell(4.0, 0.3, 45, 300, 3.0), 0)   # swell under the held jaw reveal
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
    info = []; draft = np.zeros((2, int((T['end'] + 3.0) * SR)), f32)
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
