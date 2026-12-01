#!/usr/bin/env python3
"""Procedural cinematic Christmas Midnight Mass horror-battle soundtrack (~125 BPM war drums,
cathedral bell chimes, Impact Frame Bass drop, hard-cut silence before extended cliffhanger whisper)."""
import json, os, subprocess
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
sec = json.load(open(f"{HERE}/sections.json", encoding="utf-8"))
DUR = float(sec["duration"])
N = int(DUR * SR)
t = np.arange(N, dtype=np.float32) / SR
rng = np.random.default_rng(9)

all_u = [u for lst in sec["sections"].values() for u in lst]
by_id = {u["id"]: u for u in all_u}

false_peace = [u for u in all_u if "midnight mass began" in u["text"].lower()]
t_cut = (false_peace[0]["t1"] + 0.35) if false_peace else (DUR - 10.0)
climax_u = [u for u in all_u if "driven by the gold" in u["text"].lower()]
t_climax = (climax_u[0]["t0"] - 1.2) if climax_u else (t_cut - 18.0)
story_u = [u for u in all_u if "christmas midnight mass" in u["text"].lower()]
t_story = (story_u[0]["t0"] - 0.5) if story_u else 23.0

mix = np.zeros(N, dtype=np.float32)

# 1. Dark cathedral sub drone
drone = 0.14 * np.sin(2 * np.pi * 36.7 * t) + 0.08 * np.sin(2 * np.pi * 55.0 * t + 0.4 * np.sin(2 * np.pi * 0.25 * t))
env_cut = np.where(t < t_cut, 1.0, np.exp(-np.minimum(t - t_cut, 5.0) * 18.0))
mix += drone * env_cut

# 2. 125 BPM war drums + subtle midnight church bell toll every 8 beats
beat = 60.0 / 125.0
for k in range(int(t_cut / beat)):
    tb = k * beat
    if 2.8 <= tb < t_cut:
        s0 = int(tb * SR)
        L = min(int(0.28 * SR), N - s0)
        if L <= 0:
            continue
        tt = np.arange(L, dtype=np.float32) / SR
        accent = 1.0 if (k % 4 == 0) else 0.55
        if tb < t_story:
            accent *= 0.65
        kick = accent * 0.28 * np.sin(2 * np.pi * (95.0 * np.exp(-tt * 14.0) + 38.0) * tt) * np.exp(-tt * 11.0)
        mix[s0 : s0 + L] += kick
        if k % 8 == 0 and tb >= t_story:
            bell = 0.055 * (np.sin(2 * np.pi * 440.0 * tt) + 0.5 * np.sin(2 * np.pi * 880.0 * tt)) * np.exp(-tt * 6.0)
            mix[s0 : s0 + L] += bell

# 3. Impact hits & Bass drops
def add_hit(t0, amp=0.55, dur_s=0.9, f0=110.0, f1=28.0):
    s0 = int(t0 * SR)
    L = min(int(dur_s * SR), N - s0)
    if s0 < 0 or L <= 0:
        return
    tt = np.arange(L, dtype=np.float32) / SR
    sub = amp * np.sin(2 * np.pi * (f1 + (f0 - f1) * np.exp(-tt * 9.0)) * tt) * np.exp(-tt * 4.5)
    noise = amp * 0.25 * rng.standard_normal(L).astype(np.float32) * np.exp(-tt * 22.0)
    mix[s0 : s0 + L] += sub + noise

add_hit(1.0, 0.65, 0.8)                 # Hook impact
add_hit(4.4, 0.45, 0.4)                 # Lock L
add_hit(13.4, 0.45, 0.4)                # Lock R
add_hit(21.8, 0.60, 0.6)                # VS slam
if 9 in by_id:
    add_hit(by_id[9]["t0"], 0.55, 0.7)  # Church Grim silver pillar arrival
if 14 in by_id:
    add_hit(by_id[14]["t0"], 0.50, 0.7) # Coffin spires rise
if 17 in by_id:
    add_hit(by_id[17]["t0"], 0.55, 0.8) # Gold coin + beam clash
add_hit(t_climax, 0.85, 1.6, 130.0, 24.0)  # Climax Impact Frame BASS DROP!

# 4. Eerie whisper wind bed after hard-cut
s_cut = int(t_cut * SR)
if s_cut < N:
    L = N - s_cut
    wind = rng.standard_normal(L).astype(np.float32)
    k_lp = np.ones(40, dtype=np.float32) / 40.0
    wind = np.convolve(wind, k_lp, mode="same") * 0.035
    mix[s_cut:] += wind

mix = np.clip(mix, -0.95, 0.95)
subprocess.run(
    ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0", f"{HERE}/music.wav"],
    input=mix.tobytes(), check=True,
)
print(f"Wrote music.wav: {DUR:.2f}s (hard-cut at {t_cut:.2f}s, bass drop at {t_climax:.2f}s)")
