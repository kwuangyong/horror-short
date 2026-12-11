#!/usr/bin/env python3
"""skoll-vs-apollo voice: edge-tts + multi-layer FX (narrator dark blend, Sköll guttural sun-eater snarl,
Sköll icy whisper, Apollo radiant Olympian temple reverb, Kid soft whisper) -> clips/u_NN.wav + units.json."""
import asyncio, json, os, re, subprocess, argparse
import numpy as np, edge_tts

ap = argparse.ArgumentParser()
ap.add_argument("--rate", default="+12%")
ap.add_argument("--pitch", default="-10Hz")
a = ap.parse_args()

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, "..", "script-anim.md")
CL = f"{HERE}/clips"
os.makedirs(CL, exist_ok=True)
SR = 24000
PROXY = os.environ.get("HTTPS_PROXY")

VOICES = {
    "narrator": ("en-US-ChristopherNeural", None, None),
    "skoll": ("en-GB-RyanNeural", "-14%", "-24Hz"),
    "skoll_whisper": ("en-GB-RyanNeural", "-26%", "-20Hz"),
    "apollo": ("en-US-GuyNeural", "-10%", "-8Hz"),
    "kid": ("en-US-AnaNeural", "-10%", "+4Hz"),
}

items = []
sec = -1
started = False
for line in open(SCRIPT, encoding="utf-8"):
    if line.startswith("## "):
        started = True
        sec += 1
        if any(k in line.upper() for k in ("POWERS USED", "SHOT LIST", "ANIMATION BEAT", "CHANGELOG")):
            started = False
    if started and line.startswith(">"):
        raw = line.lstrip("> ").strip()
        notes = " ".join(re.findall(r"\(([^)]*)\)", raw)).lower()
        body = re.sub(r"\([^)]*\)\s*", "", raw).replace("*", "").replace('"', "").replace("…", "...").strip()
        if "skoll" in notes and "whisper" in notes:
            spk = "skoll_whisper"
        elif "skoll" in notes:
            spk = "skoll"
        elif "apollo" in notes:
            spk = "apollo"
        elif "kid" in notes:
            spk = "kid"
        else:
            spk = "narrator"
        if body:
            items.append((sec, body, spk))

units = []
for s, t, spk in items:
    first = True
    for p in re.split(r"(?<=[.?!])\s+", t):
        if p:
            units.append({"section": s, "text": p, "speaker": spk, "line_first": first})
            first = False

async def synth(text, spk):
    v, r, p = VOICES[spk]
    r = r or a.rate
    p = p or a.pitch
    # Replace Sköll with Skoll for cleaner English TTS pronunciation if needed, keep word text clean
    tts_text = text.replace("Sköll", "Skoll").replace("Ragnarök", "Ragnarok")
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
    p = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", "pipe:0", "-f", "f32le", "-ac", "1", "-ar", str(SR), "pipe:1"],
        input=b, capture_output=True, check=True,
    )
    return np.frombuffer(p.stdout, dtype=np.float32)

def trim(x):
    idx = np.where(np.abs(x) > 0.01)[0]
    if len(idx) == 0:
        return x, 0.0
    s0 = max(idx[0] - int(0.02 * SR), 0)
    return x[s0 : idx[-1] + int(0.08 * SR)], s0 / SR

def wr(path, x):
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0", "-b:a", "192k", path],
        input=x.tobytes(), check=True,
    )

def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]))

def ff(*args):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)

def char_fx(spk, raw, out):
    if spk == "narrator":
        ff(
            "-i", raw, "-filter_complex",
            "[0:a]aresample=48000,asplit=3[a][b][c];"
            "[a]equalizer=f=115:t=q:w=1:g=4.5,equalizer=f=3200:t=q:w=1.2:g=2,acompressor=threshold=-22dB:ratio=3.5:makeup=4[l0];"
            "[b]asetrate=48000*0.82,aresample=48000,atempo=1.2195,lowpass=f=650,volume=0.45[l1];"
            "[c]adelay=18:all=1,highpass=f=1800,volume=0.20[l2];"
            "[l0][l1][l2]amix=inputs=3:normalize=0:duration=first,aecho=0.8:0.65:45|95:0.16|0.09,alimiter=limit=0.89",
            "-ar", "48000", out,
        )
    elif spk == "skoll":
        # Colossal Norse wolf guttural growl + sub-octave rumble + offset hiss layer + cavern tail
        ff(
            "-i", raw, "-filter_complex",
            "[0:a]aresample=48000,asplit=4[a][b][c][d];"
            "[a]equalizer=f=90:t=q:w=1:g=6,equalizer=f=1400:t=q:w=1.2:g=3.5,acompressor=threshold=-20dB:ratio=4.5:makeup=4[l0];"
            "[b]asetrate=48000*0.66,aresample=48000,atempo=1.5152,lowpass=f=390,volume=0.82[l1];"
            "[c]asetrate=48000*1.06,aresample=48000,atempo=0.9434,adelay=38:all=1,highpass=f=1900,volume=0.34[l2];"
            "[d]adelay=72:all=1,bandpass=f=650:w=420,volume=0.36[l3];"
            "[l0][l1][l2][l3]amix=inputs=4:normalize=0:duration=first,aecho=0.85:0.72:70|155|235:0.28|0.18|0.10,alimiter=limit=0.91",
            "-ar", "48000", out,
        )
    elif spk == "skoll_whisper":
        ff(
            "-i", raw, "-filter_complex",
            "[0:a]aresample=48000,asplit=2[a][b];"
            "[a]highpass=f=300,equalizer=f=3400:t=q:w=1.5:g=6.5,acompressor=threshold=-24dB:ratio=3.5:makeup=4[l0];"
            "[b]asetrate=48000*0.76,aresample=48000,atempo=1.3158,adelay=42:all=1,lowpass=f=560,volume=0.48[l1];"
            "[l0][l1]amix=inputs=2:normalize=0:duration=first,aecho=0.8:0.65:60|135:0.22|0.12,alimiter=limit=0.86",
            "-ar", "48000", out,
        )
    elif spk == "apollo":
        # Radiant divine Olympian voice: heroic baritone + bright shimmer + marble temple reverb
        ff(
            "-i", raw, "-filter_complex",
            "[0:a]aresample=48000,asplit=3[a][b][c];"
            "[a]equalizer=f=140:t=q:w=1:g=4,equalizer=f=2800:t=q:w=1.1:g=3.5,acompressor=threshold=-20dB:ratio=3.5:makeup=4[l0];"
            "[b]asetrate=48000*0.84,aresample=48000,atempo=1.1905,lowpass=f=700,volume=0.45[l1];"
            "[c]adelay=28:all=1,highpass=f=1400,volume=0.28[l2];"
            "[l0][l1][l2]amix=inputs=3:normalize=0:duration=first,aecho=0.86:0.75:55|125|210:0.28|0.18|0.11,alimiter=limit=0.90",
            "-ar", "48000", out,
        )
    else:  # kid
        ff(
            "-i", raw, "-filter_complex",
            "[0:a]aresample=48000,highpass=f=260,acompressor=threshold=-22dB:ratio=2.5:makeup=2,alimiter=limit=0.85",
            "-ar", "48000", out,
        )

async def main():
    out_meta = []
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
            words.append([w, round(a1, 3), round(b1, 3)])
        out_meta.append({**u, "id": i, "file": f"clips/u_{i:02d}.wav", "dur": round(fx_dur, 3), "words": words})
        print(f"u_{i:02d} [{u['speaker']}] {fx_dur:.2f}s: {u['text']}")
    json.dump(out_meta, open(f"{HERE}/units.json", "w"), indent=2)
    print(f"Total units: {len(out_meta)}")

asyncio.run(main())
