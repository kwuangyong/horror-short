#!/usr/bin/env python3
"""Procedural score for apep-vs-thor-long, driven by sections.json + cues.json (written by anim/make_timeline.js):
125 BPM war drums, split-roll ratchets/locks/VS, beam charge+clash SFX on beam/beam-clash fx, whoosh on slash/orbs, pillar booms,
Impact Frame bass drops (#112,#176), music cut before the stinger, silence hold, thin wind bed under the whisper."""
import json, os, subprocess
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
sec = json.load(open(f"{HERE}/sections.json")); cu = json.load(open(f"{HERE}/cues.json"))
DUR = float(sec["duration"]); N = int(DUR * SR); rng = np.random.default_rng(11)
mix = np.zeros(N, dtype=np.float32)
def add(t0, sig):
    s0 = int(t0 * SR)
    if s0 >= N or s0 + len(sig) <= 0: return
    if s0 < 0: sig = sig[-s0:]; s0 = 0
    L = min(len(sig), N - s0); mix[s0:s0 + L] += sig[:L]
def hit(t0, amp=0.55, d=0.9, f0=115., f1=28.):
    tt = np.arange(int(d * SR)) / SR
    add(t0, amp * np.sin(2*np.pi*(f1+(f0-f1)*np.exp(-tt*8.5))*tt)*np.exp(-tt*4.2) + amp*0.28*rng.standard_normal(len(tt))*np.exp(-tt*20))
def beam(t0, d, amp=0.22, fb=160.):
    tt = np.arange(int(d * SR)) / SR; env = np.clip(np.minimum(tt/0.18, 1)*np.minimum((d-tt)/0.25, 1), 0, 1)
    add(t0, amp*env*(0.55*np.sin(2*np.pi*(fb+45*np.sin(2*np.pi*6*tt))*tt)+0.3*np.sin(2*np.pi*fb*2.02*tt)+0.2*rng.standard_normal(len(tt))))
def charge(t0, d=1.2, amp=0.2):      # rising plasma charge
    tt = np.arange(int(d * SR)) / SR; f = 90 + 900*(tt/d)**2
    add(t0, amp*(tt/d)*(np.sin(2*np.pi*np.cumsum(f)/SR)+0.3*rng.standard_normal(len(tt))))
def whoosh(t0, d=0.45, amp=0.26, f0=180., f1=950.):
    tt = np.arange(int(d * SR)) / SR; env = np.sin(np.pi*tt/d)**1.4
    add(t0, amp*env*(0.4*np.sin(2*np.pi*(f0+(f1-f0)*tt/d)*tt)+0.6*rng.standard_normal(len(tt))))
cut = cu["musicCut"]; beat = 60/125
# sub drone + drums (3.0 .. cut), VS/story lighter
t = np.arange(N)/SR
env = np.where(t < cut, 1.0, np.exp(-np.clip(t-cut, 0, 3)*40))
mix += (0.12*np.sin(2*np.pi*36.7*t)+0.06*np.sin(2*np.pi*55*t+0.3*np.sin(2*np.pi*0.2*t))+0.035*np.sin(2*np.pi*73.4*t))*env
skip = [(b-0.5, b+0.9) for b in cu["bassDrops"]]
ch = cu["chapters"]; aw = cu["awaken"]
def layer(tb):          # per-chapter drum level: drone->drums, drive, sparse then burst at the belt awakening, all in, soft ending
    if tb < cu["story"]: return 0.55
    if tb < ch[1]: return 0.6
    if tb < ch[2]: return 0.45
    if tb < ch[4]: return 0.8
    if tb < ch[5]: return 0.95
    if tb < ch[6]: return 1.0
    if tb < aw: return 0.35
    if tb < ch[7]: return 1.1
    if tb < cu["soft"] - 8: return 1.15
    return 0.4
for k in range(int(cut/beat)):
    tb = k*beat
    if tb < 3.0 or any(a < tb < b for a, b in skip): continue
    L = layer(tb)
    if ch[6] <= tb < aw and k % 4: continue
    tt = np.arange(int(0.28*SR))/SR; acc = (1.0 if k%4==0 else 0.68 if k%2==0 else 0.38) * L
    add(tb, acc*0.25*np.sin(2*np.pi*(98*np.exp(-tt*14)+38)*tt)*np.exp(-tt*11.5))
    if k%2==1 and ch[4] <= tb < ch[6] or (ch[7] <= tb < cut-8 and k%2==1): add(tb, 0.07*rng.standard_normal(int(0.1*SR))*np.exp(-np.arange(int(0.1*SR))/(0.02*SR)))
    if k%4==2 and tb >= cu["story"]: add(tb, 0.09*L*rng.standard_normal(int(0.14*SR))*np.exp(-np.arange(int(0.14*SR))/(0.04*SR)))
# pads: golden FB-1 pad, cold FB-2 pad, rising strings ch4->ch5, dark dim before clash 1, full strings ch7
def pad(a, b, freqs, amp, rise=False):
    n = int((b-a)*SR); tt = np.arange(n)/SR; e = np.minimum(1, np.minimum(tt/1.5, (b-a-tt)/1.5)).clip(0)
    if rise: e = e*(0.3+0.7*tt/(b-a))
    sig = sum(np.sin(2*np.pi*f*tt+0.4*np.sin(2*np.pi*0.3*tt)) + 0.4*np.sin(2*np.pi*f*2.01*tt) for f in freqs)/len(freqs)
    add(a, amp*e*sig)
pad(cu["fb1"][0], cu["fb1"][1], [220, 277.2, 329.6], 0.07)
pad(cu["fb2"][0], cu["fb2"][1], [196, 233.1, 293.7], 0.05)
pad(ch[3]+8, ch[5]+20, [146.8, 220, 293.7], 0.06, True)
pad(ch[6], aw, [110, 130.8], 0.045)
pad(aw, ch[7]+25, [146.8, 220, 293.7, 440], 0.08, True)
pad(ch[7]+25, cut-8, [110, 164.8, 220], 0.07)
# the Impact-frame riser into each bass drop + smaller hits
for b in cu["bassDrops"]: charge(b-1.3, 1.2, 0.18)
for h in cu.get("hits", []): hit(h, 0.55, 1.1, 130., 28.)
# hook
beam(0.05, 1.0, 0.26, 175.); hit(0.05, 0.6, 1.0, 120., 26.); hit(1.9, 0.5); whoosh(2.3, 0.7, 0.3, 900., 140.)
# split-roll
for tr in np.arange(3.05, 4.1, 0.085): hit(tr, 0.13, 0.05, 420., 180.)
hit(cu["lockL"], 0.62, 0.65, 110., 32.); hit(cu["mi"][0], 0.5, 0.55, 100., 30.)
for tr in np.arange(cu["emerge"]["L"][1]+0.1, cu["lockR"], 0.085): hit(tr, 0.13, 0.05, 460., 210.)
hit(cu["lockR"], 0.62, 0.65, 130., 36.); hit(cu["gi"][0], 0.5, 0.55, 140., 36.); hit(cu["vs"], 0.78, 1.1, 135., 26.)
# fx-driven SFX
for e in cu["fx"]:
    d = e.get("dur") or 1.0
    if e["type"] == "beam": charge(e["t0"], min(1.2, d*0.5)); beam(e["t0"]+min(1.2, d*0.5), max(0.6, d), 0.2, 150.)
    elif e["type"] == "beam-clash": beam(e["t0"], d, 0.26, 175.); beam(e["t0"], d, 0.14, 118.)
    elif e["type"] in ("slash", "orbs"): whoosh(e["t0"], 0.5, 0.26, 320., 1100.)
    elif e["type"] == "pillar": hit(e["t0"], 0.5, 0.9, 130., 32.)
for s in cu["shakes"]: hit(s, 0.3, 0.5, 90., 30.)
hit(cu["cordSnap"], 0.25, 0.3, 900., 400.)
for b in cu["bassDrops"]: hit(b, 0.95, 1.9, 140., 22.)          # IMPACT FRAME BASS DROPS
# stinger: wind bed after the cut, nothing at the hold; thin dread drone under the whisper
s0 = int((cut+0.4)*SR)
wind = np.convolve(rng.standard_normal(N-s0), np.ones(48)/48, mode="same")*0.03
fade = np.minimum(1, np.arange(N-s0)/(2*SR)); mix[s0:] += wind*fade
mix = np.clip(mix, -0.95, 0.95)
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","pipe:0",f"{HERE}/music.wav"], input=mix.tobytes(), check=True)
print("music.wav", DUR, "cut", cut, "bass", cu["bassDrops"])
