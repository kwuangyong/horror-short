#!/usr/bin/env python3
"""life16.py: smooth 30 fps "living still" renderer for the 16:9 long cut (replaces ffmpeg zoompan, which rounds to whole
pixels and judders on slow moves).

Per shot: sub-pixel camera (push/pan/dutch/shake/whip, eased, from the 4K Codex frame) + secondary motion that stays on
12 fps "twos" like real limited animation (hair/beard/scarf/fire sway, emissive glow pulse) + moving rain layers +
lightning flicker + energy FX (fx_long frames, fx2 PNG layer) + flashback grade. The camera and FX stay on 30 fps.
"""
import math, os, subprocess
import numpy as np
import cv2

cv2.setNumThreads(1)
W, H, FPS = 1920, 1080, 30
FLOW_FPS = 12.0
NO_RAIN = {'C04', 'C05', 'D09', 'D10', 'D11', 'D12', 'D13', 'D19', 'D62', 'D63', 'D64', 'D65', 'D66', 'D67', 'D68', 'D69', 'D70', 'C07', 'C08', 'C10', 'C01', 'C06'}
WATER = {'C03', 'C04', 'C07', 'C08'}


def ease(kind, p):
    if kind == 'crash': return p ** 3
    if kind == 'ramp': return p ** 2
    if kind == 'slow': return 1 - (1 - p) ** 2
    return p * p * (3 - 2 * p)


def load_src(path, hires_dir, code, zmax):
    p = path
    if hires_dir and code:
        q = os.path.join(hires_dir, code + '.png')
        if os.path.exists(q): p = q
    im = cv2.imread(p, cv2.IMREAD_COLOR)
    if im is None: raise RuntimeError('cannot read ' + p)
    tw = int(min(3840, max(1920, W * zmax * 1.05)))
    th = round(tw * 9 / 16)
    return cv2.resize(im, (tw, th), interpolation=cv2.INTER_AREA)


def make_masks(src):
    small = cv2.resize(src, (960, 540), interpolation=cv2.INTER_AREA)
    hsv = cv2.cvtColor(small, cv2.COLOR_BGR2HSV)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    hair = (((h <= 11) | (h >= 168)) & (s >= 110) & (v >= 80)) | ((h >= 8) & (h <= 24) & (s >= 150) & (v >= 170))
    hair = cv2.dilate(hair.astype(np.uint8) * 255, np.ones((5, 5), np.uint8))
    hair = cv2.GaussianBlur(hair, (0, 0), 5).astype(np.float32) / 255
    glow = ((v >= 215) & (s >= 50)) | (v >= 248)
    glow = cv2.GaussianBlur(glow.astype(np.uint8) * 255, (0, 0), 9).astype(np.float32) / 255
    tw, th = src.shape[1], src.shape[0]
    return (cv2.resize(hair, (tw, th), interpolation=cv2.INTER_LINEAR), cv2.resize(glow, (tw, th), interpolation=cv2.INTER_LINEAR))


_RAIN = {}


def rain_tex(seed, n, length, slant, thick):
    key = (seed, n, length, slant, thick)
    if key in _RAIN: return _RAIN[key]
    rng = np.random.RandomState(seed)
    t = np.zeros((H * 2, W), np.uint8)
    for _ in range(n):
        x = rng.randint(-200, W + 200); y = rng.randint(0, H * 2); L = length * (0.6 + rng.rand() * 0.8)
        cv2.line(t, (x, y), (int(x - L * slant), int(y + L)), int(120 + rng.rand() * 135), thick, cv2.LINE_AA)
    t = cv2.GaussianBlur(t, (0, 0), 0.7)
    _RAIN[key] = t
    return t


def rain_layer(t, tex, speed):
    off = int((t * speed) % H)
    return tex[off:off + H]


def lightning_gain(t, seed):
    """deterministic double-pulse flashes every ~1.4-3.2 s"""
    rng = np.random.RandomState(seed); g = 0.0; te = rng.rand() * 1.5
    while te < t + 0.5:
        d = t - te
        if d >= 0:
            g += 0.55 * math.exp(-d / 0.05) + (0.35 * math.exp(-(d - 0.14) / 0.07) if d > 0.14 else 0)
        te += 1.4 + rng.rand() * 1.8
    return g


def tone_flashback(img, kind):
    f = img.astype(np.float32)
    if kind == 'sepia':
        b, g, r = f[..., 0], f[..., 1], f[..., 2]
        nr = 0.393 * r + 0.769 * g + 0.189 * b; ng = 0.349 * r + 0.686 * g + 0.168 * b; nb = 0.272 * r + 0.534 * g + 0.131 * b
        out = np.stack([nb, ng, nr], -1) + 8
    else:
        gray = f.mean(-1, keepdims=True); out = gray + 0.3 * (f - gray)
        out[..., 2] *= 0.88; out[..., 0] = out[..., 0] * 1.14 + 10; out[..., 1] += 3; out += 6
    return np.clip(out, 0, 255).astype(np.uint8)


def screen(base, add):
    return (255 - ((255 - base.astype(np.uint16)) * (255 - add.astype(np.uint16)) // 255)).astype(np.uint8)


def render_clip(sh, path, code, tlfx, work, out, hires_dir=None, fx_gen=None, fx2dir=None):
    n = sh['frames']; cam = sh['camera']; z0, z1 = cam['z']
    src = load_src(path, hires_dir, code, max(z0, z1))
    S, SH = src.shape[1], src.shape[0]
    hair, glow = make_masks(src)
    fb = sh.get('flashback')
    storm = (not fb) and (code not in NO_RAIN) and sh.get('rain', True)
    ya, xa = np.mgrid[0:H, 0:W].astype(np.float32)
    shakes = []
    for hh in sh.get('shake', []):
        a = max(0, round((hh['t0'] - sh['t0']) * FPS)); b = round((hh['t1'] - sh['t0']) * FPS)
        shakes.append((a, b, min(hh['amp'], 30) * 0.9))
    cmd = ['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-framerate', str(FPS), '-i', '-',
           '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', '-an', out]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    rt1 = rain_tex(11, 900, 110, 0.18, 1); rt2 = rain_tex(23, 500, 190, 0.22, 2)
    seed = sh['n'] * 7 + 3
    n1 = max(n - 1, 1)
    for k in range(n):
        t = sh['t0'] + k / FPS
        p = k / n1; e = ease(cam['ease'], p)
        z = z0 + (z1 - z0) * e
        fx = cam['f'][0][0] + (cam['f'][1][0] - cam['f'][0][0]) * e; fy = cam['f'][0][1] + (cam['f'][1][1] - cam['f'][0][1]) * e
        ox = 0.0; oy = 0.0
        if sh.get('whip_in'): ox -= sh['whip_in'] * 0.22 * S * max(0, 1 - k / 6) ** 2
        if sh.get('whip_out'): ox += sh['whip_out'] * 0.22 * S * max(0, (k - (n - 7)) / 6) ** 2
        for a, b, A in shakes:
            if a <= k <= b:
                d = A * (1 - (k - a) / max(b - a, 1)) * S / 3200
                ox += d * math.sin(k * 2.7); oy += d * math.cos(k * 3.3)
        # handheld breath: tiny slow drift keeps held frames alive
        ox += 2.2 * math.sin(t * 0.9) * S / 1920; oy += 1.6 * math.sin(t * 1.3 + 1.0) * S / 1920
        zz = z * (1 + 0.0035 * math.sin(t * 1.7))
        s = W * zz / S
        cx = fx * S + ox; cy = fy * SH + oy
        hw, hh_ = S / (2 * zz), SH / (2 * zz)
        cx = min(max(cx, hw), S - hw); cy = min(max(cy, hh_), SH - hh_)
        ang = cam.get('dutch', 0)
        sc = s * (1.12 if ang else 1.0)
        M = cv2.getRotationMatrix2D((cx, cy), -ang, sc) if ang else np.array([[sc, 0, 0], [0, sc, 0]], np.float64)
        if ang:
            M[0, 2] += W / 2 - cx; M[1, 2] += H / 2 - cy
        else:
            M[0, 2] = W / 2 - cx * sc; M[1, 2] = H / 2 - cy * sc
        frame = cv2.warpAffine(src, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        # ---- secondary motion on twos (12 fps): hair / beard / scarf / flame sway
        tq = math.floor(t * FLOW_FPS) / FLOW_FPS
        mo = cv2.warpAffine(hair, M, (W, H), flags=cv2.INTER_LINEAR)
        if mo.max() > 0.04:
            amp = 5.0 * min(zz, 1.9)
            dx = mo * amp * (np.sin(2 * math.pi * 0.9 * tq + ya * 0.045) + 0.5 * np.sin(2 * math.pi * 1.7 * tq + xa * 0.03 + 1.0))
            dy = mo * amp * 0.3 * np.sin(2 * math.pi * 1.2 * tq + xa * 0.05)
            frame = cv2.remap(frame, xa + dx, ya + dy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        if code in WATER:  # river ripples in the lower third
            r = np.clip((ya / H - 0.62) / 0.2, 0, 1)
            dy2 = r * 2.4 * np.sin(2 * math.pi * 0.7 * tq + xa * 0.02 + ya * 0.11)
            frame = cv2.remap(frame, xa + r * 1.2 * np.sin(2 * math.pi * 0.5 * tq + ya * 0.07), ya + dy2, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        # ---- emissive glow breathing (runes, eyes, energy)
        go = cv2.warpAffine(glow, M, (W, H), flags=cv2.INTER_LINEAR)
        if go.max() > 0.04:
            gain = 1.0 + go * (0.10 * math.sin(2 * math.pi * 1.1 * t) + 0.04 * math.sin(2 * math.pi * 3.3 * t + 2))
            frame = np.clip(frame.astype(np.float32) * gain[..., None], 0, 255).astype(np.uint8)
        # ---- storm: moving rain + lightning flicker
        if storm:
            fr = frame.astype(np.float32)
            r1 = rain_layer(t, rt1, 2300)[..., None].astype(np.float32) * 0.17; r2 = rain_layer(t, rt2, 1500)[..., None].astype(np.float32) * 0.10
            fr += (r1 + r2) * np.array([255, 235, 215], np.float32) / 255 * 0.9
            lg = lightning_gain(t, seed)
            if lg > 0.01:
                fr = fr * (1 + 0.35 * lg) + lg * np.array([40, 22, 12], np.float32)
            frame = np.clip(fr, 0, 255).astype(np.uint8)
        # ---- whip motion blur
        if sh.get('whip_in') and k < 5 or sh.get('whip_out') and k >= n - 5:
            frame = cv2.blur(frame, (41, 1))
        # ---- energy FX
        if fx_gen is not None:
            try:
                raw = next(fx_gen)
            except StopIteration:
                raw = None
            if raw is not None:
                fxa = np.frombuffer(raw, np.uint8).reshape(fx_gen_size[1], fx_gen_size[0], 3)[..., ::-1]
                frame = screen(frame, cv2.resize(np.ascontiguousarray(fxa), (W, H), interpolation=cv2.INTER_LINEAR))
        if fx2dir:
            pf = f'{fx2dir}/{k + 1:04d}.png'
            if os.path.exists(pf):
                im = cv2.imread(pf, cv2.IMREAD_UNCHANGED)
                if im is not None and im.shape[2] == 4:
                    im = cv2.resize(im, (W, H), interpolation=cv2.INTER_LINEAR)
                    a = im[..., 3:4].astype(np.float32) / 255
                    frame = np.clip(frame.astype(np.float32) * (1 - a) + im[..., :3].astype(np.float32) * a + im[..., :3].astype(np.float32) * a * 0.0, 0, 255).astype(np.uint8)
        if fb: frame = tone_flashback(frame, fb)
        fi = sh.get('fade_in') or 0
        if fi and k / FPS < fi:
            frame = (frame.astype(np.float32) * (k / FPS / fi)).astype(np.uint8)
        try:
            pr.stdin.write(frame.tobytes())
        except BrokenPipeError:
            break
    try: pr.stdin.close()
    except Exception: pass
    err = pr.stderr.read().decode(); pr.wait()
    if pr.returncode: raise RuntimeError('life clip %d: %s' % (sh['n'], err[-600:]))
    return out


fx_gen_size = (960, 540)
