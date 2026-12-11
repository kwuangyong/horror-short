#!/usr/bin/env python3
"""Assemble clips/u_NN.wav -> voice_dark.wav, words.json, sections.json (~134s Sakuga v3 Sköll vs Apollo)."""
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
    txt = u["text"].lower()
    if u["speaker"] == "skoll" and u["section"] == 1 and u["line_first"]:
        # Sköll Intro starts cleanly after split-roll dive L (~4.85s)
        t0 = 4.85
    elif u["speaker"] == "apollo" and u["section"] == 1 and u["line_first"]:
        # Apollo Intro starts cleanly after emerge L + lock R + dive R (~13.2s)
        t0 = max(CURSOR + 1.85, 13.0)
    elif u["section"] >= 2 and i > 0 and units[i - 1]["section"] < 2:
        # Story starts right after VS shatter (~21.4s)
        t0 = max(CURSOR + 1.9, 21.2)
    elif u["speaker"] == "skoll_whisper":
        # Extended C8 silence + creeping eclipse jaw reveal (4.5s dread silence)
        t0 = CURSOR + 4.5
    elif "the next morning" in txt:
        # Pause before False Peace beat 1 of C8
        t0 = CURSOR + 1.5
    elif "a wolf built to eat" in txt:
        # Climax Speed Ramp + Impact Frame breathing room
        t0 = CURSOR + 1.4
    elif "taste the plague" in txt:
        t0 = CURSOR + 0.9
    elif "feed me your light" in txt:
        t0 = CURSOR + 0.9
    elif u["speaker"] == "apollo" and "go home" in txt:
        t0 = CURSOR + 1.1
    elif u["speaker"] == "kid":
        t0 = CURSOR + 0.55
    elif u["line_first"]:
        # Clean medium-tempo breathing room (~136-140s total, 120-150s target)
        t0 = CURSOR + 0.85
    else:
        t0 = CURSOR + 0.30

    wav = load_wav(os.path.join(HERE, u["file"]))
    d = len(wav) / SR
    t1 = t0 + d
    placed.append((t0, wav))
    for w, a0, b0 in u["words"]:
        words_out.append({"word": w, "start": round(t0 + a0, 3), "end": round(t0 + b0, 3), "spk": u["speaker"]})
    sections.setdefault(str(u["section"]), []).append({
        "id": i, "spk": u["speaker"], "t0": round(t0, 3), "t1": round(t1, 3), "text": u["text"]
    })
    CURSOR = t1

# Hold final dread frame + CTA for 4.8s after whisper (no clipping!)
TOTAL = round(CURSOR + 4.8, 2)
buf = np.zeros(int(TOTAL * SR), dtype=np.float32)
for t0, wav in placed:
    s0 = int(t0 * SR)
    s1 = min(s0 + len(wav), len(buf))
    if s0 < len(buf) and s1 > s0:
        buf[s0:s1] += wav[: s1 - s0]

buf = np.clip(buf, -0.98, 0.98)
subprocess.run(
    ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0", f"{HERE}/voice_dark.wav"],
    input=buf.tobytes(), check=True,
)
json.dump(words_out, open(f"{HERE}/words.json", "w"), indent=2)
json.dump({"duration": round(TOTAL, 3), "sections": sections}, open(f"{HERE}/sections.json", "w"), indent=2)
print(f"Assembled voice_dark.wav: {TOTAL:.2f}s, {len(words_out)} words")
for sec_k, lst in sections.items():
    print(f"  sec {sec_k}: {lst[0]['t0']:.2f}s .. {lst[-1]['t1']:.2f}s ({len(lst)} units)")
