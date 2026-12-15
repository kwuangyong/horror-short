#!/usr/bin/env python3
"""Assemble clips/u_NN.wav -> voice_dark.wav, words.json, sections.json (apep-vs-thor-long).
Placement: intros start after the split-roll dives; story lines follow the script SHOT grid (anchor + opening shift), never earlier than
cursor + gap (0.30-0.35 s inside a line, 0.45 s between lines). Lines spoken DURING a shot use explicit anchors; the closing whisper follows 2.2 s of silence."""
import json, os, subprocess
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
units = json.load(open(f"{HERE}/units.json", encoding="utf-8"))
GAP_IN, GAP_LINE = 0.32, 0.35
# the closing whisper follows the silence hold; all other lines sit on the shot they precede
EXPL = {}

def load_wav(path):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "pipe:1"], capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype=np.float32)

CURSOR = 0.0
placed, words_out, sections = [], [], {}
shift = None
story_t = None
FIRST_STORY_ANCHOR = 24.2        # script time of shot #16, the first shot after the VS shatter
for idx, u in enumerate(units):
    i = u["id"]
    intro = u["section"] == 0 and u["speaker"] in ("apep", "thor")
    if intro and idx == 0:                        # Apep intro (after the split-roll dive)
        t0 = 4.9
    elif intro and u["speaker"] == "thor" and units[idx - 1]["speaker"] == "apep":   # Thor intro: card locks, dive, then he speaks
        t0 = CURSOR + 1.65
    elif intro:
        t0 = CURSOR + GAP_IN
    else:
        if shift is None:
            story_t = CURSOR + 1.75               # VS slam, then shatter into the story
            shift = story_t - FIRST_STORY_ANCHOR
        base = u["anchor"] + shift
        gap = GAP_LINE if u["line_first"] else GAP_IN
        if u["speaker"] == "apep_whisper":
            t0 = max(base, CURSOR + 2.2)
        else:
            t0 = max(base, CURSOR + gap)
    wav = load_wav(os.path.join(HERE, u["file"]))
    d = len(wav) / SR; t1 = t0 + d
    placed.append((t0, wav))
    for w, a0, b0 in u["words"]:
        words_out.append({"word": w, "start": round(t0 + a0, 3), "end": round(t0 + b0, 3), "speaker": u["speaker"], "spk": u["speaker"]})
    sections.setdefault(str(u["section"]), []).append({"id": i, "spk": u["speaker"], "t0": round(t0, 3), "t1": round(t1, 3), "text": u["text"], "anchor": u["anchor"], "sanchor": u["anchor"], "line_first": u["line_first"]})
    CURSOR = t1
WHISPER_T0 = [x for x in placed][-1][0]

TOTAL = round(WHISPER_T0 + 6.6, 2)   # whisper (#199), CTA, slow push, fade to black (#200)
buf = np.zeros(int(TOTAL * SR), dtype=np.float32)
for t0, wav in placed:
    s0 = int(t0 * SR); s1 = min(s0 + len(wav), len(buf))
    if s0 < len(buf) and s1 > s0:
        buf[s0:s1] += wav[: s1 - s0]
buf = np.clip(buf, -0.98, 0.98)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0", f"{HERE}/voice_dark.wav"], input=buf.tobytes(), check=True)
json.dump(words_out, open(f"{HERE}/words.json", "w"), indent=2)
json.dump({"duration": TOTAL, "shift": round(shift, 3), "story": round(story_t, 3), "sections": sections}, open(f"{HERE}/sections.json", "w"), indent=2)
print(f"voice_dark.wav {TOTAL:.2f}s, {len(words_out)} words, story@{story_t:.2f} shift={shift:.2f}")
for k, lst in sections.items():
    for u in lst:
        print(f"  {u['t0']:7.2f}-{u['t1']:7.2f} (anchor {u['anchor']}) [{u['spk']}] {u['text']}")
