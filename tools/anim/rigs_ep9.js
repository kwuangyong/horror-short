// rigs_ep9.js - episode #009 rigs: KRAMPUS (black-furred goat-man, side view) and AMMIT (crocodile / lion / hippo quadruped).
// Loaded after rigs.js, before stage.js. Registers G.RIGS.krampus / G.RIGS.ammit and G.ACTIONS.krampus / G.ACTIONS.ammit.
// Original flat-vector designs (Krampuskarten + papyrus of Hunefer/Ani), no film / Marvel designs. Local origin = feet, +x = facing, y down.
// Angles of limbs: degrees from straight-down, + = toward facing (forward). Marker circles: rig.mk.{eye,mouth,head,hand,heart,hip,body}.
(function (G) {
  const { $, joint, poly, ell, limb, rgb, KO, clamp, lerp, hash, EASE, newRig, f2 } = G;
  const rad = Math.PI / 180;
  const blink = (t, per) => { const x = (t % per) / per; return x > 0.94 ? Math.sin((x - 0.94) / 0.06 * Math.PI) : 0; };
  const env = (lt, a) => EASE.smooth(clamp(lt / a));
  const legPh = (phi, c, A, Bd) => { const a1 = c + A * Math.sin(phi), lift = Math.max(0, Math.cos(phi)); return [a1, a1 - Bd * lift]; };
  // Catmull-Rom sampling of a control polygon
  function cr(pts, n) { const out = []; const P = [pts[0]].concat(pts, [pts[pts.length - 1]]); for (let i = 1; i < P.length - 2; i++) for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); out.push([f(P[i - 1][0], P[i][0], P[i + 1][0], P[i + 2][0]), f(P[i - 1][1], P[i][1], P[i + 1][1], P[i + 2][1])]); } out.push(pts[pts.length - 1]); return out; }
  // tapered curl made of limb segments (horns)
  function curl(p, pts, w0, w1, fill, rib) { const s = cr(pts, 6); for (let i = 0; i < s.length - 1; i++) { const u = i / (s.length - 1); limb(p, s[i], s[i + 1], lerp(w0, w1, u), lerp(w0, w1, (i + 1) / (s.length - 1)), fill); if (rib && i % 3 === 1) { const a = s[i], b = s[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, w = lerp(w0, w1, u) / 2; $('line', { x1: a[0] + nx * w, y1: a[1] + ny * w, x2: a[0] - nx * w, y2: a[1] - ny * w, stroke: rib, 'stroke-width': 3, opacity: 0.6, 'stroke-linecap': 'round' }, p); } } return s; }
  // shaggy outline: subdivides each segment and pushes alternate points outward from the centroid
  function shag(pts, amp, seed, sub) { const cx = pts.reduce((a, q) => a + q[0], 0) / pts.length, cy = pts.reduce((a, q) => a + q[1], 0) / pts.length, out = []; sub = sub || 2; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; for (let k = 0; k < sub; k++) { const u = k / sub, x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u), dx = x - cx, dy = y - cy, L = Math.hypot(dx, dy) || 1, o = (k % 2 ? amp * (0.6 + hash(seed + i * 3 + k)) : -amp * 0.2); out.push([x + dx / L * o, y + dy / L * o]); } } return out; }

  // =============================================================== KRAMPUS
  function buildKrampus() {
    const rig = newRig(); const root = $('g'); const lift = $('g', {}, root);
    const FUR = rgb(30, 25, 36), FURD = rgb(14, 11, 20), FURL = rgb(70, 58, 84), FURM = rgb(46, 38, 56), SKIN = rgb(84, 62, 60), SKIND = rgb(54, 40, 42), FOOT = rgb(176, 140, 118), FOOTD = rgb(130, 98, 84);
    const HORN = rgb(214, 198, 166), HORND = rgb(128, 108, 84), HOOF = rgb(34, 26, 28), HOOFL = rgb(86, 70, 66), TONG = rgb(206, 36, 54), TONGD = rgb(142, 18, 36), IRON = rgb(142, 148, 164), IROND = rgb(74, 78, 94), BRASS = rgb(224, 176, 70), BRASSD = rgb(150, 104, 36);
    const WIC = rgb(150, 108, 62), WICD = rgb(92, 62, 34), BIRCH = rgb(216, 200, 170), BIRCHD = rgb(120, 96, 70), LEA = rgb(60, 40, 32);
    const body = joint(lift, 0, -262); rig.body = body; const B = body.c;
    // ---- far arm (behind torso, darker)
    const arm = (sx, sy, far) => {
      const f = far ? FURD : FUR, sk = far ? SKIND : SKIN, up = joint(B, sx, sy);
      limb(up.c, [sx, sy], [sx + 6, sy + 124], 58, 46, f); for (let i = 0; i < 4; i++) poly(up.c, [[sx - 24, sy + 40 + i * 24], [sx - 40 - hash(i + (far ? 9 : 2)) * 14, sy + 70 + i * 24], [sx - 12, sy + 62 + i * 24]], f);
      const fo = joint(up.c, sx + 6, sy + 124);
      limb(fo.c, [sx + 6, sy + 124], [sx + 8, sy + 246], 46, 32, far ? FURD : FUR); for (let i = 0; i < 3; i++) poly(fo.c, [[sx - 10, sy + 150 + i * 28], [sx - 28, sy + 178 + i * 28], [sx + 2, sy + 172 + i * 28]], f);
      const wx = sx + 8, wy = sy + 246; ell(fo.c, wx, wy + 8, 22, 26, sk);
      for (let k = -1; k <= 1; k++) { poly(fo.c, [[wx + k * 11 - 6, wy + 20], [wx + k * 11 + 6, wy + 20], [wx + k * 14 + 4, wy + 80]], HORN); poly(fo.c, [[wx + k * 11 - 6, wy + 20], [wx + k * 11 - 1, wy + 20], [wx + k * 14 - 2, wy + 80]], HORND, { opacity: 0.6 }); }
      poly(fo.c, [[wx + 14, wy + 4], [wx + 38, wy + 16], [wx + 46, wy + 50], [wx + 28, wy + 22]], HORN);
      return { up, fo, wx, wy };
    };
    rig.aF = arm(-10, -432, true);
    // ---- wicker sack on the back + straps (behind the torso on the -x side)
    const sack = joint(B, -90, -380); rig.sack = sack; const Sk = sack.c;
    poly(Sk, [[-70, -470], [-150, -440], [-196, -350], [-176, -250], [-110, -226], [-60, -270], [-50, -400]], WICD);
    poly(Sk, [[-74, -462], [-146, -436], [-188, -352], [-170, -258], [-110, -236], [-66, -276], [-56, -400]], WIC);
    for (let i = 0; i < 7; i++) $('line', { x1: -190 + i * 22, y1: -330 + i * 6, x2: -90 + i * 12, y2: -260 + i * 4, stroke: WICD, 'stroke-width': 4, opacity: 0.7 }, Sk);
    for (let i = 0; i < 6; i++) $('path', { d: `M${-60 - i * 22} ${-470 + i * 40} Q${-110 - i * 14} ${-440 + i * 40} ${-186 + i * 4} ${-410 + i * 36}`, stroke: WICD, 'stroke-width': 4, fill: 'none', opacity: 0.6 }, Sk);
    poly(Sk, [[-70, -470], [-150, -440], [-160, -462], [-100, -496], [-60, -488]], WICD);   // rim / folded neck
    poly(Sk, [[-110, -486], [-92, -530], [-70, -490]], rgb(150, 40, 40));                    // red cloth
    // birch bundle tucked in the sack (visible when not in the hand)
    rig.birchB = $('g', {}, B);
    for (let i = 0; i < 6; i++) $('line', { x1: -120 + i * 6, y1: -470, x2: -150 + i * 16 + (i % 2) * 8, y2: -590 - (i % 3) * 14, stroke: i % 2 ? BIRCH : BIRCHD, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, rig.birchB);
    poly(rig.birchB, [[-128, -480], [-100, -476], [-102, -462], [-130, -466]], rgb(170, 36, 40));
    // ---- far leg (human foot)
    const leg = (hx, far) => {
      const f = far ? FURD : FUR, th = joint(B, hx, -262); limb(th.c, [hx, -262], [hx + 24, -150], 78, 58, f); for (let i = 0; i < 4; i++) poly(th.c, [[hx - 34, -250 + i * 26], [hx - 50 - hash(i + hx) * 14, -222 + i * 26], [hx - 22, -226 + i * 26]], f);
      const sh = joint(th.c, hx + 24, -150); limb(sh.c, [hx + 24, -150], [hx - 4, -40], 54, 36, f); for (let i = 0; i < 3; i++) poly(sh.c, [[hx + 6, -136 + i * 30], [hx - 26, -118 + i * 30], [hx + 4, -110 + i * 30]], f);
      return { th, sh, hx };
    };
    rig.lF = leg(-34, true); { const L = rig.lF, hx = L.hx; // human foot (far leg)
      ell(L.sh.c, hx - 4, -34, 21, 14, FURD); poly(L.sh.c, [[hx - 20, -28], [hx + 22, -28], [hx + 62, -6], [hx + 62, 4], [hx - 24, 4]], FOOTD); poly(L.sh.c, [[hx - 20, -28], [hx + 22, -28], [hx + 62, -6], [hx + 40, -10]], FOOT, { opacity: 0.7 });
      for (let k = 0; k < 4; k++) ell(L.sh.c, hx + 46 + k * 5, -2 + k * 0.3, 7 - k * 0.6, 6, FOOT); poly(L.sh.c, [[hx + 62, -4], [hx + 74, 2], [hx + 60, 4]], HORN); }
    // ---- torso (hunched, shaggy)
    const torso = [[-96, -300], [-110, -380], [-76, -450], [-8, -480], [58, -470], [96, -436], [106, -384], [90, -322], [74, -268], [-70, -246]];
    poly(B, shag(torso, 20, 5, 2), FURD); poly(B, shag(torso.map((q) => [q[0] * 0.96, q[1] * 0.98 - 4]), 14, 11, 2), FUR);
    poly(B, [[-60, -450], [20, -476], [76, -450], [40, -420], [-20, -430]], FURM, { opacity: 0.8 });
    for (let i = 0; i < 5; i++) poly(B, [[34 + i * 12, -400 + i * 18], [96 + i * 6, -394 + i * 18], [50 + i * 9, -366 + i * 20]], FURL, { opacity: 0.55 });
    for (let i = 0; i < 7; i++) poly(B, [[-100 + i * 6, -440 + i * 24], [-132 - hash(i * 1.7) * 18, -420 + i * 24], [-96 + i * 6, -408 + i * 24]], FURD);   // back tufts
    // strap + belt + bells + chain
    poly(B, [[-80, -440], [-52, -452], [86, -300], [60, -284]], LEA); ell(B, 14, -366, 8, 8, BRASS);
    poly(B, [[-76, -296], [80, -290], [82, -262], [-74, -264]], LEA); for (const bx of [-50, -10, 36, 70]) { ell(B, bx, -270, 9, 10, BRASS); ell(B, bx - 2, -274, 3, 3, rgb(255, 238, 170)); }
    rig.chJ = joint(B, 40, -268); const Ch = rig.chJ.c;
    for (let i = 0; i < 8; i++) { const y = -262 + i * 22; $('ellipse', { cx: 40 + (i % 2 ? 2 : -2), cy: y, rx: i % 2 ? 9 : 5, ry: 13, fill: 'none', stroke: IROND, 'stroke-width': 7 }, Ch); $('ellipse', { cx: 40 + (i % 2 ? 2 : -2), cy: y, rx: i % 2 ? 9 : 5, ry: 13, fill: 'none', stroke: IRON, 'stroke-width': 3.5 }, Ch); }
    ell(Ch, 40, -84, 14, 16, BRASS); ell(Ch, 36, -90, 4, 4, rgb(255, 238, 170)); poly(Ch, [[36, -70], [44, -70], [40, -62]], BRASSD);
    // ---- near leg (goat hoof)
    rig.lN = leg(18, false); { const L = rig.lN, hx = L.hx;
      poly(L.sh.c, [[hx - 24, -48], [hx + 18, -48], [hx + 20, -30], [hx - 22, -30]], FURD);
      poly(L.sh.c, [[hx - 18, -36], [hx + 4, -36], [hx + 6, 2], [hx - 22, 2]], HOOF); poly(L.sh.c, [[hx + 6, -36], [hx + 30, -34], [hx + 36, 2], [hx + 8, 2]], HOOF);
      poly(L.sh.c, [[hx - 18, -36], [hx - 6, -36], [hx - 6, 0], [hx - 20, 0]], HOOFL, { opacity: 0.6 }); poly(L.sh.c, [[hx + 6, -36], [hx + 14, -36], [hx + 16, 0], [hx + 8, 0]], HOOFL, { opacity: 0.6 }); }
    // ---- heart (light only) in the chest
    rig.heartG = $('g', { opacity: 0 }, B); rig.heartGlow = $('circle', { cx: 56, cy: -380, r: 60, fill: 'url(#gRed)' }, rig.heartG);
    rig.heartE = $('g', {}, rig.heartG); ell(rig.heartE, 56, -380, 18, 22, rgb(30, 8, 12)); ell(rig.heartE, 56, -382, 10, 13, rgb(255, 70, 40)); $('ellipse', { cx: 56, cy: -380, rx: 24, ry: 28, fill: 'none', stroke: IRON, 'stroke-width': 4, 'stroke-dasharray': '10 5' }, rig.heartE);
    // ---- head (profile goat head with curled horns), neck pivot
    const neck = joint(B, 40, -462); rig.head = neck; const Hc = neck.c;
    const hornFar = curl(Hc, [[60, -556], [26, -634], [-40, -684], [-112, -672], [-146, -614], [-120, -566], [-76, -582]], 30, 7, HORND, null);
    poly(Hc, shag([[10, -500], [30, -560], [96, -576], [136, -548], [122, -490], [60, -450], [8, -462]], 9, 3, 2), FURD);
    poly(Hc, [[34, -552], [-34, -574], [-58, -556], [-8, -530], [24, -520]], FUR); poly(Hc, [[24, -548], [-30, -564], [-44, -556], [-6, -536]], rgb(120, 54, 66), { opacity: 0.7 });   // ear
    poly(Hc, [[80, -548], [168, -532], [226, -508], [234, -486], [214, -466], [150, -458], [96, -470], [72, -500]], FURM); poly(Hc, [[100, -546], [168, -532], [226, -508], [210, -520], [150, -540]], FURL, { opacity: 0.55 });
    ell(Hc, 226, -496, 13, 10, rgb(20, 14, 18)); ell(Hc, 222, -500, 3, 2, rgb(150, 120, 130));
    for (let i = 0; i < 3; i++) poly(Hc, [[150 + i * 20, -462], [170 + i * 20, -462], [160 + i * 20, -446]], FURD);   // beard tuft
    poly(Hc, [[118, -462], [152, -440], [146, -402], [124, -420], [104, -430], [94, -450]], FURD); poly(Hc, [[132, -444], [140, -404], [150, -410], [152, -442]], FURM);
    // mouth cavity + jaw
    rig.cav = $('polygon', { fill: rgb(100, 8, 26), points: '0,0' }, Hc);
    const jaw = joint(Hc, 116, -472); rig.jaw = jaw;
    poly(jaw.c, [[116, -474], [214, -472], [206, -448], [160, -438], [124, -446]], FURM); for (let i = 0; i < 4; i++) poly(jaw.c, [[150 + i * 17, -472], [160 + i * 17, -472], [155 + i * 17, -484]], rgb(240, 232, 214));
    // tongue (dynamic path, attached to the jaw)
    rig.tongue = $('path', { d: '', fill: 'none', stroke: TONGD, 'stroke-width': 24, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, jaw.c); rig.tongue2 = $('path', { d: '', fill: 'none', stroke: TONG, 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, jaw.c); rig.tongue3 = $('path', { d: '', fill: 'none', stroke: rgb(255, 130, 140), 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.6 }, jaw.c);
    rig.throat = $('circle', { cx: 190, cy: -466, r: 70, fill: 'url(#gGold)', opacity: 0, style: 'mix-blend-mode:screen' }, Hc);
    // upper teeth (fangs)
    for (let i = 0; i < 3; i++) poly(Hc, [[170 + i * 17, -470], [180 + i * 17, -470], [176 + i * 17, -454]], rgb(240, 232, 214));
    // eye (slit goat pupil, ember glow) + brow
    const ex = 134, ey = -528; rig.eg = $('circle', { cx: ex, cy: ey, r: 46, fill: 'url(#gRed)' }, Hc);
    const eye = joint(Hc, ex, ey); rig.eye = eye; const eE = ell(eye.c, ex, ey, 17, 12, rgb(255, 150, 30)); G.reg(eE, rgb(255, 150, 30)); rig.eE = eE; ell(eye.c, ex + 2, ey, 3.6, 11, rgb(10, 6, 8)); ell(eye.c, ex - 5, ey - 4, 3, 3, '#ffffff');
    rig.brow = joint(Hc, ex, ey - 12); poly(rig.brow.c, [[ex - 30, ey - 22], [ex + 32, ey - 2], [ex + 32, ey - 14], [ex - 30, ey - 40]], FURD);
    // near horn (front) over the skull
    curl(Hc, [[72, -562], [44, -646], [-14, -706], [-92, -700], [-136, -646], [-122, -590], [-80, -594]], 34, 8, HORN, HORND);
    poly(Hc, [[66, -560], [74, -566], [58, -536], [48, -540]], HORND);
    // ---- near arm (front): holds chain / birch / list / sack
    rig.aN = arm(30, -432, false); const NA = rig.aN;
    // birch bundle in hand (follows the forearm) - rods extend beyond the hand along the forearm direction
    rig.birchH = $('g', { opacity: 0 }, NA.fo.c);
    for (let i = -3; i <= 3; i++) $('line', { x1: NA.wx + i * 4, y1: NA.wy - 10, x2: NA.wx + i * 9 + (i % 2) * 4, y2: NA.wy + 160 + (Math.abs(i) % 3) * 20, stroke: Math.abs(i) % 2 ? BIRCH : BIRCHD, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, rig.birchH);
    poly(rig.birchH, [[NA.wx - 18, NA.wy + 10], [NA.wx + 18, NA.wy + 10], [NA.wx + 18, NA.wy + 26], [NA.wx - 18, NA.wy + 26]], rgb(170, 36, 40));
    // parchment list (story)
    rig.listG = $('g', { opacity: 0 }, NA.fo.c); $('circle', { cx: NA.wx + 20, cy: NA.wy + 70, r: 110, fill: 'url(#gGold)', opacity: 0.7 }, rig.listG);
    poly(rig.listG, [[NA.wx - 30, NA.wy + 40], [NA.wx + 70, NA.wy + 34], [NA.wx + 74, NA.wy + 150], [NA.wx - 26, NA.wy + 156]], rgb(236, 214, 150)); for (let i = 0; i < 6; i++) $('line', { x1: NA.wx - 18, y1: NA.wy + 58 + i * 15, x2: NA.wx + 60 - (i % 3) * 14, y2: NA.wy + 56 + i * 15, stroke: rgb(120, 40, 36), 'stroke-width': 3 }, rig.listG);
    // held sack with the child (lumps), dragged
    rig.sackH = $('g', { opacity: 0, transform: `translate(${NA.wx} ${NA.wy}) scale(0.62) translate(${-NA.wx} ${-NA.wy})` }, NA.fo.c); { const sx0 = NA.wx, sy0 = NA.wy + 40; poly(rig.sackH, [[sx0 - 10, sy0], [sx0 + 10, sy0], [sx0 + 40, sy0 + 60], [sx0 + 78, sy0 + 130], [sx0 + 70, sy0 + 210], [sx0 + 10, sy0 + 250], [sx0 - 54, sy0 + 220], [sx0 - 62, sy0 + 130], [sx0 - 30, sy0 + 60]], WICD); poly(rig.sackH, [[sx0 - 6, sy0 + 6], [sx0 + 8, sy0 + 6], [sx0 + 34, sy0 + 62], [sx0 + 68, sy0 + 132], [sx0 + 60, sy0 + 204], [sx0 + 8, sy0 + 238], [sx0 - 46, sy0 + 212], [sx0 - 52, sy0 + 132], [sx0 - 24, sy0 + 62]], WIC);
      for (let i = 0; i < 6; i++) $('path', { d: `M${sx0 - 50 + i * 4} ${sy0 + 70 + i * 28} Q${sx0 + 10} ${sy0 + 90 + i * 28} ${sx0 + 66 - i * 3} ${sy0 + 64 + i * 28}`, stroke: WICD, 'stroke-width': 3.5, fill: 'none', opacity: 0.7 }, rig.sackH); poly(rig.sackH, [[sx0 - 16, sy0 - 4], [sx0 + 16, sy0 - 4], [sx0 + 12, sy0 + 14], [sx0 - 12, sy0 + 14]], rgb(150, 40, 40));
      rig.sackBeam = $('polygon', { points: `${sx0},${sy0 + 20} ${sx0 - 90},${sy0 - 150} ${sx0 + 80},${sy0 - 150}`, fill: '#fff6c8', opacity: 0, style: 'mix-blend-mode:screen' }, rig.sackH); }
    // ash bits + dropped horns
    rig.ashG = $('g', { opacity: 0 }, lift); rig.ash = Array.from({ length: 26 }, (_, i) => ({ e: poly(rig.ashG, [[-9, 0], [8, -5], [11, 8], [-2, 10]], i % 3 ? rgb(86, 82, 94) : rgb(36, 32, 42)), x0: (hash(i * 1.3) - 0.5) * 150 + 10, y0: -120 - hash(i * 2.9) * 430, dx: (hash(i * 4.1) - 0.5) * 120, vy: 40 + hash(i * 3.3) * 120, s: 0.8 + hash(i * 7) * 1.8 }));
    rig.hornFall = $('g', { opacity: 0 }, lift); curl(rig.hornFall, [[0, 0], [30, -34], [80, -40], [104, -6], [86, 18], [60, 6]], 30, 7, HORN, HORND); { const g2 = $('g', { transform: 'translate(150 -6) scale(-0.8 0.8)' }, rig.hornFall); curl(g2, [[0, 0], [30, -34], [80, -40], [104, -6], [86, 18], [60, 6]], 30, 7, HORN, HORND); }
    rig.mk = {}; const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('head', Hc, 100, -520); mk('eye', Hc, ex, ey); mk('mouth', Hc, 206, -466); mk('hand', NA.fo.c, NA.wx, NA.wy + 20); mk('heart', B, 56, -380); mk('hip', B, 40, -268); mk('body', B, 0, -360); mk('hornTip', Hc, 70, -600);
    rig.root = root;
    rig.N = { bodyY: 0, bodyRot: 6, shakeX: 0, shakeY: 0, sx: 1, sy: 1, head: 0, jaw: 0.04, tongue: 0.3, aN: [10, 34], aF: [-12, 20], lN: [6, 4], lF: [-6, -2], eyeGlow: 1, brow: 0, chain: 1, chainSw: 0, birch: 0, sackHeld: 0, sackBeam: 0, sack: 1, list: 0, heart: 0, heartOut: 0, ash: 0, throat: 0 };
    rig.apply = (P, t) => {
      const ash = clamp(P.ash);
      body.set(P.bodyRot, P.sx, P.sy * (1 - 0.35 * ash), P.shakeX, P.bodyY + P.shakeY + 130 * ash * ash);
      for (const [L, a] of [[rig.lF, P.lF], [rig.lN, P.lN]]) { L.th.set(-a[0]); L.sh.set(-(a[1] - a[0])); }
      for (const [A, a] of [[rig.aF, P.aF], [rig.aN, P.aN]]) { A.up.set(-a[0]); A.fo.set(-(a[1] - a[0])); }
      neck.set(P.head + 1.2 * Math.sin(t * 1.5), 1, 1);
      const jw = clamp(P.jaw, 0, 1.2); jaw.set(jw * 34); const a = jw * 34 * rad, hx = 116, hy = -472, jt = (px, py) => { const dx = px - hx, dy = py - hy; return [hx + dx * Math.cos(a) - dy * Math.sin(a), hy + dx * Math.sin(a) + dy * Math.cos(a)]; };
      const l0 = jt(124, -472), l1 = jt(212, -470); rig.cav.setAttribute('points', [[124, -474], [212, -472], l1, l0].map((q) => f2(q[0]) + ',' + f2(q[1])).join(' ')); rig.cav.setAttribute('opacity', jw > 0.12 ? 1 : 0);
      // tongue: starts at the mouth floor, hangs and sways
      const tg = clamp(P.tongue, 0, 1.8), Lt = 30 + 220 * tg, pts = []; for (let i = 0; i <= 8; i++) { const q = i / 8; pts.push([164 + Lt * 0.55 * q + (jw > 0.4 ? 40 * q : 0), -452 + Lt * Math.pow(q, 1.25) * 0.85 + 9 * Math.sin(t * 7 + i * 0.9) * q]); }
      const dd = 'M' + pts.map((q) => f2(q[0]) + ' ' + f2(q[1])).join(' L'); rig.tongue.setAttribute('d', dd); rig.tongue2.setAttribute('d', dd); rig.tongue3.setAttribute('d', dd); rig.tongue.setAttribute('stroke-width', f2(14 + 12 * Math.min(1, tg))); rig.tongue2.setAttribute('stroke-width', f2(8 + 9 * Math.min(1, tg)));
      rig.throat.setAttribute('opacity', f2(clamp(P.throat) * (0.75 + 0.25 * Math.sin(t * 40))));
      const bl = 1 - blink(t, 3.3); eye.set(0, 1, Math.max(0.1, bl)); rig.eg.setAttribute('r', f2(46 * P.eyeGlow)); rig.eg.setAttribute('opacity', f2(clamp(0.5 + 0.3 * P.eyeGlow))); rig.eE.setAttribute('fill', G.mixc(rgb(255, 150, 30), rgb(255, 60, 40), clamp((P.eyeGlow - 1) / 1.5)));
      rig.brow.set(P.brow * 12, 1, 1, 0, P.brow * 6);
      rig.chJ.g.setAttribute('opacity', P.chain); rig.chJ.set(P.chainSw + 4 * Math.sin(t * 2.6), 1, 1);
      rig.birchH.setAttribute('opacity', clamp(P.birch)); rig.birchB.setAttribute('opacity', P.birch > 0.5 ? 0 : 1); rig.listG.setAttribute('opacity', clamp(P.list)); rig.sackH.setAttribute('opacity', clamp(P.sackHeld)); rig.sackBeam.setAttribute('opacity', f2(clamp(P.sackBeam) * (0.5 + 0.5 * Math.sin(t * 31) * Math.sin(t * 17))));
      rig.sack.set(0, P.sack, P.sack, 0, 0);
      rig.heartG.setAttribute('opacity', clamp(P.heart)); rig.heartE.setAttribute('transform', `translate(${f2(P.heartOut * 150)} ${f2(-P.heartOut * 40)}) scale(${f2(1 + 0.12 * Math.sin(t * 9) * P.heart)})`); rig.heartGlow.setAttribute('r', f2(60 + 22 * Math.sin(t * 9)));
      rig.ashG.setAttribute('opacity', ash > 0.05 ? 1 : 0); rig.ash.forEach((b) => { const u = clamp((ash - 0.05) / 0.95), y = b.y0 + (b.vy * u + 380 * u * u) * b.s, x = b.x0 + b.dx * u; b.e.setAttribute('transform', `translate(${f2(x)} ${f2(Math.min(y, -4))}) rotate(${f2(u * 400 * b.s)}) scale(${f2(1.4 - u * 0.5)})`); b.e.setAttribute('opacity', f2(clamp(1.4 - u * 1.3))); });
      rig.hornFall.setAttribute('opacity', ash > 0.55 ? 1 : 0); rig.hornFall.setAttribute('transform', `translate(${f2(20 + 60 * clamp(ash - 0.55))} ${f2(-4 - 180 * Math.max(0, 1 - clamp((ash - 0.55) * 3)))})`);
      lift.setAttribute('opacity', f2(1 - 0.0));
      body.g.setAttribute('opacity', f2(clamp(1.25 - ash * 1.15)));
    };
    return rig;
  }
  const bigK = (k) => k;
  const KRAMPUS = {
    idle: (c) => ({ bodyY: 3 * Math.sin(c.t * 2), head: 3 * Math.sin(c.t * 1.3), aN: [10 + 3 * Math.sin(c.t * 1.4), 34 + 5 * Math.sin(c.t * 1.8)], aF: [-12, 20 + 4 * Math.sin(c.t * 1.6)], tongue: 0.35 + 0.1 * Math.sin(c.t * 2.2), chainSw: 3 * Math.sin(c.t * 1.9), jaw: 0.05 + 0.03 * Math.sin(c.t * 2) }),
    stalk: (c) => { const f = 2 * Math.PI * (c.p.speed || 0.75) * c.lt; return { bodyY: 6 + 5 * Math.abs(Math.sin(f)), bodyRot: 12, head: 10 + 4 * Math.sin(f), lN: legPh(f, 4, 28, 26), lF: legPh(f + Math.PI, -4, 28, 26), aN: [-22 * Math.sin(f) + 8, 30 - 14 * Math.sin(f)], aF: [22 * Math.sin(f) - 10, 26], eyeGlow: 1.4, brow: 0.6, tongue: 0.6, chainSw: 10 * Math.sin(f), jaw: 0.14 }; },
    walk: (c) => KRAMPUS.stalk(c),
    run: (c) => { const f = 2 * Math.PI * (c.p.speed || 1.8) * c.lt; return { bodyY: 8 * Math.abs(Math.sin(f)) - 6, bodyRot: 20, head: 14, lN: legPh(f, 6, 52, 56), lF: legPh(f + Math.PI, 6, 52, 56), aN: [-52 * Math.sin(f), -60 * Math.sin(f) + 24], aF: [52 * Math.sin(f), 24 + 40 * Math.sin(f)], eyeGlow: 1.6, brow: 1, tongue: 1.0, jaw: 0.4, chainSw: 24 * Math.sin(f) }; },
    talk: (c) => { const a = c.amp || 0; return { jaw: 0.06 + 0.7 * a, head: -3 * a + 2 * Math.sin(c.t * 1.2), bodyY: 2 * Math.sin(c.t * 2), tongue: 0.5 + 0.3 * a, eyeGlow: 1.2 + 0.5 * a, brow: 0.5, aN: [18 + 8 * a, 44], aF: [-14, 30], chainSw: 8 * Math.sin(c.t * 5) * a }; },
    appear: (c) => KO(c.u, [[0, { bodyRot: 18, bodyY: 40, head: 20, aN: [150, 160], aF: [120, 130], eyeGlow: 2.4, jaw: 0.5, tongue: 1.2, brow: 1, lN: [20, 10], lF: [-16, -8], sx: 1.0 }],
      [0.4, { bodyRot: 14, bodyY: 14, aN: [96, 104], aF: [60, 64], head: 10 }], [1, { bodyRot: 10, bodyY: 0, aN: [60, 64], aF: [20, 30], head: 6, jaw: 0.4, tongue: 0.9, eyeGlow: 2 }]], 'out'),
    'chain-throw': (c) => { const u = c.u; return KO(u, [[0, { bodyRot: 6, aN: [10, 34], chain: 0, brow: 0.8, eyeGlow: 1.6, tongue: 0.5 }], [0.25, { bodyRot: -2, aN: [150, 168], aF: [30, 50], head: -4, chain: 0, lN: [12, 8], lF: [-14, -10], jaw: 0.2 }],
      [0.55, { bodyRot: -6, aN: [170, 186], aF: [40, 60], chain: 0, head: -8, eyeGlow: 2, jaw: 0.5, tongue: 1 }], [0.66, { bodyRot: 18, aN: [96, 98], aF: [-30, -10], head: 10, chain: 0, lN: [30, 14], lF: [-24, -26], mouthK: 1, jaw: 0.7, tongue: 1.2, shakeX: 5 }],
      [0.85, { bodyRot: 14, aN: [84, 90], chain: 0.0, shakeX: 0, jaw: 0.4 }], [1, { bodyRot: 10, aN: [60, 64], aF: [10, 20], chain: 1, lN: [14, 6], lF: [-12, -8] }]], 'inOut'); },
    'chain-bind': (c) => KO(c.u, [[0, { bodyRot: 8, aN: [20, 50], chain: 0 }], [0.28, { bodyRot: -6, aN: [130, 150], aF: [20, 40], head: -6, chain: 0, eyeGlow: 2 }], [0.5, { bodyRot: 20, aN: [92, 92], aF: [-30, -20], head: 8, chain: 0, lN: [30, 14], lF: [-26, -28], jaw: 0.7, tongue: 1.2, eyeGlow: 2.4 }],
      [0.8, { bodyRot: 16, aN: [80, 84], aF: [-20, -10], shakeX: 3 * Math.sin(c.lt * 50), chain: 0 }], [1, { bodyRot: 12, aN: [70, 72], aF: [-10, 10], chain: 0, shakeX: 0 }]], 'inOut'),
    whip: (c) => KO(c.u, [[0, { bodyRot: 8, aN: [14, 40], birch: 0.2, head: 0 }], [0.28, { bodyRot: -2, aN: [128, 118], aF: [-30, -20], birch: 1, head: -8, eyeGlow: 2, brow: 1, jaw: 0.3 }], [0.46, { bodyRot: -8, aN: [190, 200], birch: 1, aF: [-50, -30], head: -12, tongue: 1, jaw: 0.5 }],
      [0.58, { bodyRot: 22, aN: [92, 40], birch: 1, aF: [-34, -20], head: 12, lN: [34, 16], lF: [-28, -28], jaw: 0.8, tongue: 1.3, shakeX: 6, eyeGlow: 2.5 }], [0.8, { bodyRot: 18, aN: [74, 30], birch: 1, shakeX: 0, jaw: 0.4 }], [1, { bodyRot: 12, aN: [40, 40], aF: [-10, 10], birch: 0.8 }]], 'inOut'),
    'sack-grab': (c) => KO(c.u, [[0, { bodyRot: 10, aN: [20, 40], tongue: 0.8, eyeGlow: 1.8, sackHeld: 0 }], [0.3, { bodyRot: 30, bodyY: 26, aN: [70, 60], aF: [40, 36], head: 22, lN: [24, 8], lF: [-20, -12], sackHeld: 0.0, brow: 1, tongue: 1.2 }], [0.45, { bodyRot: 32, bodyY: 28, aN: [74, 62], sackHeld: 1, shakeX: 4 }],
      [0.8, { bodyRot: 16, bodyY: 6, aN: [-10, -4], aF: [-6, 16], head: 10, sackHeld: 1, sackBeam: 1, shakeX: 0 }], [1, { bodyRot: 14, aN: [-14, -8], sackHeld: 1, sackBeam: 1 }]], 'inOut'),
    drag: (c) => { const f = 2 * Math.PI * 0.7 * c.lt; return { bodyY: 8 + 4 * Math.abs(Math.sin(f)), bodyRot: 18, head: 12, lN: legPh(f, 6, 26, 24), lF: legPh(f + Math.PI, -4, 26, 24), aN: [-12 - 6 * Math.sin(f), -8], aF: [14 * Math.sin(f), 24], sackHeld: 1, eyeGlow: 1.4, brow: 0.8, tongue: 0.7, chainSw: 8 * Math.sin(f) }; },
    'roar-tongue': (c) => { const e = env(c.lt, 0.25), tr = Math.sin(c.lt * 50) * e; return { bodyRot: -6 * e + 6, bodyY: -6 * e, head: -22 * e + tr, jaw: 0.95 * e, tongue: 0.4 + 1.1 * e, aN: [lerp(10, 66, e), lerp(34, 58, e)], aF: [lerp(-12, 40, e), lerp(20, 44, e)], eyeGlow: 1 + 1.4 * e, brow: e, shakeX: 2.5 * tr, shakeY: 1.4 * Math.sin(c.lt * 61) * e, chainSw: 12 * tr, lN: [6 + 8 * e, 4], lF: [-6 - 8 * e, -2] }; },
    charge: (c) => { const f = 2 * Math.PI * 2.2 * c.lt, e = env(c.lt, 0.25); return { bodyRot: 12 + 14 * e, bodyY: 8 * Math.abs(Math.sin(f)) + 10 * e, head: 34 * e, jaw: 0.3, tongue: 1.1, lN: legPh(f, 8, 54, 58), lF: legPh(f + Math.PI, 8, 54, 58), aN: [-46 * Math.sin(f) + 10, 20 - 40 * Math.sin(f)], aF: [46 * Math.sin(f) - 10, 20], eyeGlow: 2.2, brow: 1, chainSw: 26 * Math.sin(f) }; },
    'charge-ready': (c) => { const e = env(c.lt, 0.35); return { bodyRot: 10 + 20 * e, bodyY: 14 * e, head: 38 * e, jaw: 0.1, tongue: 0.6, lN: [10 + 20 * e, 4 + 24 * e], lF: [-10 - 6 * e, -8], aN: [10 - 16 * e, 34], aF: [-12 - 14 * e, 20], eyeGlow: 1.8 + 0.5 * e, brow: 1, shakeX: 1.2 * Math.sin(c.lt * 40) * e }; },
    'coal-breath': (c) => { const e = env(c.lt, 0.3), tr = Math.sin(c.lt * 55); return { bodyRot: -4 * e + 6, head: -6 * e + 0.8 * tr, jaw: 1.0 * e, tongue: 1.3, throat: 1.0 * e, aN: [lerp(10, 54, e), lerp(34, 50, e)], aF: [lerp(-12, 30, e), lerp(20, 40, e)], eyeGlow: 3, brow: 1, shakeX: 2 * tr * e, lN: [14 * e + 6, 4], lF: [-12 * e - 6, -2] }; },
    stagger: (c) => { const e = env(c.lt, 0.3), w = Math.sin(c.lt * 6); return { bodyRot: -12 * e + 6 + 5 * w * e, bodyY: 14 * e, head: 16 * e + 4 * w, aN: [-30 + 20 * w, 10], aF: [30 - 20 * w, 50], jaw: 0.5 * e, tongue: 1.1, eyeGlow: 1.2, lN: [14 * e, 8], lF: [-14 * e + 8 * w, -10], brow: 1, chainSw: 18 * w }; },
    recoil: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.16)) * (1 - 0.5 * EASE.smooth(clamp((c.lt - 0.2) / 0.6))); return { bodyRot: 6 - 20 * e, bodyY: 8 * e, head: -18 * e, aN: [10 - 40 * e, 34 + 30 * e], aF: [-12 + 50 * e, 20 + 40 * e], jaw: 0.7 * e, tongue: 0.4 + 1.0 * e, eyeGlow: 1 + 0.8 * e, lN: [6 + 14 * e, 4 + 6 * e], lF: [-6 - 14 * e, -2], shakeX: 4 * Math.sin(c.lt * 60) * (1 - EASE.smooth(clamp(c.lt / 0.5))), brow: e, chainSw: 22 * e }; },
    'hold-list': (c) => { const e = env(c.lt, 0.4); return { bodyRot: 2 + 2 * Math.sin(c.t * 1.2), head: -8 * e, aN: [lerp(10, 112, e), lerp(34, 138, e)], aF: [-12, 24], list: e, eyeGlow: 1.6, brow: 0.6, tongue: 0.7 + 0.2 * Math.sin(c.t * 3), jaw: 0.2 + 0.1 * Math.sin(c.t * 5) }; },
    'heart-ripped': (c) => { const e = env(c.lt, 0.3), tr = Math.sin(c.lt * 44); return { bodyRot: -16 * e, bodyY: 6 * e, head: -26 * e, jaw: 0.9 * e, tongue: 1.2, aN: [lerp(10, 76, e), lerp(34, 60, e)], aF: [lerp(-12, 60, e), lerp(20, 70, e)], heart: e, heartOut: clamp((c.lt - 0.25) / 0.7), eyeGlow: 1 + 1.4 * e, brow: e, shakeX: 3 * tr * e, lN: [10 * e + 6, 4], lF: [-10 * e - 6, -2], chain: 1 - 0.0, chainSw: 14 * tr * e }; },
    defeat: (c) => { const u = EASE.inOut(clamp(c.lt / Math.max(0.5, c.dur * 0.9))); return { bodyRot: 6 - 14 * u, head: 20 * u, jaw: 0.5 * (1 - u), tongue: 1.0 - 0.7 * u, aN: [10 - 30 * u, 34 + 10 * u], aF: [-12 + 20 * u, 20 + 30 * u], lN: [6 + 14 * u, 4 + 18 * u], lF: [-6 - 6 * u, -2 - 6 * u], eyeGlow: 1.6 * (1 - u) + 0.1, ash: u, heart: 0, chainSw: 10 * u, shakeX: 2 * Math.sin(c.lt * 40) * (1 - u) }; },
  };
  KRAMPUS.fade = KRAMPUS.idle;

  // =============================================================== AMMIT
  function buildAmmit() {
    const rig = newRig(); const root = $('g'); const lift = $('g', {}, root);
    const GOLD = rgb(206, 150, 64), GOLDD = rgb(146, 96, 36), GOLDL = rgb(240, 196, 108), MANE = rgb(126, 72, 28), MANED = rgb(78, 42, 18), MANEL = rgb(184, 118, 46);
    const HIP = rgb(126, 102, 114), HIPD = rgb(86, 66, 82), HIPL = rgb(172, 144, 152), CROC = rgb(74, 104, 68), CROCD = rgb(40, 62, 46), CROCL = rgb(122, 154, 92), BELLY = rgb(196, 198, 150);
    const TURQ = rgb(40, 196, 184), GJ = rgb(255, 208, 96), LAPIS = rgb(40, 72, 168), IRON = rgb(150, 156, 172), IROND = rgb(80, 84, 100);
    const body = joint(lift, 0, -215); rig.body = body; const B = body.c;
    const leg = (hx, hy, col, w, L1, L2, hippo, far) => {
      const th = joint(B, hx, hy), c1 = far ? G.mixc(col, '#000000', 0.32) : col;
      limb(th.c, [hx, hy], [hx, hy + L1], w, w * 0.84, c1); const sh = joint(th.c, hx, hy + L1); limb(sh.c, [hx, hy + L1], [hx, hy + L1 + L2], w * 0.84, w * 0.7, c1);
      if (hippo) { ell(sh.c, hx + 10, hy + L1 + L2 + 4, 50, 18, c1); for (let k = 0; k < 3; k++) ell(sh.c, hx + 36 + k * 4, hy + L1 + L2 + 8 - k * 0, 14, 12, far ? HIPD : HIPL, { opacity: 0.7 }); }
      else { ell(sh.c, hx + 16, hy + L1 + L2 + 6, 40, 16, c1); for (let k = 0; k < 3; k++) poly(sh.c, [[hx + 42 + k * 3, hy + L1 + L2 + 4 - k * 4], [hx + 66 + k * 3, hy + L1 + L2 + 10 - k * 4], [hx + 44 + k * 3, hy + L1 + L2 + 14 - k * 4]], rgb(240, 232, 214)); }
      return { th, sh };
    };
    rig.RF = leg(-176, -150, HIP, 112, 82, 72, true, true); rig.FF = leg(124, -150, GOLD, 62, 82, 78, false, true);
    // tail (hippo stub)
    rig.tail = joint(B, -296, -250); poly(rig.tail.c, [[-296, -262], [-352, -250], [-366, -222], [-330, -232], [-290, -226]], HIPD);
    // body masses
    ell(B, -10, -210, 200, 104, GOLDD); ell(B, -10, -216, 196, 98, GOLD); ell(B, 8, -150, 150, 40, GOLDL, { opacity: 0.55 });
    ell(B, 124, -236, 112, 118, GOLD); ell(B, 130, -246, 100, 104, GOLDL, { opacity: 0.18 });
    ell(B, -156, -206, 150, 130, HIPD); ell(B, -158, -212, 146, 124, HIP); ell(B, -170, -268, 100, 56, HIPL, { opacity: 0.4 }); ell(B, -150, -140, 110, 34, HIPL, { opacity: 0.5 });
    for (const [x, y] of [[-220, -230], [-190, -190], [-120, -240], [-90, -170]]) ell(B, x, y, 5, 3, HIPD, { opacity: 0.6 });
    poly(B, [[-30, -300], [20, -306], [60, -280], [30, -250], [-20, -262]], GOLDL, { opacity: 0.16 });
    rig.RN = leg(-150, -150, HIP, 118, 82, 72, true, false); rig.FN = leg(150, -150, GOLD, 66, 82, 78, false, false);
    // lion mane around the neck
    rig.mane = joint(B, 170, -300); { const M = rig.mane.c, n = 18, pts = []; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, r = (i % 2 ? 150 : 106) * (0.9 + 0.2 * hash(i * 1.7)); pts.push([180 + Math.cos(a) * r * 0.95, -300 + Math.sin(a) * r * 1.05]); } poly(M, pts, MANED); poly(M, pts.map((q) => [180 + (q[0] - 180) * 0.82, -300 + (q[1] + 300) * 0.82]), MANE); poly(M, pts.map((q, i) => [180 + (q[0] - 180) * 0.6, -300 + (q[1] + 300) * 0.6 - 6]), MANEL, { opacity: 0.55 }); }
    // neck + croc head
    const hd = joint(B, 170, -290); rig.head = hd; const Hc = hd.c;
    poly(Hc, [[120, -350], [236, -416], [296, -384], [270, -320], [200, -270], [130, -270]], rgb(104, 104, 58)); poly(Hc, [[130, -346], [236, -406], [262, -380], [196, -310]], CROC, { opacity: 0.5 });
    poly(Hc, [[214, -424], [304, -436], [352, -414], [480, -390], [490, -366], [472, -350], [334, -346], [252, -330], [208, -360]], CROC);
    poly(Hc, [[230, -420], [304, -432], [352, -410], [480, -388], [470, -382], [352, -396], [290, -412]], CROCL, { opacity: 0.5 });
    for (let i = 0; i < 6; i++) poly(Hc, [[250 + i * 36, -428 + i * 6], [262 + i * 36, -444 + i * 6], [274 + i * 36, -430 + i * 6]], CROCD);   // scutes
    ell(Hc, 474, -390, 18, 13, CROCD); ell(Hc, 478, -394, 5, 3, rgb(8, 14, 10)); ell(Hc, 304, -428, 34, 22, CROC); ell(Hc, 304, -432, 28, 14, CROCL, { opacity: 0.4 });
    // upper teeth
    for (let i = 0; i < 8; i++) { const x = 350 + i * 18; poly(Hc, [[x, -352 + i * 0.9], [x + 12, -352 + i * 0.9], [x + 6, -334 + i * 0.9 + (i % 2) * 6]], rgb(244, 238, 220)); }
    // lower jaw + cavity
    rig.cav = $('polygon', { fill: rgb(116, 20, 34), points: '0,0' }, Hc);
    const jaw = joint(Hc, 250, -336); rig.jaw = jaw;
    poly(jaw.c, [[246, -340], [486, -340], [474, -314], [404, -302], [262, -296], [238, -318]], CROCD); poly(jaw.c, [[262, -306], [404, -310], [470, -322], [404, -298], [262, -292]], BELLY, { opacity: 0.8 });
    for (let i = 0; i < 7; i++) { const x = 360 + i * 18; poly(jaw.c, [[x, -338], [x + 12, -338], [x + 6, -358 - (i % 2) * 4]], rgb(244, 238, 220)); }
    // eye
    const ex = 306, ey = -430; rig.eg = $('circle', { cx: ex, cy: ey, r: 48, fill: 'url(#gGold)' }, Hc);
    const eye = joint(Hc, ex, ey); rig.eye = eye; const eE = ell(eye.c, ex, ey, 17, 14, rgb(255, 206, 60)); G.reg(eE, rgb(255, 206, 60)); rig.eE = eE; ell(eye.c, ex + 1, ey, 3.5, 13, rgb(10, 8, 6)); ell(eye.c, ex - 5, ey - 5, 3, 3, '#ffffff'); $('ellipse', { cx: ex, cy: ey, rx: 17, ry: 14, fill: 'none', stroke: rgb(140, 100, 20), 'stroke-width': 3 }, eye.c);
    rig.brow = joint(Hc, ex, ey - 12); poly(rig.brow.c, [[ex - 34, ey - 12], [ex + 34, ey - 4], [ex + 34, ey - 16], [ex - 34, ey - 28]], CROCD);
    rig.fire = $('circle', { cx: 440, cy: -340, r: 100, fill: 'url(#gGold)', opacity: 0, style: 'mix-blend-mode:screen' }, Hc);
    // chain around the muzzle (bound jaws)
    rig.bound = $('g', { opacity: 0 }, Hc); for (const x of [376, 424, 464]) for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283; $('ellipse', { cx: x + 6 * Math.cos(a), cy: -348 + 40 * Math.sin(a) * 0.55, rx: 11, ry: 5.5, fill: 'none', stroke: IROND, 'stroke-width': 7, transform: `rotate(${f2(a * 57.3 + 90)} ${f2(x + 6 * Math.cos(a))} ${f2(-348 + 40 * Math.sin(a) * 0.55)})` }, rig.bound); $('ellipse', { cx: x + 6 * Math.cos(a), cy: -348 + 40 * Math.sin(a) * 0.55, rx: 11, ry: 5.5, fill: 'none', stroke: IRON, 'stroke-width': 3, transform: `rotate(${f2(a * 57.3 + 90)} ${f2(x + 6 * Math.cos(a))} ${f2(-348 + 40 * Math.sin(a) * 0.55)})` }, rig.bound); }
    rig.boundG = $('circle', { cx: 430, cy: -350, r: 80, fill: 'url(#gRed)', opacity: 0 }, rig.bound);
    // usekh collar: gold / turquoise / lapis bands + feather glyph
    const col = $('g', {}, B); rig.collar = col;
    const band = (r, wd, c, dash) => $('path', { d: `M${180 - r} -250 A${r} ${r * 0.92} 0 0 0 ${180 + r} -250`, fill: 'none', stroke: c, 'stroke-width': wd, 'stroke-dasharray': dash || 'none', 'stroke-linecap': 'butt' }, col);
    band(118, 26, rgb(110, 76, 24)); band(118, 22, GJ, '14 6'); band(98, 20, TURQ); band(98, 20, LAPIS, '6 10'); band(78, 18, GJ, '10 5'); band(60, 14, TURQ, '8 6');
    rig.glyphG = $('circle', { cx: 182, cy: -186, r: 70, fill: 'url(#gGold)', opacity: 0.3 }, col);
    poly(col, [[182, -240], [200, -214], [196, -176], [182, -150], [168, -176], [164, -214]], rgb(255, 242, 190)); poly(col, [[182, -240], [190, -214], [188, -176], [182, -150]], GJ); $('line', { x1: 182, y1: -246, x2: 182, y2: -140, stroke: rgb(120, 80, 20), 'stroke-width': 4, 'stroke-linecap': 'round' }, col);
    for (let k = 0; k < 5; k++) $('line', { x1: 182, y1: -226 + k * 18, x2: 168 - (k % 2) * 4, y2: -214 + k * 18, stroke: rgb(120, 80, 20), 'stroke-width': 2, opacity: 0.8 }, col);
    rig.mk = {}; const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('head', Hc, 330, -380); mk('eye', Hc, ex, ey); mk('mouth', jaw.c, 440, -322); mk('jaw', jaw.c, 400, -318); mk('nose', Hc, 480, -388); mk('muzzle', Hc, 430, -350); mk('glyph', B, 182, -190); mk('body', B, 0, -215); mk('tail', rig.tail.c, -330, -240);
    rig.root = root;
    rig.N = { bodyY: 0, bodyRot: 0, shakeX: 0, shakeY: 0, sx: 1, sy: 1, head: 0, jaw: 0.04, tail: 0, mane: 0, FN: [2, -2], FF: [2, -2], RN: [-2, 2], RF: [-2, 2], eyeGlow: 1, brow: 0, glyph: 0.3, bound: 0, fire: 0 };
    rig.apply = (P, t) => {
      body.set(P.bodyRot, P.sx, P.sy, P.shakeX, P.bodyY + P.shakeY);
      for (const k of ['FN', 'FF', 'RN', 'RF']) { const L = rig[k], a = P[k]; L.th.set(-a[0]); L.sh.set(-(a[1] - a[0])); }
      rig.tail.set(P.tail + 6 * Math.sin(t * 1.4)); rig.mane.set(P.mane + 2 * Math.sin(t * 1.7), 1 + 0.02 * Math.sin(t * 2.4), 1 + 0.02 * Math.sin(t * 2.4)); hd.set(P.head + 0.8 * Math.sin(t * 1.3));
      const jw = clamp(P.jaw, 0, 1.3); jaw.set(jw * 30); const a = jw * 30 * rad, hx = 250, hy = -336, jt = (px, py) => { const dx = px - hx, dy = py - hy; return [hx + dx * Math.cos(a) - dy * Math.sin(a), hy + dx * Math.sin(a) + dy * Math.cos(a)]; };
      const l0 = jt(262, -338), l1 = jt(480, -338); rig.cav.setAttribute('points', [[262, -346], [480, -348], l1, l0].map((q) => f2(q[0]) + ',' + f2(q[1])).join(' ')); rig.cav.setAttribute('opacity', jw > 0.1 ? 1 : 0);
      const bl = 1 - blink(t, 3.9); rig.eye.set(0, 1, Math.max(0.1, bl)); rig.eg.setAttribute('r', f2(48 * P.eyeGlow)); rig.eg.setAttribute('opacity', f2(clamp(0.35 + 0.3 * P.eyeGlow)));
      rig.brow.set(P.brow * 10, 1, 1, 0, P.brow * 5); rig.bound.setAttribute('opacity', clamp(P.bound)); rig.boundG.setAttribute('opacity', f2(clamp(P.bound) * clamp(P.glyph - 1) * 0.6));
      const gl = clamp(P.glyph, 0, 3); rig.glyphG.setAttribute('opacity', f2(clamp(0.2 + gl * 0.5) * (0.85 + 0.15 * Math.sin(t * 6)))); rig.glyphG.setAttribute('r', f2(60 + 30 * gl));
      rig.fire.setAttribute('opacity', f2(clamp(P.fire) * (0.7 + 0.3 * Math.sin(t * 37))));
    };
    return rig;
  }
  const AMMIT = {
    idle: (c) => ({ bodyY: 2 * Math.sin(c.t * 1.8), sy: 1 + 0.01 * Math.sin(c.t * 1.8), head: 2 * Math.sin(c.t * 1.2), tail: 4 * Math.sin(c.t * 1.1), mane: 2 * Math.sin(c.t * 1.5), jaw: 0.04 + 0.02 * Math.sin(c.t * 1.8) }),
    walk: (c) => { const f = 2 * Math.PI * (c.p.speed || 0.8) * c.lt; return { bodyY: 3 * Math.sin(2 * f), bodyRot: 1.5 * Math.sin(f), head: 6 + 3 * Math.sin(f), RN: legPh(f, -2, 20, 18), FN: legPh(f + Math.PI / 2, 2, 24, 20), RF: legPh(f + Math.PI, -2, 20, 18), FF: legPh(f + 1.5 * Math.PI, 2, 24, 20), eyeGlow: 1.2 }; },
    run: (c) => { const f = 2 * Math.PI * (c.p.speed || 1.7) * c.lt; return { bodyY: 8 * Math.sin(2 * f + 1) - 6, bodyRot: 5 + 4 * Math.sin(f), head: 10, jaw: 0.3, mane: 6, FN: legPh(f, 18, 46, 46), FF: legPh(f + 0.5, 18, 46, 46), RN: legPh(f + Math.PI, -10, 44, 40), RF: legPh(f + Math.PI + 0.5, -10, 44, 40), eyeGlow: 1.6, brow: 1 }; },
    talk: (c) => { const a = c.amp || 0; return { jaw: 0.05 + 0.5 * a, head: -2 - 4 * a + 2 * Math.sin(c.t * 1.3), bodyY: 2 * Math.sin(c.t * 1.8), glyph: 0.6 + 0.6 * a, eyeGlow: 1.1 + 0.3 * a, tail: 5 * Math.sin(c.t * 1.2), bound: c.p.bound || 0, brow: 0.2 }; },
    'sit-guard': (c) => { const e = env(c.lt, 0.45); return { bodyRot: -16 * e, bodyY: 42 * e + 2 * Math.sin(c.t * 1.8), head: 14 * e + 2 * Math.sin(c.t * 1.2), RN: [-2 + 74 * e, 2 - 140 * e], RF: [-2 + 74 * e, 2 - 140 * e], FN: [2 + 10 * e, -2], FF: [2 + 10 * e, -2], jaw: 0.03, glyph: 0.5, eyeGlow: 1.2, mane: 3, tail: 8 }; },
    crouch: (c) => { const e = env(c.lt, 0.35); return { bodyY: 30 * e, bodyRot: 7 * e, head: 18 * e, jaw: 0.2 * e, mane: 6 * e, eyeGlow: 1 + 0.8 * e, brow: e, tail: -14 * e, FN: [2 - 44 * e, -2 + 36 * e], FF: [2 - 40 * e, -2 + 36 * e], RN: [-2 + 30 * e, 2 - 40 * e], RF: [-2 + 30 * e, 2 - 40 * e] }; },
    rise: (c) => KO(c.u, [[0, { bodyY: 120, bodyRot: 10, head: 30, FN: [-50, 40], FF: [-46, 40], RN: [30, -40], RF: [30, -40], jaw: 0.1, eyeGlow: 1.5 }], [0.45, { bodyY: 30, bodyRot: -8, head: -4, jaw: 0.6, FN: [-10, 10], FF: [-8, 8], RN: [10, -10], RF: [10, -10], eyeGlow: 2, mane: 8 }], [0.7, { bodyY: -8, bodyRot: -14, head: -20, jaw: 1.0, eyeGlow: 2.4, mane: 10, shakeX: 3 }], [1, { bodyY: 0, bodyRot: 0, head: 0, jaw: 0.3, FN: [2, -2], FF: [2, -2], RN: [-2, 2], RF: [-2, 2], mane: 4, shakeX: 0, eyeGlow: 1.4 }]], 'out'),
    roar: (c) => { const e = env(c.lt, 0.28), tr = Math.sin(c.lt * 52) * e; return { bodyRot: -14 * e, bodyY: -6 * e, head: -26 * e + tr, jaw: 1.05 * e, mane: 10 * e, eyeGlow: 1 + 1.4 * e, brow: e, shakeX: 2.4 * tr, shakeY: 1.2 * Math.sin(c.lt * 63) * e, glyph: 0.6 + 1.2 * e, tail: -16 * e, FN: [2 + 10 * e, -2 + 10 * e], FF: [2 + 8 * e, -2 + 8 * e], RN: [-2 - 6 * e, 2 + 12 * e], RF: [-2 - 6 * e, 2 + 12 * e] }; },
    'fire-cast': (c) => { const e = env(c.lt, 0.3), tr = Math.sin(c.lt * 55) * e; return { bodyRot: -10 * e, bodyY: 4 * e, head: -14 * e + 0.8 * tr, jaw: 1.0 * e, fire: e, mane: 12 * e, eyeGlow: 2.6, brow: 1, glyph: 2.2, shakeX: 2.2 * tr, tail: -12 * e, FN: [8 * e, -2 + 8 * e], FF: [8 * e, -2 + 8 * e], RN: [-6 * e, 4 * e], RF: [-6 * e, 4 * e] }; },
    pounce: (c) => KO(c.u, [[0, { bodyY: 30, bodyRot: 7, head: 18, jaw: 0.2, mane: 6, brow: 1, eyeGlow: 1.8, FN: [-44, 36], FF: [-40, 36], RN: [30, -40], RF: [30, -40] }], [0.22, { bodyY: 40, bodyRot: 10, head: 22, FN: [-56, 46], FF: [-52, 46], RN: [40, -50], RF: [40, -50], jaw: 0.3 }],
      [0.48, { bodyY: -6, bodyRot: -16, head: -4, jaw: 1.0, FN: [92, 74], FF: [86, 70], RN: [-70, -64], RF: [-66, -60], mane: 10, tail: -22, eyeGlow: 2.4 }], [0.8, { bodyRot: -12, jaw: 0.9, FN: [78, 64], FF: [72, 60], RN: [-60, -54], RF: [-56, -50] }], [1, { bodyRot: -4, bodyY: 10, jaw: 0.4, FN: [30, 14], FF: [26, 10], RN: [-20, -20], RF: [-18, -18], head: 8 }]], 'inOut'),
    'jaw-snap': (c) => { const f = c.lt * 6 * Math.PI; return { bodyRot: -6, head: -2 + 6 * Math.abs(Math.sin(f)), jaw: clamp(0.55 + 0.5 * Math.cos(f), 0, 1.1), eyeGlow: 2, brow: 1, mane: 8, shakeX: 2 * Math.sin(c.lt * 50), FN: [60, 50], FF: [56, 46], RN: [-30, -30], RF: [-26, -26] }; },
    rear: (c) => { const e = env(c.lt, 0.5), tr = Math.sin(c.lt * 40); return { bodyRot: -34 * e, bodyY: -4 * e, head: -6 * e, jaw: 0.3 * e, mane: 10 * e, eyeGlow: 1.8 * e + 1, brow: e, shakeX: 2.5 * tr * e, FN: [2 + 70 * e, -2 + 90 * e], FF: [2 + 60 * e, -2 + 84 * e], RN: [-2 - 6 * e, 2 + 4 * e], RF: [-2 - 6 * e, 2 + 4 * e], tail: -20 * e }; },
    stomp: (c) => KO(c.u, [[0, { bodyRot: -34, head: -6, jaw: 0.3, mane: 10, eyeGlow: 2.2, brow: 1, FN: [72, 88], FF: [62, 82], RN: [-8, 6], RF: [-8, 6] }], [0.4, { bodyRot: -40, bodyY: -14, FN: [80, 100], FF: [70, 92], RN: [-12, 8], RF: [-12, 8] }], [0.55, { bodyRot: 6, bodyY: 18, head: 12, jaw: 0.8, FN: [-10, 0], FF: [-8, 0], RN: [0, 0], RF: [0, 0], shakeY: 10, eyeGlow: 3 }], [1, { bodyRot: 0, bodyY: 0, head: 0, jaw: 0.2, FN: [2, -2], FF: [2, -2], RN: [-2, 2], RF: [-2, 2], shakeY: 0 }]], 'inOut'),
    'summon-scale': (c) => { const e = env(c.lt, 0.5), tr = Math.sin(c.lt * 44) * e; return { bodyRot: -10 * e, bodyY: 6 * e, head: -22 * e, jaw: 0.25 * e, glyph: 3 * e, eyeGlow: 1 + 2.2 * e, mane: 10 * e, brow: 0.4 * e, shakeX: 1.6 * tr, bound: c.p.bound || 0, FN: [2 + 8 * e, -2 + 6 * e], FF: [2 + 8 * e, -2 + 6 * e], RN: [-2 - 6 * e, 2 + 10 * e], RF: [-2 - 6 * e, 2 + 10 * e], tail: 10 * Math.sin(c.t * 3) }; },
    'chain-bound': (c) => { const e = env(c.lt, 0.25), w = Math.sin(c.lt * 7), tr = Math.sin(c.lt * 31); return { bound: 1, jaw: 0.02, bodyRot: -8 * e + 2 * w, bodyY: 8 * e, head: -18 * e + 4 * w, eyeGlow: 1.6 + 0.5 * Math.sin(c.lt * 5), brow: 1, mane: 8 * e, shakeX: 1.6 * tr * e, glyph: 1.6, FN: [2 + 18 * e, -2 + 10 * e], FF: [2 + 14 * e, -2 + 8 * e], RN: [-2 - 14 * e, 2 + 12 * e], RF: [-2 - 14 * e, 2 + 12 * e], tail: -10 * e }; },
    devour: (c) => KO(c.u, [[0, { bodyRot: -12, head: -10, jaw: 1.15, eyeGlow: 3, mane: 12, brow: 1, glyph: 2.5, FN: [64, 52], FF: [58, 48], RN: [-40, -40], RF: [-38, -38] }], [0.5, { bodyRot: -6, head: 8, jaw: 1.2, eyeGlow: 3 }], [0.62, { bodyRot: 0, head: 14, jaw: 0.0, shakeX: 5, eyeGlow: 3.2 }], [1, { bodyRot: 0, head: 6, jaw: 0.1, shakeX: 0, eyeGlow: 1.8, glyph: 1.2, FN: [20, 8], FF: [16, 4], RN: [-10, -10], RF: [-8, -8] }]], 'inOut'),
    stagger: (c) => { const e = env(c.lt, 0.25), w = Math.sin(c.lt * 6); return { bodyRot: -18 * e + 4 * w * e, bodyY: 10 * e, head: 14 * e + 4 * w, jaw: 0.5 * e, eyeGlow: 1.4, brow: 1, mane: 8, FN: [2 + 30 * e, -2 + 24 * e], FF: [2 + 26 * e, -2 + 20 * e], RN: [-2 - 20 * e + 10 * w, 2 + 10 * e], RF: [-2 - 20 * e - 10 * w, 2 + 10 * e], shakeX: 3 * Math.sin(c.lt * 40) * (1 - EASE.smooth(clamp(c.lt / 0.6))) }; },
    recoil: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.16)) * (1 - 0.5 * EASE.smooth(clamp((c.lt - 0.2) / 0.6))); return { bodyRot: -12 * e, bodyY: 6 * e, head: 12 * e, jaw: 0.6 * e, eyeGlow: 1 + 0.8 * e, brow: e, mane: 8 * e, FN: [2 + 26 * e, -2 + 16 * e], FF: [2 + 24 * e, -2 + 14 * e], RN: [-2 - 24 * e, 2 + 8 * e], RF: [-2 - 24 * e, 2 + 8 * e], shakeX: 4 * Math.sin(c.lt * 58) * (1 - EASE.smooth(clamp(c.lt / 0.5))), tail: -16 * e }; },
    block: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.14)), tr = Math.sin(c.lt * 44) * (1 - 0.5 * clamp(c.lt / c.dur)); return { bodyRot: -8 * e, bodyY: 18 * e, head: 18 * e, jaw: 0.5 * e, mane: 10 * e, brow: 1, eyeGlow: 2 * e + 1, FN: [2 - 36 * e, -2 + 30 * e], FF: [2 - 30 * e, -2 + 26 * e], RN: [-2 + 22 * e, 2 - 26 * e], RF: [-2 + 22 * e, 2 - 26 * e], shakeX: 2.4 * tr * e, glyph: 1.4 }; },
    sink: (c) => { const e = EASE.inOut(clamp(c.lt / Math.max(0.5, c.dur * 0.9))); return { bodyY: 260 * e, head: 10 * e, jaw: 0.04, glyph: 1.2 * (1 - e), eyeGlow: 1.2 * (1 - 0.5 * e), FN: [2, -2], FF: [2, -2], RN: [-2, 2], RF: [-2, 2] }; },
  };
  AMMIT.fade = AMMIT.idle; AMMIT.howl = AMMIT.roar;

  G.RIGS.krampus = buildKrampus; G.RIGS.ammit = buildAmmit; G.ACTIONS.krampus = KRAMPUS; G.ACTIONS.ammit = AMMIT;
})(window);
