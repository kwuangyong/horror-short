#!/usr/bin/env python3
"""Assemble clips/u_NN.wav -> voice_dark.wav, words.json, sections.json (apep-vs-thor-long, v3: no intro block, fast tempo).
Placement (K, KMIN): the script SHOT grid after the hook is compressed by K (default 0.90, tempo nhanh); every line sits at max(anchor grid time, previous end + gap).
Gaps: 0.25 s between sentences of one line, 0.28 s between lines (no extra silence). Extra 0.5 s breath before the lines that follow the breath beats #116 and #146
(the two climaxes: gaze, belt). The closing whisper follows HOLD s of silence (the cliffhanger). Prints the script-anchor -> real-time map used by make_timeline_v3.js."""
import json, os, subprocess, argparse
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser(); ap.add_argument("--k", type=float, default=0.90); ap.add_argument("--hold", type=float, default=8.0); ap.add_argument("--kmin", type=float, default=0.6); a = ap.parse_args()
SR = 48000
units = json.load(open(f"{HERE}/units.json", encoding="utf-8"))
GAP_IN, GAP_LINE, K, HOLD, KMIN = 0.25, 0.28, a.k, a.hold, a.kmin
prev_t0, prev_anchor = None, None
STORY0 = 3.05                      # first narration line (script 3.0 s, right after the hook)
BREATH = [(185.4, 187.7), (233.0, 235.3)]   # script times of the shots after the breath beats #116 and #146

def load_wav(path):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "pipe:1"], capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype=np.float32)

CURSOR = 0.0
placed, words_out, sections = [], [], {}
for idx, u in enumerate(units):
    i = u["id"]
    base = STORY0 + (u["anchor"] - 3.0) * K
    gap = GAP_LINE if u["line_first"] else GAP_IN
    extra = 0.5 if u["line_first"] and any(b0 - 0.05 <= u["anchor"] < b1 for b0, b1 in BREATH) else 0.0
    if idx == 0: t0 = STORY0
    elif u["speaker"] == "apep_whisper": t0 = CURSOR + HOLD
    else:
        t0 = max(base, CURSOR + gap + extra)
        if u["line_first"] and prev_t0 is not None: t0 = max(t0, prev_t0 + (u["anchor"] - prev_anchor) * KMIN)   # keep the shots of a dense stretch >= KMIN of their script length
    if u["line_first"]: prev_t0, prev_anchor = t0, u["anchor"]
    wav = load_wav(os.path.join(HERE, u["file"]))
    d = len(wav) / SR; t1 = t0 + d
    placed.append((t0, wav))
    for w, a0, b0 in u["words"]:
        words_out.append({"word": w, "start": round(t0 + a0, 3), "end": round(t0 + b0, 3), "speaker": u["speaker"], "spk": u["speaker"]})
    sections.setdefault(str(u["section"]), []).append({"id": i, "spk": u["speaker"], "t0": round(t0, 3), "t1": round(t1, 3), "text": u["text"], "anchor": u["anchor"], "sanchor": u["anchor"], "line_first": u["line_first"]})
    CURSOR = t1
WHISPER_T0 = placed[-1][0]
TOTAL = round(WHISPER_T0 + 5.4, 2)   # whisper, CTA, slow push on the eye, fade to black
buf = np.zeros(int(TOTAL * SR), dtype=np.float32)
for t0, wav in placed:
    s0 = int(t0 * SR); s1 = min(s0 + len(wav), len(buf))
    if s0 < len(buf) and s1 > s0:
        buf[s0:s1] += wav[: s1 - s0]
buf = np.clip(buf, -0.98, 0.98)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0", f"{HERE}/voice_dark.wav"], input=buf.tobytes(), check=True)
json.dump(words_out, open(f"{HERE}/words.json", "w"), indent=2)
json.dump({"duration": TOTAL, "k": K, "hold": HOLD, "story": round(STORY0, 3), "sections": sections}, open(f"{HERE}/sections.json", "w"), indent=2)
print(f"voice_dark.wav {TOTAL:.2f}s, {len(words_out)} words, K={K}")
gaps = []
prev = None
for k, lst in sections.items():
    for u in lst:
        if prev is not None: gaps.append((u["t0"] - prev, u["id"]))
        prev = u["t1"]
print("longest silences between units:", [(round(g, 1), i) for g, i in sorted(gaps, reverse=True)[:8]])
