#!/usr/bin/env python3
"""Assemble clips/u_NN.wav -> voice_dark.wav, words.json, sections.json for >2m (~132s) Koschei vs Valkyrie."""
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

# Target start times / gaps designed for ~132-135s (>2m) Sakuga v3 pacing:
# 0..3.0s: Hook (silent voice)
# 3.0..5.0s: Split-Roll spin + lock L + dive L
# 5.2..11.8s: Koschei intro (u00, u01, u02)
# 12.0..14.0s: Split-Roll emerge L + spin R + lock R + dive R
# 14.2..21.2s: Valkyrie intro (u03, u04, u05)
# 21.4..23.0s: Split-Roll emerge R + VS + shatter
# 23.3s+: Story beats with cinematic pauses for action/impact/slow-mo & 13s extended cliffhanger
CURSOR = 0.0
placed = []
words_out = []
sections = {}

for u in units:
    i = u["id"]
    if i == 0:
        t0 = 5.2
    elif i == 3:
        t0 = max(CURSOR + 2.2, 14.2)
    elif i == 6:
        t0 = max(CURSOR + 2.2, 23.4)
    elif i in (11, 15, 17, 20, 22):
        # breathing room between major action beats / camera transitions
        t0 = CURSOR + 1.35
    elif i == 21:
        # Speed Ramp + Impact Frame + Bass drop beat before aftermath narration
        t0 = CURSOR + 2.6
    elif i == 26:
        # Pause into False Peace (cliffhanger beat 1)
        t0 = CURSOR + 1.8
    elif i == 27:
        # Extended silence + creeping needle + growing crown shadow dread hold (5.2s silence!)
        t0 = CURSOR + 5.2
    else:
        t0 = CURSOR + (0.28 if not u["line_first"] else 0.55)

    wav = load_wav(os.path.join(HERE, u["file"]))
    d = len(wav) / SR
    t1 = t0 + d
    placed.append((t0, wav))
    for w, a0, b0 in u["words"]:
        words_out.append({"word": w, "start": round(t0 + a0, 3), "end": round(t0 + b0, 3), "spk": u["speaker"]})
    sections.setdefault(str(u["section"]), []).append({"id": i, "spk": u["speaker"], "t0": round(t0, 3), "t1": round(t1, 3), "text": u["text"]})
    CURSOR = t1

# Hold 4.2s after final whisper for extended cliffhanger dread + CTA
TOTAL = max(130.0, CURSOR + 4.2)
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
