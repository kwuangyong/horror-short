#!/usr/bin/env python3
"""Procedural cinematic Norse-vs-Greek battle soundtrack for Sköll vs Apollo:
- Hook beam-clash + Impact Frame Bass Drop + rewind glitch sweep (0-3s)
- Split-Roll ratchet + lock slams + VS explosion
- 125 BPM war drums + Nordic sub-drone + Golden Lyre chime resonance
- Plasma/solar beam charge & clash SFX + Ironwood seismic rumble
- Climax Speed Ramp + Bass Drop + Hard-cut silence before extended C8 whisper."""
import json, os, subprocess
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
sec = json.load(open(f"{HERE}/sections.json", encoding="utf-8"))
DUR = float(sec["duration"])
N = int(DUR * SR)
t = np.arange(N, dtype=np.float32) / SR
rng = np.random.default_rng(10)

all_u = [u for lst in sec["sections"].values() for u in lst]
def find_t(substr, fallback, field="t0"):
    m = [u for u in all_u if substr in u["text"].lower()]
    return float(m[0][field]) if m else fallback

t_skoll_in = find_t("i am sk", 4.85, "t0")
t_skoll_end = find_t("devour you", 10.6, "t1")
t_apollo_in = find_t("i am apollo", 12.7, "t0")
t_apollo_end = find_t("shadow beast", 18.8, "t1")
t_story = find_t("blood dusk", 21.2, "t0")
t_descend = find_t("pillar of golden", 36.0, "t0")
t_volley = find_t("silver bow", 44.0, "t0")
t_ironwood = find_t("slammed the stone", 58.0, "t0")
t_howl = find_t("stained the heavens", 66.0, "t0")
t_devour = find_t("feed me your light", 75.0, "t0")
t_lyre = find_t("golden lyre", 91.0, "t0")
t_plague = find_t("taste the plague", 99.0, "t0")
t_climax = find_t("wolf built to eat", 107.0, "t0") - 0.65
t_dawn = find_t("warm morning", 114.0, "t0")
t_peace_end = find_t("quiet mountain", DUR - 10.5, "t1")
t_cut = t_peace_end + 0.35

mix = np.zeros(N, dtype=np.float32)

def add_slice(t0, sig):
    s0 = int(t0 * SR)
    if s0 >= N or len(sig) == 0:
        return
    if s0 < 0:
        sig = sig[-s0:]
        s0 = 0
    L = min(len(sig), N - s0)
    if L > 0:
        mix[s0 : s0 + L] += sig[:L]

def add_hit(t0, amp=0.58, dur_s=0.9, f0=115.0, f1=28.0):
    L = int(dur_s * SR)
    tt = np.arange(L, dtype=np.float32) / SR
    sub = amp * np.sin(2 * np.pi * (f1 + (f0 - f1) * np.exp(-tt * 8.5)) * tt) * np.exp(-tt * 4.2)
    noise = amp * 0.28 * rng.standard_normal(L).astype(np.float32) * np.exp(-tt * 20.0)
    add_slice(t0, sub + noise)

def add_beam(t0, dur_s=1.8, amp=0.22, f_base=160.0):
    L = int(dur_s * SR)
    tt = np.arange(L, dtype=np.float32) / SR
    env = np.minimum(tt / 0.18, 1.0) * np.minimum((dur_s - tt) / 0.25, 1.0)
    env = np.clip(env, 0.0, 1.0)
    sig = amp * env * (
        0.55 * np.sin(2 * np.pi * (f_base + 45.0 * np.sin(2 * np.pi * 6.0 * tt)) * tt)
        + 0.30 * np.sin(2 * np.pi * (f_base * 2.02) * tt)
        + 0.20 * rng.standard_normal(L).astype(np.float32)
    )
    add_slice(t0, sig)

def add_whoosh(t0, dur_s=0.45, amp=0.26, f0=180.0, f1=950.0):
    L = int(dur_s * SR)
    tt = np.arange(L, dtype=np.float32) / SR
    env = np.sin(np.pi * tt / dur_s) ** 1.4
    freq = f0 + (f1 - f0) * (tt / dur_s)
    sig = amp * env * (0.4 * np.sin(2 * np.pi * freq * tt) + 0.6 * rng.standard_normal(L).astype(np.float32))
    add_slice(t0, sig)

def add_lyre_chord(t0, amp=0.26):
    # Radiant Greek pentatonic/Dorian harp chord (D4-A4-D5-F#5-A5-D6)
    freqs = [293.66, 440.0, 587.33, 739.99, 880.0, 1174.66]
    for idx, f in enumerate(freqs):
        L = int(2.6 * SR)
        tt = np.arange(L, dtype=np.float32) / SR
        pl = (amp / 3.2) * (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(2 * np.pi * 2 * f * tt)) * np.exp(-tt * 2.1)
        add_slice(t0 + idx * 0.075, pl)

# 1. Sub-drone (fades to warm dawn after t_dawn, hard cuts at t_cut)
env_battle = np.where(t < t_dawn, 1.0, np.where(t < t_cut, 0.45, np.exp(-np.clip(t - t_cut, 0.0, 5.0) * 22.0)))
drone = (
    0.13 * np.sin(2 * np.pi * 36.7 * t)
    + 0.07 * np.sin(2 * np.pi * 55.0 * t + 0.35 * np.sin(2 * np.pi * 0.22 * t))
    + 0.04 * np.sin(2 * np.pi * 73.4 * t)
)
mix += drone * env_battle

# 2. 125 BPM war drums (3.0s to t_dawn, dropping 1 bar right before climax bass drop)
beat = 60.0 / 125.0
for k in range(int(t_dawn / beat)):
    tb = k * beat
    if tb < 3.0:
        continue
    if abs(tb - (t_climax - 0.4)) < 0.7:
        continue  # 1-bar tension silence right before climax Impact Frame Bass Drop!
    L = int(0.28 * SR)
    tt = np.arange(L, dtype=np.float32) / SR
    accent = 1.0 if (k % 4 == 0) else (0.68 if (k % 2 == 0) else 0.38)
    if tb < t_story:
        accent *= 0.55
    kick = accent * 0.25 * np.sin(2 * np.pi * (98.0 * np.exp(-tt * 14.0) + 38.0) * tt) * np.exp(-tt * 11.5)
    add_slice(tb, kick)
    if k % 4 == 2 and tb >= t_story:
        # Metallic Norse/Greek percussion hit
        sn = 0.09 * rng.standard_normal(int(0.14 * SR)).astype(np.float32) * np.exp(-np.arange(int(0.14 * SR)) / (0.04 * SR))
        add_slice(tb, sn)

# 3. Hook (0-3s): beam-clash + Bass Drop + glitch rewind
add_beam(0.05, 1.15, 0.28, 175.0)
add_hit(1.12, 0.78, 1.0, 125.0, 25.0)
add_whoosh(2.25, 0.70, 0.32, 900.0, 140.0)

# 4. Split-Roll ratchets, locks, VS slam
for tr in np.arange(3.05, 4.15, 0.085):
    add_hit(tr, 0.14, 0.05, 420.0, 180.0)
add_hit(4.20, 0.62, 0.65, 110.0, 32.0)  # Lock L
add_hit(t_skoll_in, 0.50, 0.55, 100.0, 30.0)
for tr in np.arange(t_skoll_end + 0.45, t_apollo_in - 0.55, 0.085):
    add_hit(tr, 0.14, 0.05, 460.0, 210.0)
add_hit(t_apollo_in - 0.55, 0.62, 0.65, 130.0, 36.0)  # Lock R
add_hit(t_apollo_in, 0.50, 0.55, 140.0, 36.0)
add_hit(t_apollo_end + 0.35, 0.78, 1.1, 135.0, 26.0)  # VS slam!

# 5. Story power SFX synced to sections.json
add_hit(t_descend, 0.68, 0.9, 130.0, 32.0)     # Apollo solar pillar descent
add_whoosh(t_volley, 0.5, 0.25, 320.0, 1100.0) # Silver bow volley
add_whoosh(t_volley + 0.6, 0.45, 0.24, 340.0, 1150.0)
add_hit(t_ironwood, 0.72, 1.2, 95.0, 24.0)     # Ironwood spires rising
add_beam(t_howl, 1.8, 0.20, 130.0)             # Blood-sky howl & eclipse orbs
add_beam(t_devour - 0.8, 2.4, 0.24, 150.0)     # Sun-devouring total eclipse
add_hit(t_devour + 1.4, 0.72, 1.1, 105.0, 24.0)
add_lyre_chord(t_lyre + 0.2, 0.32)             # Golden Lyre Resonance!
add_beam(t_plague + 0.4, 2.8, 0.26, 170.0)     # Final Plague vs Eclipse beam-clash
add_hit(t_climax, 0.92, 1.8, 140.0, 22.0)      # CLIMAX IMPACT FRAME BASS DROP!
add_lyre_chord(t_dawn + 0.3, 0.18)             # Warm sunrise chord

# 6. Eerie low wind bed after hard-cut silence (for C8 creeping wolf-jaw reveal)
s_cut = int(t_cut * SR)
if s_cut < N:
    L = N - s_cut
    wind = rng.standard_normal(L).astype(np.float32)
    k_lp = np.ones(48, dtype=np.float32) / 48.0
    wind = np.convolve(wind, k_lp, mode="same") * 0.032
    mix[s_cut:] += wind

mix = np.clip(mix, -0.95, 0.95)
subprocess.run(
    ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0", f"{HERE}/music.wav"],
    input=mix.tobytes(), check=True,
)
print(f"Wrote music.wav: {DUR:.2f}s (hard-cut={t_cut:.2f}s, climax_bass_drop={t_climax:.2f}s)")
