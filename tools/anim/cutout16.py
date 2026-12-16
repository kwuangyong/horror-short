#!/usr/bin/env python3
"""cutout16.py: key the #00FF00 pose sheets from Codex into cropped RGBA cels.
   python3 tools/anim/cutout16.py SRC_POSES_DIR OUT_DIR [ID ...]   (writes OUT_DIR/ID.png + cels.json with bbox/foot anchors)"""
import sys, os, json, glob
import numpy as np, cv2

def key(bgr):
    f = bgr.astype(np.float32); b, g, r = f[..., 0], f[..., 1], f[..., 2]
    d = g - np.maximum(r, b)                       # green dominance
    a = 1 - np.clip((d - 35) / 85, 0, 1)           # soft key
    a = np.where((g > 215) & (r < 90) & (b < 90), 0, a)
    a = cv2.GaussianBlur(a, (0, 0), 0.8)
    # despill: pull green down to max(r,b) where partially keyed
    spill = np.clip(g - np.maximum(r, b), 0, None)
    f[..., 1] = np.where(a < 0.98, g - spill * 0.85, g - np.clip(spill - 25, 0, None) * 0.6)
    return np.clip(f, 0, 255).astype(np.uint8), (a * 255).astype(np.uint8)

def main(src, out, ids):
    os.makedirs(out, exist_ok=True)
    mp = f'{out}/cels.json'; meta = json.load(open(mp)) if os.path.exists(mp) else {}
    files = sorted(glob.glob(f'{src}/*.png'))
    for p in files:
        i = os.path.basename(p)[:-4]
        if i.startswith(('BG', 'FG')) or (ids and i not in ids): continue
        im = cv2.imread(p, cv2.IMREAD_COLOR)
        if i == 'H01':   # 2x2 sheet of spinning hammer -> H01a..d
            for j, (qx, qy) in enumerate(((0, 0), (1, 0), (0, 1), (1, 1))):
                sub = im[qy * 1080:(qy + 1) * 1080, qx * 1920:(qx + 1) * 1920]; bgr, a = key(sub); ys, xs = np.where(a > 12)
                if len(xs): x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1; cv2.imwrite(f'{out}/H01{"abcd"[j]}.png', np.dstack([bgr, a])[y0:y1, x0:x1]); meta[f'H01{"abcd"[j]}'] = dict(w=int(x1 - x0), h=int(y1 - y0), foot=[int((x1 - x0) / 2), int((y1 - y0) / 2)])
            continue
        bgr, a = key(im)
        ys, xs = np.where(a > 12)
        if len(xs) == 0: print('empty', i); continue
        x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
        rgba = np.dstack([bgr, a])[y0:y1, x0:x1]
        cv2.imwrite(f'{out}/{i}.png', rgba)
        sub = a[y0:y1, x0:x1]; hh = sub.shape[0]; low = sub[int(hh * 0.86):]
        yy, xx = np.where(low > 60); fxx = float(xx.mean()) if len(xx) else (x1 - x0) / 2   # stance centre = mean x of the lowest 14% (legs/coils)
        meta[i] = dict(x=int(x0), y=int(y0), w=int(x1 - x0), h=int(y1 - y0), foot=[int(fxx), int(y1 - y0)])
    json.dump(meta, open(f'{out}/cels.json', 'w'), indent=0); print('cels', len(meta))

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], set(sys.argv[3:]))
