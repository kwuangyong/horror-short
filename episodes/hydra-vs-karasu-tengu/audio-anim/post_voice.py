#!/usr/bin/env python3
"""Place clips on shot anchors (gap 0.32 s; a line never starts before its anchor) -> voice_dark.wav, words.json, sections.json (+ per-shot marks)."""
import json, os, subprocess
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); SR = 48000
U = json.load(open(f"{H}/units.json")); SH = {int(k): v for k, v in json.load(open(f"{H}/shots.json")).items()}
def load(p): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",p,"-f","f32le","-ac","1","-ar",str(SR),"pipe:1"], capture_output=True, check=True).stdout, dtype=np.float32)
t = 0.0; out = np.zeros(int(200*SR), np.float32); words = []; sents = []; prev_end = None
for u in U:
    x = load(f"{H}/clips/{u['file']}")
    gap = 0.20 if u["section"] == 1 else 0.32
    start = (prev_end + gap) if prev_end is not None else 0.0
    if u["text"].startswith(("I see you", "Never drink")) and prev_end is not None: start = max(start, prev_end + 0.75)   # 0.3 s silence + slam before FW
    for pre, g in (("Thirsty", 2.6), ("He lit another", 1.5), ("So it feigned", 1.7), ("The water exploded", 0.9)):   # BREATH 1 / BREATH 2 / silence before the rise
        if u["text"].startswith(pre) and prev_end is not None: start = max(start, prev_end + g)
    if u["text"].startswith("At dusk") and prev_end is not None: start = max(start, prev_end + 1.3)   # VS slam + shatter gap
    if u["anchor"] is not None: start = max(start, u["anchor"])
    elif prev_end is None: start = 4.4
    out[int(start*SR): int(start*SR)+len(x)] += x
    sp = "narrator" if u["speaker"] == "narrator" else u["speaker"].split("_")[0]
    for w in u["words"]: words.append({"word": w["word"], "start": round(start+w["start"], 3), "end": round(start+w["end"], 3), "speaker": sp})
    late = round(start - u["anchor"], 2) if u["anchor"] is not None else None
    sents.append({"section": u["section"], "speaker": u["speaker"], "text": u["text"], "start": round(start, 2), "end": round(start+len(x)/SR, 2), "anchor": u["anchor"], "late": late})
    prev_end = start + len(x)/SR
end = prev_end + 0.5
out = out[: int(end*SR)]
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","pipe:0","-af","alimiter=limit=0.89:level=0","voice_dark.wav"], input=out.tobytes(), check=True, cwd=H)
json.dump(words, open(f"{H}/words.json","w"), ensure_ascii=False, indent=1)
def first(p): return [s for s in sents if s["text"].startswith(p)][0]
secs = [{"section": 0, "name": "hook", "start": 0.0}, {"section": 1, "name": "split_roll", "start": 3.0},
        {"name": "intro_hydra", "start": first("I am the Lernaean")["start"], "end": first("Tonight")["end"]},
        {"name": "intro_tengu", "start": first("I am Karasu")["start"], "end": first("Nine breaths")["end"]},
        {"section": 2, "name": "story", "start": first("At dusk")["start"]},
        {"name": "fw1", "start": first("I see you")["start"]}, {"name": "tengu_lands", "start": first("Karasu-tengu landed")["start"]},
        {"name": "fight_sword", "start": first("Tengu struck first")["start"]}, {"name": "fight_fire", "start": first("He fanned")["start"]},
        {"name": "terrain", "start": first("Then the marsh itself")["start"]}, {"name": "immortal", "start": first("His blade rang")["start"]},
        {"name": "breath1", "start": first("Poison splashed")["end"]}, {"name": "adapt", "start": first("He lit another")["start"]},
        {"name": "orbs", "start": first("Then poison orbs")["start"]}, {"name": "breath2", "start": first("One orb burst")["end"]},
        {"name": "bait", "start": first("So it feigned")["start"]}, {"name": "finale", "start": first("Then coils")["start"]},
        {"name": "lastgust", "start": first("One last gust")["start"]}, {"name": "fw2", "start": first("Never drink")["start"]},
        {"name": "aftermath", "start": first("Then the marsh closed")["start"]},
        {"name": "ending", "start": first("At sunrise")["start"]}, {"name": "fw4", "start": first("Thirsty")["start"]}]
json.dump({"duration": end, "sections": secs, "dialogue": [s for s in sents if s["speaker"] != "narrator"], "sentences": sents, "shot_script_times": {str(k): v for k, v in SH.items()}, "note": "shot_script_times are SHOT LIST nominal starts; real shot starts must follow sentences[].start (see late)"}, open(f"{H}/sections.json","w"), indent=1)
for s in sents: print(f"{s['start']:6.2f}-{s['end']:6.2f} late {s['late']} {s['speaker']:13s} {s['text'][:44]}")
print("voice_dark", round(end,2), "words", len(words))
