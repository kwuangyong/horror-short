#!/usr/bin/env python3
"""Skoll vs Apollo LONG v2: Kokoro narration + character voices -> voice-full.wav (408.2 s), voice-cues.csv.
Usage: python3 make_voice_long.py   (needs kokoro-onnx, ffmpeg; model in ~/.cache/horror-short/kokoro)"""
import csv, json, os, re, subprocess, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../../../tools"))
from tts_kokoro import resolve_voice, DEFAULT_CACHE

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "../../../../.."))
LEDGER = os.path.join(HERE, "../../shot-ledger-long.csv")
CL = os.path.join(HERE, "clips"); os.makedirs(CL, exist_ok=True)
FX = os.path.join(ROOT, "tools/voice_fx.sh")
SR = 48000; TOTAL = 408.2
SILENCE_STARTS = [240.2, 305.4, 393.2]   # script quiet zones (do not let speech run into them)
NARR = "bm_lewis"
k = Kokoro(str(DEFAULT_CACHE / "kokoro-v1.0.onnx"), str(DEFAULT_CACHE / "voices-v1.0.bin"))
V = {n: resolve_voice(k, s) for n, s in {
    "narr": NARR, "skoll": "bm_george:0.7,am_onyx:0.3", "apollo": "am_michael:0.6,bm_fable:0.4",
    "kid": "af_nicole", "whisper": "bm_george"}.items()}

def clean(t): return (t.replace("*", "").replace("Sköll", "Skoll").replace("Ragnarök", "Ragnarok")
                      .replace("Sól", "Sol").replace("…", "...").strip())

def synth(text, voice, speed):
    a, sr = k.create(clean(text), voice=V[voice], speed=speed, lang="en-us")
    tmp = os.path.join(CL, "_raw.wav"); sf.write(tmp, a, sr); return tmp

def ff(args): subprocess.run(["ffmpeg", "-v", "error", "-y"] + args, check=True)

def post(raw, out, kind):
    if kind == "narr":
        ff(["-i", raw, "-af", "aresample=48000,highpass=f=70,equalizer=f=120:t=q:w=1:g=2,"
            "acompressor=threshold=-22dB:ratio=3:attack=8:release=120:makeup=3,alimiter=limit=0.89", "-ar", "48000", out])
    elif kind == "skoll":   # deep + shadow layer + 40 ms whisper-layer offset + gravel
        subprocess.run(["bash", FX, raw, out + ".d.wav", "demon"], check=True, capture_output=True)
        ff(["-i", out + ".d.wav", "-filter_complex",
            "[0:a]asplit=2[a][b];[b]adelay=40,highpass=f=2000,volume=0.12,acrusher=bits=7:mix=0.4[w];"
            "[a][w]amix=inputs=2:normalize=0,alimiter=limit=0.89", "-ar", "48000", out]); os.remove(out + ".d.wav")
    elif kind == "apollo":  # resonant, reverberant, warm
        ff(["-i", raw, "-af", "aresample=48000,asetrate=48000*0.96,aresample=48000,highpass=f=90,equalizer=f=180:t=q:w=1:g=3,"
            "acompressor=threshold=-22dB:ratio=3:makeup=3,aecho=0.8:0.7:70|140|260:0.30|0.20|0.12,alimiter=limit=0.89", "-ar", "48000", out])
    elif kind == "kid":     # soft whisper, breathy
        ff(["-i", raw, "-af", "aresample=48000,asetrate=48000*1.08,aresample=48000,highpass=f=200,"
            "equalizer=f=5500:t=q:w=1:g=5,volume=0.55,aecho=0.8:0.5:50:0.12,alimiter=limit=0.89", "-ar", "48000", out])
    elif kind == "whisper": # dry close whisper, NO reverb
        ff(["-i", raw, "-af", "aresample=48000,asetrate=48000*0.88,aresample=48000,highpass=f=150,"
            "equalizer=f=5000:t=q:w=1:g=6,equalizer=f=250:t=q:w=1:g=3,acompressor=threshold=-26dB:ratio=4:makeup=6,"
            "alimiter=limit=0.89", "-ar", "48000", out])

def load(p):
    a, sr = sf.read(p, dtype="float32"); return a if a.ndim == 1 else a.mean(1)

rows = list(csv.DictReader(open(LEDGER, encoding="utf-8")))
lines = []   # (t_start, text, kind, chapter, shot, split_after_narr)
for r in rows:
    t = clean(r["loi_dan_ngan"].replace("“", '"')) if False else r["loi_dan_ngan"].strip()
    if not t: continue
    t0 = float(r["t_start"]); m = re.match(r"^\((\w+)'s voice[^)]*\)\s*(.*)$", t)
    if m:
        who = {"skoll": "skoll", "apollo": "apollo", "kid": "kid"}[m.group(1)]
        if "dry close whisper" in t: who = "whisper"
        lines.append([t0, m.group(2), who, r["chuong"], int(r["shot"]), None])
    elif "(skoll's voice" in t:
        a, b = t.split("(skoll's voice", 1)
        lines.append([t0, a.strip(), "narr", r["chuong"], int(r["shot"]), None])
        lines.append([None, b.split(")", 1)[1].strip(), "skoll", r["chuong"], int(r["shot"]), "after"])
    else:
        lines.append([t0, t, "narr", r["chuong"], int(r["shot"]), None])

starts = sorted(l[0] for l in lines if l[0] is not None)
def limit_for(t0):
    nxt = [s for s in starts if s > t0 + 0.01] + [TOTAL]
    sil = [s for s in SILENCE_STARTS if s > t0 + 0.01] + [TOTAL]
    return min(nxt[0], sil[0]) - 0.2

master = np.zeros(int(TOTAL * SR), np.float32)
cues = []; over = []
prev_end = None
for i, (t0, text, kind, ch, shot, after) in enumerate(lines):
    base = {"narr": 0.92, "skoll": 0.94, "apollo": 0.96, "kid": 0.95, "whisper": 0.86}[kind]
    sp = base; raw = synth(text, kind, sp)
    if after: t0 = prev_end + 0.25   # shout follows the narration part in same shot
    lim = limit_for(t0 if not after else t0 - 0.3)
    if after: lim = min(lim, 206.2 + 0.0)
    dur = len(load(raw)) / 24000.0
    cap = 1.3 if kind == 'narr' else 1.15
    while t0 + dur > lim and sp < cap:
        sp = round(min(sp + 0.02, cap), 2); raw = synth(text, kind, sp); dur = len(load(raw)) / 24000.0
    clip = os.path.join(CL, f"{i+1:03d}_s{shot}_{kind}.wav"); post(raw, clip, kind)
    a = load(clip)
    if kind == "narr" and not after:   # trim long reverb tails
        pass
    n = min(len(a), len(master) - int(t0 * SR)); o = int(t0 * SR); master[o:o + n] += a[:n]
    end = t0 + len(a) / SR; prev_end = end
    cues.append((text, kind, ch, shot, t0, end, sp))
    flag = ""
    if end > lim + 0.2 + 0.05: flag = "OVERFLOW"; over.append((shot, text, t0, end, lim + 0.2, sp))
    print(f"s{shot:3d} {kind:7s} {t0:7.2f}-{end:7.2f} lim {lim+0.2:7.2f} sp {sp} {flag}", flush=True)
os.remove(os.path.join(CL, "_raw.wav"))

peak = np.abs(master).max(); print("peak", peak)
sf.write(os.path.join(HERE, "voice-full.wav"), master, SR, subtype="PCM_24")
with open(os.path.join(HERE, "voice-cues.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f); w.writerow(["text", "speaker", "chapter", "shot", "t_start", "t_end", "kokoro_speed"])
    for c in cues: w.writerow([c[0], c[1], c[2], c[3], f"{c[4]:.2f}", f"{c[5]:.2f}", c[6]])
json.dump([{"text": c[0], "speaker": c[1], "shot": c[3], "t_start": round(c[4], 2), "t_end": round(c[5], 2)} for c in cues],
          open(os.path.join(HERE, "voice-timing.json"), "w"), indent=1, ensure_ascii=False)
json.dump(over, open(os.path.join(HERE, "overflow.json"), "w"), indent=1, ensure_ascii=False)
