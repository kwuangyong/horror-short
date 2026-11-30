# audio-anim/ - jormungandr-vs-ilya-muromets (#009), script-anim v2 (301 words). All synthesized, no external licences.
**mix-test.mp3: 138.02 s, -14.2 LUFS integrated, LRA 4.7, peak -2.5 dBFS.** voice_dark.wav 134.09 s. Hook 0-3 s has no narration (first word 4.40).
Voices (clips/u_NN.wav, one per sentence, placed by post_voice.py on shot anchors, gaps 0.32-0.34 s, a line never starts before its anchor):
- Narrator: Christopher +12% -10Hz -> tools/voice_fx.sh deep.
- Jormungandr (Guy +14% -22Hz): 4 layers (-4 st main, +40 ms whisper layer, sibilant hiss layer, -9 st shadow) + long sea echo. Final whisper (Guy -28%): 4-layer dry breathy, 132.00 s.
- Ilya (Ryan +6% -22Hz): -3 st, warm hall; hoofbeats in music bed under the intro (9.7-13.0 s) and at "thundered". Hoarse lines (Ryan -24%): "Go home" 118.40.
- Kid (Ana -22%, +2 st, whisper EQ): "...Okay." 123.78, "...It's still moving." 125.00.
cues.json = music cue times (impact_frame_1 53.12 #37, impact_frame_2 107.04 #68, music_cut 124.74, etc). Impact frames: 60 ms duck then bass drop. Music pads/drums cut hard at 124.74; only diegetic ice creaks and a sub thump after.
Sections: sections.json (intro_jormungandr 4.40-10.15, intro_ilya 10.60-16.54, story 17.40, ... whisper 132.00).
Rebuild: cd audio-anim && export HTTPS_PROXY=...; python3 make_voice.py && python3 post_voice.py && python3 make_music.py && bash mix_test.sh
Captions: python3 ../../tools/make_captions.py audio-anim/words.json --script script-anim.md --font "Bebas Neue" --size 92 --max-words 4 --max-chars 22 -o audio-anim/captions.ass (99 events). Run captions_dyn.py at build time.
Needs: edge-tts, numpy, scipy, ffmpeg with rubberband.
