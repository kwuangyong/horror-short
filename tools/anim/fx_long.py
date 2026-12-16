#!/usr/bin/env python3
"""fx_long.py: animated energy-FX layer (beam, beam-clash, orbs, slash, pillar, impact, ripple, speed lines,
dust/sparks, embers) drawn with PIL on black, screen-blended over the Ken Burns clip by image_long.py.
Anchors are in IMAGE-normalised coordinates (u,v) and follow the camera (zoom/pan) of the shot.
Apep LEFT, Thor RIGHT (180-degree rule)."""
import math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

FW, FH = 960, 540          # FX working size (upscaled x2 by ffmpeg)
S = 0.5                    # 1920 -> 960
DEFA = dict(m=(0.28, 0.38), h=(0.74, 0.45), b=(0.74, 0.62), ap=(0.25, 0.72), c=(0.5, 0.5), t=None, o=None)
# per-image anchors: m = Apep mouth / Apep-side point, h = Thor hammer / Thor-side point, b = belt (pillar),
# t = impact target, o = clash orb rest position
ANCH = {
    'BG01': dict(m=(0.27, 0.27), h=(0.78, 0.50), t=(0.37, 0.58), o=(0.52, 0.45), b=(0.78, 0.52), ap=(0.3, 0.8)),
    'D01': dict(b=(0.5, 0.58), h=(0.15, 0.7)), 'D02': dict(m=(0.3, 0.5), h=(0.8, 0.5)),
    'D03': dict(m=(0.38, 0.45), h=(0.78, 0.47), o=(0.66, 0.47)),
    'D04': dict(m=(0.25, 0.5), h=(0.75, 0.5), b=(0.5, 0.5), ap=(0.25, 0.6)),
    'D05': dict(m=(0.22, 0.27), h=(0.85, 0.75), ap=(0.3, 0.7)), 'D06': dict(b=(0.5, 0.62), h=(0.52, 0.2)),
    'D14': dict(m=(0.2, 0.35), h=(0.8, 0.5), ap=(0.3, 0.8)), 'D16': dict(m=(0.5, 0.32), h=(0.88, 0.55)),
    'D17': dict(m=(0.45, 0.38), h=(0.58, 0.35), t=(0.5, 0.38)),
    'D22': dict(h=(0.12, 0.2), b=(0.55, 0.9)), 'D23': dict(m=(0.12, 0.5), h=(0.85, 0.6)),
    'D24': dict(t=(0.45, 0.35), m=(0.2, 0.5), h=(0.7, 0.4)), 'D28': dict(m=(0.1, 0.4), h=(0.8, 0.3)),
    'D29': dict(h=(0.22, 0.2), m=(0.0, 0.3), b=(0.55, 0.9)), 'D30': dict(h=(0.92, 0.02), m=(0.62, 0.5), t=(0.62, 0.5)),
    'D32': dict(m=(0.5, 0.4), h=(0.95, 0.7)), 'D33': dict(m=(0.1, 0.15), h=(0.82, 0.5)),
    'D36': dict(m=(0.78, 0.42), h=(0.98, 0.45)), 'D37': dict(m=(0.28, 0.38), h=(0.69, 0.40), o=(0.51, 0.38)),
    'D38': dict(c=(0.5, 0.5), t=(0.5, 0.5), b=(0.5, 0.55)), 'D39': dict(m=(0.15, 0.28), h=(0.78, 0.45), t=(0.45, 0.4)),
    'D43': dict(m=(0.62, 0.22), h=(0.8, 0.5)), 'D44': dict(m=(0.1, 0.5), h=(0.3, 0.5)),
    'D47': dict(m=(0.1, 0.4), h=(0.5, 0.45)), 'D52': dict(b=(0.5, 0.62), c=(0.5, 0.62)),
    'D54': dict(m=(0.3, 0.38), h=(0.78, 0.55), o=(0.5, 0.45)),
    'D56': dict(m=(0.36, 0.32), h=(0.79, 0.42), o=(0.72, 0.38)),
    'D58': dict(m=(0.28, 0.3), h=(0.82, 0.65), o=(0.65, 0.5)),
    'D59': dict(m=(0.25, 0.3), h=(0.6, 0.5), o=(0.4, 0.38)), 'D64': dict(b=(0.22, 0.82), c=(0.22, 0.82)),
    'D09': dict(c=(0.5, 0.75)), 'C01': dict(m=(0.3, 0.3), h=(0.8, 0.6), t=(0.5, 0.5)),
}


def anchors(code):
    a = dict(DEFA); a.update(ANCH.get(code, {}))
    if a['t'] is None:
        a['t'] = a['h']
    if a['o'] is None:
        a['o'] = ((a['m'][0] + a['h'][0]) / 2, (a['m'][1] + a['h'][1]) / 2)
    return a


def hexrgb(c):
    c = c.lstrip('#')
    return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4))


def is_violet(c):
    r, g, b = hexrgb(c)
    return b > g and r > g * 0.9 and r >= 0.5 * b and (r + b) / 2 > g + 20 and not (g > r)


def ease_p(kind, p):
    if kind == 'crash': return p ** 3
    if kind == 'ramp': return p ** 2
    if kind == 'slow': return 1 - (1 - p) ** 2
    return p * p * (3 - 2 * p)


class Cam:
    def __init__(self, sh):
        self.c = sh['camera']
    def at(self, p):
        c = self.c; e = ease_p(c['ease'], p)
        z = c['z'][0] + (c['z'][1] - c['z'][0]) * e
        fx = c['f'][0][0] + (c['f'][1][0] - c['f'][0][0]) * e
        fy = c['f'][0][1] + (c['f'][1][1] - c['f'][0][1]) * e
        x0 = max(0, min(1 - 1 / z, fx - 1 / (2 * z)))
        y0 = max(0, min(1 - 1 / z, fy - 1 / (2 * z)))
        return z, x0, y0
    def pt(self, uv, p):
        z, x0, y0 = self.at(p)
        return ((uv[0] - x0) * z * FW, (uv[1] - y0) * z * FH)


class Layers:
    def __init__(self):
        self.wide = Image.new('RGB', (FW, FH)); self.mid = Image.new('RGB', (FW, FH)); self.core = Image.new('RGB', (FW, FH))
        self.dw = ImageDraw.Draw(self.wide); self.dm = ImageDraw.Draw(self.mid); self.dc = ImageDraw.Draw(self.core)
    def out(self):
        a = np.asarray(self.wide.filter(ImageFilter.GaussianBlur(16)), dtype=np.float32) * 1.0
        b = np.asarray(self.mid.filter(ImageFilter.GaussianBlur(4)), dtype=np.float32) * 1.2
        c = np.asarray(self.core, dtype=np.float32)
        return np.clip(a + b + c, 0, 255).astype(np.uint8)


def sc(col, k):
    return tuple(int(min(255, v * k)) for v in col)


def line(L, p0, p1, w, col):
    L.dw.line([p0, p1], fill=sc(col, 0.8), width=int(w * 1.8))
    L.dm.line([p0, p1], fill=col, width=int(w))
    L.dc.line([p0, p1], fill=(255, 255, 255), width=max(2, int(w * 0.35)))


def disc(L, p, r, col, core=0.55):
    x, y = p
    L.dw.ellipse([x - r * 1.5, y - r * 1.5, x + r * 1.5, y + r * 1.5], fill=sc(col, 0.8))
    L.dm.ellipse([x - r, y - r, x + r, y + r], fill=col)
    L.dc.ellipse([x - r * core, y - r * core, x + r * core, y + r * core], fill=(255, 255, 255))


def ring(L, p, r, col, w=6):
    x, y = p
    L.dm.ellipse([x - r, y - r * 0.8, x + r, y + r * 0.8], outline=col, width=int(w))
    L.dw.ellipse([x - r, y - r * 0.8, x + r, y + r * 0.8], outline=sc(col, 0.8), width=int(w * 2))


def zig(L, p0, p1, w, col, rng, amp=14, n=12, wrap=True):
    pts = []
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]; ln = math.hypot(dx, dy) or 1; nx, ny = -dy / ln, dx / ln
    for i in range(n + 1):
        u = i / n; j = (rng.random() - 0.5) * 2 * amp * math.sin(math.pi * u)
        pts.append((p0[0] + dx * u + nx * j, p0[1] + dy * u + ny * j))
    L.dm.line(pts, fill=col, width=max(2, int(w)))
    L.dc.line(pts, fill=(255, 255, 255), width=max(1, int(w * 0.4)))
    L.dw.line(pts, fill=sc(col, 0.8), width=int(w * 2.5))


def sparks(L, p, q, n, col, rmax, seed):
    rng = random.Random(seed)
    for i in range(n):
        a = rng.random() * 6.283; r0 = rng.random() * rmax * q + 4; r1 = r0 + 14 + 24 * (1 - q)
        L.dc.line([(p[0] + math.cos(a) * r0, p[1] + math.sin(a) * r0), (p[0] + math.cos(a) * r1, p[1] + math.sin(a) * r1)],
                  fill=sc(col, 1.0) if q < 0.7 else sc(col, 0.5), width=2)


def draw_event(L, ev, t, cam, p, A, zf):
    typ = ev['type']; dur = ev['dur']; q = (t - ev['t0']) / dur
    if q < 0 or q > 1:
        return
    col = hexrgb(ev.get('color', '#b070ff')) if typ != 'beam-clash' else None
    rng = random.Random(int(ev['t0'] * 1000) + int(t * 30))
    M, Hh, T, B, O = (cam.pt(A[k], p) for k in ('m', 'h', 't', 'b', 'o'))
    if typ == 'beam':
        vio = is_violet(ev.get('color', '#b070ff'))
        src, dst = (M, Hh) if vio else (Hh, M)
        if not vio and ev.get('x2') is not None:
            pass
        ch = ev.get('charge', 0.2) / dur; gr = max(ev.get('grow', 0.1) / dur, 0.05)
        w = ev.get('w', 90) * S * 0.45 * zf
        if q < ch:
            k = q / ch
            disc(L, src, (10 + 40 * k) * zf, col)
            for i in range(10):  # converging motes
                a = rng.random() * 6.283; r = (1 - k) * 110 * zf + 20
                L.dc.ellipse([src[0] + math.cos(a) * r - 3, src[1] + math.sin(a) * r - 3, src[0] + math.cos(a) * r + 3, src[1] + math.sin(a) * r + 3], fill=(255, 255, 255))
        else:
            k = min(1, (q - ch) / gr); fade = min(1, (1 - q) / 0.12)
            end = (src[0] + (dst[0] - src[0]) * k, src[1] + (dst[1] - src[1]) * k)
            ww = w * (0.8 + 0.25 * math.sin(t * 40)) * fade
            line(L, src, end, ww, col)
            zig(L, src, end, max(2, ww * 0.25), (255, 255, 255), rng, amp=16 * zf)
            zig(L, src, end, max(2, ww * 0.2), sc(col, 1.2), rng, amp=26 * zf)
            disc(L, src, 34 * zf, col)
            if k >= 1:
                disc(L, dst, (30 + 24 * math.sin(t * 35)) * zf, col, 0.7)
                ring(L, dst, (1 - q) * 20 * zf + 50 * zf * (q), col, 5)
                sparks(L, dst, (q * 2) % 1, 10, (255, 255, 255), 120 * zf, int(t * 30))
    elif typ == 'beam-clash':
        cl, cr = hexrgb(ev.get('colorL', '#a040ff')), hexrgb(ev.get('colorR', '#9fd8ff'))
        ch = 0.15
        w = ev.get('w', 110) * S * 0.4 * zf
        win = ev.get('win'); wa = ev.get('winAt', 0.75)
        shift = ev.get('amp', 0.09) * math.sin(ev.get('freq', 5) * (t - ev['t0']) * 2)
        if win:
            shift += (0.28 if win == 'L' else -0.28) * ease_p('smooth', max(0, min(1, (q - wa) / (1 - wa))))
        orb = (O[0] + (Hh[0] - M[0]) * shift, O[1] + (Hh[1] - M[1]) * shift)
        if q < ch:
            k = q / ch
            disc(L, M, (10 + 38 * k) * zf, cl); disc(L, Hh, (10 + 38 * k) * zf, cr)
        else:
            fade = min(1, (1 - q) / 0.1)
            line(L, M, orb, w * fade, cl); line(L, Hh, orb, w * fade, cr)
            zig(L, M, orb, max(2, w * 0.2), (255, 255, 255), rng, amp=18 * zf)
            zig(L, Hh, orb, max(2, w * 0.2), (255, 255, 255), rng, amp=18 * zf)
            disc(L, M, 24 * zf, cl); disc(L, Hh, 24 * zf, cr)
            r = (30 + 10 * math.sin(t * 38)) * zf * (1.6 if q > 0.9 else 1)
            disc(L, orb, r, (200, 160, 255), 0.5)
            ph = ((t - ev['t0']) / 0.4) % 1
            ring(L, orb, 30 * zf + ph * 190 * zf, (210, 190, 255), max(2, 8 * (1 - ph)))
            sparks(L, orb, ph, 16, (255, 240, 200), 160 * zf, int(t * 30))
            if q > 0.92:
                disc(L, orb, 110 * zf * (q - 0.9) * 10, (255, 255, 255), 0.8)
    elif typ == 'orbs':
        vio = is_violet(ev.get('color', '#9a5aff'))
        src, dst = (M, Hh) if vio else (Hh, M)
        n = int(ev.get('n', 4)); stag = ev.get('stagger', 0.12); fly = ev.get('fly', 0.55)
        arc = ev.get('arc', 200) * S * zf
        tl = t - ev['t0']
        for i in range(n):
            ti = (tl - i * stag) / fly
            if ti < 0: continue
            sgn = 1 if i % 2 else -1
            def pos(u):
                x = src[0] + (dst[0] - src[0]) * u; y = src[1] + (dst[1] - src[1]) * u
                return (x, y - sgn * arc * math.sin(math.pi * u) * 0.8)
            if ti <= 1.0:
                for j in range(18):  # comet trail
                    u = max(0, ti - j * 0.016); pj = pos(u); rr = (24 - j * 1.3) * zf
                    if rr > 1: disc(L, pj, rr, sc(col, 1 - j * 0.04), 0.4)
                disc(L, pos(ti), 26 * zf, col, 0.55)
            elif ti < 1.35:
                k = (ti - 1) / 0.35; d = pos(1.0)
                disc(L, d, 60 * zf * (1 - k) + 10, col, 0.8); ring(L, d, 120 * zf * k, col, 4)
                sparks(L, d, k, 8, (255, 255, 255), 90 * zf, i * 99 + int(t * 30))
    elif typ == 'slash':
        src = Hh if ev.get('x', 0) > ev.get('x2', 0) else M
        dst = M if src is Hh else Hh
        fly = ev.get('fly', 0.3); r = ev.get('r', 230) * S * zf
        tl = t - ev['t0']
        ang = math.atan2(dst[1] - src[1], dst[0] - src[0])
        for k in range(4):  # afterimages
            u = min(1, max(0, (tl - k * 0.035) / fly))
            if tl - k * 0.035 < 0 or u >= 1.0 and tl > fly + 0.25: continue
            c = (src[0] + (dst[0] - src[0]) * u, src[1] + (dst[1] - src[1]) * u)
            for wdt, cc in ((16, col), (7, (255, 255, 255))):
                pts = []
                for i in range(21):
                    a = ang + math.pi * (0.5 - i / 20)
                    rad = r * (0.5 + 0.5 * math.sin(math.pi * i / 20))
                    pts.append((c[0] + math.cos(a) * r * 0.45 - math.cos(ang) * r * 0.25 + math.cos(a) * rad * 0.1,
                                c[1] + math.sin(a) * r * 0.9 + (math.sin(ang) * 0.0)))
                (L.dm if wdt > 10 else L.dc).line(pts, fill=sc(cc, 1 - k * 0.22), width=int(wdt * zf * (1 - 0.15 * k)))
                if wdt > 10: L.dw.line(pts, fill=sc(cc, 0.7 - 0.15 * k), width=int(wdt * 2.6 * zf))
    elif typ == 'pillar':
        vio = is_violet(ev.get('color', '#4cc9f0')) and ev.get('color', '').lower() not in ('#4cc9f0',) and hexrgb(ev['color'])[2] > hexrgb(ev['color'])[1]
        base = cam.pt(A['ap'] if (is_violet(ev.get('color', '#4cc9f0'))) else A['b'], p)
        w = ev.get('w', 150) * S * zf * 0.45
        k = math.sin(math.pi * min(1, q * 1.0)) if q < 1 else 0
        gw = w * (0.35 + 0.65 * min(1, q * 4)) * (1 - 0.6 * max(0, q - 0.6) / 0.4)
        cc = col
        L.dw.rectangle([base[0] - gw, -20, base[0] + gw, base[1]], fill=sc(cc, 0.9))
        L.dm.rectangle([base[0] - gw * 0.4, -20, base[0] + gw * 0.4, base[1]], fill=sc(cc, 0.8))
        L.dc.rectangle([base[0] - gw * 0.08, -20, base[0] + gw * 0.08, base[1]], fill=(255, 255, 255))
        for i in range(3):
            rr = (q * 3 + i * 0.33) % 1
            ring(L, base, rr * 360 * zf, cc, max(2, 8 * (1 - rr)))
        for i in range(14):
            xx = base[0] + (rng.random() - 0.5) * gw * 3; yy = base[1] - rng.random() * 360 * zf
            L.dc.line([(xx, yy), (xx, yy - 30)], fill=sc(cc, 1.0), width=2)
    elif typ == 'impact':
        c0 = T; r = ev.get('r', 160) * S * zf * 1.1
        if q < 0.3:
            disc(L, c0, r * (1.2 - q), (255, 245, 220), 0.9)
        ring(L, c0, r * (0.4 + 2.2 * q), (255, 230, 180), max(2, 12 * (1 - q)))
        sparks(L, c0, q, 22, (255, 230, 160), r * 1.8, 7)
        for i in range(8):  # crack lines
            a = i * 0.785 + 0.2; L.dc.line([c0, (c0[0] + math.cos(a) * r * 1.4 * q, c0[1] + math.sin(a) * r * 1.4 * q)], fill=(255, 255, 255), width=3)
    elif typ == 'ripple':
        c0 = (FW * 0.5, FH * 0.82) if A['c'] == (0.5, 0.5) else cam.pt(A['c'], p)
        for i in range(2):
            rr = (q + i * 0.3) % 1
            L.dm.ellipse([c0[0] - rr * 320 * zf, c0[1] - rr * 70 * zf, c0[0] + rr * 320 * zf, c0[1] + rr * 70 * zf], outline=sc(col, 0.9), width=max(2, int(6 * (1 - rr))))
            L.dw.ellipse([c0[0] - rr * 320 * zf, c0[1] - rr * 70 * zf, c0[0] + rr * 320 * zf, c0[1] + rr * 70 * zf], outline=sc(col, 0.4), width=10)
    elif typ == 'speed':
        n = int(ev.get('n', 10)) * 2
        for i in range(n):
            a = i * 6.283 / n + rng.random() * 0.2; r0 = FH * (0.3 + 0.1 * rng.random()); r1 = r0 + 160 + 160 * q
            L.dc.line([(FW / 2 + math.cos(a) * r0 * 1.6, FH / 2 + math.sin(a) * r0), (FW / 2 + math.cos(a) * r1 * 1.8, FH / 2 + math.sin(a) * r1)], fill=(200, 200, 215), width=2)
    elif typ in ('sparks', 'dust', 'soil', 'smoke'):
        c0 = T if typ != 'dust' else cam.pt((0.5, 0.85), p)
        n = int(ev.get('n', 12)); cc = hexrgb(ev.get('color', '#c8b99a')) if typ != 'sparks' else hexrgb(ev.get('color', '#ffd070'))
        for i in range(n):
            a = rng.random() * 6.283 if typ == 'sparks' else -1.57 + (rng.random() - 0.5) * 2.2
            v = 40 + rng.random() * 220; x = c0[0] + math.cos(a) * v * q; y = c0[1] + math.sin(a) * v * q + 160 * q * q
            rr = (2 + rng.random() * 3) * (1 - q * 0.7) * (2 if typ in ('smoke', 'dust') else 1)
            L.dm.ellipse([x - rr, y - rr, x + rr, y + rr], fill=sc(cc, 0.6 if typ in ('smoke', 'dust', 'soil') else 1.0))


DUR = {'beam': 1.3, 'beam-clash': 2.4, 'orbs': 1.0, 'slash': 0.6, 'pillar': 0.8, 'impact': 0.45, 'ripple': 1.0, 'speed': 0.5,
       'sparks': 0.7, 'dust': 1.2, 'soil': 1.0, 'smoke': 1.5}


def events_for(tl_fx, sh):
    t0 = sh['t0']; t1 = t0 + sh['frames'] / 30
    out = []
    for f in tl_fx:
        if f['type'] not in DUR:
            continue
        d = f.get('dur', DUR[f['type']])
        if f['type'] == 'slash': d = f.get('fly', 0.32) + 0.35
        if f['type'] == 'orbs': d = f.get('fly', 0.55) + f.get('n', 4) * f.get('stagger', 0.12) + 0.4
        if f['type'] == 'beam': d = f.get('dur', 1.2)
        if f['t0'] < t1 and f['t0'] + d > t0:
            e = dict(f); e['dur'] = d; out.append(e)
    return out


def ambient(L, t, p, tone, seed=3):
    # drifting embers / rain sparks (cheap, no blur needed besides layer blur)
    rng = random.Random(seed)
    for i in range(26):
        x0 = rng.random() * FW; sp = 20 + rng.random() * 60; ph = rng.random() * 10
        x = (x0 + math.sin(t * 1.3 + ph) * 18 + t * sp * 0.2) % FW
        y = (FH - (t * sp + ph * 80) % (FH + 40) + 20)
        r = 1.5 + rng.random() * 1.8
        L.dm.ellipse([x - r, y - r, x + r, y + r], fill=tone)


def render_shot(sh, tl_fx, code, ambient_on, tone):
    """generator of (FH,FW,3) uint8 frames, or None if nothing to draw"""
    evs = events_for(tl_fx, sh)
    if not evs and not ambient_on:
        return None
    A = anchors(code); cam = Cam(sh); n = sh['frames']
    def gen():
        for k in range(n):
            t = sh['t0'] + k / 30; p = k / max(n - 1, 1)
            z, _, _ = cam.at(p); zf = max(0.8, min(1.5, z))
            L = Layers()
            for ev in evs:
                draw_event(L, ev, t, cam, p, A, zf)
            if ambient_on:
                ambient(L, t, p, tone)
            yield L.out().tobytes()
    return gen()
