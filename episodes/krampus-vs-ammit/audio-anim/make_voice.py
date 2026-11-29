#!/usr/bin/env python3
"""krampus-vs-ammit voice: per-sentence clips -> clips/u_NN.wav + units.json. post_voice.py places them on anchors.
Narrator Christopher -10Hz +12% -> tools/voice_fx.sh deep; Krampus deep rasp + bell jingle (layered); Ammit wet multi-layer growl + temple echo;
kid whisper; Krampus final whisper = many layered voices. Usage: python3 make_voice.py [--rate +12%]"""
import asyncio, json, os, re, subprocess, argparse
import numpy as np, edge_tts
ap = argparse.ArgumentParser(); ap.add_argument("--rate", default="+12%"); ap.add_argument("--pitch", default="-10Hz"); ap.add_argument("--refx-ammit", action="store_true", help="re-run only the Ammit fx on existing raw clips (no TTS)")
a = ap.parse_args()
HERE = os.path.dirname(os.path.abspath(__file__)); SCRIPT = os.path.join(HERE, "..", "script-anim.md")
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", "..")); CL = f"{HERE}/clips"
SR = 24000; PROXY = os.environ.get("HTTPS_PROXY")
VOICES = {"narrator": ("en-US-ChristopherNeural", None, None),
          "krampus": ("en-US-GuyNeural", "+4%", "-22Hz"),
          "krampus_whisper": ("en-US-GuyNeural", "-30%", "-16Hz"),
          "ammit": ("en-US-AriaNeural", "+16%", "-18Hz"),
          "ammit_tired": ("en-US-AriaNeural", "-6%", "-22Hz"),
          "kid": ("en-US-AnaNeural", "-22%", "+0Hz")}
# anchor (s) = start of the shot the line introduces; key = text prefix
ANCH = {"I am Krampus": 4.4, "I am Ammit": 11.9, "On December fifth, a kid": 21.4, "But the window": 22.7, "His list": 25.7,
        "Then the frozen": 27.5, "The villagers": 30.6, "But Ammit devours": 32.2, "Krampus lashed": 33.9, "So the kid": 36.9,
        "So Krampus whirled": 40.0, "But Ammit pounced": 44.5, "He answered": 48.9, "Still Ammit": 55.1, "He lowered": 59.5,
        "Ammit answered": 65.5, "His chain": 71.5, "Into the sack": 76.0, "He snatched": 77.6, "But Ammit's eyes": 82.3,
        "Weigh the heart": 85.5, "The kid's heart": 86.8, "He called": 91.3, "The verdict": 95.9, "Krampus crumbled": 100.3,
        "The kid stood": 102.3, "Go home": 106.0, "...Many": 110.2, "The lanterns": 113.0, "But then": 115.0, "We are many": 126.2}
items = []; sec = -1; started = False
for line in open(SCRIPT, encoding="utf-8"):
    if line.startswith("## "): started = True; sec += 1
    if started and line.startswith(">"):
        raw = line.lstrip("> ").strip(); notes = " ".join(re.findall(r"\(([^)]*)\)", raw)).lower()
        body = re.sub(r"\([^)]*\)\s*", "", raw).replace("*", "").replace('"', "").replace("…", "...").strip()
        spk = ("krampus_whisper" if "krampus" in notes and "whisper" in notes else "krampus" if "krampus" in notes else
               "ammit_tired" if "ammit" in notes and "tired" in notes else "ammit" if "ammit" in notes else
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
def jingle(path_in, path_out, seed, n):
    """add self-synthesised bell jingle (inharmonic sine partials, CC0 by construction) to a wav"""
    r = subprocess.run(["ffmpeg","-v","error","-i",path_in,"-f","f32le","-ac","1","-ar","48000","pipe:1"], capture_output=True, check=True)
    x = np.frombuffer(r.stdout, dtype=np.float32).copy(); rng = np.random.default_rng(seed); L = len(x)/48000
    for k in range(n):
        t0 = 0.02 + k*(L-0.3)/max(n-1, 1) + rng.random()*0.05; f = rng.choice([2093, 2637, 3136, 3520])
        tt = np.arange(int(0.45*48000))/48000
        b = sum(np.sin(2*np.pi*f*m*tt)*g for m, g in ((1, 1), (2.76, .5), (5.4, .25)))*np.exp(-tt/0.09)*0.07
        i = int(t0*48000); b = b[:max(len(x)-i, 0)]; x[i:i+len(b)] += b
    subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar","48000","-ac","1","-i","pipe:0",path_out], input=np.clip(x,-0.95,0.95).tobytes(), check=True)
def char_fx(spk, raw, out):
    d = dur(raw)
    if spk == "narrator":
        subprocess.run(["bash", f"{ROOT}/tools/voice_fx.sh", raw, out, "deep"], check=True)
    elif spk == "krampus":      # deep rasp: main -4 st, whisper layer +40 ms, crushed rasp, -9 st gravel shadow, + bell jingle
        tmp = out + ".t.wav"
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,asplit=4[a][b][c][e];"
           "[a]rubberband=pitch=0.7937:formant=preserved,equalizer=f=110:t=q:w=1:g=5,acompressor=threshold=-22dB:ratio=4:makeup=4[l0];"
           "[b]rubberband=pitch=0.9439,highpass=f=2200,adelay=40:all=1,volume=0.8[l1];"
           "[c]rubberband=pitch=0.85,highpass=f=900,acrusher=bits=5:mix=0.5,adelay=18:all=1,volume=0.9[l2];"
           "[e]rubberband=pitch=0.5946,lowpass=f=700,volume=0.7[l3];"
           "[l0][l1][l2][l3]amix=inputs=4:normalize=0:duration=first,aecho=0.8:0.5:45|90:0.2|0.12,alimiter=limit=0.89", "-ar", "48000", tmp)
        jingle(tmp, out, int(d*1000), 3); os.remove(tmp)
    elif spk in ("ammit", "ammit_tired"):   # wet growl: main -5 st, -11 st growl (tremolo+crush), breathy hiss layer; DRY (no echo/reverb, user request)
        tired = spk == "ammit_tired"
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,asplit=4[a][b][c][e];"
           "[a]rubberband=pitch=0.7492:formant=preserved,equalizer=f=140:t=q:w=1:g=5,acompressor=threshold=-22dB:ratio=4:makeup=4[l0];"
           "[b]rubberband=pitch=0.5612,tremolo=f=38:d=0.6,acrusher=bits=6:mix=0.4,lowpass=f=1200,volume=1.1[l1];"
           "[c]highpass=f=3500,acrusher=bits=7:mix=0.3,adelay=30:all=1,volume=0.9[l2];"
           "[e]rubberband=pitch=0.9,highpass=f=300,lowpass=f=3000,adelay=55:all=1,volume=0.5[l3];"
           "[l0][l1][l2][l3]amix=inputs=4:normalize=0:duration=first,"
           + "alimiter=limit=0.89", "-ar", "48000", out)
    elif spk == "krampus_whisper":   # MANY voices: 7 copies, different pitch / delay / pan-free spread, long cold reverb
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,asplit=7[a][b][c][e][f][g][h];"
           "[a]rubberband=pitch=0.85,highpass=f=140,volume=1.0[l0];"
           "[b]rubberband=pitch=0.7,highpass=f=120,adelay=45:all=1,volume=0.8[l1];"
           "[c]rubberband=pitch=1.0,highpass=f=200,adelay=90:all=1,volume=0.7[l2];"
           "[e]rubberband=pitch=0.6,adelay=130:all=1,volume=0.7[l3];"
           "[f]rubberband=pitch=1.12,highpass=f=400,adelay=70:all=1,volume=0.5[l4];"
           "[g]rubberband=pitch=0.78,highpass=f=160,adelay=170:all=1,volume=0.6[l5];"
           "[h]highpass=f=4500,acrusher=bits=6:mix=0.3,adelay=25:all=1,volume=1.0[l6];"
           "[l0][l1][l2][l3][l4][l5][l6]amix=inputs=7:normalize=0:duration=longest,equalizer=f=6500:t=q:w=1:g=5,"
           "aecho=0.8:0.8:120|260|480:0.45|0.35|0.25,volume=1.8,alimiter=limit=0.85", "-ar", "48000", out)
    else:  # kid whisper
        ff("-i", raw, "-af", "aresample=48000,rubberband=pitch=1.12,highpass=f=170,equalizer=f=5500:t=q:w=1:g=4,"
           "acompressor=threshold=-24dB:ratio=3:makeup=5,aecho=0.8:0.5:55:0.12,volume=2.2,alimiter=limit=0.8", "-ar", "48000", out)
async def refx_ammit():
    U = json.load(open(f"{HERE}/units.json"))
    for i, u in enumerate(U):
        if u["speaker"].startswith("ammit"):
            fx = f"{CL}/u_{i:02d}.wav"; char_fx(u["speaker"], f"{CL}/u_{i:02d}_raw.mp3", fx); u["dur"] = dur(fx); print("refx", i, u["text"][:30], round(u["dur"], 2))
    json.dump(U, open(f"{HERE}/units.json", "w"), indent=1, ensure_ascii=False)
async def main():
    if a.refx_ammit: return await refx_ammit()
    for i, u in enumerate(units):
        raw = f"{CL}/u_{i:02d}_raw.mp3"; fx = f"{CL}/u_{i:02d}.wav"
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
