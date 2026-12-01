#!/usr/bin/env python3
"""render_v3.py — Calm, cinematic 2.5D Dark Gothic Painterly renderer for Dullahan vs Church Grim.
Uses high-res 9:16 illustrated plates with gentle Ken Burns pan/zoom (1.0 -> 1.05), smooth crossfades,
animated falling snow, clean Bebas Neue title cards, and burned-in dynamic captions."""
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageEnhance

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
ASSETS = os.path.join(HERE, "assets")
AUDIO = os.path.join(HERE, "audio-anim")
BUILD = os.path.join(HERE, "build_v3")
os.makedirs(BUILD, exist_ok=True)

W, H = 540, 960  # Render at 540x960 then upscale Lanczos to 1080x1920 in ffmpeg
FPS = 30

sec = json.load(open(os.path.join(AUDIO, "sections.json"), encoding="utf-8"))
DUR = float(sec["duration"])
all_u = [u for lst in sec["sections"].values() for u in lst]
U = {u["id"]: u for u in all_u}

def find_t0(substr, default):
    for u in all_u:
        if substr.lower() in u["text"].lower():
            return u["t0"]
    return default

t_hook1 = 0.0
t_hook2 = find_t0("headless", 1.5)
t_hook3 = 3.0
t_intro_m = find_t0("i am the dullahan", 4.5)
t_intro_g = find_t0("i am the church", 12.0)
t_story1 = find_t0("candlelit", 20.0)
t_story2 = find_t0("hoofbeats", 25.0)
t_block = find_t0("shielding", 32.0)
t_beat1a = find_t0("no iron gate", 40.0)
t_beat1b = find_t0("sacrificial", 50.0)
t_beat2a = find_t0("dark bone", 60.0)
t_beat2b = find_t0("tolling", 68.0)
t_beat3a = find_t0("cornered", 78.0)
t_beat3b = find_t0("gold coin", 86.0)
t_climax = find_t0("blinded by gold", 93.0)
t_after = find_t0("christmas carols", 82.0)
t_closed = find_t0("church doors", 112.0)
t_whisper = find_t0("midnight mass is not over", DUR - 6.0)

# Load & pre-scale plates slightly larger (1.12x) for smooth pan/zoom without borders
def load_plate(name, dark=1.0):
    p = os.path.join(ASSETS, name)
    im = Image.open(p).convert("RGB")
    if dark != 1.0:
        im = ImageEnhance.Brightness(im).enhance(dark)
    tw, th = int(W * 1.12), int(H * 1.12)
    return im.resize((tw, th), Image.Resampling.LANCZOS)

plates = {
    "church": load_plate("church_gate.jpg"),
    "dullahan": load_plate("dullahan_intro.jpg"),
    "grim": load_plate("grim_intro.jpg"),
    "clash": load_plate("whip_clash.jpg"),
    "bell": load_plate("midnight_bell.jpg"),
    "gold": load_plate("gold_climax.jpg"),
    "after": load_plate("church_gate.jpg", dark=0.92),
    "cliff": load_plate("dullahan_intro.jpg", dark=0.58),
}

# Build calm shot timeline: (t0, t1, plate_key, z0, z1, px0, py0, px1, py1, title, title_col)
SHOTS = [
    (0.0, t_hook2, "church", 1.00, 1.04, 0, -10, 0, 10, "CHRISTMAS MIDNIGHT MASS", "#ffd866"),
    (t_hook2, t_hook3, "dullahan", 1.00, 1.05, -12, 0, 12, 0, None, None),
    (t_hook3, t_intro_m, "grim", 1.02, 1.06, 10, 0, -10, 0, "WHO OWNS THE THRESHOLD?", "#b8dcff"),
    (t_intro_m, t_intro_g, "dullahan", 1.00, 1.05, 0, 12, 0, -12, "THE DULLAHAN", "#ff3848"),
    (t_intro_g, t_story1, "grim", 1.00, 1.05, 0, 12, 0, -12, "CHURCH GRIM", "#b8dcff"),
    (t_story1, t_story2, "church", 1.00, 1.04, -10, 10, 10, -5, None, None),
    (t_story2, t_block, "dullahan", 1.01, 1.06, -15, 5, 15, -5, None, None),
    (t_block, t_beat1a, "clash", 1.00, 1.05, 12, 0, -12, 0, None, None),
    (t_beat1a, t_beat1b, "clash", 1.03, 1.07, -10, 8, 10, -8, None, None),
    (t_beat1b, t_beat2a, "grim", 1.01, 1.05, 0, 10, 0, -10, None, None),
    (t_beat2a, t_beat2b, "bell", 1.00, 1.04, -10, 15, 0, 0, None, None),
    (t_beat2b, t_beat3a, "bell", 1.04, 1.00, 0, -15, 0, 5, None, None),
    (t_beat3a, t_beat3b, "dullahan", 1.02, 1.06, 0, 10, 0, -10, None, None),
    (t_beat3b, t_climax, "gold", 1.00, 1.05, 0, 18, 0, -5, None, None),
    (t_climax, t_after, "gold", 1.05, 1.01, 0, -10, 0, 5, None, None),
    (t_after, t_closed, "after", 1.00, 1.04, 8, 8, -8, -8, None, None),
    (t_closed, t_whisper - 1.5, "after", 1.02, 1.05, -8, 0, 8, 0, None, None),
    (t_whisper - 1.5, DUR, "cliff", 1.00, 1.05, 0, 8, 0, -10, "CAN ONE GRIM STOP THE DEATH COACH?", "#ff3848"),
]

# Load font
font_path = "/usr/share/fonts/truetype/bebas-neue/BebasNeue-Regular.ttf"
if not os.path.exists(font_path):
    font_path = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_TITLE = ImageFont.truetype(font_path, 42)
FONT_CTA = ImageFont.truetype(font_path, 30)

# Snow particles (deterministic)
rng = np.random.default_rng(123)
N_SNOW = 75
snow_x = rng.uniform(0, W, N_SNOW)
snow_y = rng.uniform(0, H, N_SNOW)
snow_vy = rng.uniform(28, 68, N_SNOW)
snow_vx = rng.uniform(-10, 12, N_SNOW)
snow_r = rng.uniform(1.2, 2.8, N_SNOW)

def render_shot_frame(plate_im, z, px, py):
    pw, ph = plate_im.size
    cw, ch = int(W / z), int(H / z)
    cx = pw // 2 + int(px)
    cy = ph // 2 + int(py)
    x0 = max(0, min(pw - cw, cx - cw // 2))
    y0 = max(0, min(ph - ch, cy - ch // 2))
    crop = plate_im.crop((x0, y0, x0 + cw, y0 + ch))
    return crop.resize((W, H), Image.Resampling.BILINEAR)

def get_shot(t):
    for idx, s in enumerate(SHOTS):
        if t < s[1] or idx == len(SHOTS) - 1:
            return idx, s
    return len(SHOTS) - 1, SHOTS[-1]

total_frames = int(DUR * FPS)
print(f"Rendering {total_frames} frames ({DUR:.2f}s @ {FPS}fps)...")

# Pipe raw RGB24 frames directly to ffmpeg (fast, zero disk clutter!)
cmd = [
    "ffmpeg", "-v", "error", "-y",
    "-f", "rawvideo", "-vcodec", "rawvideo", "-s", f"{W}x{H}", "-pix_fmt", "rgb24", "-r", str(FPS), "-i", "pipe:0",
    "-i", os.path.join(AUDIO, "mix-test.mp3"),
    "-vf", f"scale=1080:1920:flags=lanczos,ass={os.path.join(BUILD, 'captions.ass')}",
    "-r", str(FPS), "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "192k", "-shortest",
    os.path.join(HERE, "dullahan-vs-church-grim.mp4"),
]
proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)

XFADE = 0.35
for f in range(total_frames):
    t = f / FPS
    idx, s = get_shot(t)
    t0, t1, pk, z0, z1, px0, py0, px1, py1, title, tcol = s
    u = min(1.0, max(0.0, (t - t0) / max(0.01, t1 - t0)))
    # Smooth ease in-out
    eu = u * u * (3 - 2 * u)
    im = render_shot_frame(plates[pk], z0 + (z1 - z0) * eu, px0 + (px1 - px0) * eu, py0 + (py1 - py0) * eu)

    # Smooth crossfade from previous shot
    if idx > 0 and (t - t0) < XFADE:
        ps = SHOTS[idx - 1]
        pu = 1.0
        pim = render_shot_frame(plates[ps[2]], ps[4], ps[7], ps[8])
        alpha = (t - t0) / XFADE
        im = Image.blend(pim, im, alpha)

    # Single clean flash on Triple Hook snapback & Gold Coin climax
    if abs(t - t_hook3) < 0.08 or abs(t - t_climax) < 0.10:
        im = ImageEnhance.Brightness(im).enhance(1.85)

    draw = ImageDraw.Draw(im, "RGBA")
    # Subtle top/bottom vignette for readability
    draw.rectangle([0, 0, W, 110], fill=(4, 6, 14, 110))
    draw.rectangle([0, H - 180, W, H], fill=(4, 6, 14, 130))

    # Falling snow
    for k in range(N_SNOW):
        sx = (snow_x[k] + snow_vx[k] * t) % W
        sy = (snow_y[k] + snow_vy[k] * t) % H
        rr = snow_r[k]
        draw.ellipse([sx - rr, sy - rr, sx + rr, sy + rr], fill=(235, 242, 255, 165))

    # Clean Title / CTA overlay (auto-fit width so it never clips)
    if title:
        fsize = 26 if len(title) > 26 else 36
        y_pos = H - 140 if idx == len(SHOTS) - 1 else 78
        if idx == len(SHOTS) - 1 and t < t_whisper + 1.5:
            pass
        else:
            fnt = ImageFont.truetype(font_path, fsize)
            bbox = draw.textbbox((0, 0), title, font=fnt)
            while (bbox[2] - bbox[0]) > (W - 44) and fsize > 16:
                fsize -= 2
                fnt = ImageFont.truetype(font_path, fsize)
                bbox = draw.textbbox((0, 0), title, font=fnt)
            tw = bbox[2] - bbox[0]
            tx = (W - tw) // 2
            draw.text((tx + 2, y_pos + 2), title, font=fnt, fill=(0, 0, 0, 210))
            draw.text((tx, y_pos), title, font=fnt, fill=tcol)

    proc.stdin.write(im.tobytes())

proc.stdin.close()
ret = proc.wait()
if ret != 0:
    sys.exit(ret)
print("Done rendering dullahan-vs-church-grim.mp4!")
