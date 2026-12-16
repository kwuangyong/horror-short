#!/usr/bin/env python3
"""image_long.py: 16:9 (1920x1080) long episode built from Codex still images + camera moves (ffmpeg).

Exception approved for the long 16:9 format only (docs/11). Not for 9:16 Shorts.

  image_long.py map   --ep EPDIR [--out shotmap-16x9.json]     script-8min.md + timeline-8min.json -> shotmap
  image_long.py build --ep EPDIR [--work DIR] [--out final.mp4] [--jobs 4] [--maxrate 2500k] [--crf 26]
  image_long.py missing --ep EPDIR                              print needed / missing image codes

Image lookup: EPDIR/art/<CODE>.(jpg|jpeg|png|webp). Missing image -> nearest related image of the
same scene (fallback list in the shotmap), else a labelled placeholder card (code printed).
"""
import argparse, json, math, os, re, subprocess, sys, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

W, H, FPS = 1920, 1080, 30
EXTS = ('jpg', 'jpeg', 'png', 'webp')
# optional extra frames (not in image-set): used when present, otherwise fallback silently
OPTIONAL = {30: ['X04'], 34: ['X05'], 80: ['X01'], 81: ['X02'], 82: ['X03'], 83: ['X01'], 84: ['X03'], 85: ['X01']}

# ------------------------------------------------------------------ map
# shots with 'img —' in the script: assign nearest-meaning stock images (cutaways / flashback stand-ins)
ASSIGN = {20: ['C03'], 21: ['B04'], 30: ['B06'], 32: ['D05'], 33: ['C01'], 34: ['B06'], 35: ['C04'], 41: ['D09'],
          48: ['D18'], 78: ['C06'], 80: ['C06'], 81: ['C07'], 82: ['C10'], 83: ['D29'], 84: ['D23'], 85: ['C07'], 160: ['C06']}
# A*/B* sheets must never be a main scene: replace by a meaningful D frame (B/C stay as inserts/backgrounds)
SWAP = {8: ['D05'], 19: ['D08'], 21: ['D08'], 29: ['C01'], 30: ['C01'], 34: ['D05'], 48: ['D16'], 54: ['D22'], 68: ['D28'], 84: ['D22']}
FOCUS = {48: [[0.82, 0.58], [0.86, 0.6]]}   # shot 48: kid at the right of D16
# per-image camera compensation (QA: weak frames get motion/zoom to compensate)
IMG_CAM = {
    'D45': dict(z=[1.15, 1.5], f=[[0.2, 0.68], [0.8, 0.68]]),            # long pan along the footprints
    'D54': dict(z=[1.0, 1.45], f=[[0.5, 0.62], [0.5, 0.3]]),             # from behind: rise up to the head
    'D63': dict(z=[1.25, 1.05], f=[[0.28, 0.68], [0.5, 0.45]]),          # feet left -> pull out
    'D66': dict(z=[1.1, 1.9], f=[[0.5, 0.5], [0.56, 0.66]]),             # push to the burnt hand
    'D69': dict(z=[1.05, 1.6], f=[[0.5, 0.55], [0.5, 0.62]]),            # slow push on the ripple
}
SHOT_RE = re.compile(r'^\[SHOT #(\d+) ([\d.]+) ([^|\]]*)\|([^|\]]*)\|\s*img ([^\]]*)\]')


def parse_script(path):
    shots = {}
    for line in open(path, encoding='utf-8'):
        m = SHOT_RE.match(line)
        if not m:
            continue
        n = int(m.group(1))
        imgs = re.findall(r'[A-FV]\d\d', m.group(5))
        shots[n] = dict(n=n, stype=m.group(3).strip(), cam=m.group(4).strip(), imgs=imgs, line=line.strip())
    return shots


FOCI = [(0.5, 0.46), (0.34, 0.5), (0.66, 0.5), (0.5, 0.34), (0.42, 0.62), (0.6, 0.6), (0.5, 0.56)]
BASE = {  # type -> (zoom start, zoom end)
    'wide': (1.22, 1.06), 'cu': (1.16, 1.46), 'ecu': (1.32, 1.95), 'low': (1.12, 1.34),
    'insert': (1.4, 1.85), 'follow': (1.16, 1.28), 'versus': (1.12, 1.38),
}


VER = os.environ.get('VER', '')   # '' = v1 (200 shots, intro) ; 'v3' = ancient setting, no intro, 224 shots
ASSIGN3 = {12: ['D05'], 28: ['D48'], 29: ['D48'], 73: ['C01'], 75: ['D05'], 76: ['C01'], 77: ['D05'], 78: ['C04'],
           87: ['C06'], 88: ['C07'], 89: ['C10'], 90: ['D29'], 91: ['D23'], 92: ['C07']}
SWAP3 = {149: ['V04'], 150: ['V04'], 11: ['D05'], 35: ['D22'], 55: ['D28'], 72: ['C01'], 202: ['D58']}


def build_map(ep):
    tl = json.load(open(f'{ep}/anim/timeline-{"v3" if VER else "8min"}.json'))
    sc = parse_script(f'{ep}/script-8min{"-v3" if VER else ""}.md')
    shots = tl['shots']
    N = len(shots)
    assert len(shots) == len(sc) and (VER or N == 200), (len(shots), len(sc))
    D = tl['duration']
    ASSIGN_ = ASSIGN3 if VER else ASSIGN; SWAP_ = SWAP3 if VER else SWAP
    # fallback pools
    seq = [sc[i + 1]['imgs'] for i in range(N)]
    out, occ = [], {}
    for i, s in enumerate(shots):
        n = i + 1
        t0 = s['t']; t1 = shots[i + 1]['t'] if i + 1 < len(shots) else D
        f0 = round(t0 * FPS); f1 = round(t1 * FPS) if i + 1 < len(shots) else round(D * FPS)
        S = sc[n]
        imgs = SWAP_.get(n) or S['imgs'] or ASSIGN_.get(n, [])
        fb = []
        for d in range(1, 8):  # nearest shots with images, prefer earlier then later
            for j in (i - d, i + d):
                if 0 <= j < 200:
                    for c in seq[j]:
                        if c not in fb and c not in imgs:
                            fb.append(c)
        primary = (imgs[0] if imgs else (seq[i - 1][0] if i and seq[i - 1] else (fb[0] if fb else 'D20')))
        k = occ.get(primary, 0); occ[primary] = k + 1
        typ = s['type']; z0, z1 = BASE.get(typ, BASE['wide'])
        txt = S['cam'].lower() + ' ' + S['stype'].lower()
        focus = list(FOCI[k % len(FOCI)])
        a = s.get('actor')
        if typ not in ('wide',) and a in ('apep', 'thor'):
            focus[0] = 0.3 if a == 'apep' else 0.7
        if a == 'kid':
            focus[0] = 0.5
        if s.get('at') == 'eye':
            focus[1] = 0.42
        # pan direction from the timeline pan hint (x), alternate otherwise
        px = (s.get('pan') or [0, 0])[0]
        dirx = 1 if px > 0 else -1 if px < 0 else (1 if n % 2 else -1)
        amp = {'wide': 0.06, 'follow': 0.10, 'versus': 0.08, 'low': 0.04}.get(typ, 0.035)
        f_a = [focus[0] - dirx * amp / 2, focus[1]]
        f_b = [focus[0] + dirx * amp / 2, focus[1] - (0.05 if typ == 'low' else 0.0)]
        cam = dict(z=[z0, z1], f=[f_a, f_b], ease='smooth')
        if primary in IMG_CAM and 'crash' not in txt:
            ic = IMG_CAM[primary]; cam.update(z=ic['z'], f=ic['f'], ease='smooth')
        if n in FOCUS and not VER:
            cam.update(z=[1.5, 1.9], f=FOCUS[n])
        if 'crash' in txt:
            cam.update(z=[1.1, 3.0], f=[[0.5, 0.42], [0.5, 0.42]], ease='crash')
        elif 'speed ramp' in txt:
            cam.update(z=[1.1, 1.9], ease='ramp')
        elif 'slow-mo' in txt or 'slow' in txt.split('|')[0]:
            cam.update(z=[1.06, 1.16], ease='slow')
        if 'spin' in txt or 'emerge' in txt:
            cam.update(z=[1.04, 1.12], f=[[0.5, 0.5], [0.5, 0.5]])
        m = re.search(r'dutch\s*(-?\d+)?', txt)
        dutch = (float(m.group(1)) if m.group(1) else 4.0) if m else (s.get('dutch') or 0)
        cam['dutch'] = max(-7, min(7, dutch))
        tr = s.get('tr') or {}
        whip_in = tr['dir'] if tr.get('type') == 'whip' else 0
        nxt = (shots[i + 1].get('tr') or {}) if i + 1 < len(shots) else {}
        whip_out = nxt['dir'] if nxt.get('type') == 'whip' else 0
        fadein = tr['dur'] if tr.get('type') == 'fade' else 0
        shake = [dict(t0=round(h['t0'], 3), t1=round(h['t0'] + h['dur'], 3), amp=h['amp'])
                 for h in tl['shake'] if h['t0'] < t1 and h['t0'] + h['dur'] > t0]
        fbk = None
        for f in tl['filters']:
            if f['t0'] - 1e-3 <= t0 < f['t1']:
                fbk = 'sepia' if 'sepia' in f['css'] else 'cold'
        out.append(dict(n=n, t0=round(t0, 3), f0=f0, frames=f1 - f0, tltype=typ, script_type=S['stype'],
                        imgs=imgs, optional=([] if VER else OPTIONAL.get(n, [])), primary=primary, fallback=fb[:6],
                        camera=cam, whip_in=whip_in, whip_out=whip_out, fade_in=fadein, shake=shake, flashback=fbk))
    g = dict(duration=D, flash=[dict(t0=round(f['t0'], 3), dur=f['dur'], amp=f['amp'], color=f.get('color', '#ffffff')) for f in tl['flash']],
             invert=[[round(a, 3), round(max(b, a + 0.1), 3)] for a, b in tl['invert']],
             tints=[t for t in tl['tints'] if t.get('a', 0) > 0],
             black=tl['black'],
             flashback=[dict(t0=round(f['t0'], 3), t1=round(f['t1'], 3), kind='sepia' if 'sepia' in f['css'] else 'cold') for f in tl['filters']],
             grain=True,
             chroma=[round(f['t0'], 3) for f in tl['fx'] if f['type'] in ('impact', 'beam-clash')],
             overlays=([dict(img='E06', t0=round(D - 5.2, 2), t1=round(D - 0.2, 2), crop=[0, 0, 1920, 1080], w=1100, x='c', y=40)] if VER else [
               dict(img='E01', t0=2.0, t1=2.95, crop=[30, 240, 1860, 640], w=1300, x='c', y=90),
               dict(img='E02', t0=4.95, t1=11.69, crop=[45, 235, 1830, 620], w=900, x='c', y=40),
               dict(img='E03', t0=13.05, t1=19.4, crop=[45, 235, 1830, 620], w=900, x='c', y=40),
               dict(img='E04', t0=19.5, t1=20.73, crop=[190, 110, 1500, 900], w=560, x='c', y=120),
               dict(img='E05', t0=19.8, t1=20.73, crop=[0, 170, 1900, 780], w=640, x='c', y=640),
               dict(img='E06', t0=464.23, t1=469.43, crop=[0, 0, 1920, 1080], w=1100, x='c', y=40)]))
    return dict(w=W, h=H, fps=FPS, global_=g, shots=out)


# ------------------------------------------------------------------ build
def find_img(art, code):
    for e in EXTS:
        for c in (code, code.lower()):
            p = f'{art}/{c}.{e}'
            if os.path.exists(p):
                return p
    return None


def chapter_color(code):
    h = int(hashlib.md5(code.encode()).hexdigest()[:6], 16)
    return (30 + (h & 63), 25 + ((h >> 6) & 63), 60 + ((h >> 12) & 90))


def placeholder(code, n, path):
    from PIL import Image, ImageDraw, ImageFont
    r, g, b = chapter_color(code)
    im = Image.new('RGB', (W, H), (r // 2, g // 2, b // 2))
    px = im.load()
    for y in range(H):  # vertical gradient
        k = y / H
        for x in range(0, W, 8):
            c = (int(r * (0.4 + 0.9 * k)), int(g * (0.4 + 0.9 * k)), int(b * (0.5 + 0.6 * k)))
            for dx in range(8):
                px[x + dx, y] = c
    d = ImageDraw.Draw(im)
    for x in range(0, W + 1, 120):
        d.line([(x, 0), (x, H)], fill=(255, 255, 255), width=1)
    for y in range(0, H + 1, 120):
        d.line([(0, y), (W, y)], fill=(255, 255, 255), width=1)
    # left/right markers: Apep LEFT (violet), Thor RIGHT (blue)
    d.ellipse([300, 380, 700, 780], outline=(190, 120, 255), width=10)
    d.ellipse([1300, 480, 1560, 740], outline=(90, 200, 255), width=10)
    try:
        f1 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 230)
        f2 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 56)
    except Exception:
        f1 = f2 = ImageFont.load_default()
    d.text((W // 2, H // 2 - 40), code, font=f1, fill=(255, 255, 255), anchor='mm')
    d.text((W // 2, H // 2 + 130), 'MISSING IMAGE  (placeholder)', font=f2, fill=(255, 220, 120), anchor='mm')
    d.text((60, 40), 'APEP L', font=f2, fill=(190, 120, 255))
    d.text((W - 60, 40), 'THOR R', font=f2, fill=(90, 200, 255), anchor='ra')
    im.save(path, quality=92)


def resolve(shot, art, phdir):
    """-> (path, used_code, kind) kind in exact|fallback|placeholder"""
    cands = shot['imgs'] + shot.get('optional', [])
    for c in shot['imgs']:
        p = find_img(art, c)
        if p:
            return p, c, 'exact'
    for c in shot.get('optional', []):
        p = find_img(art, c)
        if p:
            return p, c, 'exact'
    chain = [shot['primary']] + shot['fallback']
    for c in chain:
        p = find_img(art, c)
        if p:
            return p, c, 'fallback'
    code = shot['primary']
    p = f'{phdir}/ph_{code}.png'
    if not os.path.exists(p):
        placeholder(code, shot['n'], p)
    return p, code, 'placeholder'


def ease_expr(kind, pexpr):
    if kind == 'crash':
        return f'pow({pexpr},3)'
    if kind == 'ramp':
        return f'pow({pexpr},2)'
    if kind == 'slow':
        return f'(1-pow(1-{pexpr},2))'
    return f'({pexpr}*{pexpr}*(3-2*{pexpr}))'


def clip_filter(sh, nfr):
    c = sh['camera']
    n1 = max(nfr - 1, 1)
    p = f'(on/{n1})'
    e = ease_expr(c['ease'], p)
    z = f"({c['z'][0]}+({c['z'][1]}-{c['z'][0]})*{e})"
    fx = f"({c['f'][0][0]}+({c['f'][1][0]}-{c['f'][0][0]})*{e})"
    fy = f"({c['f'][0][1]}+({c['f'][1][1]}-{c['f'][0][1]})*{e})"
    xoff = ''
    if sh['whip_in']:
        xoff += f"-{sh['whip_in']}*0.22*iw*pow(max(0,1-on/6),2)"
    if sh['whip_out']:
        xoff += f"+{sh['whip_out']}*0.22*iw*pow(max(0,(on-{nfr - 7})/6),2)"
    sk = ''
    for h in sh['shake']:
        a = max(0, round((h['t0'] - sh['t0']) * FPS)); b = round((h['t1'] - sh['t0']) * FPS)
        A = min(h['amp'], 30) * 0.9
        sk_t = f"between(on,{a},{b})*{A:.2f}*(1-(on-{a})/{max(b - a, 1)})"
        sk += f"+{sk_t}*sin(on*2.7)"
    sky = sk.replace('sin(on*2.7)', 'cos(on*3.3)')
    x = f"max(0,min(iw-iw/zoom,{fx}*iw-iw/zoom/2{xoff}{sk}))"
    y = f"max(0,min(ih-ih/zoom,{fy}*ih-ih/zoom/2{sky}))"
    f = [f"zoompan=z='{z}':x='{x}':y='{y}':d={nfr}:s={W}x{H}:fps={FPS}"]
    if c['dutch']:
        f.append(f"scale={int(W * 1.12)}:{int(H * 1.12)},rotate={c['dutch']}*PI/180:ow=iw:oh=ih:c=black,crop={W}:{H}")
    fb = sh.get('flashback')
    if fb == 'sepia':
        f.append('colorchannelmixer=.393:.769:.189:0:.349:.686:.168:0:.272:.534:.131:0,eq=brightness=0.03:saturation=1.1')
    elif fb == 'cold':
        f.append('hue=s=0.3,colorbalance=rs=-0.12:gs=0.02:bs=0.22:rm=-0.08:bm=0.15,eq=brightness=0.03')
    if sh['whip_in']:
        f.append("avgblur=sizeX=40:sizeY=1:enable='lt(n,5)'")
    if sh['whip_out']:
        f.append(f"avgblur=sizeX=40:sizeY=1:enable='gte(n,{nfr - 5})'")
    if sh['fade_in']:
        f.append(f"fade=t=in:st=0:d={sh['fade_in']}")
    f.append('format=yuv420p')
    return ','.join(f)


def run(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if r.returncode:
        raise RuntimeError(' '.join(cmd[:6]) + '\n' + r.stderr[-1500:])
    return r


STEP_FPS = float(os.environ.get('STEP_FPS', '0'))   # limited animation: motion/FX update 8x per second, held between (anime "on 3s/4s")


def step_chain():
    """hold frames (camera + FX together) and add a tiny per-hold hand-drawn jitter; ends in yuv420p"""
    if STEP_FPS <= 0:
        return 'format=yuv420p'
    hold = max(1, round(FPS / STEP_FPS))
    return (f"fps={STEP_FPS:g},fps={FPS},crop=iw-14:ih-8:x='7+5*sin(floor(n/{hold})*12.99)':y='4+3*sin(floor(n/{hold})*7.77+1)',"
            f"scale={W}:{H}:flags=bicubic,format=yuv420p")


_CH = {}


def _choreo():
    if not _CH:
        pth = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'episodes', 'apep-vs-thor-long', 'anim', 'choreo-v3.json' if os.environ.get('VER') else 'choreo-16x9.json')
        _CH.update(json.load(open(pth)) if os.path.exists(pth) else {})
    return _CH


def make_clip(args):
    sh, path, kind, work, code, tlfx = args
    out = f"{work}/clips/{sh['n']:03d}.mp4"
    nfr = sh['frames']
    import fx_long
    if os.environ.get('LIFE', '1') == '1':   # smooth sub-pixel camera + 12 fps secondary motion (life16.py)
        import life16
        hires = os.environ.get('HIRES_DIR', '/home/user/horror-short/episodes/apep-vs-thor-long/art-hi')
        cel = None
        ch = _choreo()
        if str(sh['n']) in ch.get('shots', {}):   # posed cels on a clean plate (Codex pose cut-outs)
            cel = ch['shots'][str(sh['n'])]; path = f"{ch['bgdir']}/{cel['bg']}.png"; code = cel['bg']; hires = ch['bgdir']
            sh = dict(sh, camera=cel.get('cam') or sh['camera'])
        genl = None if os.environ.get('NO_FX_LONG') else fx_long.render_shot(sh, tlfx, code, ambient_on=not sh.get('flashback'), tone=(255, 170, 90))
        fx2l = f"{work}/fx2/{sh['n']:03d}"
        return life16.render_clip(sh, path, code, tlfx, work, out, hires_dir=hires,
                                  fx_gen=genl, fx2dir=fx2l if os.path.exists(f"{fx2l}/0001.png") else None, cel=cel)
    base = f"scale=3200:1800:force_original_aspect_ratio=increase:flags=lanczos,crop=3200:1800,setsar=1," + clip_filter(sh, nfr)
    base0 = base.replace(',format=yuv420p', '')
    gen = None if os.environ.get('NO_FX_LONG') else fx_long.render_shot(sh, tlfx, code, ambient_on=not sh.get('flashback'), tone=(255, 170, 90))
    fx2 = f"{work}/fx2/{sh['n']:03d}"
    has2 = os.path.exists(f"{fx2}/0001.png")   # Apep A1-A5 skill FX layer (fx16.js)
    cmd = ['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', str(FPS), '-i', path]
    if gen is not None:
        cmd += ['-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{fx_long.FW}x{fx_long.FH}', '-framerate', str(FPS), '-i', '-']
    if has2:
        cmd += ['-framerate', str(FPS), '-i', f'{fx2}/%04d.png']
    i2 = 2 if gen is not None else 1
    if gen is not None:
        fc = f"[0:v]{base0},format=gbrp[bg];[1:v]scale={W}:{H}:flags=bilinear,format=gbrp[fx];[bg][fx]blend=all_mode=screen,format=yuv420p[o1]"
    else:
        fc = f"[0:v]{base0},format=yuv420p[o1]"
    if has2:
        fc += f";[{i2}:v]scale={W}:{H},format=rgba[f2];[o1][f2]overlay=0:0:format=auto[o2];[o2]{step_chain()}[o]"
    else:
        fc += f";[o1]{step_chain()}[o]"
    cmd += ['-filter_complex', fc, '-map', '[o]', '-frames:v', str(nfr), '-r', str(FPS), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', '-an', out]
    if gen is None:
        run(cmd)
        return out
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    try:
        for fr in gen:
            p.stdin.write(fr)
    except BrokenPipeError:
        pass
    try: p.stdin.close()
    except Exception: pass
    err = p.stderr.read().decode(); p.wait()
    if p.returncode:
        raise RuntimeError('fx clip %d: %s' % (sh['n'], err[-800:]))
    return out


def global_filter(g, D):
    f = []
    for fb in g['flashback']:  # letterbox bars for flashbacks
        f.append(f"drawbox=x=0:y=0:w={W}:h=96:color=black@1:t=fill:enable='between(t,{fb['t0']},{fb['t1']})'")
        f.append(f"drawbox=x=0:y={H - 96}:w={W}:h=96:color=black@1:t=fill:enable='between(t,{fb['t0']},{fb['t1']})'")
    for t in g['tints']:
        a = t['a']; fi = t.get('fadeIn', 0) or 0; fo = t.get('fadeOut', 0) or 0
        col = '0x' + t['color'].lstrip('#') if len(t['color'].lstrip('#')) == 6 else '0x000000'
        t0, t1 = t['t0'], t['t1']
        if t['color'] == '#000000' and a >= 1:
            continue  # final black handled by fade-out
        f.append(f"drawbox=x=0:y=0:w={W}:h={H}:color={col}@{a * 0.5:.3f}:t=fill:enable='between(t,{t0:.3f},{t1:.3f})'")
        f.append(f"drawbox=x=0:y=0:w={W}:h={H}:color={col}@{a * 0.5:.3f}:t=fill:enable='between(t,{t0 + fi:.3f},{max(t1 - fo, t0 + fi):.3f})'")
    for fl in g['flash']:
        col = '0x' + fl['color'].lstrip('#')
        d = max(fl['dur'], 0.08)
        f.append(f"drawbox=x=0:y=0:w={W}:h={H}:color={col}@{min(fl['amp'], 0.95):.2f}:t=fill:enable='between(t,{fl['t0']:.3f},{fl['t0'] + d * 0.5:.3f})'")
        f.append(f"drawbox=x=0:y=0:w={W}:h={H}:color={col}@{min(fl['amp'] * 0.4, 0.5):.2f}:t=fill:enable='between(t,{fl['t0'] + d * 0.5:.3f},{fl['t0'] + d:.3f})'")
    for a, b in g['invert']:
        f.append(f"hue=s=0:enable='between(t,{a:.3f},{b:.3f})'")
        f.append(f"negate=enable='between(t,{a:.3f},{b:.3f})'")
    for bl in g['black']:
        f.append(f"drawbox=x=0:y=0:w={W}:h={H}:color=black@{bl[2]}:t=fill:enable='between(t,{bl[0]:.3f},{bl[1]:.3f})'")
    for t0 in g.get('chroma', []):
        f.append(f"rgbashift=rh=-9:bh=9:gv=3:enable='between(t,{t0:.3f},{t0 + 0.2:.3f})'")
    f.append('vignette=angle=0.5')
    if g.get('grain'):
        f.append('noise=alls=3:allf=t')
    f.append(f"fade=t=out:st={D - 1.5:.3f}:d=1.4")
    return f


def _ass_t(x):
    h, m, sec = x.split(':'); return int(h) * 3600 + int(m) * 60 + float(sec)


def _ass_s(v):
    v = max(v, 0); h = int(v // 3600); m = int(v % 3600 // 60); sec = v - h * 3600 - m * 60
    return f"{h}:{m:02d}:{sec:05.2f}"


def ass_shift(txt, tcut):
    out = []
    for line in txt.split('\n'):
        m = re.match(r'^(Dialogue: [^,]*,)([\d:.]+),([\d:.]+),(.*)$', line)
        if m and tcut:
            a, b = _ass_t(m.group(2)) - tcut, _ass_t(m.group(3)) - tcut
            if b <= 0.02: continue
            line = f"{m.group(1)}{_ass_s(a)},{_ass_s(b)},{m.group(4)}"
        out.append(line)
    return '\n'.join(out)


def shift_global(g, tc):
    """cut the first tc seconds: shift every global event, drop those that end before the cut"""
    if not tc: return g
    g = json.loads(json.dumps(g)); g['duration'] = round(g['duration'] - tc, 3)
    g['flash'] = [dict(f, t0=round(f['t0'] - tc, 3)) for f in g['flash'] if f['t0'] + f['dur'] - tc > 0]
    g['invert'] = [[a - tc, b - tc] for a, b in g['invert'] if b - tc > 0]
    g['tints'] = [dict(t, t0=t['t0'] - tc, t1=t['t1'] - tc) for t in g['tints'] if t['t1'] - tc > 0]
    g['black'] = [[a - tc, b - tc, c] for a, b, c in g['black'] if b - tc > 0]
    g['flashback'] = [dict(f, t0=f['t0'] - tc, t1=f['t1'] - tc) for f in g['flashback'] if f['t1'] - tc > 0]
    g['chroma'] = [t - tc for t in g.get('chroma', []) if t - tc > 0]
    g['overlays'] = [dict(o, t0=o['t0'] - tc, t1=o['t1'] - tc) for o in g.get('overlays', []) if o['t1'] - tc > 0]
    return g


def ass_16x9(src, dst, font, tcut=0):
    txt = ass_shift(open(src, encoding='utf-8').read(), tcut)
    txt = txt.replace('PlayResX: 1080', f'PlayResX: {W}').replace('PlayResY: 1920', f'PlayResY: {H}')
    txt = re.sub(r'\\pos\(\d+,\d+\)', f'\\\\pos({W // 2},{H - 150})', txt)
    def style(m):
        parts = m.group(0).split(',')
        parts[1] = font; parts[2] = '64'
        return ','.join(parts)
    txt = re.sub(r'^Style: Cap,.*$', style, txt, flags=re.M)
    open(dst, 'w', encoding='utf-8').write(txt)


def _run_job(j):
    make_clip(j[:4] + j[6:]); open(j[4], 'w').write(j[5])


def cmd_build(a):
    ep = os.path.abspath(a.ep); art = f'{ep}/art'
    work = a.work or f'{ep}/build-16x9'
    os.makedirs(f'{work}/clips', exist_ok=True); os.makedirs(f'{work}/ph', exist_ok=True)
    sm = json.load(open(a.map or f'{ep}/anim/shotmap-{"v3" if VER else "16x9"}.json'))
    first = int(a.from_shot or 0); tcut = 0.0
    if first:
        tcut = next(x['t0'] for x in sm['shots'] if x['n'] == first)
        sm = dict(sm, shots=[x for x in sm['shots'] if x['n'] >= first])
    g = shift_global(sm['global_'], tcut); D = g['duration']
    jobs, report = [], []
    redo = {int(x) for x in a.redo.split(',') if x}
    tlfx = json.load(open(f'{ep}/anim/timeline-{"v3" if VER else "8min"}.json'))['fx']
    FXSIG = hashlib.md5(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fx_long.py'), 'rb').read()).hexdigest()
    for sh in sm['shots']:
        p, code, kind = resolve(sh, art, f'{work}/ph')
        report.append((sh['n'], code, kind))
        out = f"{work}/clips/{sh['n']:03d}.mp4"
        key = f"{work}/clips/{sh['n']:03d}.key"
        fk2 = f"{work}/fx2/{sh['n']:03d}/.key"; f2 = open(fk2).read() if os.path.exists(fk2) else ''
        sig = hashlib.md5((FXSIG + str(json.dumps(_choreo().get('shots', {}).get(str(sh['n'])), sort_keys=True)) + f'step{STEP_FPS}life{os.environ.get("LIFE", "1")}v3cap{os.environ.get("ZCAP", "1.18")}' + f2 + json.dumps(sh, sort_keys=True) + p + str(os.path.getmtime(p))).encode()).hexdigest()
        if os.path.exists(out) and os.path.exists(key) and (open(key).read() == sig or (a.keep and sh['n'] not in redo)) and not a.force:
            continue
        jobs.append((sh, p, kind, work, key, sig, code, tlfx))
    print(f'clips to render: {len(jobs)} / {len(sm["shots"])}', flush=True)
    with ProcessPoolExecutor(a.jobs) as ex:
        for i, _ in enumerate(ex.map(_run_job, jobs)):
            if i % 20 == 0:
                print(f'  clip {i}/{len(jobs)}', flush=True)
    kinds = {}
    for n, code, k in report:
        kinds.setdefault(k, []).append((n, code))
    print_missing(sm, art, report)
    with open(f'{work}/concat.txt', 'w') as f:
        for sh in sm['shots']:
            f.write(f"file 'clips/{sh['n']:03d}.mp4'\n")
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{work}/concat.txt', '-c', 'copy', f'{work}/silent.mp4'])
    font = a.font
    ass_16x9(a.captions or f'{ep}/audio-anim-{"v3" if VER else "8min"}/captions.ass', f'{work}/captions16.ass', font, tcut)
    chain = global_filter(g, D) + [f"subtitles='{work}/captions16.ass'"] + (["fade=t=in:st=0:d=0.6"] if tcut else [])
    ovs = [o for o in g.get('overlays', []) if find_img(art, o['img'])]
    inputs = []
    fc = [f"[0:v]{','.join(chain)},format=gbrp[b0]"]
    for k, o in enumerate(ovs):
        cx, cy, cw, ch = o['crop']
        inputs += ['-loop', '1', '-framerate', '30', '-i', find_img(art, o['img'])]
        hh = round(o['w'] * ch / cw); xx = (W - o['w']) // 2 if o['x'] == 'c' else o['x']
        fc.append(f"[{k + 2}:v]crop={cw}:{ch}:{cx}:{cy},scale={o['w']}:{hh},pad={W}:{H}:{xx}:{o['y']}:black,format=gbrp[o{k}]")
        fc.append(f"[b{k}][o{k}]blend=all_mode=screen:enable='between(t,{o['t0']},{o['t1']})'[b{k + 1}]")
    fc[-1 if ovs else 0] = fc[-1 if ovs else 0]
    fc.append(f"[b{len(ovs)}]format=yuv420p[vout]")
    open(f'{work}/post.txt', 'w').write(';'.join(fc))
    last = '[vout]'
    audio = a.audio or f'{ep}/audio-anim-{"v3" if VER else "8min"}/mix-test.mp3'
    out = a.out or f'{ep}/apep-vs-thor-16x9.mp4'
    run(['ffmpeg', '-v', 'error', '-y', '-i', f'{work}/silent.mp4'] + (['-ss', f'{tcut:.3f}'] if tcut else []) + ['-i', audio] + inputs + ['-filter_complex_script', f'{work}/post.txt', '-map', last, '-map', '1:a',
         '-af', (f'afade=t=in:st=0:d=0.6,' if tcut else '') + f'afade=t=out:st={D - 0.5:.2f}:d=0.5', '-t', f'{D}', '-c:v', 'libx264', '-preset', 'medium', '-crf', str(a.crf),
         '-maxrate', a.maxrate, '-bufsize', '3000k', '-pix_fmt', 'yuv420p', '-r', str(FPS), '-c:a', 'aac', '-b:a', '128k', '-ar', '48000',
         '-movflags', '+faststart', out])
    print('wrote', out, round(os.path.getsize(out) / 1e6, 1), 'MB')


def needed(sm):
    s = set()
    for sh in sm['shots']:
        s.update(sh['imgs'])
    return sorted(s)


def print_missing(sm, art, report=None):
    need = needed(sm)
    miss = [c for c in need if not find_img(art, c)]
    opt = sorted({c for sh in sm['shots'] for c in sh.get('optional', [])})
    optmiss = [c for c in opt if not find_img(art, c)]
    print(f'images needed: {len(need)}; present: {len(need) - len(miss)}; MISSING {len(miss)}: {" ".join(miss)}')
    print(f'optional extras missing: {" ".join(optmiss)}')
    if report:
        for k in ('exact', 'fallback', 'placeholder'):
            print(f'  shots {k}: {sum(1 for r in report if r[2] == k)}')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('cmd', choices=['map', 'build', 'missing'])
    ap.add_argument('--ep', required=True)
    ap.add_argument('--out'); ap.add_argument('--map'); ap.add_argument('--work'); ap.add_argument('--audio'); ap.add_argument('--captions')
    ap.add_argument('--jobs', type=int, default=4); ap.add_argument('--crf', type=int, default=26)
    ap.add_argument('--maxrate', default='1400k'); ap.add_argument('--force', action='store_true')
    ap.add_argument('--font', default='Bebas Neue'); ap.add_argument('--keep', action='store_true', help='reuse existing clips except --redo'); ap.add_argument('--redo', default=''); ap.add_argument('--from-shot', dest='from_shot', default='0', help='start the cut at this shot (drops the intro)')
    a = ap.parse_args()
    ep = os.path.abspath(a.ep)
    if a.cmd == 'map':
        sm = build_map(ep)
        o = a.out or f'{ep}/anim/shotmap-{"v3" if VER else "16x9"}.json'
        json.dump(sm, open(o, 'w'), indent=1)
        print('wrote', o, len(sm['shots']), 'shots')
    elif a.cmd == 'missing':
        sm = json.load(open(a.map or f'{ep}/anim/shotmap-16x9.json'))
        print_missing(sm, f'{ep}/art')
    else:
        cmd_build(a)


if __name__ == '__main__':
    main()
