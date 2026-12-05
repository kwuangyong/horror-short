# audio-anim - hydra-vs-karasu-tengu (#010)
Result: voice_dark.wav 145.6 s, music.wav 147.6 s, **mix-test.mp3 147.6 s, -14.2 LUFS, LRA 1.9, peak -3.6 dBFS**. 338 words in words.json (script says ~337). Hook 0-3 s has no narration; first word 4.40 s.
## Network fallback (reported to Boss)
speech.platform.bing.com is blocked by the agent proxy (403), so edge-tts was NOT used. Voices are offline Kokoro-82M (docs/07 s.12 fallback; pip kokoro-onnx, model from GitHub release/HF cached at ~/.cache/horror-short/kokoro). Network settings unchanged.
Word times are a syllable-proportional estimate inside each clip (Kokoro has no WordBoundary), error about +-0.1 s; run tools/transcribe_words.py only if tighter sync is needed.
## Voices (clips/u_NN.wav, one per sentence)
- Narrator: am_onyx 60% + bm_george 40% x1.12 speed -> tools/voice_fx.sh deep.
- Hydra: bm_george/am_onyx; 5 layers = main -3.5 st, whisper layer +40 ms (HP 2.2 kHz), hiss/rasp (HP 5.2 kHz, crushed), -7 st shadow, water gurgle (bandpassed brown noise, 9 Hz tremolo), wet echo 70-260 ms. Whisper (FW1 "I see you watching.", FW4 "Thirsty? Drink."): dry, close, breathy, +40 ms layer, no reverb.
- Tengu: bm_lewis/am_onyx, -3 st, hall echo 90-620 ms, slow. Hoarse (FW2 "Never drink from the marsh."): -2 st, bit-crush grit, short room.
- Kid: af_nicole/af_sky, +2 st, whisper EQ. Intros are sped x1.35 to fit.
## Adjustments forced by real length (timeline MUST cut on words/sentences, not on SHOT LIST seconds)
- Intro windows: Hydra intro 4.40-10.94 (6.5 s), Tengu intro 11.14-20.64 (9.5 s, 4 sentences; script assumed ~5 s each). Lock RIGHT at 11.04, VS slam 20.76, story begins 21.94 (1.3 s after VS for the shatter). Shots #5-#14 stretch accordingly (about +4.5 s vs SHOT LIST).
- Narration runs 2-8 s later than SHOT LIST times (drift grows to ~+8 s at #70-#76, ~+10 s at ending); sections.json sentences[].start/late give the real anchors. Total 147.6 s (< 150 s limit but tight, trim 2 s of fade if needed), so ~+10 s of shot time vs script's 137 s: keep the 82 shots, stretch shot lengths ~1.75 -> ~1.85 s.
- FW1 "I see you watching." starts 43.61 (slam + lens crack 43.26 after a 0.3 s music gate), FW2 line 124.55 (slam 124.2), FW4 whisper 142.85 (head breaks water at 140.25, 2.6 s silence with drips only).
- BREATH 1 (#55): 1.5 s gap after "Poison splashed his fan..." (ends 89.00, next line 90.50); BREATH 2 (#64): 1.7 s gap after "One orb burst..." - music ducked to 0.15 in both, one drip.
- Silence before the rise: 0.9 s extra gap before "The water exploded" (#22-#24), music out from "Then the marsh went silent".
- Hard music cut 137.63 (before "But the grass..." = #79); sunrise warm pad 134.73-137.63 gives the false calm. The final Drink ends 145.11; mix has a 2.5 s tail for the black fade + CTA.
## Cue table (make_music.py -> cues.json; times derived from sections.json)
0.0 hook impact + green poison hiss + bubbles; 2.0 WHO SURVIVES slam; 2.55 rewind; 3.0-4.1 ratchet, 4.10 lock MONSTER (hit); 5.4+ light drums; ratchet to 11.04 lock GUARDIAN, gust bed; 20.76 VS slam; 21.94 shatter; story drone only; bubbles on "floated/melted"; 34.26 music out ("silent"), one drip; 36.9 explosion + 9 neck thuds; 42.96 0.3 s silence then FW1 lens crack; 52.05 Tengu lands (gust + impact); 55.46 steel clang; 58.04 war drums (125 BPM) in; sword shing + 3 slashes; regrow bubbles; fan charge + gust + flames; terrain rumble + creak + coil lash crack; clang on middle head; stone crack pillar; poison hiss; 89.0 and 99.31 breaths; orbs bubbles + charge + whooshes + burst; coil grab creak + whip; sword snap clang; 121.46 IMPACT FRAME: reverse whoosh -> 0.08 s gap -> bass drop + impact + gust; 124.2 FW2 (0.3 s silence, warm pad); 134.73 sunrise pad; 137.63 HARD CUT, drips + sub murmur; 142.85 whisper.
## Rebuild
cd episodes/hydra-vs-karasu-tengu/audio-anim && python3 make_voice.py && python3 post_voice.py && python3 make_music.py && bash mix_test.sh
cd .. && python3 ../../tools/make_captions.py audio-anim/words.json --script script-anim.md --font "Bebas Neue" --size 92 --max-words 4 --max-chars 22 -o audio-anim/captions.ass
Needs: kokoro-onnx, soundfile, numpy, scipy, ffmpeg with rubberband. captions_dyn.py --cut is for the timeline step (not done here).

## Fix v2 (user: intro voices raspy)
Hydra and Tengu intros now use the Kokoro blend 60% am_onyx + 40% bm_george, -3 st, no distortion/hiss layer; only a soft +40 ms whisper layer (low-passed, vol 0.3-0.35) plus: Hydra = very light water gurgle + damp short echo, Tengu = light hall echo. Other character voices: bit-crusher cut (rasp layer bits 8 mix 0.1, whisper layer mix 0.1, hoarse mix 0.08). Every clip is time-fitted (atempo + pad) to its previous duration, so words/sections/cues are unchanged within 0.01 s. Mix -14.2 LUFS, 147.65 s.

## Fix v3 (user: intro voices STILL raspy) - measured root cause
Measured with scipy/ebur128 on clips and voice_dark.wav (tool: scratchpad meas.py; metrics = clipped samples >0.98, HF>5 kHz share, spectral flatness 0.2-8 kHz).
Causes found (BEFORE):
1. `alimiter` runs with default `level=1` (auto-normalise): every character clip was re-normalised to the limit and voice_dark.wav hit 1.000 with **1075 clipped samples** (FW1 293, kid 10, FW2 2, narrator lines ~400). The loud/hard-limited clips = the "rè" in loud parts. Intro clips themselves did not clip.
2. Stacked rubberband -3 st (0.84) + second rubberband layer + compressor ratio 3 + atempo-fit to old length on top of Kokoro speed x1.13-1.35 (intro speed factor 1.35*0.84) = fast-speech + phase/formant artefacts (the clean-blend fix v2 kept all of this).
3. Other: rasp/whisper layers with acrusher (bit-crusher), 9 Hz gurgle at vol 3.2 (hydra), -7 st shadow at 0.6 (hydra), hall echo 0.5 (tengu), atempo=0.97 on hydra.
Not the cause: resample (24k->48k lossless-ish, no content >12 kHz), mp3 (192 kbps, 48 kHz), loudnorm (TP -3.6 dB, no clipping in the mix).
Fix: intro Hydra/Tengu = Kokoro blend 60/40 (am_onyx/bm_george), NO pitch shift, NO distortion, NO atempo/rubberband; Kokoro speed per clip chosen by a loop (final length 0-4% under the previous length, then padded with silence; effective speed Hydra x0.80-0.91, Tengu x0.80-1.0 of the old intro speed, i.e. intro now ~1.0 instead of 1.13 raw speed). Difference Hydra/Tengu = low shelf + short damp echo (Hydra) vs hall echo (Tengu) + whisper layer at -20 dB (+40 ms, 1.8-6 kHz). Gurgle at -24 dB. Other characters: bit-crusher removed, pitch -2 st (hydra, tengu) / -1 st (hoarse, FW1) / +1 st (kid), layers <= -14..-18 dB, no atempo (speed loop fits length). All limiters `level=0`.
Numbers (voice_dark.wav / clips): clipped samples 1075 -> 0; voice peak 1.000 -> 0.890; FW1 clip 293 -> 0 (HF share 10.0 -> 8.3 %); kid 10 -> 0; FW2 2 -> 0; Hydra intro flatness 0.022 -> 0.026, HF>5k 0.1 -> 0.1 %; Tengu intro HF 0.8 -> 1.2 %, flatness 0.098 -> 0.106 (tonal, no noise floor); intro window voice: peak 0.62 -> 0.64, no clipping; intro level re-matched to narrator (rms -18.0 dB vs narrator -17.4).
Mix: 48 kHz mp3 192 kbps, -14.2 LUFS, true peak -3.6 dBTP (no clipping, was -3.6), LRA 3.0, 147.65 s.
Cue marks: words.json max shift 0.001 s (338 words), sections.json sentence starts max 0.01 s, cues.json identical -> NO timeline mark changes. Shot lengths and captions unchanged.
Not touched: tools/voice_fx.sh (shared house "deep": -2 st, atempo 0.94, narrator); its limiter has default level=1 (not clipping in measured narrator clips: peak 0.52).
Rebuild: python3 make_voice.py && python3 post_voice.py && python3 make_music.py && bash mix_test.sh
