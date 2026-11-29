#!/usr/bin/env python3
"""koschei-vs-valkyrie voice: edge-tts + multi-layer blend FX (narrator dark blend, Koschei skeletal hiss/bone rattle,
Koschei dry close whisper, Valkyrie resonant Norse warrior, Kid soft whisper) -> clips/u_NN.wav + units.json."""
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
    "koschei": ("en-US-GuyNeural", "-8%", "-14Hz"),
    "koschei_whisper": ("en-US-GuyNeural", "-22%", "-18Hz"),
    "valkyrie": ("en-GB-SoniaNeural", "-6%", "-8Hz"),
    "kid": ("en-US-AnaNeural", "-10%", "+4Hz"),
}

items = []
sec = -1
started = False
for line in open(SCRIPT, encoding="utf-8"):
    if line.startswith("## "):
        started = True
        sec += 1
    if started and line.startswith(">"):
        raw = line.lstrip("> ").strip()
        notes = " ".join(re.findall(r"\(([^)]*)\)", raw)).lower()
        body = re.sub(r"\([^)]*\)\s*", "", raw).replace("*", "").replace('"', "").replace("…", "...").strip()
        if "koschei" in notes and "whisper" in notes:
            spk = "koschei_whisper"
        elif "koschei" in notes:
            spk = "koschei"
        elif "valkyrie" in notes:
            spk = "valkyrie"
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
    for attempt in range(4):
        try:
            c = edge_tts.Communicate(text, v, rate=r, pitch=p, boundary="WordBoundary", proxy=PROXY)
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
            "[c]adelay=18:all=1,highpass=f=1800,volume=0.22[l2];"
            "[l0][l1][l2]amix=inputs=3:normalize=0:duration=first,aecho=0.8:0.65:45|95:0.18|0.10,alimiter=limit=0.89",
            "-ar", "48000", out,
        )
    elif spk == "koschei":
        ff(
            "-i", raw, "-filter_complex",
            "[0:a]aresample=48000,asplit=4[a][b][c][d];"
            "[a]equalizer=f=1800:t=q:w=1.2:g=4,acompressor=threshold=-20dB:ratio=4:makeup=4[l0];"
            "[b]asetrate=48000*0.74,aresample=48000,atempo=1.3514,lowpass=f=500,volume=0.55[l1];"
            "[c]adelay=38:all=1,highpass=f=2400,volume=0.32[l2];"
            "[d]adelay=70:all=1,bandpass=f=900:w=500,volume=0.25[l3];"
            "[l0][l1][l2][l3]amix=inputs=4:normalize=0:duration=first,aecho=0.8:0.6:55|120:0.22|0.12,alimiter=limit=0.89",
            "-ar", "48000", out,
        )
    elif spk == "koschei_whisper":
        ff(
            "-i", raw, "-filter_complex",
            "[0:a]aresample=48000,highpass=f=400,equalizer=f=3600:t=q:w=1.5:g=5,acompressor=threshold=-24dB:ratio=3:makeup=4,alimiter=limit=0.85",
            "-ar", "48000", out,
        )
    elif spk == "valkyrie":
        ff(
            "-i", raw, "-filter_complex",
            "[0:a]aresample=48000,asplit=3[a][b][c];"
            "[a]equalizer=f=220:t=q:w=1:g=3,equalizer=f=4000:t=q:w=1.2:g=2.5,acompressor=threshold=-22dB:ratio=3:makeup=3.5[l0];"
            "[b]asetrate=48000*0.88,aresample=48000,atempo=1.1364,lowpass=f=800,volume=0.35[l1];"
            "[c]adelay=24:all=1,aecho=0.8:0.7:65|140:0.25|0.15,volume=0.35[l2];"
            "[l0][l1][l2]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.89",
            "-ar", "48000", out,
        )
    else:  # kid
        ff(
            "-i", raw, "-filter_complex",
            "[0:a]aresample=48000,highpass=f=250,acompressor=threshold=-22dB:ratio=2.5:makeup=2,alimiter=limit=0.85",
            "-ar", "48000", out,
        )

async def main():
    meta = []
    for i, u in enumerate(units):
        audio, wb = await synth(u["text"], u["speaker"])
        x, s0 = trim(decode(audio))
        raw = f"{CL}/raw_{i:02d}.mp3"
        out = f"{CL}/u_{i:02d}.wav"
        wr(raw, x)
        char_fx(u["speaker"], raw, out)
        d_raw = len(x) / SR
        d_fx = dur(out)
        sc = d_fx / max(d_raw, 1e-3)
        words = [[w, round(max(0.0, a0 - s0) * sc, 3), round(max(0.0, b0 - s0) * sc, 3)] for w, a0, b0 in wb]
        meta.append({**u, "id": i, "file": f"clips/u_{i:02d}.wav", "dur": round(d_fx, 3), "words": words})
        print(f"  [{i:02d}] ({u['speaker']}) {d_fx:.2f}s | {u['text'][:55]}")
    json.dump(meta, open(f"{HERE}/units.json", "w"), indent=2)
    print(f"Wrote {len(meta)} clips -> {HERE}/units.json")

asyncio.run(main())
