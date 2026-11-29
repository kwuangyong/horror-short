#!/usr/bin/env python3
"""Place clips: sentence gap 0.30-0.35 s; a line never starts before its anchor (shot start); a line may run late when narration is dense.
-> voice_dark.wav, words.json, sections.json. Pauses around #74/#76 (cliffhanger) are set explicitly (see CLIFF)."""
import json, os, subprocess
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); SR = 48000
U = json.load(open(f"{H}/units.json"))
def load(p):
    r = subprocess.run(["ffmpeg","-v","error","-i",p,"-f","f32le","-ac","1","-ar",str(SR),"pipe:1"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32)
GAP = 0.32; LINE_GAP = 0.30
t = 0.0; out = np.zeros(int(200*SR), np.float32); words = []; sents = []; prev_end = None
for u in U:
    x = load(f"{H}/clips/{u['file']}")
    if prev_end is None: start = u["anchor"]
    else:
        start = prev_end + (LINE_GAP if u["line_first"] else GAP)
        if u["anchor"] is not None: start = max(start, u["anchor"])
    out[int(start*SR): int(start*SR)+len(x)] += x
    for w in u["words"]:
        words.append({"word": w["word"], "start": round(start+w["start"], 3), "end": round(start+w["end"], 3), "speaker": u["speaker"].split("_")[0]})
    late = round(start - u["anchor"], 2) if u["anchor"] else None
    sents.append({"section": u["section"], "speaker": u["speaker"], "text": u["text"], "start": round(start, 2), "end": round(start+len(x)/SR, 2), "late": late})
    prev_end = start + len(x)/SR
end = prev_end + 3.5          # whisper tail + cliffhanger CTA hold (#80)
out = out[: int(end*SR)]
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","pipe:0","-af","alimiter=limit=0.89","voice_dark.wav"], input=out.tobytes(), check=True, cwd=H)
json.dump(words, open(f"{H}/words.json","w"), ensure_ascii=False, indent=1)
def first(p): return [s for s in sents if s["text"].startswith(p)][0]
secs = [{"section": 0, "name": "hook", "start": 0.0}, {"section": 1, "name": "split_roll", "start": 3.0},
        {"name": "intro_krampus", "start": first("I am Krampus")["start"], "end": first("Were you")["end"]},
        {"name": "intro_ammit", "start": first("I am Ammit")["start"], "end": first("Your heart")["end"]},
        {"section": 2, "name": "story", "start": first("On December fifth, a kid")["start"]},
        {"name": "window", "start": first("But the window")["start"]}, {"name": "ammit_rises", "start": first("Then the frozen")["start"]},
        {"name": "kid_runs", "start": first("So the kid")["start"]}, {"name": "chain", "start": first("So Krampus")["start"]},
        {"name": "beams", "start": first("He lowered")["start"]}, {"name": "bind", "start": first("His chain")["start"]},
        {"name": "scale", "start": first("But Ammit's eyes")["start"]}, {"name": "verdict", "start": first("The verdict")["start"]},
        {"name": "aftermath", "start": first("The kid stood")["start"]}, {"name": "cliffhanger", "start": first("But then")["start"]},
        {"name": "whisper", "start": first("We are many")["start"]}]
json.dump({"duration": end, "sections": secs, "dialogue": [s for s in sents if s["speaker"] != "narrator"], "sentences": sents}, open(f"{H}/sections.json","w"), indent=1)
for s in sents: print(f"{s['start']:6.2f}-{s['end']:6.2f} late {s['late']} {s['speaker']:12s} {s['text'][:48]}")
print("voice_dark", round(end,2))
