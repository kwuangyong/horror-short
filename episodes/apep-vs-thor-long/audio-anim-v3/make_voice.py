#!/usr/bin/env python3
"""apep-vs-thor-long (v3, 8 min) voice: edge-tts + multi-layer character FX.
narrator: ChristopherNeural, dark blend. apep: layered hiss + 40 ms whisper + sub shadow. thor: deep boom + hall reverb + thunder rumble.
thor_hoarse: dry, breathy. apep_whisper: close dry whisper + low shadow. kid: soft whisper. -> clips/u_NN.wav + units.json (with script anchors)."""
import asyncio, json, os, re, subprocess, argparse
import numpy as np, edge_tts

ap = argparse.ArgumentParser()
ap.add_argument("--rate", default="+14%")
ap.add_argument("--pitch", default="-10Hz")
a = ap.parse_args()

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, "..", "script-8min-v3.md")
CL = f"{HERE}/clips"
os.makedirs(CL, exist_ok=True)
SR = 24000
PROXY = os.environ.get("HTTPS_PROXY")

VOICES = {
    "narrator": ("en-US-ChristopherNeural", None, None),
    "apep": ("en-GB-RyanNeural", "-4%", "-26Hz"),
    "apep_whisper": ("en-GB-RyanNeural", "-24%", "-22Hz"),
    "thor": ("en-US-GuyNeural", "-2%", "-16Hz"),
    "thor_hoarse": ("en-US-GuyNeural", "-18%", "-20Hz"),
    "kid": ("en-US-AnaNeural", "-16%", "+2Hz"),
}
RESPELL = {"Mjolnir": "Myol-neer", "Megingjord": "Meh-ging-yord", "Tanngrisnir": "Tangrisnir", "Karnak": "Karnak", "Apep": "Apep"}

# parse: units + the time of the next [SHOT #n t ...] after the line (the line's anchor in the script's shot grid)
lines = open(SCRIPT, encoding="utf-8").read().split("\n")
items = []
sec = -1
started = False
for i, line in enumerate(lines):
    if line.startswith("## "):
        started = True
        sec += 1
        if any(k in line.upper() for k in ("POWERS USED", "SHOT LIST", "ANIMATION BEAT", "CHANGELOG")):
            started = False
    if started and line.startswith(">"):
        raw = line.lstrip("> ").strip()
        notes = " ".join(re.findall(r"\(([^)]*)\)", raw)).lower()
        body = re.sub(r"\([^)]*\)\s*", "", raw).replace("*", "").replace('"', "").replace("…", "...").strip()
        if "apep" in notes and "whisper" in notes: spk = "apep_whisper"
        elif "apep" in notes: spk = "apep"
        elif "thor" in notes and "hoarse" in notes: spk = "thor_hoarse"
        elif "thor" in notes: spk = "thor"
        elif "kid" in notes and "whisper" in notes: spk = "kid"
        else: spk = "narrator"
        anchor = None
        for j in range(i + 1, min(i + 12, len(lines))):
            m = re.match(r"\[SHOT #(\d+) ([\d.]+)", lines[j])
            if m:
                anchor = float(m.group(2)); break
        if body:
            items.append((sec, body, spk, anchor))

units = []
for s, t, spk, anc in items:
    first = True
    for p in re.split(r"(?<=[.?!])\s+", t):
        if p:
            units.append({"section": s, "text": p, "speaker": spk, "line_first": first, "anchor": anc})
            first = False

async def synth(text, spk):
    v, r, p = VOICES[spk]
    r = r or a.rate
    p = p or a.pitch
    tts_text = text
    for k, v2 in RESPELL.items():
        tts_text = tts_text.replace(k, v2)
    for attempt in range(4):
        try:
            c = edge_tts.Communicate(tts_text, v, rate=r, pitch=p, boundary="WordBoundary", proxy=PROXY)
            audio = b""
            wb = []
            async for ch in c.stream():
                if ch["type"] == "audio":
                    audio += ch["data"]
                elif ch["type"] == "WordBoundary":
                    wb.append((ch["text"], ch["offset"] / 1e7, (ch["offset"] + ch["duration"]) / 1e7))
            if audio:
                return audio, wb
        except Exception:
            if attempt == 3:
                raise
            await asyncio.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"Empty audio for {text}")

def decode(b):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", "pipe:0", "-f", "f32le", "-ac", "1", "-ar", str(SR), "pipe:1"], input=b, capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype=np.float32)

def trim(x):
    idx = np.where(np.abs(x) > 0.01)[0]
    if len(idx) == 0:
        return x, 0.0
    s0 = max(idx[0] - int(0.02 * SR), 0)
    return x[s0: idx[-1] + int(0.08 * SR)], s0 / SR

def wr(path, x):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0", "-b:a", "192k", path], input=x.tobytes(), check=True)

def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]))

def ff(*args):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)

def char_fx(spk, raw, out):
    if spk == "narrator":
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,asplit=3[a][b][c];"
           "[a]equalizer=f=115:t=q:w=1:g=4.5,equalizer=f=3200:t=q:w=1.2:g=2,acompressor=threshold=-22dB:ratio=3.5:makeup=4[l0];"
           "[b]asetrate=48000*0.82,aresample=48000,atempo=1.2195,lowpass=f=650,volume=0.45[l1];"
           "[c]adelay=18:all=1,highpass=f=1800,volume=0.20[l2];"
           "[l0][l1][l2]amix=inputs=3:normalize=0:duration=first,aecho=0.8:0.65:45|95:0.16|0.09,alimiter=limit=0.89",
           "-ar", "48000", out)
    elif spk == "apep":
        # serpent: low main + sibilant hiss layer (40 ms late) + sub-octave shadow + cavern tail
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,asplit=4[a][b][c][d];"
           "[a]equalizer=f=100:t=q:w=1:g=5,equalizer=f=1800:t=q:w=1.2:g=2,acompressor=threshold=-20dB:ratio=4:makeup=4[l0];"
           "[b]asetrate=48000*0.70,aresample=48000,atempo=1.4286,lowpass=f=420,volume=0.70[l1];"
           "[c]adelay=40:all=1,highpass=f=3600,equalizer=f=6200:t=q:w=1.5:g=9,volume=0.55[l2];"
           "[d]asetrate=48000*1.10,aresample=48000,atempo=0.9091,adelay=40:all=1,bandpass=f=900:w=500,volume=0.30[l3];"
           "[l0][l1][l2][l3]amix=inputs=4:normalize=0:duration=first,aecho=0.85:0.72:60|140|220:0.26|0.16|0.09,alimiter=limit=0.91",
           "-ar", "48000", out)
    elif spk == "apep_whisper":
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,asplit=3[a][b][c];"
           "[a]highpass=f=260,equalizer=f=4800:t=q:w=1.3:g=7,acompressor=threshold=-24dB:ratio=3.5:makeup=4[l0];"
           "[b]asetrate=48000*0.72,aresample=48000,atempo=1.3889,adelay=40:all=1,lowpass=f=520,volume=0.55[l1];"
           "[c]adelay=40:all=1,highpass=f=4200,volume=0.50[l2];"
           "[l0][l1][l2]amix=inputs=3:normalize=0:duration=first,aecho=0.8:0.62:70|150:0.22|0.12,alimiter=limit=0.86",
           "-ar", "48000", out)
    elif spk == "thor":
        # thunder god: deep chest boom + wide hall reverb + low thunder rumble tail
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,asplit=3[a][b][c];"
           "[a]equalizer=f=95:t=q:w=1:g=6,equalizer=f=2400:t=q:w=1.1:g=2.5,acompressor=threshold=-20dB:ratio=4:makeup=5[l0];"
           "[b]asetrate=48000*0.78,aresample=48000,atempo=1.2821,lowpass=f=520,volume=0.62[l1];"
           "[c]adelay=26:all=1,highpass=f=1500,volume=0.18[l2];"
           "[l0][l1][l2]amix=inputs=3:normalize=0:duration=first,aecho=0.88:0.78:80|170|290|430:0.34|0.24|0.16|0.10,alimiter=limit=0.91",
           "-ar", "48000", out)
    elif spk == "thor_hoarse":
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,asplit=2[a][b];"
           "[a]highpass=f=110,equalizer=f=130:t=q:w=1:g=3,equalizer=f=3500:t=q:w=1.4:g=3,acompressor=threshold=-22dB:ratio=3:makeup=4[l0];"
           "[b]asetrate=48000*0.80,aresample=48000,atempo=1.25,lowpass=f=480,volume=0.45[l1];"
           "[l0][l1]amix=inputs=2:normalize=0:duration=first,aecho=0.8:0.6:60|130:0.2|0.1,alimiter=limit=0.88",
           "-ar", "48000", out)
    else:  # kid whisper
        ff("-i", raw, "-filter_complex",
           "[0:a]aresample=48000,highpass=f=280,equalizer=f=4200:t=q:w=1.4:g=4,acompressor=threshold=-22dB:ratio=2.5:makeup=2,alimiter=limit=0.8",
           "-ar", "48000", out)

async def main():
    out_meta = []
    inv = {re.sub(r"[^A-Za-z]", "", v): k for k, v in RESPELL.items()}
    for i, u in enumerate(units):
        audio, wb = await synth(u["text"], u["speaker"])
        x, s0_sec = trim(decode(audio))
        raw_p = f"{CL}/raw_{i:02d}.wav"
        fx_p = f"{CL}/u_{i:02d}.wav"
        wr(raw_p, x)
        raw_dur = max(len(x) / SR, 0.05)
        char_fx(u["speaker"], raw_p, fx_p)
        fx_dur = dur(fx_p)
        scale = fx_dur / raw_dur
        words = []
        for w, a0, b0 in wb:
            a1 = max(0.0, (a0 - s0_sec) * scale)
            b1 = max(a1 + 0.04, (b0 - s0_sec) * scale)
            core = re.sub(r"[^A-Za-z]", "", w)
            w2 = re.sub(r"[A-Za-z-]+", inv[re.sub(r"[^A-Za-z]", "", w)], w, 1) if re.sub(r"[^A-Za-z]", "", w) in inv else w
            words.append([w2, round(a1, 3), round(b1, 3)])
        out_meta.append({**u, "id": i, "file": f"clips/u_{i:02d}.wav", "dur": round(fx_dur, 3), "words": words})
        print(f"u_{i:02d} [{u['speaker']}] @{u['anchor']} {fx_dur:.2f}s: {u['text']}")
    json.dump(out_meta, open(f"{HERE}/units.json", "w"), indent=2)
    print(f"Total units: {len(out_meta)}")

asyncio.run(main())
