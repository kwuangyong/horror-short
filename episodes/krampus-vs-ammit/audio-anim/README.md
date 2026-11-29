# audio-anim/ - krampus-vs-ammit (#009). All synthesized (edge-tts voice + numpy/scipy SFX/music, no samples, no external licences).
Result: **mix-test.mp3 133.63 s, -14.2 LUFS** (loudnorm 2-pass + limiter). voice_dark.wav 131.59 s, music.wav 133.59 s. 324 script words, narrator edge-tts Christopher -10Hz +12% -> tools/voice_fx.sh deep; gaps 0.30-0.32 s.
Voices (clips/u_NN.wav per sentence, placed by post_voice.py): Krampus (Guy +4% -22Hz): 4 layers (-4 st main, +40 ms whisper, crushed rasp, -9 st gravel) + synthesized bell jingle. Ammit (Aria +16% -18Hz; tired lines -6%): -5 st main, -11 st tremolo-crushed growl, breathy layer, long temple echo. Kid (Ana -22%): whisper. Final "We are many." (Guy -30%): 7 layered pitch/delay copies + cold reverb (126.20 s).
Anchors (make_voice.py ANCH = shot start); lines run late by up to ~11 s mid-story because narration (3-4 s per line) is denser than the 1.5 s/shot grid; the timeline must cut on words.json/sections.json (RAW times). Sections: sections.json.
Cues (cues.json): lockL 4.1, lockR 11.5, VS 19.90, story 21.40, impact frame #46 bass drop 74.62 ("pushed"), #64 97.74, speed ramp #65-66 100.11-101.21 (music dip), #67 101.36, midnight bell + HARD MUSIC CUT 121.59 (music off through whisper; only faint synthesized bell jingles, not music), whisper 126.20, end 133.6 (cliffhanger ~12 s).
Drums 125 BPM (intros light, story ramp), chain rattle / bell jingle / big bell / shards / bass drop / beam bodies all synthesized in make_music.py.
## Rebuild
cd episodes/krampus-vs-ammit/audio-anim && python3 make_voice.py && python3 post_voice.py && python3 make_music.py && bash mix_test.sh
cd .. && python3 ../../tools/make_captions.py audio-anim/words.json --script script-anim.md --font "Bebas Neue" --size 92 --max-words 4 --max-chars 22 -o audio-anim/captions.ass   (captions_dyn.py --cut after timeline exists)
Needs: edge-tts (HTTPS_PROXY), numpy, scipy, ffmpeg with rubberband.
