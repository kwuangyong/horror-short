"""SFX synth thuần numpy (không file ngoài). Mọi hàm trả mono float, peak ~1 (trừ ambience)."""
import numpy as np
SR = 48000
rng = np.random.default_rng(7)

def N(d): return int(d * SR)
def t_(d): return np.arange(N(d)) / SR
def noise(d): return rng.standard_normal(N(d))
def _f(n): return np.fft.rfftfreq(n, 1 / SR)
def lp(x, fc, o=4):
    X = np.fft.rfft(x); f = _f(len(x)); X *= 1 / np.sqrt(1 + (f / fc) ** (2 * o)); return np.fft.irfft(X, len(x))
def hp(x, fc, o=4):
    X = np.fft.rfft(x); f = _f(len(x)) + 1e-9; X *= 1 / np.sqrt(1 + (fc / f) ** (2 * o)); return np.fft.irfft(X, len(x))
def bp(x, lo, hi): return hp(lp(x, hi, 3), lo, 3)
def nrm(x, pk=1.0): m = np.max(np.abs(x)) + 1e-12; return x / m * pk
def env_ad(d, a=0.005, dec=None, p=3):
    n = N(d); t = np.arange(n) / SR
    dec = dec or d
    e = np.exp(-t / (dec / p)); k = max(1, int(a * SR)); e[:k] *= np.linspace(0, 1, k); return e
def fade(x, i=0.005, o=0.02):
    x = x.copy(); a = min(len(x), int(i * SR)); b = min(len(x), int(o * SR))
    if a: x[:a] *= np.linspace(0, 1, a)
    if b: x[-b:] *= np.linspace(1, 0, b)
    return x
def osc(freq, kind='sin'):
    ph = np.cumsum(2 * np.pi * freq / SR)
    if kind == 'sin': return np.sin(ph)
    if kind == 'saw': return 2 * ((ph / (2 * np.pi)) % 1) - 1
    if kind == 'sq': return np.sign(np.sin(ph))
def lin(d, a, b): return np.linspace(a, b, N(d))
def expo(d, a, b): return a * (b / a) ** np.linspace(0, 1, N(d))
def reverb(x, tail=1.5, wet=0.3, lo=6000):
    n = N(tail); ir = noise(tail) * np.exp(-np.arange(n) / SR / (tail / 5)); ir = lp(ir, lo, 2)
    L = len(x) + n; y = np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(ir, L), L); y = y / (np.max(np.abs(y)) + 1e-9) * np.max(np.abs(x))
    z = np.zeros(L); z[:len(x)] = x * (1 - wet); return z + y * wet
def sweep_noise(d, f0, f1, nb=8, width=0.35, q=0.5):
    """noise băng qua dải tần f0->f1 theo thời gian (whoosh)."""
    n = N(d); t = np.linspace(0, 1, n); out = np.zeros(n)
    cs = np.geomspace(f0, f1, nb); x = noise(d)
    for i, c in enumerate(cs):
        pos = i / (nb - 1)
        e = np.exp(-((t - pos) ** 2) / (2 * width ** 2 * 0.25))
        out += bp(x, c / (1 + q), c * (1 + q)) * e
    return out
def soft(x, g=3): return np.tanh(x * g) / np.tanh(g)
def clicks(d, rate, lo=1500, hi=9000, decay=0.01):
    n = N(d); y = np.zeros(n); k = int(rate * d)
    for p in rng.integers(0, max(1, n - 2000), k):
        L = int(decay * SR * rng.uniform(.4, 1.2)); y[p:p + L] += rng.uniform(.2, 1) * rng.standard_normal(L) * np.exp(-np.arange(L) / (L / 4)) * rng.choice([-1, 1])
    return bp(y, lo, hi)

# ---------- SFX ----------
def whoosh(d=1.0, up=True, f0=300, f1=5000):
    x = sweep_noise(d, f0, f1) if up else sweep_noise(d, f1, f0)
    e = np.sin(np.pi * np.linspace(0, 1, N(d))) ** 1.5; return nrm(fade(x * e, 0.01, 0.03))
def thud(d=1.2, f=75, hard=1.0):
    t = t_(d); fr = f * (1 + 1.2 * np.exp(-t * 18)); b = np.sin(np.cumsum(2 * np.pi * fr / SR)) * np.exp(-t * 4.5)
    c = lp(noise(d), 600) * np.exp(-t * 14) * 0.7 * hard; k = hp(b + c, 55, 2)
    return nrm(soft(k, 2))
def debris(d=1.5, rate=18):
    c = clicks(d, rate, 800, 6000, 0.02) * np.exp(-t_(d) * 1.6)
    return nrm(c)
def stone_crack(d=1.2):
    t = t_(d); a = hp(noise(d), 1500) * np.exp(-t * 40) * 1.0
    b = lp(noise(d), 500) * np.exp(-t * 12) * 0.8; return nrm(a + b + 0.6 * debris(d, 25))
def impact_frame(d=1.2):  # chỉ > 300 Hz: không đụng bass drop trong nhạc
    t = t_(d); x = hp(noise(d), 2500) * np.exp(-t * 7)
    m = hp(soft(sum(np.sin(2 * np.pi * f * t + i) for i, f in enumerate([830, 1330, 2110, 3370])) , 1.2), 300) * np.exp(-t * 9)
    r = hp(sweep_noise(d, 800, 9000), 500) * np.exp(-t * 3)
    x = hp(x + 0.7 * m + 0.4 * r, 300); x[:int(.004 * SR)] *= 0; return nrm(x)
def beam_charge(d=2.5, kind='gold'):
    n = N(d); e = np.linspace(0, 1, n) ** 2
    if kind == 'gold':
        f = expo(d, 220, 1800); x = osc(f) + .5 * osc(2 * f) + .3 * osc(3 * f) + .5 * hp(noise(d), 4000) * e
        x = x * e
    else:
        f = expo(d, 38, 140); x = osc(f, 'saw') + .6 * osc(f * 1.01, 'saw')
        x = lp(soft(x, 3), 600) + .5 * lp(noise(d), 300) ; x = hp(x, 45, 2) * (0.2 + 0.8 * e)
    return nrm(fade(x, 0.02, 0.05))
def beam_sustain(d=3.0, kind='gold', mod=0.0):
    t = t_(d)
    if kind == 'gold':
        x = osc(np.full(N(d), 523.0)) + .6 * osc(np.full(N(d), 1046.0 * 1.003)) + .4 * osc(np.full(N(d), 1568.0)) + .25 * hp(noise(d), 3000)
        x *= 1 + .25 * np.sin(2 * np.pi * 9 * t)
    else:
        x = osc(np.full(N(d), 55.0), 'saw') + .7 * osc(np.full(N(d), 82.5), 'saw') + .4 * osc(np.full(N(d), 110.7), 'saw')
        x = lp(soft(x, 4), 900) + .6 * bp(noise(d), 200, 1500)
        x *= 1 + .35 * np.sin(2 * np.pi * 6 * t)
    if mod: x *= 1 - mod * (0.5 + 0.5 * np.sin(2 * np.pi * 3.1 * t))
    return nrm(fade(x, .05, .1))
def beam_clash(d=3.0):
    t = t_(d); g = beam_sustain(d, 'gold'); r = beam_sustain(d, 'red')
    beat = np.sin(2 * np.pi * 13 * t); rumble = lp(noise(d), 160) * (1 + beat)
    cr = clicks(d, 60, 2000, 12000, .008)
    x = 0.55 * g + 0.8 * r + 0.5 * nrm(rumble) + 0.7 * cr
    x *= 1 + .3 * np.sin(2 * np.pi * 21 * t); x *= np.minimum(1, t / 0.08 + .3)
    return nrm(fade(soft(x, 1.5), .005, .08))
def beam_crackle(d=2.0): return nrm(fade(clicks(d, 80, 1800, 11000, .007), .01, .1))
def arrow(d=0.9):  # twang + xé gió
    t = t_(d); tw = sum(np.sin(2 * np.pi * f * t * (1 - .02 * t)) / (i + 1) for i, f in enumerate([185, 370, 555])) * np.exp(-t * 9) * (1 + .3 * np.sin(2 * np.pi * 28 * t))
    tw = hp(tw, 120)
    w = np.zeros(N(d)); sw = sweep_noise(d * .8, 1500, 7000, 6) * np.sin(np.pi * np.linspace(0, 1, N(d * .8))); w[int(.05 * SR):int(.05 * SR) + len(sw)] = sw[:N(d) - int(.05 * SR)]
    return nrm(nrm(tw) * .8 + nrm(w) * .5)
def twang(d=0.9): return nrm(arrow(d) * 1)
def string_creak(d=3.0, tension=1.0):
    t = t_(d); f = expo(d, 90, 190 * tension); x = osc(f, 'saw'); x = bp(x, 200, 1800) * (0.6 + .4 * np.sin(2 * np.pi * 11 * t * np.linspace(.5, 1.5, len(t)))) 
    x += .4 * clicks(d, 18, 1000, 5000, .01)
    return nrm(fade(x * np.linspace(0.3, 1, N(d)), .1, .1))
def slash(d=0.6):
    t = t_(d); x = hp(noise(d), 1800) * np.exp(-t * 10) * (1 + 2 * np.exp(-t * 60))
    x += .5 * sweep_noise(d, 6000, 1500, 6) * np.exp(-t * 6)
    m = bp(soft(osc(expo(d, 3800, 1700), 'sin') + .5 * osc(expo(d, 5200, 2200)), 1.5), 1200, 7000) * np.exp(-t * 14)
    return nrm(x + .5 * m)
def claw(d=0.7): return slash(d)
def lyre(d=2.5, f=392.0, strum=False):
    t = t_(d); out = np.zeros(N(d))
    notes = [f, f * 1.25, f * 1.5, f * 2] if strum else [f]
    for i, fn in enumerate(notes):
        o = int(i * .04 * SR); tt = t[:N(d) - o]
        y = sum(a * np.sin(2 * np.pi * fn * r * tt) * np.exp(-tt * (2.2 + k * 1.2)) for k, (r, a) in enumerate([(1, 1), (2.003, .5), (3.01, .3), (4.2, .18), (5.4, .1)]))
        y[:int(.002 * SR)] *= 0.3; out[o:] += y
    return nrm(reverb(out, 1.6, .25, 9000)[:N(d)] )
def bell(d=3.0, f=880.0, ring=1.0):
    t = t_(d); y = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * (1.0 + k * .9) / ring) for k, (r, a) in enumerate([(1, 1), (2.76, .6), (5.4, .35), (8.9, .2)]))
    return nrm(reverb(y, 1.5, .3)[:N(d)])
def chime(d=2.0, f=1318.0): return bell(d, f, 0.8)
def choir_stab(d=2.5):
    t = t_(d); y = np.zeros(N(d))
    for f in [220, 277, 330, 440, 554]:
        for dt in (-1.5, 1.5):
            y += np.sin(2 * np.pi * (f + dt) * t + 2 * np.sin(2 * np.pi * 5.5 * t) * .02) * 1
    y = lp(y, 2500) * env_ad(d, .02, d * .7); y += .3 * bell(d, 880)
    return nrm(reverb(y, 2.0, .35)[:N(d)])
def spire_screech(d=3.0):
    t = t_(d); f = 380 + 520 * np.sin(2 * np.pi * .9 * t) * np.linspace(.4, 1, N(d)) + 180 * np.sin(2 * np.pi * 7 * t)
    x = bp(osc(f, 'saw') + .5 * osc(f * 1.5, 'saw'), 400, 4500)
    sc = bp(noise(d), 1200, 6000) * (.5 + .5 * np.sin(2 * np.pi * 14 * t))
    rb = thud(d, 60, .8)[:N(d)] * .4 * np.exp(-t * 1.2)
    s = (x * .5 + sc * .6) * env_ad(d, .03, d * 1.3, 2); k = stone_crack(d)[:N(d)] * .6
    return nrm(fade(s + .6 * k + rb, .02, .2))
def iron_shatter(d=2.0):
    t = t_(d); m = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * (6 + i * 2)) for i, f in enumerate([420, 960, 1470, 2300, 3100]))
    y = hp(noise(d), 2000) * np.exp(-t * 14) + .5 * m + .6 * stone_crack(d)[:N(d)] + .5 * clicks(d, 40, 2000, 9000, .015) * np.exp(-t * 2)
    return nrm(y)
def glass_break(d=2.0):
    t = t_(d); y = clicks(d, 160, 2500, 14000, .012) * np.exp(-t * 2.5) + hp(noise(d), 5000) * np.exp(-t * 12) * .6
    y += .4 * sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 5) for f in [1800, 2600, 3900])
    return nrm(y)
def orb_fall(d=1.6):
    t = t_(d); w = bp(osc(expo(d, 2600, 380)) + .4 * osc(expo(d, 5200, 760)), 300, 5000) * env_ad(d, .02, d, 1.6) * np.linspace(.3, 1, N(d))
    return nrm(fade(w, .01, .06))
def orb_burst(d=1.2):
    t = t_(d); return nrm(lp(noise(d), 1800) * np.exp(-t * 11) + .7 * hp(thud(d, 110), 80) + .4 * hp(noise(d), 3000) * np.exp(-t * 20))
def howl(d=3.5, f=240.0, dark=False):
    t = t_(d); n = N(d); u = np.linspace(0, 1, n)
    f0 = f * (0.8 + 0.5 * np.sin(np.pi * np.clip(u * 1.2, 0, 1)) ** 1.2 * 1.0 - 0.25 * u)
    f0 = f0 * (1 + 0.012 * np.sin(2 * np.pi * 5.3 * t))
    s = osc(f0, 'saw')
    s = 0.7 * bp(s, 300, 900) + .5 * bp(s, 800, 1500) * np.sin(np.pi * u) + .3 * lp(s, 250)
    s += .15 * bp(noise(d), 500, 3500)
    e = np.sin(np.pi * np.clip(u, 0, 1)) ** .6 * np.minimum(1, t / .3)
    y = s * e
    if dark: y = lp(y + .6 * osc(f0 * .5, 'saw') * e, 900)
    return nrm(reverb(fade(y, .1, .4), 2.2, .35)[:n])
def growl(d=2.5, f=48.0):
    t = t_(d); m = 1 + .8 * np.sin(2 * np.pi * (24 + 6 * np.sin(2 * np.pi * .5 * t)) * t)
    x = osc(np.full(N(d), f) * (1 + .03 * np.sin(2 * np.pi * 2 * t)), 'saw') * m
    x = lp(soft(x, 3), 500) + .5 * bp(noise(d) * m, 150, 900)
    x = hp(x, 45, 2) * env_ad(d, .15, d * 1.5, 2)
    return nrm(fade(x, .1, .3))
def roar(d=2.5): return nrm(lp(soft(growl(d, 62) + .5 * howl(d, 130, True), 2), 2500))
def breath(d=2.0):
    t = t_(d); u = np.linspace(0, 1, N(d)); cyc = np.clip(np.sin(2 * np.pi * u * (d / 1.8)), 0, 1) ** 1.4
    return nrm(fade(bp(noise(d), 300, 2500) * (.1 + cyc), .05, .1))
def sub_riser(d=3.0, down=False):
    x = sweep_noise(d, 400, 7000, 10, .45) * np.linspace(0, 1, N(d)) ** 1.8 + .6 * osc(expo(d, 100, 900)) * np.linspace(0, 1, N(d)) ** 2
    if down: x = x[::-1]
    return nrm(fade(x, .02, .02))
def suck(d=3.0):  # hút ánh sáng: riser ngược (cuối đột ngột)
    x = sweep_noise(d, 5500, 300, 10, .4) * np.linspace(.2, 1, N(d)) ** 1.6 + .5 * osc(expo(d, 1900, 160)) * np.linspace(0, 1, N(d)) ** 2 * .6
    return nrm(fade(x, .02, .03))
def gulp(d=0.7):
    t = t_(d); x = osc(expo(d, 260, 70)) * np.exp(-t * 6) + .4 * lp(noise(d), 400) * np.exp(-t * 10); return nrm(x)
def tape_rewind(d=2.0):
    n = N(d); x = bp(noise(d), 1200, 6000) * (.5 + .5 * np.sign(np.sin(2 * np.pi * np.linspace(20, 70, n) * np.arange(n) / SR / 2)))
    w = sweep_noise(d, 6000, 700, 8, .4); y = x * .5 + w
    seg = N(0.07); out = y.copy()
    for k in range(int(d / 0.28)):
        s = int((k * .28 + .1) * SR); out[s:s + seg] = out[s:s + seg][::-1] * 0 + np.tile(out[s:s + 200], seg // 200 + 1)[:seg]
    return nrm(fade(out * np.linspace(.4, 1, n), .01, .05))
def smoke(d=3.0, rate=40):
    return nrm(fade(lp(noise(d), 2500) * 0.5 + clicks(d, rate, 1500, 7000, .006) * .6, .2, .5) * np.linspace(1, 0.2, N(d)))
def sizzle(d=2.0): return nrm(fade(hp(noise(d), 4000) * (.6 + .4 * np.sin(2 * np.pi * 37 * t_(d))) + clicks(d, 120, 3000, 9000, .004), .05, .3))
def hiss(d=2.0): return nrm(fade(bp(noise(d), 3000, 9000) * np.sin(np.pi * np.linspace(0, 1, N(d))) ** .7, .1, .3))
def rip(d=0.5): t = t_(d); return nrm(hp(noise(d), 1500) * (1 + .8 * np.sign(np.sin(2 * np.pi * 120 * t))) * np.exp(-t * 4))
def footsteps(d=3.0, rate=2.2, heavy=0.0, soft_=False, speed_end=None):
    out = np.zeros(N(d)); tcur = 0.0; r = rate
    while tcur < d - .05:
        L = N(.18); x = lp(noise(.18), 900 if not heavy else 350) * np.exp(-np.arange(L) / SR * (28 if not heavy else 12))
        if heavy: x += .9 * thud(.4, 62 + 10 * rng.random()).copy()[:L] if False else 0
        x = x * rng.uniform(.7, 1)
        o = int(tcur * SR); out[o:o + L] += x[:max(0, min(L, len(out) - o))] if o < len(out) else 0
        if heavy:
            th = thud(.5, 58 + 14 * rng.random()) * .9; e_ = min(len(th), len(out) - o); out[o:o + e_] += th[:e_] * (2 if True else 1)
        if speed_end: r = rate + (speed_end - rate) * tcur / d
        tcur += 1 / r * rng.uniform(.93, 1.07)
    return nrm(out)
def ratchet(d=2.8, f0=7, f1=40):
    n = N(d); u = np.linspace(0, 1, n); ph = np.cumsum(expo(d, f0, f1) / SR)
    gate = (ph % 1 < .18).astype(float); gate = lp(gate, 3000, 2)
    tick = bp(noise(d), 1500, 6500) * gate + .6 * osc(expo(d, 300, 900)) * gate * .3
    return nrm(fade(tick * (.3 + .7 * u), .01, .02))
def lock_hit(d=1.4):
    return nrm(thud(d, 80, 1.0) * .9 + .6 * hp(stone_crack(d), 400) + .5 * bell(d, 660, .5)[:N(d)])
def vs_slam(d=2.0):
    return nrm(thud(d, 70) + .6 * hp(iron_shatter(d), 500) + .5 * whoosh(d, False, 4000, 400)[:N(d)] * np.exp(-t_(d) * 3))
def clang(d=1.5):
    t = t_(d); m = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * (5 + i * 2)) for i, f in enumerate([510, 1130, 1790, 2650, 3700]))
    return nrm(m + .5 * hp(noise(d), 3000) * np.exp(-t * 25))
def sting(d=1.0, f=1800.0): 
    t = t_(d); return nrm(fade(sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 1.5, 2)) * np.exp(-t * 6) * (1 + 0.1 * np.sin(2 * np.pi * 7 * t)), .002, .05))
def low_sting(d=2.0):
    t = t_(d); x = lp(osc(expo(d, 90, 60), 'saw') * np.exp(-t * 2.2) + .5 * osc(expo(d, 135, 90)) * np.exp(-t * 3), 700) + .4 * hp(noise(d), 4000) * np.exp(-t * 18)
    return nrm(hp(x, 50, 2))
def heartbeat(d=3.0, bpm=62):
    out = np.zeros(N(d)); per = 60 / bpm; tcur = 0
    while tcur < d - .4:
        for off, g in ((0, 1), (.28, .6)):
            o = int((tcur + off) * SR); L = N(.25)
            if o + L < len(out):
                tt = np.arange(L) / SR; out[o:o + L] += g * np.sin(2 * np.pi * (62 + 20 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 16)
        tcur += per
    return nrm(hp(out, 40, 2))
def rumble(d=3.0):
    t = t_(d); return nrm(fade(lp(noise(d), 120) * (1 + .5 * np.sin(2 * np.pi * 7 * t)) + .5 * lp(noise(d), 400) * np.exp(-t / d * 2), .3, .6))
def thunder(d=3.0):
    t = t_(d); x = lp(noise(d), 300) * np.exp(-t * 1.3) * (1 + .6 * np.sin(2 * np.pi * 11 * t)) + .8 * hp(noise(d), 1500) * np.exp(-t * 25)
    return nrm(reverb(x, 2.5, .3)[:N(d)])
def halo_fade(d=1.5): 
    t = t_(d); y = sum(np.sin(2 * np.pi * f * np.exp(-t * .8) * t) for f in [1200, 1800, 2400]) * np.exp(-t * 2.5); return nrm(reverb(y, 1.2, .3)[:N(d)])
def glint(d=0.8): return nrm(fade(hp(sum(np.sin(2 * np.pi * f * t_(d)) for f in [2400, 3600, 4800]), 1500) * np.exp(-t_(d) * 9), .001, .05))
def sky_crack(d=1.8):
    t = t_(d); return nrm(clicks(d, 50, 1500, 9000, .02) * np.exp(-t * 3) + hp(noise(d), 800) * np.exp(-t * 18) + .5 * thud(d, 90)[:N(d)])
def eclipse_boom(d=3.5):
    t = t_(d); x = thud(d, 95) * 1.0 + .5 * lp(noise(d), 500) * np.exp(-t * 2.5) + .3 * sweep_noise(d, 4000, 300) * np.exp(-t * 2)
    return nrm(reverb(x, 2.5, .3)[:N(d)])
def sun_roar(d=3.0): 
    return nrm(fade(sub_riser(d * .5)[:N(d)].tolist() + [0] * 0 if False else np.concatenate([sub_riser(d * .4), roar(d * .6)]), .01, .2) * 1)
def corona_flicker(d=2.0): return nrm(fade(hp(noise(d), 800) * (np.sin(2 * np.pi * 9 * t_(d)) > .3) * .5 + clicks(d, 40, 800, 5000, .01), .1, .3))
def chirp_birds(d=4.0, dens=2.0):
    out = np.zeros(N(d)); k = int(dens * d)
    for p in rng.uniform(0, d - .4, k):
        L = N(rng.uniform(.08, .3)); f0 = rng.uniform(2500, 5500); f1 = f0 * rng.uniform(.7, 1.5)
        c = np.sin(np.cumsum(2 * np.pi * np.linspace(f0, f1, L) / SR)) * np.sin(np.pi * np.linspace(0, 1, L)) ** 2 * (1 + .5 * np.sin(2 * np.pi * 30 * np.arange(L) / SR))
        for rep in range(rng.integers(1, 4)):
            o = int(p * SR) + rep * (L + N(.04))
            if o + L < len(out): out[o:o + L] += c * rng.uniform(.4, 1)
    return nrm(reverb(out, 1.0, .2, 8000)[:N(d)])
def wind(d, rms_db=-40, stereo=True):
    def one():
        x = noise(d); y = lp(x, 900, 2) * (.6 + .4 * np.sin(2 * np.pi * .13 * t_(d) + rng.uniform(0, 6)))
        y += .6 * bp(noise(d), 300, 1500) * (.5 + .5 * np.sin(2 * np.pi * .07 * t_(d) + rng.uniform(0, 6)))
        return y
    a = one(); a = a / np.sqrt(np.mean(a ** 2)) * 10 ** (rms_db / 20)
    if not stereo: return a
    b = one(); b = b / np.sqrt(np.mean(b ** 2)) * 10 ** (rms_db / 20); return np.stack([a, b])
def fire_far(d, rms_db=-46):
    x = lp(noise(d), 350, 2) * .4 + clicks(d, 14, 600, 4000, .02) * 1.2
    x = x / np.sqrt(np.mean(x ** 2)) * 10 ** (rms_db / 20); return x

def crunch(d=1.0):   # cắn mặt trời: crunch trầm (thud thấp + vỡ vụn lọc) + sub tụt
    t = t_(d)
    sub = np.sin(2 * np.pi * (38 + 60 * np.exp(-t * 14)) * t) * np.exp(-t * 4)
    grit = lp(hp(noise(d), 120), 1800) * (np.exp(-t * 9) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 47 * t))))
    snaps = clicks(d, 60, 300, 2500, .012) * np.exp(-t * 6)
    return nrm(fade(soft(sub * 1.2 + grit * 0.9 + snaps * 0.5, 2), .002, .15))


# =================== v4: bản mượt, bớt rè (ghi đè các hàm cũ phía trên) ===================
def tri(freq):
    ph = np.cumsum(2 * np.pi * freq / SR) / (2 * np.pi) % 1
    return 4 * np.abs(ph - .5) - 1
def swell(d, a=.25, r=.3):
    n = N(d); e = np.ones(n); k = max(1, int(a * d * SR)); m = max(1, int(r * d * SR))
    e[:k] = np.sin(np.linspace(0, np.pi / 2, k)) ** 2; e[-m:] = np.cos(np.linspace(0, np.pi / 2, m)) ** 2; return e

def beam_charge(d=2.5, kind='gold'):
    n = N(d); e = np.linspace(0, 1, n) ** 1.6
    if kind == 'gold':
        f = expo(d, 220, 1500); x = osc(f) + .3 * osc(2 * f) + .1 * osc(3 * f) + .06 * lp(noise(d), 1800, 2)
        x = lp(x, 5000, 2) * e
    else:
        f = expo(d, 38, 130); x = osc(f) + .5 * tri(f * 1.005) + .25 * osc(2 * f) + .08 * lp(noise(d), 250, 2)
        x = lp(x, 500, 3); x = hp(x, 40, 2) * (0.25 + 0.75 * e)
    return nrm(fade(x * swell(d, .15, .1), .04, .08), .89)
def beam_sustain(d=3.0, kind='gold', mod=0.0):
    t = t_(d)
    if kind == 'gold':
        x = osc(np.full(N(d), 523.0)) + .4 * osc(np.full(N(d), 1046.0 * 1.003)) + .15 * osc(np.full(N(d), 1568.0)) + .05 * lp(noise(d), 2500, 2)
        x = lp(x, 4500, 2) * (1 + .12 * np.sin(2 * np.pi * 5 * t))
    else:
        x = osc(np.full(N(d), 55.0)) + .6 * tri(np.full(N(d), 82.5)) + .35 * osc(np.full(N(d), 110.7)) + .15 * tri(np.full(N(d), 165.0))
        x = lp(x, 700, 3) + .1 * bp(noise(d), 100, 600)
        x *= 1 + .18 * np.sin(2 * np.pi * 3 * t)
    if mod: x *= 1 - mod * .5 * (0.5 + 0.5 * np.sin(2 * np.pi * 2.3 * t))
    return nrm(fade(x * swell(d, .1, .15), .06, .12), .89)
def beam_clash(d=3.0):
    t = t_(d); g = beam_sustain(d, 'gold'); r = beam_sustain(d, 'red')
    rumble = lp(noise(d), 140) * (1 + .5 * np.sin(2 * np.pi * 7 * t))
    cr = beam_crackle(d) * .12
    x = 0.4 * g + 0.85 * r + 0.45 * nrm(rumble) + cr
    x *= 1 + .12 * np.sin(2 * np.pi * 9 * t)
    x = lp(x, 6000, 2) * np.minimum(1, t / 0.1 + .3)
    return nrm(fade(soft(x, 1.0), .01, .12), .89)
def beam_crackle(d=2.0):
    return nrm(fade(lp(clicks(d, 22, 1500, 6000, .007), 6000, 2), .02, .15), .5)
def string_creak(d=3.0, tension=1.0):
    t = t_(d); f = expo(d, 90, 190 * tension); x = tri(f) + .4 * osc(f * 2); x = bp(x, 150, 1200) * (0.7 + .3 * np.sin(2 * np.pi * 6 * t))
    x += .08 * lp(clicks(d, 8, 800, 3000, .01), 3000, 2)
    return nrm(fade(x * np.linspace(0.3, 1, N(d)), .15, .2), .85)
def spire_screech(d=3.0):
    t = t_(d); f = 300 + 300 * np.sin(2 * np.pi * .7 * t) * np.linspace(.4, 1, N(d)) + 60 * np.sin(2 * np.pi * 4 * t)
    x = lp(tri(f) + .3 * osc(f * 1.5), 2200, 2)
    sc = bp(noise(d), 800, 2800) * (.6 + .4 * np.sin(2 * np.pi * 6 * t)) * .12
    rb = thud(d, 60, .8)[:N(d)] * .4 * np.exp(-t * 1.2)
    s = (x * .5 + sc) * env_ad(d, .06, d * 1.3, 2); k = stone_crack(d)[:N(d)] * .35
    return nrm(fade(s + k + rb, .04, .3), .89)
def growl(d=2.5, f=48.0):
    t = t_(d); m = 1 + .4 * np.sin(2 * np.pi * (14 + 3 * np.sin(2 * np.pi * .5 * t)) * t)
    x = (osc(np.full(N(d), f) * (1 + .02 * np.sin(2 * np.pi * 2 * t))) + .5 * tri(np.full(N(d), f * 2.0))) * m
    x = lp(x, 450, 3) + .15 * bp(noise(d) * m, 120, 700)
    x = hp(x, 40, 2) * env_ad(d, .2, d * 1.5, 2)
    return nrm(fade(x, .15, .35), .89)
def howl(d=3.5, f=240.0, dark=False):
    t = t_(d); n = N(d); u = np.linspace(0, 1, n)
    f0 = f * (0.8 + 0.5 * np.sin(np.pi * np.clip(u * 1.2, 0, 1)) ** 1.2 - 0.25 * u) * (1 + 0.01 * np.sin(2 * np.pi * 5.3 * t))
    s = osc(f0) + .5 * tri(f0 * 2) * .6 + .25 * osc(f0 * 3)
    s = lp(s, 1800, 3) + .05 * bp(noise(d), 500, 2500)
    e = np.sin(np.pi * np.clip(u, 0, 1)) ** .6 * np.minimum(1, t / .3)
    y = s * e
    if dark: y = lp(y + .6 * osc(f0 * .5) * e, 800)
    return nrm(reverb(fade(y, .1, .4), 2.2, .3)[:n], .89)
def sizzle(d=2.0): return nrm(fade(lp(hp(noise(d), 2500), 7000, 2) * (.6 + .4 * np.sin(2 * np.pi * 11 * t_(d))) * .5 + lp(clicks(d, 40, 2500, 7000, .005), 7000, 2) * .3, .15, .4), .6)
def hiss(d=2.0): return nrm(fade(bp(noise(d), 2000, 6000) * np.sin(np.pi * np.linspace(0, 1, N(d))) ** .9, .2, .4), .6)
def smoke(d=3.0, rate=40):
    return nrm(fade(lp(noise(d), 1800) * 0.5 + lp(clicks(d, rate * .4, 1500, 5000, .006), 5000, 2) * .2, .3, .6) * np.linspace(1, 0.2, N(d)), .85)
def rip(d=0.5): t = t_(d); return nrm(lp(hp(noise(d), 1200), 6000, 2) * (1 + .3 * np.sin(2 * np.pi * 60 * t)) * np.exp(-t * 5), .8)
def corona_flicker(d=2.0): return nrm(fade(bp(noise(d), 800, 3500) * (.5 + .5 * np.sin(2 * np.pi * 5 * t_(d))) * .5 + lp(clicks(d, 14, 800, 4000, .01), 4000, 2) * .3, .2, .4), .7)
def glass_break(d=2.0):
    t = t_(d); y = lp(clicks(d, 60, 2000, 8000, .012), 8000, 2) * np.exp(-t * 2.5) + lp(hp(noise(d), 3500), 9000, 2) * np.exp(-t * 12) * .35
    y += .4 * sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 5) for f in [1800, 2600, 3900])
    return nrm(y, .89)
def sky_crack(d=1.8):
    t = t_(d); return nrm(lp(clicks(d, 25, 1200, 6000, .02), 6000, 2) * np.exp(-t * 3) + lp(hp(noise(d), 600), 6000, 2) * np.exp(-t * 18) * .6 + .6 * thud(d, 90)[:N(d)], .89)
def iron_shatter(d=2.0):
    t = t_(d); m = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * (6 + i * 2)) for i, f in enumerate([420, 960, 1470, 2300, 3100]))
    y = lp(hp(noise(d), 1800), 8000, 2) * np.exp(-t * 14) * .6 + .5 * m + .6 * stone_crack(d)[:N(d)] + .2 * lp(clicks(d, 20, 2000, 7000, .015), 7000, 2) * np.exp(-t * 2)
    return nrm(y, .89)
def fire_far(d, rms_db=-46):
    x = lp(noise(d), 350, 2) * .4 + lp(clicks(d, 8, 600, 3000, .02), 3000, 2) * .8
    x = x / np.sqrt(np.mean(x ** 2)) * 10 ** (rms_db / 20); return x
def tape_rewind(d=2.0):
    n = N(d); x = bp(noise(d), 1200, 4500) * (.6 + .4 * np.sin(2 * np.pi * np.linspace(10, 35, n) * np.arange(n) / SR / 2))
    w = lp(sweep_noise(d, 5000, 700, 8, .4), 6000, 2); y = x * .4 + w * .8
    return nrm(fade(y * np.linspace(.4, 1, n), .02, .08), .85)
def sub_riser(d=3.0, down=False):
    x = lp(sweep_noise(d, 400, 6000, 10, .45), 7000, 2) * np.linspace(0, 1, N(d)) ** 1.8 * .7 + .6 * osc(expo(d, 100, 900)) * np.linspace(0, 1, N(d)) ** 2
    if down: x = x[::-1]
    return nrm(fade(x, .03, .04), .89)
