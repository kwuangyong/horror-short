#!/usr/bin/env python3
"""Place clips on the shot anchors (gap 0.30-0.35 s between sentences; a line never starts before its anchor) -> voice_dark.wav, words.json, sections.json."""
import json, os, subprocess
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); SR = 48000
U = json.load(open(f"{H}/units.json"))
def load(p):
    r = subprocess.run(["ffmpeg","-v","error","-i",p,"-f","f32le","-ac","1","-ar",str(SR),"pipe:1"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32)
out = np.zeros(int(150*SR), np.float32); words = []; sents = []; prev_end = None
for u in U:
    x = load(f"{H}/clips/{u['file']}")
    gap = 0.34 if u["speaker"].startswith("jorm") else 0.32
    start = (prev_end + gap) if prev_end is not None else 4.4
    if u["line_first"] and u.get("anchor") is not None and prev_end is not None: start = max(start, u["anchor"])
    out[int(start*SR): int(start*SR)+len(x)] += x
    for w in u["words"]:
        words.append({"word": w["word"], "start": round(start+w["start"], 3), "end": round(start+w["end"], 3),
                      "speaker": "narrator" if u["speaker"] == "narrator" else u["speaker"].split("_")[0]})
    sents.append({"section": u["section"], "speaker": u["speaker"], "text": u["text"], "start": round(start, 2), "end": round(start+len(x)/SR, 2)})
    prev_end = start + len(x)/SR
end = prev_end + 0.4
out = out[: int(end*SR)]
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","pipe:0","-af","alimiter=limit=0.89","voice_dark.wav"], input=out.tobytes(), check=True, cwd=H)
json.dump(words, open(f"{H}/words.json","w"), ensure_ascii=False, indent=1)
def first(p): return [s for s in sents if s["text"].startswith(p)][0]
secs = [{"section": 0, "name": "hook", "start": 0.0}, {"section": 1, "name": "split_roll", "start": 3.0},
        {"name": "intro_jormungandr", "start": first("I am J")["start"], "end": first("Let go")["end"]},
        {"name": "intro_ilya", "start": first("I am Ilya")["start"], "end": first("Then I shot")["end"]},
        {"section": 2, "name": "story", "start": first("A fishing")["start"]},
        {"name": "ilya_powers", "start": first("Ilya lay")["start"]}, {"name": "sea_answers", "start": first("But the sea")["start"]},
        {"name": "venom", "start": first("Then it stared")["start"]}, {"name": "tsunami", "start": first("Then the serpent")["start"]},
        {"name": "arrows", "start": first("So Ilya shot")["start"]}, {"name": "beam_clash", "start": first("Venom met")["start"]},
        {"name": "eye_shot", "start": first("So Ilya climbed")["start"]}, {"name": "aftermath", "start": first("The sea went")["start"]},
        {"name": "cliffhanger", "start": first("...It's still")["start"]}, {"name": "whisper", "start": first("I have not")["start"]}]
json.dump({"duration": end, "sections": secs, "dialogue": [s for s in sents if s["speaker"] != "narrator"], "sentences": sents}, open(f"{H}/sections.json","w"), indent=1)
for s in sents: print(f"{s['start']:6.2f}-{s['end']:6.2f} {s['speaker']:12s} {s['text'][:48]}")
print("voice_dark", round(end,2))
