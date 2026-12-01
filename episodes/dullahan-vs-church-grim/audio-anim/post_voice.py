#!/usr/bin/env python3
"""Assemble clips/u_NN.wav -> voice_dark.wav, words.json, sections.json for >2m (~135s) Dullahan vs Church Grim."""
import json, os, subprocess
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
units = json.load(open(f"{HERE}/units.json", encoding="utf-8"))

def load_wav(path):
    p = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "pipe:1"],
        capture_output=True, check=True,
    )
    return np.frombuffer(p.stdout, dtype=np.float32)

CURSOR = 0.0
placed = []
words_out = []
sections = {}

for idx, u in enumerate(units):
    i = u["id"]
    if i == 0:
        t0 = 5.2
    elif u["speaker"] == "grim" and u["section"] == 1 and u["line_first"]:
        t0 = max(CURSOR + 2.2, 14.2)
    elif u["section"] >= 2 and i > 0 and units[i - 1]["section"] < 2:
        t0 = max(CURSOR + 2.2, 23.4)
    elif u["speaker"] == "dullahan_whisper":
        # Extended silence + snow trembling + Death Coach Cóiste Bodhar reveal dread hold (~5.0s silence!)
        t0 = CURSOR + 5.0
    elif u["section"] == 5 and u["line_first"] and u["speaker"] == "narrator" and "midnight mass began" in u["text"].lower():
        t0 = CURSOR + 1.8
    elif u["line_first"] and u["section"] in (3, 4) and idx in (11, 15, 17, 20, 22):
        t0 = CURSOR + 1.35
    elif "driven by the gold" in u["text"].lower():
        t0 = CURSOR + 2.4
    else:
        t0 = CURSOR + (0.28 if not u["line_first"] else 0.65)

    wav = load_wav(os.path.join(HERE, u["file"]))
    d = len(wav) / SR
    t1 = t0 + d
    placed.append((t0, wav))
    for w, a0, b0 in u["words"]:
        words_out.append({"word": w, "start": round(t0 + a0, 3), "end": round(t0 + b0, 3), "spk": u["speaker"]})
    sections.setdefault(str(u["section"]), []).append({"id": i, "spk": u["speaker"], "t0": round(t0, 3), "t1": round(t1, 3), "text": u["text"]})
    CURSOR = t1

TOTAL = max(130.0, CURSOR + 4.5)
buf = np.zeros(int(TOTAL * SR), dtype=np.float32)
for t0, wav in placed:
    s0 = int(t0 * SR)
    s1 = min(s0 + len(wav), len(buf))
    buf[s0:s1] += wav[: s1 - s0]

buf = np.clip(buf, -0.98, 0.98)
subprocess.run(
    ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0", f"{HERE}/voice_dark.wav"],
    input=buf.tobytes(), check=True,
)
json.dump(words_out, open(f"{HERE}/words.json", "w"), indent=2)
json.dump({"duration": round(TOTAL, 3), "sections": sections}, open(f"{HERE}/sections.json", "w"), indent=2)
print(f"Assembled voice_dark.wav: {TOTAL:.2f}s, {len(words_out)} words")
