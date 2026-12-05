#!/usr/bin/env python3
"""hydra-vs-karasu-tengu voice (OFFLINE Kokoro-82M: Bing edge-tts host is blocked in this sandbox -> docs/07 s.12 fallback).
Per-sentence clips -> clips/u_NN.wav + units.json (word times = syllable-proportional estimate over the trimmed clip).
Voices: narrator am_onyx/bm_george -> deep; hydra 4-layer (main -3.5st, whisper +40ms, hiss/rasp, shadow -7st, water gurgle + water echo);
hydra_whisper (FW1/FW4, dry close breath); tengu (bm_lewis/am_onyx, -3st, hall); tengu_hoarse (FW2, grit); kid (af_nicole whisper, +2st).
Usage: python3 make_voice.py [--speed 1.0]"""
import json, os, re, subprocess, argparse
import numpy as np
from kokoro_onnx import Kokoro
ap = argparse.ArgumentParser(); ap.add_argument("--speed", type=float, default=1.0); a = ap.parse_args()
HERE = os.path.dirname(os.path.abspath(__file__)); SCRIPT = f"{HERE}/../script-anim.md"
ROOT = os.path.abspath(f"{HERE}/../../.."); CL = f"{HERE}/clips"; os.makedirs(CL, exist_ok=True)
C = os.path.expanduser("~/.cache/horror-short/kokoro")
K = Kokoro(f"{C}/kokoro-v1.0.onnx", f"{C}/voices-v1.0.bin")
def blend(spec):
    v = None; tw = 0
    for p in spec.split(","):
        n, w = p.split(":"); w = float(w); s = K.get_voice_style(n) * w; v = s if v is None else v + s; tw += w
    return (v / tw).astype(np.float32)
#            voice blend                        speed factor (x global)
VOICES = {"hydra_intro": (None, 0.84), "tengu_intro": (None, 0.82), "narrator": ("am_onyx:0.6,bm_george:0.4", 1.0),
          "hydra": ("bm_george:0.7,am_onyx:0.3", 0.84), "hydra_whisper": ("bm_george:1.0", 0.78),
          "tengu": ("bm_lewis:0.5,am_onyx:0.5", 0.82), "tengu_hoarse": ("bm_lewis:1.0", 0.78),
          "kid": ("af_nicole:0.6,af_sky:0.4", 0.85)}
VS = {k: blend(v[0]) for k, v in VOICES.items() if v[0]}
VS["hydra_intro"] = VS["tengu_intro"] = blend("am_onyx:0.6,bm_george:0.4")   # clean blend, no distortion
OLD = {u["text"]: u["dur"] for u in json.load(open(f"{HERE}/units.json"))} if os.path.exists(f"{HERE}/units.json") else {}
SR = 24000
# ---- parse script: shot times, dialogue lines ----
shots = {}; items = []; sec = -1; started = False; last_shot = None
for line in open(SCRIPT, encoding="utf-8"):
    m = re.match(r"\[SHOT #(\d+) ([\d.]+) ", line)
    if m: shots[int(m.group(1))] = float(m.group(2)); last_shot = int(m.group(1))
    if line.startswith("## "): started = True; sec += 1
    if started and line.startswith(">"):
        raw = line.lstrip("> ").strip(); notes = " ".join(re.findall(r"\(([^)]*)\)", raw)).lower()
        body = re.sub(r"\([^)]*\)\s*", "", raw).replace("*", "").replace('"', "").replace("…", "...").strip()
        if "hydra" in notes: spk = "hydra_whisper" if "whisper" in notes else "hydra"
        elif "tengu" in notes: spk = "tengu_hoarse" if "hoarse" in notes else "tengu"
        elif "kid" in notes: spk = "kid"
        else: spk = "narrator"
        if sec == 1 and spk in ("hydra", "tengu"): spk += "_intro"
        if body: items.append({"section": sec, "text": body, "speaker": spk, "prev": last_shot})
# next-shot lookup: narration line anchors on the next [SHOT]; voice lines on the shot just above them (+ offset)
lines = open(SCRIPT, encoding="utf-8").read().splitlines(); nxt = {}; cur = None
order = []
for i, l in enumerate(lines):
    if l.startswith(">") and started:
        j = i + 1
        while j < len(lines) and not lines[j].startswith("[SHOT"): j += 1
        mm = re.match(r"\[SHOT #(\d+)", lines[j]) if j < len(lines) else None
        order.append(int(mm.group(1)) if mm else None)
# only '>' lines after the first '## ' (same filter as items)
first = next(i for i, l in enumerate(lines) if l.startswith("## ")); order = [o for i, o in zip([i for i, l in enumerate(lines) if l.startswith(">")], order) if i > first]
OFF = {"I see you watching": ("prev", 0.35), "Never drink": ("prev", 0.35), "Thank you": ("prev", 0.25), "Nine mouths": ("prev", 0.15),
       "Cut more": ("prev", 0.2), "Thirsty": ("prev", 3.0), "The kid took one black": ("prev", 0.5),
       "I am the Lernaean": ("prev", 0.2), "I am Karasu": ("prev", 0.2)}
units = []
for it, nx in zip(items, order):
    mode, off = next((v for k, v in OFF.items() if it["text"].startswith(k)), ("next", -0.2))
    anc = (shots[it["prev"]] + off) if mode == "prev" else (shots[nx] + off if nx else None)
    for k, p in enumerate(re.split(r"(?<=[.?!])\s+", it["text"])):
        if p: units.append({"section": it["section"], "text": p, "speaker": it["speaker"], "line_first": k == 0, "anchor": round(anc, 2) if k == 0 and anc is not None else None})
def dur(p): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]))
def ff(*args): subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)
def trim(x):
    idx = np.where(np.abs(x) > 0.01)[0]; s0 = max(idx[0] - int(.02*SR), 0); return x[s0: idx[-1] + int(.06*SR)]
def wr(path, x): ff("-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0", path) if False else subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0", path], input=x.astype(np.float32).tobytes(), check=True)
def syl(w):
    w = re.sub(r"[^a-z]", "", w.lower()); n = len(re.findall(r"[aeiouy]+", w)); return max(n, 1)
def align(text, d):
    ws = text.split(); wt = [syl(w) + 0.35 * len(re.sub(r"[^A-Za-z]", "", w)) / 4 + (0.9 if re.search(r"[,.?!:]$", w) else 0) for w in ws]
    tot = sum(wt); t = 0; out = []
    for w, x in zip(ws, wt):
        seg = d * x / tot; pause = seg * 0.0
        out.append({"word": re.sub(r"[^A-Za-z'\-]", "", w) or w, "start": t, "end": t + seg * (0.85 if re.search(r"[,.?!:]$", w) else 0.95)}); t += seg
    return out
LIM = "alimiter=limit=0.89:level=0"
def char_fx(spk, raw, out):
    d = dur(raw)
    if spk == "narrator": subprocess.run(["bash", f"{ROOT}/tools/voice_fx.sh", raw, out, "deep"], check=True)
    elif spk == "hydra_intro":   # CLEAN: no pitch shift, no distortion; low shelf, whisper layer -20 dB (+40 ms), very light gurgle, short damp echo
        ff("-i", raw, "-f", "lavfi", "-t", f"{d+0.3:.2f}", "-i", "anoisesrc=c=brown:r=48000:a=0.9", "-filter_complex",
           "[0:a]aresample=48000,asplit=2[a][b];"
           "[a]equalizer=f=110:t=q:w=1:g=2,acompressor=threshold=-22dB:ratio=2:makeup=2[l0];"
           "[b]highpass=f=1800,lowpass=f=6000,adelay=40:all=1,volume=0.1[l1];"
           f"[1:a]bandpass=f=420:width_type=h:w=500,tremolo=f=9:d=0.9,volume=0.06,afade=t=in:d=0.1,afade=t=out:st={max(d-0.1,0):.2f}:d=0.3[g];"
           f"[l0][l1][g]amix=inputs=3:normalize=0:duration=first,aecho=0.8:0.5:60|120:0.15|0.08,volume=1.8,{LIM}", "-ar", "48000", out)
    elif spk == "tengu_intro":   # CLEAN: no pitch shift, whisper layer -20 dB, light hall
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,asplit=2[a][b];"
           "[a]equalizer=f=100:t=q:w=1:g=2,acompressor=threshold=-22dB:ratio=2:makeup=2[l0];"
           "[b]highpass=f=1800,lowpass=f=6000,adelay=40:all=1,volume=0.1[l1];"
           f"[l0][l1]amix=inputs=2:normalize=0:duration=first,aecho=0.85:0.7:90|210|380:0.25|0.16|0.1,volume=1.5,{LIM}", "-ar", "48000", out)
    elif spk == "hydra":   # mild: -2 st main, whisper +40 ms (-18 dB), shadow -5 st (-14 dB), wet echo; no crusher, no gurgle
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,asplit=3[a][b][e];"
           "[a]rubberband=pitch=0.8909:formant=preserved,equalizer=f=110:t=q:w=1:g=3,acompressor=threshold=-22dB:ratio=3:makeup=3[l0];"
           "[b]highpass=f=2200,lowpass=f=7000,adelay=40:all=1,volume=0.12[l1];"
           "[e]rubberband=pitch=0.7491,lowpass=f=900,volume=0.18[l3];"
           f"[l0][l1][l3]amix=inputs=3:normalize=0:duration=first,aecho=0.8:0.6:70|140|260:0.25|0.18|0.1,{LIM}", "-ar", "48000", out)
    elif spk == "hydra_whisper":   # dry close breath, +40 ms layer, no crusher
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,asplit=2[a][b];"
           "[a]rubberband=pitch=0.94,highpass=f=140,equalizer=f=6500:t=q:w=1:g=4,acompressor=threshold=-26dB:ratio=3:makeup=4[l0];"
           "[b]highpass=f=5000,lowpass=f=9000,adelay=40:all=1,volume=0.12[l1];"
           f"[l0][l1]amix=inputs=2:normalize=0:duration=first,volume=2.0,{LIM}", "-ar", "48000", out)
    elif spk in ("tengu", "tengu_hoarse"):
        h = spk == "tengu_hoarse"
        hall = "aecho=0.8:0.75:80|190|330:0.3|0.2|0.12" if h else "aecho=0.85:0.9:90|210|380|620:0.4|0.3|0.2|0.12"
        ff("-i", raw, "-af", f"aresample=48000,rubberband=pitch={'0.94' if h else '0.9'}:formant=preserved,equalizer=f=100:t=q:w=1:g=3,"
           f"highpass=f=100,acompressor=threshold=-22dB:ratio=3:makeup=4,{hall},volume=1.1,{LIM}", "-ar", "48000", out)
    else:  # kid
        ff("-i", raw, "-af", "aresample=48000,rubberband=pitch=1.06:formant=preserved,highpass=f=170,equalizer=f=5500:t=q:w=1:g=3,"
           f"acompressor=threshold=-24dB:ratio=3:makeup=5,aecho=0.8:0.5:55:0.12,volume=2.0,{LIM}", "-ar", "48000", out)
STRETCH = {}
for i, u in enumerate(units):
    raw = f"{CL}/u_{i:02d}_raw.wav"; fx = f"{CL}/u_{i:02d}.wav"
    base = a.speed * VOICES[u["speaker"]][1] * (1.35 if u["section"] == 1 else 1.12 if u["speaker"] == "narrator" else 1.08)
    tgt = OLD.get(u["text"]); sp = base; first_r = None
    for it in range(4):   # choose Kokoro speed so the final clip lands 0-4% under its old length (no atempo/stretch afterwards)
        audio, _ = K.create(u["text"], voice=VS[u["speaker"]], speed=sp, lang="en-us")
        x = trim(audio); wr(raw, x); char_fx(u["speaker"], raw, fx)
        if not tgt: break
        r = dur(fx) / tgt
        if first_r is None: first_r = r
        if 0.955 <= r <= 1.0: break
        sp *= r / 0.98
    if tgt and dur(fx) < tgt: ff("-i", fx, "-af", f"apad=whole_dur={tgt:.4f}", "-ar", "48000", fx + ".t.wav"); os.replace(fx + ".t.wav", fx)
    elif tgt and dur(fx) > tgt + 0.003: ff("-i", fx, "-af", f"atrim=0:{tgt:.4f},afade=t=out:st={tgt-0.05:.4f}:d=0.05", "-ar", "48000", fx + ".t.wav"); os.replace(fx + ".t.wav", fx)
    d = dur(fx); u.update(file=os.path.basename(fx), dur=d, words=align(u["text"], d)); STRETCH[i] = (round(sp/base, 3), round(r, 3) if tgt else None)
    print(i, u["speaker"], round(d, 2), "speed x%.3f" % (sp/base), u["anchor"], u["text"][:40], flush=True)
json.dump(units, open(f"{HERE}/units.json", "w"), indent=1, ensure_ascii=False)
json.dump(shots, open(f"{HERE}/shots.json", "w"))
