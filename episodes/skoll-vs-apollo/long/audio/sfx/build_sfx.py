"""Xếp SFX theo shot-ledger -> sfx-full.wav (510 s stereo 48k) + sfx-cues.csv. Chạy: python3 build_sfx.py"""
import csv, os, numpy as np, wave
import synth_lib as S
from synth_lib import SR
H = os.path.dirname(os.path.abspath(__file__)); LED = os.path.join(H, '../../shot-ledger-long.csv')
T = {int(r['shot']): (float(r['t_start']), float(r['dur_s'])) for r in csv.DictReader(open(LED))}
TOTAL = 510.0
SIL = [(320.8, 325.5), (389.0, 390.0), (490.0, 497.0)]   # khoảng lặng: không event
C = []  # (shot, off, fn, kw, dB, pan)
def c(shot, off, fn, dB, pan=0.0, **kw): C.append((shot, off, fn, kw, dB, pan))
c(1,0,'beam_clash',-8,d=3.0); c(1,0.2,'beam_crackle',-22,d=2.6); c(1,0,'debris',-34,d=2.5,rate=30)
c(2,0.0,'impact_frame',-9,d=1.2); c(2,0.08,'stone_crack',-14,d=1.2); c(2,0.7,'whoosh',-20,d=1.0,up=False); c(2,1.4,'debris',-26,d=1.0)
c(3,0,'tape_rewind',-12,d=2.0); c(3,1.3,'whoosh',-20,d=0.7,up=False)
c(4,1.0,'howl',-28,d=3.0,f=200,dark=True); c(4,0,'corona_flicker',-38,d=4.0)
c(5,0.4,'howl',-14,d=3.5,f=250); c(5,0,'debris',-40,d=3,rate=8)
c(6,0,'suck',-16,d=2.8); c(6,2.9,'gulp',-22,d=.7)
c(7,0,'thud',-14,d=1.2,f=70); c(7,0.1,'halo_fade',-24,d=1.5)
c(8,0,'sub_riser',-18,d=3.3); c(8,0.5,'hiss',-30,d=2.5)
c(9,0.1,'ratchet',-14,d=2.7); c(9,2.95,'lock_hit',-9,d=1.4); c(9,3.3,'whoosh',-14,d=1.1,up=True); c(9,3.0,'debris',-24,d=1.4)
c(10,0,'thud',-10,d=1.2,f=65); c(10,0.1,'growl',-17,d=2.8)
c(11,0.1,'breath',-26,d=2.2); c(11,0,'smoke',-34,d=2.5)
c(12,0.0,'sting',-24,d=1.0,f=1500)
c(14,0,'whoosh',-16,d=1.6,up=False); c(14,0.2,'ratchet',-15,d=2.6,f0=6,f1=36); c(14,3.0,'bell',-12,d=2.0,f=1046); c(14,3.0,'lock_hit',-14,d=1.3)
c(15,0,'thud',-13,d=1.2,f=60); c(15,0.0,'choir_stab',-20,d=2.5)
c(16,0.8,'twang',-18,d=.9); c(16,0.0,'string_creak',-26,d=0.9,tension=.6)
c(17,0.3,'glint',-22,d=.8); c(18,0.2,'chime',-22,d=2.0)
c(19,0,'vs_slam',-6,d=2.0); c(19,0.05,'clang',-14,d=1.5)
c(20,0.3,'sky_crack',-24,d=1.8); c(20,3.0,'glass_break',-10,d=2.0)
c(21,1.2,'bell',-30,d=3.0,f=520,ring=1.4)
c(22,0.2,'footsteps',-30,d=3.0,rate=1.8)
c(24,0.0,'low_sting',-22,d=2.0); c(24,0.4,'heartbeat',-30,d=3.5,bpm=56)
c(25,0,'rumble',-24,d=3.8); c(25,2.0,'whoosh',-26,d=1.8,up=False)
c(26,0.1,'thud',-5,d=1.2,f=55); c(26,0.1,'stone_crack',-12,d=1.2); c(26,0.2,'debris',-18,d=1.8,rate=24); c(26,3.0,'breath',-34,d=1.8)
c(27,0.2,'footsteps',-18,d=3.2,rate=1.1,heavy=1.0); c(27,0,'growl',-24,d=4.2,f=42)
c(28,0.3,'breath',-26,d=3.5); c(28,2.0,'whoosh',-34,d=.8,up=True,f0=1500,f1=4000)
c(29,0.0,'whoosh',-14,d=1.0,up=True); c(29,0.35,'roar',-12,d=2.4)
c(30,0.0,'choir_stab',-11,d=2.5); c(30,0.0,'sky_crack',-16,d=1.8); c(30,0.0,'thud',-14,d=1.2,f=80)
c(31,0.1,'clang',-8,d=1.5); c(31,0.1,'beam_crackle',-20,d=1.5); c(31,0.15,'bell',-18,d=2.0,f=740)
c(32,0,'footsteps',-22,d=3.0,rate=4.5,speed_end=6.0)
c(34,0.2,'lyre',-26,d=3.5,f=330,strum=True)
c(35,1.5,'growl',-28,d=3.2,f=46); c(35,0.3,'heartbeat',-32,d=4.5,bpm=50)
c(36,0.0,'twang',-22,d=.9); c(36,0.2,'whoosh',-16,d=1.0,up=True); c(36,2.0,'footsteps',-26,d=2,rate=3,heavy=1.0)
c(37,0,'growl',-30,d=3,f=40)
c(38,3.4,'twang',-14,d=.9); c(38,3.55,'whoosh',-16,d=1.3,up=True,f0=800,f1=6000)
c(39,0,'hiss',-26,d=5.0); c(39,2.3,'twang',-26,d=.9); c(39,0,'wind_cold',-99) if False else None
c(40,0.2,'hiss',-30,d=3.0)
c(41,0.2,'arrow',-14,d=.9); c(41,0.7,'suck',-14,d=2.5); c(41,3.2,'gulp',-16,d=.7)
c(42,0.0,'thud',-14,d=1.2,f=62); c(42,0.0,'rumble',-24,d=3.0); c(42,1.6,'footsteps',-20,d=2,rate=1.2,heavy=1.0)
c(43,0.0,'string_creak',-20,d=4.0,tension=.9); c(43,1.0,'beam_charge',-26,d=3.2,kind='gold')
c(44,0.0,'string_creak',-24,d=4.5,tension=1.1)
c(45,0.0,'twang',-12,d=.9); c(45,0.14,'twang',-14,d=.9); c(45,0.28,'twang',-14,d=.9)
c(45,0.1,'whoosh',-14,d=1.4,up=True); c(45,0.35,'whoosh',-16,d=1.2,up=True,f0=500,f1=7000); c(45,0.7,'whoosh',-16,d=1.2,up=True,f0=400,f1=6000); c(45,1.6,'slash',-16,d=.6)
c(46,0.15,'thud',-10,d=1.2,f=90); c(46,0.2,'smoke',-24,d=3.5); c(46,0.1,'slash',-18,d=.6)
c(47,0.0,'rumble',-18,d=2.0); c(47,0.1,'debris',-16,d=2.0,rate=26); c(47,1.0,'stone_crack',-14,d=1.2)
c(48,0.0,'twang',-14,d=.9); c(48,0.1,'twang',-16,d=.9); c(48,0.2,'twang',-16,d=.9); c(48,0.15,'whoosh',-14,d=1.6,up=True); c(48,0.6,'slash',-18,d=.6)
c(49,0.3,'twang',-34,d=.9)
c(50,0.4,'whoosh',-9,d=2.2,up=True,f0=200,f1=5500); c(50,2.4,'slash',-12,d=.6); c(50,2.3,'smoke',-26,d=2.5)
c(51,0.5,'claw',-18,d=.7); c(51,2.6,'glint',-18,d=.8); c(51,2.5,'chime',-26,d=2.0,f=1760)
c(52,0.9,'whoosh',-13,d=1.3,up=True,f0=200,f1=4000); c(52,1.7,'rip',-30,d=.5)
c(53,0.4,'slash',-12,d=.6); c(53,0.3,'twang',-18,d=.9); c(53,3.2,'chime',-30,d=2.0,f=1318)
c(54,0.0,'corona_flicker',-40,d=5.0)
c(55,0.9,'arrow',-18,d=.9); c(55,1.7,'smoke',-24,d=3.0); c(55,2.0,'hiss',-30,d=2.0)
c(56,0.4,'growl',-17,d=3.5,f=44); c(56,0.3,'heartbeat',-30,d=4.0,bpm=58)
c(57,0.0,'footsteps',-17,d=3.8,rate=1.3,heavy=1.0); c(57,0.0,'smoke',-34,d=3,rate=20)
c(58,0.5,'sub_riser',-20,d=6.2)
c(59,0.3,'thud',-4,d=1.2,f=58); c(59,0.3,'stone_crack',-9,d=1.2); c(59,0.85,'thud',-6,d=1.2,f=64); c(59,0.9,'stone_crack',-12,d=1.2); c(59,1.5,'debris',-18,d=2.5,rate=28)
c(60,0.1,'spire_screech',-10,d=3.8); c(60,0.2,'iron_shatter',-18,d=2.0); c(60,1.4,'rumble',-20,d=3.0)
c(61,0.2,'whoosh',-17,d=1.0,up=True); c(61,1.4,'rip',-14,d=.5); c(61,1.5,'iron_shatter',-26,d=2.0)
c(62,0.1,'howl',-10,d=3.8,f=210); c(62,0.1,'rumble',-24,d=3.5)
for k,o in enumerate([0.0,0.55,1.1,1.45,1.9,2.3,2.9,3.3]): c(63,o,'orb_fall',-20+(k%3)*-2,d=1.6)
c(63,2.4,'orb_burst',-24,d=1.2); c(63,3.4,'orb_burst',-22,d=1.2)
c(64,0.9,'slash',-12,d=.6); c(64,0.95,'twang',-18,d=.9)
for k,o in enumerate([1.3,1.7,2.1,2.5]): c(64,o,'orb_burst',-16-k,d=1.2)
c(64,3.2,'orb_fall',-20,d=1.3)
c(65,0.0,'debris',-32,d=2.2,rate=10); c(65,0.2,'breath',-26,d=2.2)
c(66,0.0,'low_sting',-40,d=2.0)
c(67,0.0,'beam_charge',-16,d=4.3,kind='gold'); c(67,2.0,'heartbeat',-34,d=2.4,bpm=66)
c(68,0.2,'suck',-10,d=3.0); c(68,3.15,'gulp',-14,d=.7); c(68,4.2,'roar',-11,d=1.7)
c(69,0.0,'eclipse_boom',-9,d=3.5); c(69,0.3,'corona_flicker',-26,d=3.5)
c(70,0.0,'heartbeat',-22,d=3.0,bpm=70); c(70,1.5,'suck',-22,d=2.0); c(70,3.0,'beam_charge',-16,d=1.5,kind='red')
c(71,0.0,'beam_sustain',-8,d=2.2,kind='red'); c(71,0.0,'whoosh',-14,d=1.2,up=True); c(71,1.8,'thud',-3,d=1.2,f=70); c(71,1.8,'stone_crack',-8,d=1.2); c(71,2.0,'debris',-14,d=2.5,rate=30)
c(72,0.2,'halo_fade',-26,d=1.5); c(72,1.0,'breath',-34,d=3.0)
c(74,0.0,'footsteps',-19,d=4.0,rate=1.1,heavy=1.0); c(74,0.5,'heartbeat',-30,d=3.5,bpm=60)
c(75,0.0,'heartbeat',-26,d=3.5,bpm=64)
c(76,0.0,'heartbeat',-28,d=4.5,bpm=48)
c(77,0.0,'footsteps',-26,d=2.5,rate=1.0,heavy=1.0)
c(78,0.1,'clang',-22,d=0.6)
c(81,0.5,'lyre',-31,d=3.0,f=294)
c(82,0.8,'lyre',-24,d=4.0,f=392); c(82,3.0,'lyre',-27,d=2.5,f=523)
c(83,0.3,'lyre',-9,d=3.0,f=392,strum=True); c(83,0.3,'bell',-14,d=3.0,f=1568)
c(84,0.2,'whoosh',-14,d=1.6,up=True,f0=300,f1=6500); c(84,0.7,'bell',-16,d=3.0,f=1046); c(84,1.4,'iron_shatter',-8,d=2.0); c(84,1.8,'stone_crack',-14,d=1.2)
c(85,0.2,'thud',-11,d=1.2,f=80); c(85,0.3,'sting',-24,d=1.0,f=900); c(85,0.5,'corona_flicker',-28,d=3.0)
c(86,0.2,'howl',-12,d=4.0,f=230); c(86,1.8,'howl',-20,d=2.5,f=150,dark=True); c(86,0.5,'orb_fall',-26,d=1.6)
c(87,0.3,'sizzle',-22,d=3.0); c(87,0.5,'string_creak',-28,d=3.5,tension=.8)
c(88,0.0,'hiss',-24,d=3.0); c(88,0.5,'debris',-34,d=2.5,rate=10)
c(89,0.0,'string_creak',-24,d=4.4,tension=1.2)
c(90,0.0,'growl',-17,d=4.2,f=45)
c(91,0.0,'beam_charge',-12,d=4.3,kind='red'); c(91,0.3,'beam_charge',-15,d=4.0,kind='gold'); c(91,0,'suck',-26,d=4.0)
c(92,0.0,'rumble',-18,d=2.4); c(92,0.3,'debris',-30,d=2.0,rate=12)
c(93,0.0,'heartbeat',-24,d=4.3,bpm=72)
c(94,0.0,'beam_charge',-18,d=3.9,kind='red'); c(94,0.1,'beam_charge',-20,d=3.8,kind='gold')
c(95,0.0,'thunder',-11,d=3.0); c(95,0.0,'bell',-24,d=2.5,f=1318)
c(96,0.0,'beam_clash',-4,d=4.0); c(96,0.0,'sky_crack',-8,d=1.8); c(96,0.1,'beam_crackle',-18,d=3.5)
c(97,0.0,'beam_clash',-7,d=5.0,); c(97,0.3,'beam_crackle',-18,d=4.4); c(97,1.0,'rumble',-24,d=3.0)
c(98,0.0,'beam_clash',-12,d=4.5); c(98,0.3,'string_creak',-28,d=4.0,tension=1.2)
c(99,0.0,'beam_sustain',-8,d=5.0,kind='red',mod=.3); c(99,0.3,'roar',-13,d=3.0); c(99,0.0,'beam_crackle',-22,d=5.0)
c(100,0.4,'whoosh',-9,d=1.5,up=True,f0=500,f1=8000); c(100,0.4,'sizzle',-20,d=3.0); c(100,0.0,'beam_sustain',-20,d=3.5,kind='red')
c(101,0.0,'halo_fade',-26,d=2.5); c(101,0.0,'suck',-26,d=2.6); c(101,1.0,'heartbeat',-34,d=1.6,bpm=40)
c(102,0.0,'impact_frame',-6,d=1.0)
c(103,0.0,'sky_crack',-8,d=1.8); c(103,0.0,'sub_riser',-20,d=1.8,down=True); c(103,0.2,'roar',-12,d=3.0); c(103,3.0,'thud',-9,d=1.2,f=70); c(103,3.1,'debris',-20,d=1.4,rate=20)
c(104,0.0,'whoosh',-16,d=4.0,up=False,f0=3000,f1=250); c(104,0.2,'smoke',-22,d=4.0); c(104,0.5,'halo_fade',-30,d=3.0)
c(105,0.0,'breath',-30,d=3.5); c(105,0.5,'lyre',-34,d=3.5,f=392)
c(106,0.0,'heartbeat',-32,d=5.0,bpm=44); c(106,1.0,'growl',-38,d=3.5,f=40)
c(107,4.4,'string_creak',-34,d=1.0,tension=.6); c(107,0.3,'breath',-36,d=3.0)
c(109,1.4,'footsteps',-26,d=3.0,rate=3)
c(111,3.0,'lyre',-36,d=3.0,f=330)
c(113,0.0,'footsteps',-22,d=4.6,rate=6.5,speed_end=4.0)
c(114,4.5,'chime',-34,d=1.0,f=1318)
c(118,0.0,'creak_ambient',-47) if False else None
c(119,0.1,'breath',-30,d=4.0); c(119,0.5,'heartbeat',-34,d=6.0,bpm=40); c(119,1.0,'string_creak',-36,d=5,tension=.7); c(119,2.0,'corona_flicker',-34,d=5.0); c(119,0.0,'growl',-38,d=5,f=38)
c(120,0.0,'low_sting',-14,d=1.6)
# ---- ambience (liên tục; mức dB RMS) ----
WIND = [(0,-50),(4,-42),(60,-44),(65,-38),(85,-38),(86,-34),(91,-36),(113,-42),(300,-40),(320.5,-44),(320.8,-63),(325.5,-63),(327,-40),(335,-44),(388.8,-44),(388.95,-95),(390.05,-95),(390.2,-44),(420,-44),(430,-38),(445,-37),(489,-38),(489.9,-63),(497,-63),(499,-34),(505,-40),(509,-60)]
FIRE = [(29,-90),(31,-52),(60,-50),(115,-50),(300,-48),(319,-52),(320,-90),(326,-90),(328,-52),(388.8,-52),(388.95,-95),(390.0,-95),(390.2,-52),(418,-52),(419,-90),(424,-52),(430,-90)]
BIRD = [(66,-90),(68,-46),(84,-46),(86,-90),(428,-90),(432,-50),(444,-46),(487,-46),(489.5,-90)]
def envl(pts, n):
    t = np.arange(n) / SR; xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    return 10 ** (np.interp(t, xs, ys) / 20)
def build():
    n = int(TOTAL * SR); L = np.zeros(n); R = np.zeros(n); A = np.zeros((2, n)); cues = []
    S.rng = np.random.default_rng(11); S.__dict__['rng'] = S.rng
    for (shot, off, fn, kw, dB, pan) in C:
        t0 = T[shot][0] + off
        y = getattr(S, fn)(**kw); y = y * 10 ** (dB / 20)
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
    cr = S.string_creak(2.0, .5) * 10 ** (-47 / 20); i = int(495.0 * SR); A[0, i:i + len(cr)] += cr; A[1, i:i + len(cr)] += cr
    cues.append((118, 495.0, 'creak_ambient(<=-46dB)', -47, 2.0))
    cues.append((0, 0, 'wind_mountain(ambience)', -40, 510)); cues.append((0, 29, 'iron_forest_fire_far(ambience)', -46, 400)); cues.append((0, 66, 'dawn_birds(ambience)', -46, 0))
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
