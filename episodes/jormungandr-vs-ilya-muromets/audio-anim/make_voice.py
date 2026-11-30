#!/usr/bin/env python3
"""jormungandr-vs-ilya voice: per-sentence clips (narrator Christopher +38% -10Hz -> voice_fx deep; Apep layered; Thor boom+hall+thunder;
kid whisper) -> clips/u_NN.wav + units.json (raw word times scaled to the fx clip). post_voice.py places them on the anchors.
Usage: python make_voice.py [--rate +38%] [--pitch -10Hz]"""
import asyncio, json, os, re, subprocess, argparse
import numpy as np, edge_tts
ap = argparse.ArgumentParser(); ap.add_argument("--rate", default="+12%"); ap.add_argument("--pitch", default="-10Hz")
a = ap.parse_args()
HERE = os.path.dirname(os.path.abspath(__file__)); SCRIPT = os.path.join(HERE, "..", "script-anim.md")
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", "..")); CL = f"{HERE}/clips"
SR = 24000; PROXY = os.environ.get("HTTPS_PROXY")
VOICES = {"narrator": ("en-US-ChristopherNeural", None, None),
          "jorm": ("en-US-GuyNeural", "+14%", "-22Hz"),
          "jorm_whisper": ("en-US-GuyNeural", "-28%", "-14Hz"),
          "ilya": ("en-GB-RyanNeural", "+6%", "-22Hz"),
          "ilya_hoarse": ("en-GB-RyanNeural", "-24%", "-14Hz"),
          "kid": ("en-US-AnaNeural", "-22%", "+0Hz")}
# anchor (final time, s) = start of the shot the line introduces, minus ~0.2 s; key = text prefix
ANCH = {"I am J": 4.4, "I am Ilya": 10.6, "A fishing": 17.4, "So the child walked": 19.9, "Then J": 25.4,
        "But Ilya": 30.4, "The child ran": 33.6, "Ilya lay": 35.3, "Now he could": 38.7, "He drew": 40.4,
        "He seized": 46.8, "One light": 51.8, "But the sea": 56.5, "A gray": 59.9, "It was the serpent": 64.8,
        "Then it stared": 68.2, "His horse": 73.1, "Thor died": 74.8, "Then the serpent": 76.6, "So Ilya shot": 81.6,
        "The serpent raised": 88.3, "Venom met": 93.3, "So Ilya climbed": 96.8, "One arrow": 100.3,
        "The arrow burst": 104.0, "The sea went": 109.4, "Go home": 118.4, "...Okay": 120.4, "...It's still": 125.0,
        "I have not": 132.0}
items = []; sec = -1; started = False
for line in open(SCRIPT, encoding="utf-8"):
    if line.startswith("## "): started = True; sec += 1
    if started and line.startswith(">"):
        raw = line.lstrip("> ").strip(); notes = " ".join(re.findall(r"\(([^)]*)\)", raw)).lower()
        body = re.sub(r"\([^)]*\)\s*", "", raw).replace("*", "").replace('"', "").replace("…", "...").strip()
        notes = notes.replace("ö", "o")
        spk = ("jorm_whisper" if "jormungandr" in notes and "whisper" in notes else "jorm" if "jormungandr" in notes else
               "ilya_hoarse" if "ilya" in notes and "hoarse" in notes else "ilya" if "ilya" in notes else
               "kid" if "kid" in notes else "narrator")
        if body: items.append((sec, body, spk))
units = []
for s, t, spk in items:
    first = True
    for p in re.split(r"(?<=[.?!])\s+", t):
        if p: units.append({"section": s, "text": p, "speaker": spk, "line_first": first}); first = False
async def synth(text, spk):
    v, r, p = VOICES[spk]; r = r or a.rate; p = p or a.pitch
    c = edge_tts.Communicate(text, v, rate=r, pitch=p, boundary="WordBoundary", proxy=PROXY)
    audio = b""; wb = []
    async for ch in c.stream():
        if ch["type"] == "audio": audio += ch["data"]
        elif ch["type"] == "WordBoundary": wb.append((ch["text"], ch["offset"]/1e7, (ch["offset"]+ch["duration"])/1e7))
    return audio, wb
def decode(b):
    p = subprocess.run(["ffmpeg","-v","error","-i","pipe:0","-f","f32le","-ac","1","-ar",str(SR),"pipe:1"], input=b, capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype=np.float32)
def trim(x):
    idx = np.where(np.abs(x) > 0.01)[0]
    s0 = max(idx[0]-int(.02*SR), 0)
    return x[s0: idx[-1]+int(.08*SR)], s0/SR
def wr(path, x):
    subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","pipe:0","-b:a","192k",path], input=x.tobytes(), check=True)
def dur(p): return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p]))
def ff(*args): subprocess.run(["ffmpeg","-v","error","-y",*args], check=True)
def char_fx(spk, raw, out):
    d = dur(raw)
    if spk == "narrator":
        subprocess.run(["bash", f"{ROOT}/tools/voice_fx.sh", raw, out, "deep"], check=True)
    elif spk == "jorm":
        # layered: main -4 st + whisper layer +40 ms + hiss layer (sibilants) + deep roar shadow; long wet "sea" echo
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,asplit=4[a][b][c][e];"
           "[a]rubberband=pitch=0.7937:formant=preserved,equalizer=f=110:t=q:w=1:g=5,acompressor=threshold=-22dB:ratio=4:makeup=4[l0];"
           "[b]rubberband=pitch=0.9439,highpass=f=2200,adelay=40:all=1,volume=0.9[l1];"
           "[c]highpass=f=5200,acrusher=bits=6:mix=0.35,equalizer=f=7500:t=q:w=1:g=7,adelay=22:all=1,volume=1.7[l2];"
           "[e]rubberband=pitch=0.5946,lowpass=f=800,volume=0.7[l3];"
           "[l0][l1][l2][l3]amix=inputs=4:normalize=0:duration=first,aecho=0.8:0.7:90|200|380:0.35|0.25|0.15,lowpass=f=9000,alimiter=limit=0.89", "-ar", "48000", out)
    elif spk == "jorm_whisper":   # layered whisper: dry breathy main + offset 40 ms layer + low shadow + hiss
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,asplit=4[a][b][c][e];"
           "[a]rubberband=pitch=0.88,highpass=f=140,equalizer=f=6500:t=q:w=1:g=7,acompressor=threshold=-26dB:ratio=3:makeup=5[l0];"
           "[b]rubberband=pitch=0.94,highpass=f=2500,adelay=40:all=1,volume=0.8[l1];"
           "[c]highpass=f=5000,acrusher=bits=7:mix=0.3,adelay=30:all=1,volume=1.4[l2];"
           "[e]rubberband=pitch=0.63,lowpass=f=700,volume=0.6,aecho=0.8:0.6:120:0.3[l3];"
           "[l0][l1][l2][l3]amix=inputs=4:normalize=0:duration=first,volume=2.2,alimiter=limit=0.85", "-ar", "48000", out)
    elif spk in ("ilya", "ilya_hoarse"):   # deep old warrior: -3 st, warm hall; hoofbeats are in the music bed
        hoarse = spk == "ilya_hoarse"
        pit = "0.8909" if hoarse else "0.8409"
        grit = "acrusher=bits=7:mix=0.25,highpass=f=100," if hoarse else ""
        hall = "aecho=0.8:0.75:80|190|330:0.3|0.2|0.12" if hoarse else "aecho=0.85:0.85:70|160|300:0.4|0.3|0.2"
        ff("-i", raw, "-filter_complex",
           f"[0:a]aresample=48000,rubberband=pitch={pit}:formant=preserved,equalizer=f=100:t=q:w=1:g=6,equalizer=f=2800:t=q:w=1:g=-2,{grit}"
           f"acompressor=threshold=-22dB:ratio=4:makeup=5,{hall},volume=1.1,alimiter=limit=0.89[o]", "-map", "[o]", "-ar", "48000", out)
    else:  # kid: child-like whisper
        ff("-i", raw, "-af", "aresample=48000,rubberband=pitch=1.12,highpass=f=170,equalizer=f=5500:t=q:w=1:g=4,"
           "acompressor=threshold=-24dB:ratio=3:makeup=5,aecho=0.8:0.5:55:0.12,volume=2.2,alimiter=limit=0.8", "-ar", "48000", out)
async def main():
    for i, u in enumerate(units):
        raw = f"{CL}/u_{i:02d}_raw.mp3"; fx = f"{CL}/u_{i:02d}.wav"; meta = f"{CL}/u_{i:02d}.json"
        audio, wb = await synth(u["text"], u["speaker"])
        x, lead = trim(decode(audio)); wr(raw, x); char_fx(u["speaker"], raw, fx)
        k = dur(fx)/(len(x)/SR)
        u.update(file=os.path.basename(fx), dur=dur(fx), k=k,
                 words=[{"word": w, "start": max(b-lead, 0)*k, "end": max(e-lead, 0)*k} for w, b, e in wb])
        pre = [p for p in ANCH if u["text"].startswith(p)]
        u["anchor"] = ANCH[pre[0]] if pre and u["line_first"] else None
        print(i, u["speaker"], round(u["dur"], 2), u["text"][:40], flush=True)
    json.dump(units, open(f"{HERE}/units.json", "w"), indent=1, ensure_ascii=False)
asyncio.run(main())
