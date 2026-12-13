"""Xếp SFX theo shot-ledger -> sfx-full.wav (408.2 s stereo 48k) + sfx-cues.csv. Chạy: python3 build_sfx.py"""
import csv, os, numpy as np, wave
import synth_lib as S
from synth_lib import SR
H = os.path.dirname(os.path.abspath(__file__)); LED = os.path.join(H, '../../shot-ledger-long.csv')
T = {int(r['shot']): (float(r['t_start']), float(r['dur_s'])) for r in csv.DictReader(open(LED))}
TOTAL = 408.2
SIL = [(240.5, 243.2), (305.4, 306.2), (393.2, 397.2)]   # khoảng lặng: không event
C = []  # (shot, off, fn, kw, dB, pan)
def c(shot, off, fn, dB, pan=0.0, **kw): C.append((shot, off, fn, kw, dB, pan))
# --- HOOK setup (v2) ---
c(1,0.0,'whoosh',-16,d=1.6,up=True,f0=150,f1=3000); c(1,0.1,'howl',-24,d=2.2,f=190,dark=True); c(1,0,'sub_riser',-26,d=2.8)
c(2,0.0,'sting',-20,d=1.0,f=1500); c(2,0.2,'heartbeat',-34,d=1.2,bpm=70)
c(3,0.0,'suck',-18,d=1.2); c(3,0.9,'crunch',-5,d=1.0); c(3,0.95,'impact_frame',-24,d=0.5); c(3,1.0,'debris',-24,d=1.5,rate=24)
c(4,0.0,'corona_flicker',-34,d=2.0); c(4,0.0,'wind',-99) if False else None; c(4,0.4,'rumble',-26,d=2.4)
c(5,0.3,'breath',-18,d=1.9); c(5,0.0,'heartbeat',-30,d=2.2,bpm=96)
c(6,0.0,'string_creak',-20,d=1.6,tension=1.1); c(6,0.3,'whoosh',-26,d=1.2,up=True); c(6,1.35,'twang',-12,d=.9); c(6,1.35,'choir_stab',-18,d=2.0)
c(7,0.0,'beam_clash',-8,d=2.4); c(7,0.2,'beam_crackle',-22,d=2.0); c(7,0.0,'thud',-14,d=1.2,f=70)
c(8,0.0,'impact_frame',-9,d=1.2); c(8,0.08,'stone_crack',-14,d=1.2); c(8,0.7,'whoosh',-20,d=0.9,up=False); c(8,0.2,'debris',-26,d=1.2)
c(9,0.0,'tape_rewind',-12,d=1.4)
c(10,0,'thud',-12,d=1.2,f=65); c(10,0.1,'suck',-18,d=1.4)
c(11,0.0,'thud',-9,d=1.2,f=55); c(11,0.1,'halo_fade',-24,d=1.3)
c(12,0.0,'hiss',-26,d=2.0); c(12,0.0,'sting',-24,d=1.0,f=1500)
# --- INTRO ---
c(13,0.0,'ratchet',-14,d=2.6,f0=7,f1=40); c(13,2.55,'lock_hit',-9,d=1.4); c(13,2.6,'debris',-24,d=1.4)
c(14,0.0,'whoosh',-16,d=1.6,up=False); c(14,0.2,'growl',-22,d=2.6,f=45); c(14,0.0,'thud',-12,d=1.2,f=60)
c(15,0.0,'breath',-24,d=2.6); c(16,0.0,'sting',-20,d=1.0,f=1500); c(16,0.7,'suck',-24,d=1.2)
c(17,0.0,'ratchet',-14,d=2.6,f0=7,f1=40); c(17,2.55,'lock_hit',-10,d=1.4); c(17,2.55,'bell',-14,d=2.0,f=1046); c(17,0.0,'whoosh',-18,d=1.6,up=True)
c(18,0.0,'choir_stab',-20,d=2.5); c(18,0.2,'chime',-22,d=2.0)
c(19,0.2,'string_creak',-26,d=1.5,tension=.8); c(19,1.7,'twang',-18,d=.9)
c(20,0.3,'glint',-22,d=.8)
c(21,0.0,'vs_slam',-6,d=2.0); c(21,0.05,'clang',-14,d=1.5)
c(22,0.2,'sky_crack',-24,d=1.8); c(22,2.0,'glass_break',-10,d=2.0)
# --- C1 ---
c(23,0.2,'bell',-30,d=3.0,f=520,ring=1.4); c(24,0.0,'footsteps',-30,d=2.0,rate=1.8)
c(25,0.0,'rumble',-24,d=3.2); c(25,1.8,'whoosh',-26,d=1.4,up=False); c(25,0.0,'heartbeat',-30,d=3.0,bpm=56)
c(26,0.1,'thud',-5,d=1.2,f=55); c(26,0.1,'stone_crack',-12,d=1.2); c(26,0.2,'debris',-18,d=1.8,rate=24); c(26,2.3,'breath',-34,d=0.9)
c(27,0.2,'footsteps',-18,d=4.0,rate=1.1,heavy=1.0); c(27,0,'growl',-24,d=4.4,f=42)
c(28,0.3,'breath',-26,d=3.4); c(28,2.6,'whoosh',-34,d=.9,up=True,f0=1500,f1=4000)
c(29,0.0,'whoosh',-14,d=1.0,up=True); c(29,0.3,'roar',-12,d=1.2)
c(30,0.0,'choir_stab',-11,d=2.5); c(30,0.0,'sky_crack',-16,d=1.8); c(30,0.0,'thud',-14,d=1.2,f=80)
c(31,0.1,'clang',-8,d=1.5); c(31,0.1,'beam_crackle',-20,d=1.5); c(31,0.15,'bell',-18,d=2.0,f=740)
c(32,0,'footsteps',-22,d=3.2,rate=4.5,speed_end=6.0)
# --- C2 ---
c(34,0.2,'lyre',-26,d=2.6,f=330,strum=True)
c(35,0.3,'growl',-28,d=2.6,f=46); c(35,0.3,'heartbeat',-32,d=2.4,bpm=50)
c(36,0.0,'twang',-22,d=.9); c(36,0.2,'whoosh',-16,d=1.0,up=True); c(36,2.0,'footsteps',-26,d=1.6,rate=3,heavy=1.0)
c(37,0,'growl',-30,d=2.4,f=40)
c(38,1.0,'twang',-14,d=.9); c(38,1.15,'whoosh',-16,d=1.0,up=True,f0=800,f1=6000)
c(39,0,'hiss',-26,d=3.6); c(39,2.3,'twang',-26,d=.9)
c(40,0.2,'hiss',-30,d=2.8)
c(41,0.2,'arrow',-14,d=.9); c(41,0.7,'suck',-14,d=2.4); c(41,3.2,'gulp',-16,d=.7)
c(42,0.0,'thud',-14,d=1.2,f=62); c(42,0.0,'rumble',-24,d=2.0); c(42,1.0,'footsteps',-20,d=1.2,rate=1.2,heavy=1.0)
# --- C3 ---
c(43,0.0,'string_creak',-20,d=3.8,tension=.9); c(43,1.0,'beam_charge',-26,d=3.0,kind='gold')
c(44,0.0,'string_creak',-24,d=2.6,tension=1.1)
c(45,0.0,'twang',-12,d=.9); c(45,0.12,'twang',-14,d=.9); c(45,0.24,'twang',-14,d=.9)
c(45,0.1,'whoosh',-14,d=1.4,up=True); c(45,0.3,'whoosh',-16,d=1.2,up=True,f0=500,f1=7000); c(45,0.5,'slash',-16,d=.6)
c(46,0.15,'thud',-10,d=1.2,f=90); c(46,0.2,'smoke',-24,d=3.5); c(46,0.1,'slash',-18,d=.6)
c(47,0.0,'rumble',-18,d=2.0); c(47,0.1,'debris',-16,d=2.0,rate=26); c(47,1.0,'stone_crack',-14,d=1.2)
c(48,0.0,'twang',-14,d=.9); c(48,0.1,'twang',-16,d=.9); c(48,0.2,'twang',-16,d=.9); c(48,0.15,'whoosh',-14,d=1.3,up=True); c(48,0.6,'slash',-18,d=.6)
c(49,0.3,'twang',-34,d=.9)
c(50,0.4,'whoosh',-9,d=2.2,up=True,f0=200,f1=5500); c(50,2.4,'slash',-12,d=.6); c(50,2.3,'smoke',-26,d=1.6)
c(51,0.2,'claw',-18,d=.7); c(51,1.9,'glint',-18,d=.8); c(51,1.9,'chime',-26,d=1.1,f=1760)
c(52,0.3,'whoosh',-13,d=1.1,up=True,f0=200,f1=4000); c(52,0.9,'rip',-30,d=.5)
c(53,0.4,'slash',-12,d=.6); c(53,0.3,'twang',-18,d=.9); c(53,3.2,'chime',-30,d=1.2,f=1318)
c(54,0.0,'corona_flicker',-40,d=3.6)
c(55,0.9,'arrow',-18,d=.9); c(55,1.7,'smoke',-24,d=3.0); c(55,2.0,'hiss',-30,d=2.8)
c(56,0.4,'whoosh',-26,d=1.4,up=False); c(56,0.8,'thud',-24,d=1.2,f=70)
c(57,0.0,'sting',-24,d=1.0,f=1200)
c(58,0.4,'growl',-17,d=3.0,f=44); c(58,0.3,'heartbeat',-30,d=3.2,bpm=58)
c(59,0.3,'footsteps',-17,d=1.7,rate=1.3,heavy=1.0); c(59,0.0,'smoke',-34,d=2,rate=20)
c(60,0.5,'sub_riser',-20,d=3.5); c(60,0.1,'spire_screech',-30,d=1.5)
# --- C4 ---
c(61,0.2,'thud',-4,d=1.2,f=58); c(61,0.2,'stone_crack',-9,d=1.2); c(61,0.85,'thud',-6,d=1.2,f=64); c(61,0.9,'stone_crack',-12,d=1.2); c(61,1.5,'debris',-18,d=2.5,rate=28)
c(62,0.1,'spire_screech',-10,d=3.8); c(62,0.2,'iron_shatter',-18,d=2.0); c(62,1.4,'rumble',-20,d=3.0)
c(63,0.2,'whoosh',-17,d=1.0,up=True); c(63,1.4,'rip',-14,d=.5); c(63,1.5,'iron_shatter',-26,d=2.0)
c(64,0.0,'whoosh',-14,d=1.0,up=True); c(64,0.2,'iron_shatter',-26,d=1.0)
c(65,0.1,'howl',-10,d=3.2,f=210); c(65,0.1,'rumble',-24,d=3.0)
for k,o in enumerate([0.0,0.6,1.2,1.8,2.4,3.0]): c(66,o,'orb_fall',-20+(k%3)*-2,d=1.6)
c(66,2.4,'orb_burst',-24,d=1.2); c(66,3.4,'orb_burst',-22,d=1.2)
c(67,0.0,'twang',-12,d=.9); c(67,0.05,'slash',-14,d=.6)
for k,o in enumerate([0.3,0.7]): c(67,o,'orb_burst',-16-k,d=1.0)
c(68,0.0,'whoosh',-12,d=1.2,up=True); c(68,1.1,'thud',-8,d=1.2,f=65); c(68,1.1,'stone_crack',-12,d=1.2); c(68,1.2,'debris',-18,d=2.0,rate=24)
c(69,0.0,'debris',-32,d=2.2,rate=10); c(69,0.2,'breath',-22,d=2.0); c(69,0.4,'heartbeat',-30,d=1.8,bpm=100)
c(70,0.0,'low_sting',-34,d=2.0); c(70,0.0,'heartbeat',-24,d=3.4,bpm=64)
c(71,0.0,'beam_charge',-16,d=3.8,kind='gold'); c(71,2.0,'heartbeat',-34,d=2.0,bpm=66)
c(72,0.2,'suck',-10,d=3.0); c(72,3.6,'gulp',-14,d=.7)
c(73,0.0,'roar',-11,d=1.9)
c(74,0.0,'eclipse_boom',-9,d=3.5); c(74,0.3,'corona_flicker',-26,d=3.5)
c(75,0.0,'heartbeat',-22,d=3.0,bpm=70); c(75,1.0,'suck',-22,d=2.0); c(75,2.0,'beam_charge',-16,d=1.4,kind='red')
c(76,0.0,'beam_sustain',-8,d=2.2,kind='red'); c(76,0.0,'whoosh',-14,d=1.2,up=True); c(76,2.2,'thud',-3,d=1.2,f=70); c(76,2.2,'stone_crack',-8,d=1.2); c(76,2.4,'debris',-14,d=2.4,rate=30)
c(77,0.0,'stone_crack',-8,d=1.2); c(77,0.1,'debris',-14,d=1.3,rate=30)
c(78,0.2,'halo_fade',-26,d=1.5); c(78,1.0,'breath',-34,d=3.0)
c(79,0.5,'footsteps',-26,d=3.5,rate=1.0,heavy=1.0)
c(80,0.0,'heartbeat',-28,d=3.8,bpm=48)
c(81,0.0,'footsteps',-26,d=2.5,rate=1.0,heavy=1.0)
# --- C5 (lặng 3 s: chỉ gió) ---
c(83,0.3,'breath',-30,d=1.8); c(83,0.1,'rumble',-40,d=1.8)
c(84,0.4,'clang',-22,d=0.6)
c(85,0.5,'lyre',-31,d=3.0,f=294)
c(86,0.2,'lyre',-24,d=3.8,f=392); c(86,3.0,'lyre',-27,d=1.8,f=523)
c(87,0.3,'lyre',-9,d=3.0,f=392,strum=True); c(87,0.3,'bell',-14,d=3.0,f=1568)
c(88,0.2,'whoosh',-14,d=1.6,up=True,f0=300,f1=6500); c(88,0.7,'bell',-16,d=3.0,f=1046); c(88,1.4,'iron_shatter',-8,d=2.0); c(88,1.8,'stone_crack',-14,d=1.2)
c(89,0.2,'thud',-11,d=1.2,f=80); c(89,0.3,'sting',-24,d=1.0,f=900); c(89,0.5,'corona_flicker',-28,d=2.2)
c(90,0.2,'howl',-12,d=3.6,f=230); c(90,1.8,'howl',-20,d=2.2,f=150,dark=True); c(90,0.5,'orb_fall',-26,d=1.6)
c(91,0.3,'sizzle',-22,d=3.0); c(91,0.5,'string_creak',-28,d=3.2,tension=.8)
c(92,0.0,'hiss',-24,d=3.0); c(92,0.5,'debris',-34,d=2.5,rate=10)
c(93,0.0,'string_creak',-24,d=3.4,tension=1.2)
c(94,0.0,'growl',-17,d=4.2,f=45)
c(95,0.0,'beam_charge',-12,d=4.5,kind='red'); c(95,0.3,'beam_charge',-15,d=4.3,kind='gold'); c(95,0,'suck',-26,d=4.5)
c(96,0.0,'rumble',-18,d=2.4); c(96,0.3,'debris',-30,d=2.0,rate=12)
c(97,0.0,'heartbeat',-24,d=4.4,bpm=72); c(97,0.0,'beam_charge',-22,d=4.6,kind='red')
c(98,0.0,'beam_charge',-18,d=4.4,kind='red'); c(98,0.1,'beam_charge',-20,d=4.3,kind='gold')    # cut at 305.4 by SIL mask
# --- C6 ---
c(99,0.0,'thunder',-11,d=2.4); c(99,0.0,'bell',-24,d=2.0,f=1318); c(99,0.0,'beam_clash',-6,d=2.4)
c(100,0.0,'beam_clash',-4,d=3.6); c(100,0.0,'sky_crack',-8,d=1.8); c(100,0.1,'beam_crackle',-18,d=3.3)
c(101,0.0,'beam_clash',-7,d=5.0); c(101,0.3,'beam_crackle',-18,d=4.4); c(101,1.0,'rumble',-24,d=3.0)
c(102,0.0,'beam_sustain',-10,d=4.4,kind='red',mod=.3); c(102,0.3,'string_creak',-28,d=4.0,tension=1.2)
c(103,0.0,'beam_sustain',-8,d=5.0,kind='red',mod=.3); c(103,0.3,'roar',-13,d=3.0); c(103,0.0,'beam_crackle',-22,d=5.0)
c(104,0.0,'whoosh',-9,d=1.5,up=True,f0=500,f1=8000); c(104,0.3,'sizzle',-20,d=1.7)
c(105,0.0,'halo_fade',-26,d=3.0); c(105,0.0,'suck',-26,d=3.0); c(105,1.0,'heartbeat',-34,d=2.0,bpm=40)
c(106,0.0,'impact_frame',-6,d=1.0)
c(107,0.0,'sky_crack',-8,d=1.8); c(107,0.0,'sub_riser',-20,d=1.8,down=True); c(107,0.2,'roar',-12,d=3.0); c(107,3.0,'thud',-9,d=1.2,f=70); c(107,3.1,'debris',-20,d=1.4,rate=20)
c(108,0.0,'whoosh',-16,d=4.0,up=False,f0=3000,f1=250); c(108,0.2,'smoke',-22,d=4.0); c(108,0.5,'halo_fade',-30,d=3.0)
c(109,0.0,'breath',-30,d=3.0); c(109,0.5,'lyre',-34,d=3.0,f=392)
c(110,0.0,'heartbeat',-32,d=4.0,bpm=44); c(110,1.0,'growl',-38,d=3.5,f=40)
c(111,3.0,'lyre',-36,d=2.0,f=330)
# --- C7 / C8 ---
c(113,0.0,'footsteps',-24,d=3.8,rate=2.0); c(114,2.2,'chime',-34,d=1.0,f=1318)
c(117,0.0,'footsteps',-22,d=4.6,rate=6.5,speed_end=4.0)
c(119,0.1,'breath',-32,d=4.0); c(119,0.5,'heartbeat',-36,d=4.0,bpm=40); c(119,1.0,'string_creak',-36,d=4,tension=.7); c(119,0.0,'growl',-40,d=4.5,f=38)
c(120,0.0,'low_sting',-20,d=1.6); c(120,0.2,'bell',-34,d=2.5,f=1568)
c(121,0.0,'wind',-99) if False else None
c(122,0.0,'breath',-24,d=3.2); c(122,2.8,'breath',-22,d=3.0); c(122,0.5,'corona_flicker',-34,d=5.0); c(122,0.0,'heartbeat',-38,d=6.0,bpm=38); c(122,1.5,'growl',-30,d=4.4,f=36)
c(123,0.0,'breath',-30,d=1.6)
c(124,0.0,'sting',-12,d=1.2,f=700); c(124,0.0,'low_sting',-8,d=2.6); c(124,0.0,'thud',-8,d=1.2,f=48)
# ---- ambience (liên tục; mức dB RMS) ----
WIND = [(0,-36),(10,-42),(20,-44),(47,-40),(55.2,-40),(78,-42),(100,-44),(162,-42),(206,-38),(234,-40),(240.2,-45),(243.2,-45),(244.5,-40),(300,-40),(305.3,-42),(305.4,-95),(306.0,-95),(306.3,-42),(332,-44),(343,-42),(356,-38),(389,-40),(393.1,-45),(393.2,-45),(397.2,-46),(399,-34),(405,-40),(407,-60),(408.2,-70)]
FIRE = [(20,-90),(22,-52),(60,-50),(240,-50),(240.4,-90),(243.2,-90),(244,-52),(305,-52),(305.4,-95),(306.2,-95),(306.4,-52),(332,-52),(333,-90),(338,-52),(342,-90)]
BIRD = [(47,-90),(49,-46),(72,-46),(74,-90),(343,-90),(346,-50),(356,-46),(390,-46),(392.8,-90)]
def envl(pts, n):
    t = np.arange(n) / SR; xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    return 10 ** (np.interp(t, xs, ys) / 20)
def build():
    n = int(TOTAL * SR); L = np.zeros(n); R = np.zeros(n); A = np.zeros((2, n)); cues = []
    S.rng = np.random.default_rng(11); S.__dict__['rng'] = S.rng
    for (shot, off, fn, kw, dB, pan) in C:
        t0 = T[shot][0] + off
        y = getattr(S, fn)(**kw)
        if fn not in ('wind',):
            y = S.lp(y, 11000, 2); y = S.fade(y, .004, .03); y = y / (np.max(np.abs(y)) + 1e-9) * 0.89
        y = y * 10 ** (dB / 20)
        i = int(t0 * SR); e = min(len(y), n - i)
        gl, gr = (np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)) if pan else (0.7071, 0.7071)
        gl, gr = gl / .7071, gr / .7071
        # Haas nhẹ cho thêm rộng với beam/ngân: bỏ qua; mono center
        L[i:i + e] += y[:e] * gl; R[i:i + e] += y[:e] * gr
        cues.append((shot, round(t0, 3), fn, dB, round(len(y) / SR, 2)))
    # mask khoảng lặng cho event
    mask = np.ones(n)
    for a, b in SIL:
        i, j = int((a - 0.12) * SR), int(b * SR); mask[i:j] = 0
        k = int(.12 * SR); mask[i:i + k] = np.linspace(1, 0, k)
    L *= mask; R *= mask
    # ambience
    w = S.wind(TOTAL, 0); A[0] += w[0] * envl(WIND, n); A[1] += w[1] * envl(WIND, n)
    f = S.fire_far(TOTAL, 0) * envl(FIRE, n); A[0] += f; A[1] += np.roll(f, 800)
    b = S.chirp_birds(TOTAL, 1.3) * envl(BIRD, n) ; A[0] += b; A[1] += np.roll(b, 600)
    # nhịp mầm: gió trong lặng C8 có "creak" ≤ -46 dB tại 495
    cr = S.string_creak(2.0, .5) * 10 ** (-47 / 20); i = int(395.0 * SR); A[0, i:i + len(cr)] += cr; A[1, i:i + len(cr)] += cr
    cues.append((121, 395.0, 'creak_ambient(<=-46dB)', -47, 2.0))
    cues.append((0, 0, 'wind_mountain(ambience)', -40, 408.2)); cues.append((0, 22, 'iron_forest_fire_far(ambience)', -46, 320)); cues.append((0, 47, 'dawn_birds(ambience)', -46, 25))
    out = np.stack([L + A[0], R + A[1]])
    pk = np.max(np.abs(out)); print('peak dBFS', 20 * np.log10(pk))
    if pk > .95: out *= .95 / pk
    pcm = (np.clip(out, -1, 1).T * 32767).astype('<i2')
    with wave.open(os.path.join(H, 'sfx-full.wav'), 'wb') as wv:
        wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes(pcm.tobytes())
    with open(os.path.join(H, 'sfx-cues.csv'), 'w', newline='') as fh:
        wr = csv.writer(fh); wr.writerow(['shot', 't', 'ten', 'dB', 'dur_s'])
        for r in sorted(cues, key=lambda r: (r[1], r[0])): wr.writerow(r)
    print(len(cues), 'cues')
if __name__ == '__main__': build()
