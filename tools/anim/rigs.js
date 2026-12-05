// rigs.js - cutout rigs (Church Grim, Vrykolakas) + action library. Coordinates match art/draw_art.py:
// local origin = feet, +x = facing direction, y down. Angles for limbs: degrees from straight-down, + = toward facing (forward).
(function (G) {
  const { $, joint, poly, ell, limb, rgb, K, KO, clamp, lerp, hash, EASE, newRig, f2 } = G;
  const rad = Math.PI / 180;
  const FUR = rgb(48, 56, 96), FUR_L = rgb(130, 148, 205), FUR_D = rgb(26, 30, 56), RIM = rgb(176, 194, 240), TOOTH = rgb(244, 240, 230);
  const SK = rgb(150, 172, 160), SK_D = rgb(104, 128, 122), SH = rgb(194, 190, 168), SH_D = rgb(150, 146, 128), CLAW = rgb(230, 222, 186);

  const mixc2 = (a, b, t) => G.mixc(a, b, t);
  function spikeRow(parent, cx, cy, rx, ry, t0, t1, n, h, col, seed) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const t = (t0 + (t1 - t0) * (i + 0.5) / n) * rad;
      const nx0 = Math.cos(t) / rx, ny0 = Math.sin(t) / ry, L = Math.hypot(nx0, ny0), nx = nx0 / L, ny = ny0 / L;
      const bx = cx + rx * 0.96 * Math.cos(t), by = cy + ry * 0.96 * Math.sin(t);
      const hh = h * (0.75 + hash(seed + i * 3.1) * 0.5), w = h * 0.55 * (360 / n / 40 > 1 ? 1 : 1) + 6;
      const j = joint(parent, bx, by);
      poly(j.c, [[bx - w, by], [bx + w, by], [bx, by - hh]], col);
      j.base = Math.atan2(nx, -ny) / rad; j.set(j.base);
      out.push(j);
    }
    return out;
  }

  // =============================================================== CHURCH GRIM
  function buildGrim(variant) {
    const v2 = variant === 'v2';
    const fCol = v2 ? '#111622' : FUR, fHi = v2 ? '#232e44' : FUR_L, fDk = v2 ? '#07090f' : FUR_D, rCol = v2 ? '#a8d8ff' : RIM;
    const rig = newRig();
    const root = $('g'); const lift = $('g', { transform: 'translate(0 -36)' }, root);
    const body = joint(lift, -100, -140); rig.body = body;
    const B = body.c;
    // tail (2 segments, bushy flowing wolf tail in v2)
    const tail = joint(B, -150, -230);
    if (v2) {
      $('path', { d: 'M-148,-228 Q-210,-288 -254,-256 Q-232,-204 -168,-168 Z', fill: fCol, stroke: rCol, 'stroke-width': 2.5 }, tail.c);
      $('path', { d: 'M-158,-222 Q-204,-266 -236,-246', stroke: '#88c8ff', 'stroke-width': 4, fill: 'none', opacity: 0.45 }, tail.c);
    } else {
      poly(tail.c, [[-150, -230], [-215, -300], [-235, -270], [-230, -230], [-170, -150]], fCol);
    }
    const tip = joint(tail.c, -215, -290);
    if (v2) {
      $('path', { d: 'M-212,-280 Q-294,-336 -312,-268 Q-268,-242 -224,-254 Z', fill: fHi, stroke: rCol, 'stroke-width': 2 }, tip.c);
    } else {
      poly(tip.c, [[-215, -300], [-290, -350], [-270, -270], [-232, -268]], fCol);
    }
    rig.tail = tail; rig.tip = tip;
    const leg = (hx, hy, col, w) => {
      const th = joint(B, hx, hy); if (col === fCol) { limb(th.c, [hx - 4, hy - 3], [hx - 4, hy + 79], w, w * 0.72, rCol); }
      limb(th.c, [hx, hy], [hx, hy + 82], w, w * 0.72, col);
      const sh = joint(th.c, hx, hy + 82); if (col === fCol) { limb(sh.c, [hx - 3, hy + 80], [hx - 3, hy + 160], w * 0.72, w * 0.5, rCol); }
      limb(sh.c, [hx, hy + 82], [hx, hy + 164], w * 0.72, w * 0.5, col);
      ell(sh.c, hx + 14, hy + 170, 36, 15, col);
      if (v2) {
        // Sharp silver-white wolf claws
        for (const cx of [32, 42, 50]) poly(sh.c, [[hx + cx - 6, hy + 170], [hx + cx + 6, hy + 178], [hx + cx - 2, hy + 180]], '#dceeff');
      }
      return { th, sh };
    };
    const far = G.mixc(fCol, '#000000', 0.35);
    rig.FF = leg(110, -140, far, 58); rig.RF = leg(-105, -145, far, 58);
    // torso (muscular wolf chest & ribcage)
    ell(B, 0, -198, 178, 96, rCol); ell(B, 0, -186, 175, 92, fCol);
    ell(B, 122, -222, 92, 96, rCol); ell(B, 122, -208, 88, 92, fCol); ell(B, -112, -188, 88, 94, fCol);
    if (v2) {
      // Muscular chest highlight + deep underbelly + flowing spectral silver-blue mane flames!
      ell(B, 118, -214, 62, 64, fHi, { opacity: 0.75 });
      ell(B, -10, -126, 130, 32, fDk, { opacity: 0.85 });
      rig.spikes = [];
      for (let i = 0; i < 8; i++) {
        const sx = -130 + i * 38, sy = -274 - Math.sin(i * 0.6) * 18;
        const j = joint(B, sx, sy);
        $('path', { d: `M${sx},${sy + 18} Q${sx - 44},${sy - 36} ${sx - 82 - (i % 2) * 24},${sy - 56} Q${sx - 28},${sy - 6} ${sx + 24},${sy + 16} Z`, fill: i % 2 ? '#7ec8ff' : '#3a6a9c', opacity: i % 2 ? 0.65 : 0.82 }, j.c);
        $('path', { d: `M${sx},${sy + 14} Q${sx - 30},${sy - 24} ${sx - 56},${sy - 38}`, stroke: '#e8f7ff', 'stroke-width': 3, fill: 'none', opacity: 0.75 }, j.c);
        rig.spikes.push(j);
      }
    } else {
      rig.spikes = spikeRow(B, 0, -195, 178, 98, 196, 340, 11, 26, mixc2(fCol, rCol, 0.45), 1).concat(spikeRow(B, 0, -195, 178, 98, 200, 336, 11, 16, fDk, 9));
    }
    rig.RN = leg(-105, -145, fCol, 58); rig.FN = leg(110, -140, fCol, 58);
    // head on neck joint
    const hd = joint(B, 90, -250); rig.head = hd; const Hc = hd.c;
    const Hx = 222, Hy = -288;
    poly(Hc, [[70, -300], [190, -352], [270, -250], [170, -150], [60, -170]], fCol);
    if (v2) {
      // Flowing spectral neck ruff
      rig.nspikes = [];
      for (let i = 0; i < 5; i++) {
        const nx = 96 + i * 26, ny = -318 - i * 8;
        const j = joint(Hc, nx, ny);
        $('path', { d: `M${nx},${ny + 14} Q${nx - 48},${ny - 34} ${nx - 88},${ny - 52} Q${nx - 32},${ny - 4} ${nx + 20},${ny + 14} Z`, fill: '#6ab8ff', opacity: 0.72 }, j.c);
        rig.nspikes.push(j);
      }
    } else {
      rig.nspikes = spikeRow(Hc, 150, -255, 90, 100, 200, 300, 6, 30, fCol, 5);
    }
    ell(Hc, Hx, Hy - 3, 80, 72, rCol); ell(Hc, Hx - 3, Hy + 4, 78, 68, fCol);
    const ear1 = joint(Hc, Hx - 35, Hy - 52); poly(ear1.c, [[Hx - 52, Hy - 40], [Hx - 18, Hy - 64], [Hx - 40, Hy - 154]], fCol);
    const ear2 = joint(Hc, Hx + 14, Hy - 54); poly(ear2.c, [[Hx - 4, Hy - 56], [Hx + 34, Hy - 52], [Hx + 20, Hy - 142]], fHi); poly(ear2.c, [[Hx - 4, Hy - 56], [Hx + 34, Hy - 52], [Hx + 22, Hy - 120]], fCol);
    rig.ear1 = ear1; rig.ear2 = ear2;
    // mouth: cavity (dynamic), jaw joint
    rig.cav = $('polygon', { fill: rgb(90, 12, 28), points: '0,0' }, Hc);
    const hinge = [Hx + 30, Hy + 30]; rig.hinge = hinge; rig.Hx = Hx; rig.Hy = Hy;
    const jaw = joint(Hc, hinge[0], hinge[1]); rig.jaw = jaw;
    poly(jaw.c, [[Hx + 20, Hy + 22], [Hx + 162, Hy + 22], [Hx + 150, Hy + 54], [Hx + 20, Hy + 62]], fCol);
    rig.lteeth = $('g', {}, jaw.c);
    for (let i = 0; i < 4; i++) { const tx = Hx + 60 + i * 28; poly(rig.lteeth, [[tx, Hy + 22], [tx + 14, Hy + 22], [tx + 7, Hy]], TOOTH); }
    poly(Hc, [[Hx + 20, Hy - 36], [Hx + 162, Hy - 14], [Hx + 162, Hy + 22], [Hx + 20, Hy + 40]], fCol);
    poly(Hc, [[Hx + 20, Hy - 36], [Hx + 162, Hy - 14], [Hx + 162, Hy - 4], [Hx + 20, Hy - 22]], fHi);
    rig.uteeth = $('g', {}, Hc);
    for (let i = 0; i < 4; i++) { const tx = Hx + 66 + i * 26; poly(rig.uteeth, [[tx, Hy + 24], [tx + 13, Hy + 22], [tx + 6, Hy + 46]], TOOTH); }
    ell(Hc, Hx + 162, Hy - 4, 17, 14, rgb(8, 8, 16)); ell(Hc, Hx + 156, Hy - 9, 5, 4, fHi);
    // eye (glowing silver-blue in v2!)
    const ex = Hx + 54, ey = Hy - 22;
    rig.glow = $('circle', { cx: ex, cy: ey, r: v2 ? 54 : 44, fill: v2 ? 'url(#gBlue)' : 'url(#gRed)' }, Hc);
    const eye = joint(Hc, ex, ey); rig.eye = eye;
    const eyeCol = v2 ? '#9ae8ff' : '#ff3838';
    rig.eyeEll = ell(eye.c, ex, ey, 16, 12, eyeCol); G.reg(rig.eyeEll, eyeCol); ell(eye.c, ex + 3, ey, 7, 9, v2 ? '#ffffff' : rgb(255, 214, 200));
    rig.brow = joint(Hc, ex, ey - 10); poly(rig.brow.c, [[ex - 26, ey - 22], [ex + 24, ey - 6], [ex + 24, ey - 16], [ex - 26, ey - 40]], fDk);
    // close-up detail: eye specular, iris ring, wet nose shine, gum line; markers for the shot system
    ell(eye.c, ex - 5, ey - 4, 3.2, 3.2, '#ffffff'); ell(eye.c, ex + 6, ey + 4, 1.8, 1.8, '#ffffff');
    $('ellipse', { cx: ex, cy: ey, rx: 16, ry: 12, fill: 'none', stroke: '#8a0d18', 'stroke-width': 2.5 }, eye.c);
    ell(Hc, Hx + 152, Hy - 12, 6, 3, '#9aa8d8');
    rig.mk = {}; const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('head', Hc, Hx, Hy); mk('eye', Hc, ex, ey); mk('mouth', Hc, Hx + 110, Hy + 34); mk('jaw', jaw.c, Hx + 110, Hy + 40); mk('nose', Hc, Hx + 160, Hy - 4); mk('body', B, 0, -195); mk('tail', tail.c, -150, -230);
    rig.root = root;
    rig.N = { bodyY: 0, bodyRot: 0, tail1: 0, tail2: 0, head: 0, jaw: 0.08, ear: 0, hackle: 1, FN: [4, -4], FF: [4, -4], RN: [8, -10], RF: [8, -10], eye: 1, glow: 1, brow: 0, shakeX: 0, shakeY: 0, sx: 1, sy: 1, amber: 0 };
    rig.apply = (P, t) => {
      const sh = P.shakeX, shy = P.shakeY;
      body.set(P.bodyRot, P.sx, P.sy, sh, P.bodyY + shy);
      tail.set(-P.tail1 + 5 * Math.sin(t * 1.7), 1, 1); tip.set(-P.tail2 + 9 * Math.sin(t * 2.3 + 1), 1, 1);
      for (const k of ['FN', 'FF', 'RN', 'RF']) { const L = rig[k], a = P[k]; L.th.set(-a[0]); L.sh.set(-(a[1] - a[0])); }
      hd.set(P.head);
      ear1.set(-P.ear * 1.0 + 3 * Math.sin(t * 1.3)); ear2.set(-P.ear * 0.8 + 2 * Math.sin(t * 1.1 + 2));
      const jw = clamp(P.jaw, 0, 1.2); jaw.set(jw * 30);
      // dynamic cavity
      const a = jw * 30 * rad, hx = hinge[0], hy = hinge[1];
      const jt = (px, py) => { const dx = px - hx, dy = py - hy; return [hx + dx * Math.cos(a) - dy * Math.sin(a), hy + dx * Math.sin(a) + dy * Math.cos(a)]; };
      const l0 = jt(Hx + 20, Hy + 22), l1 = jt(Hx + 160, Hy + 22);
      rig.cav.setAttribute('points', [[Hx + 24, Hy + 24], [Hx + 160, Hy + 18], l1, l0].map((q) => f2(q[0]) + ',' + f2(q[1])).join(' '));
      rig.cav.setAttribute('opacity', jw > 0.15 ? 1 : 0);
      const to = clamp((jw - 0.18) * 6);
      rig.lteeth.setAttribute('opacity', to); rig.uteeth.setAttribute('opacity', to);
      rig.spikes.forEach((s, i) => s.set(s.base + 3 * Math.sin(t * 9 + i) * (P.hackle > 1.2 ? 1.5 : 0.3), 1, P.hackle));
      rig.nspikes.forEach((s, i) => s.set(s.base, 1, P.hackle));
      const bl = P.eye * (1 - blink(t, 3.1)); eye.set(0, 1, Math.max(0.06, bl));
      rig.eyeEll.setAttribute('fill', G.mixc('#ff3838', '#ffb347', clamp(P.amber))); rig.glow.setAttribute('r', 44 * P.glow); rig.glow.setAttribute('opacity', clamp(0.55 + 0.35 * P.glow));
      rig.brow.set(P.brow * 14, 1, 1, 0, P.brow * 6);
    };
    return rig;
  }
  const blink = (t, per) => { const x = (t % per) / per; return x > 0.94 ? Math.sin((x - 0.94) / 0.06 * Math.PI) : 0; };

  // =============================================================== VRYKOLAKAS
  function buildVry() {
    const rig = newRig();
    const root = $('g'); const lift = $('g', {}, root);
    const body = joint(lift, 0, -100); rig.body = body; const B = body.c;
    const arm = (sx, sy, parent) => {
      const up = joint(parent, sx, sy); limb(up.c, [sx, sy], [sx, sy + 100], 30, 23, SK);
      const fo = joint(up.c, sx, sy + 100); limb(fo.c, [sx, sy + 100], [sx, sy + 196], 23, 18, SK);
      ell(fo.c, sx, sy + 196, 20, 18, SK_D);
      const claws = [];
      for (let i = -2; i <= 2; i++) { const c = joint(fo.c, sx, sy + 196); poly(c.c, [[sx - 5, sy + 202], [sx + 5, sy + 202], [sx, sy + 196 + 74 - Math.abs(i) * 6]], CLAW); c.k = i; claws.push(c); }
      return { up, fo, claws };
    };
    rig.aL = arm(-60, -340, B);
    const legs = [];
    for (const hx of [-24, 24]) {
      const lg = joint(B, hx, -100); limb(lg.c, [hx, -100], [hx, 0], 24, 17, SK_D); ell(lg.c, hx + 12, 3, 26, 9, SK_D); legs.push(lg);
    }
    rig.legs = legs;
    // shroud (dynamic path)
    rig.sh1 = reg(SH); rig.sh2 = reg(SH_D);
    function reg(c) { const e = $('path', { fill: c }, B); G.reg(e, c); return e; }
    poly(B, [[-22, -352], [22, -352], [0, -300]], SK_D);
    for (const fx of [-50, -20, 25, 58]) poly(B, [[fx, -300], [fx + 8, -80], [fx - 6, -80]], SH_D, { opacity: 0.6 });
    for (const [sx_, sy_, rr] of [[-40, -140, 20], [36, -190, 14], [-10, -100, 16]]) ell(B, sx_, sy_, rr, rr * 0.7, rgb(96, 82, 62), { opacity: 0.55 });
    poly(B, [[-62, -230], [-34, -200], [-70, -178]], rgb(30, 28, 34)); poly(B, [[52, -130], [74, -96], [40, -104]], rgb(30, 28, 34));
    rig.aR = arm(60, -340, B);
    const hd = joint(B, 0, -385); rig.head = hd; const Hc = hd.c;
    limb(Hc, [0, -352], [0, -385], 30, 28, SK_D);
    const hy = -425; rig.hy = hy;
    ell(Hc, 0, hy, 70, 90, SK_D); ell(Hc, -5, hy - 4, 65, 85, SK);
    ell(Hc, -34, hy + 30, 16, 26, SK_D, { opacity: 0.6 }); ell(Hc, 34, hy + 30, 16, 26, SK_D, { opacity: 0.6 });
    const hair = rgb(70, 80, 78);
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) limb(Hc, [s * 64, hy - 20 + i * 16], [s * (84 + i * 6), hy + 20 + i * 24], 6, 2, hair);
    limb(Hc, [-8, hy - 88], [-24, hy - 118], 5, 2, hair); limb(Hc, [10, hy - 88], [30, hy - 112], 5, 2, hair);
    // eyes
    rig.eyes = [];
    for (const s of [-1, 1]) {
      const gl = $('circle', { cx: s * 26, cy: hy - 8, r: 40, fill: 'url(#gRed)', opacity: 0 }, Hc);
      const e = joint(Hc, s * 26, hy - 8);
      ell(e.c, s * 26, hy - 8, 21, 29, rgb(14, 16, 24));
      const pu = ell(e.c, s * 26, hy - 6, 4.5, 4.5, rgb(190, 240, 200)); G.reg(pu, rgb(190, 240, 200));
      ell(e.c, s * 26 - 6, hy - 18, 3.4, 3.4, '#ffffff'); rig.eyes.push({ e, pu, gl });
    }
    poly(Hc, [[-8, hy + 12], [8, hy + 12], [0, hy + 34]], rgb(60, 78, 74));
    // mouth: cavity + upper teeth behind chin; grin overlay on top
    rig.cav = $('rect', { x: -40, y: hy + 46, width: 80, height: 10, rx: 6, fill: rgb(36, 12, 20) }, Hc);
    rig.ut = $('g', {}, Hc);
    for (let tx = -36; tx <= 36; tx += 12) poly(rig.ut, [[tx, hy + 46], [tx + 10, hy + 46], [tx + 5, hy + 60]], rgb(236, 232, 206));
    const chin = joint(Hc, 0, hy + 46); rig.chin = chin;
    ell(chin.c, 0, hy + 82, 46, 38, SK_D); ell(chin.c, -3, hy + 80, 43, 34, SK);
    rig.lt = $('g', {}, chin.c);
    for (let tx = -28; tx <= 28; tx += 14) poly(rig.lt, [[tx, hy + 46], [tx + 10, hy + 46], [tx + 5, hy + 34]], rgb(236, 232, 206));
    rig.grin = $('g', {}, Hc);
    poly(rig.grin, [[-46, hy + 46], [46, hy + 46], [30, hy + 72], [0, hy + 78], [-30, hy + 72]], rgb(36, 12, 20));
    for (let tx = -40; tx <= 40; tx += 11) poly(rig.grin, [[tx, hy + 46], [tx + 9, hy + 46], [tx + 4, hy + 60]], rgb(236, 232, 206));
    for (let tx = -30; tx <= 30; tx += 15) poly(rig.grin, [[tx, hy + 76], [tx + 10, hy + 74], [tx + 5, hy + 62]], rgb(236, 232, 206));
    rig.slit = poly(Hc, [[-34, hy + 52], [34, hy + 52], [26, hy + 56], [0, hy + 58], [-26, hy + 56]], rgb(30, 40, 40));
    // close-up detail: eye sockets / bags, skin cracks, eye specular; markers
    for (const sd of [-1, 1]) { $('ellipse', { cx: sd * 26, cy: hy + 14, rx: 24, ry: 9, fill: SK_D, opacity: 0.8 }, Hc); $('ellipse', { cx: sd * 26, cy: hy - 8, rx: 25, ry: 33, fill: 'none', stroke: rgb(70, 92, 88), 'stroke-width': 3 }, Hc); }
    for (const d of ['M-44 ' + (hy - 40) + ' l12 14 l-6 12', 'M40 ' + (hy - 52) + ' l-10 16 l8 10', 'M-8 ' + (hy + 6) + ' l-4 16', 'M30 ' + (hy + 40) + ' l12 -8 l4 12']) $('path', { d, stroke: rgb(70, 92, 88), 'stroke-width': 2.5, fill: 'none', 'stroke-linecap': 'round' }, Hc);
    rig.mk = {}; const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('head', Hc, 0, hy); mk('eye', Hc, 0, hy - 8); mk('mouth', Hc, 0, hy + 56); mk('hand', rig.aR.fo.c, 60, -144); mk('claw', rig.aR.fo.c, 60, -80); mk('handL', rig.aL.fo.c, -60, -144); mk('body', B, 0, -230);
    rig.root = root;
    rig.N = { bodyY: 0, bodyRot: 0, head: 0, open: 0, grin: 0, aL: [-12, -6], aR: [14, 8], lL: -6, lR: 6, flap: 1, eye: 1, wide: 0, rage: 0, shakeX: 0, shakeY: 0, grip: 1, sink: 0, trail: 0, headX: 0 };
    rig.apply = (P, t) => {
      body.set(P.bodyRot, 1, 1, P.shakeX, P.bodyY + P.sink + P.shakeY);
      legs[0].set(-P.lL); legs[1].set(-P.lR);
      for (const [A, a] of [[rig.aL, P.aL], [rig.aR, P.aR]]) {
        A.up.set(-a[0]); A.fo.set(-(a[1] - a[0]));
        A.claws.forEach((c) => c.set(c.k * 20 * P.grip));
      }
      hd.set(P.head, 1, 1, P.headX, 0);
      const op = clamp(P.open, 0, 1.2);
      chin.set(0, 1, 1, 0, op * 36);
      rig.cav.setAttribute('height', 8 + op * 36); rig.cav.setAttribute('opacity', op > 0.04 ? 1 : 0);
      rig.ut.setAttribute('opacity', op > 0.04 ? 1 : 0); rig.lt.setAttribute('opacity', op > 0.15 ? 1 : 0);
      const gr = clamp(P.grin) * clamp(1 - op * 5);
      rig.grin.setAttribute('opacity', gr); rig.slit.setAttribute('opacity', clamp(1 - gr) * clamp(1 - op * 8));
      const bl = 1 - blink(t, 4.3 + 0.0); const es = P.eye * bl * (1 + P.wide * 0.18);
      const rc = G.mixc(rgb(190, 240, 200), rgb(255, 60, 60), clamp(P.rage));
      rig.eyes.forEach((E) => { E.e.set(0, 1 + P.wide * 0.1, Math.max(0.06, es)); E.pu.setAttribute('fill', rc); E.pu.setAttribute('rx', 4.5 + P.wide * 2 + P.rage * 1.5); E.pu.setAttribute('ry', 4.5 + P.wide * 2 + P.rage * 1.5); E.gl.setAttribute('opacity', clamp(P.rage) * 0.8); });
      // shroud: hem flutters, trails behind movement (trail > 0 pushes hem backwards)
      const hem = [], xs = []; for (let x = -100; x <= 100; x += 25) xs.push(x);
      xs.forEach((x, i) => { hem.push([x - P.trail * (0.4 + (i % 2) * 0.5) + P.flap * 6 * Math.sin(t * 3.2 + i * 0.9), -48 + (i % 2) * -38 + P.flap * 7 * Math.sin(t * 2.6 + i * 1.7)]); });
      const hr = hem.slice().reverse();
      const pts = [[-62, -352], [62, -352], [84, -250], [100 - P.trail * 0.2, -90]].concat(hr).concat([[-100 - P.trail * 0.2, -90], [-84, -250]]);
      rig.sh1.setAttribute('d', 'M' + pts.map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L') + 'Z');
      const p2 = [[10, -352], [62, -352], [84, -250], [100 - P.trail * 0.2, -90]].concat(hr.filter((q) => q[0] >= 20)).concat([[40, -70]]);
      rig.sh2.setAttribute('d', 'M' + p2.map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L') + 'Z');
    };
    return rig;
  }

  // =============================================================== ACTIONS
  // action(ctx) -> partial pose. ctx: {t: actor time, lt: seconds since cue start, dur, u: progress 0..1, p: cue params}
  const env = (lt, a) => EASE.smooth(clamp(lt / a));
  const legPh = (phi, c, A, Bd) => { const a1 = c + A * Math.sin(phi), lift = Math.max(0, Math.cos(phi)); return [a1, a1 - Bd * lift]; };
  const GRIM = {
    idle: (c) => ({ bodyY: 2 * Math.sin(c.t * 2.2), head: 3 * Math.sin(c.t * 1.6), tail1: 6 * Math.sin(c.t * 1.2), jaw: 0.06 + 0.03 * Math.sin(c.t * 2.2), hackle: 1 }),
    walk: (c) => { const sp = c.p.speed || 1.1, f = 2 * Math.PI * sp * c.lt;
      return { bodyY: 2.5 * Math.sin(2 * f), bodyRot: 2 * Math.sin(f), head: 8 + 5 * Math.sin(f), jaw: 0.06, tail1: 10 * Math.sin(f), hackle: 0.9,
        RN: legPh(f, 8, 26, 22), FN: legPh(f + Math.PI / 2, 6, 26, 22), RF: legPh(f + Math.PI, 8, 26, 22), FF: legPh(f + 1.5 * Math.PI, 6, 26, 22) }; },
    run: (c) => { const sp = c.p.speed || 2.3, f = 2 * Math.PI * sp * c.lt;
      return { bodyY: 8 * Math.sin(2 * f + 1) - 6, bodyRot: 6 + 5 * Math.sin(f), head: 12 + 5 * Math.sin(f + 1), jaw: 0.3 + 0.12 * Math.sin(f), tail1: -28, tail2: -15, ear: 25, hackle: 0.8, glow: 1.3,
        FN: legPh(f, 18, 52, 55), FF: legPh(f + 0.5, 18, 52, 55), RN: legPh(f + Math.PI, -10, 50, 50), RF: legPh(f + Math.PI + 0.5, -10, 50, 50) }; },
    growl: (c) => { const e = env(c.lt, 0.3), tr = Math.sin(c.lt * 55) * e;
      return { bodyY: 14 * e, bodyRot: 3 * e, head: 14 * e + 1.5 * tr, jaw: 0.08 + (0.6 + 0.08 * tr) * e, hackle: 1 + 0.55 * e, ear: 28 * e, glow: 1 + 0.5 * e, brow: e, shakeX: 2.5 * tr, shakeY: 1.2 * Math.sin(c.lt * 63) * e, tail1: -22 * e + 3 * tr, tail2: -10 * e,
        FN: [4 - 20 * e, -4 + 12 * e], FF: [4 - 18 * e, -4 + 10 * e], RN: [8 - 28 * e, -10 + 26 * e], RF: [8 - 28 * e, -10 + 26 * e] }; },
    crouch: (c) => { const e = env(c.lt, 0.35);
      return { bodyY: 26 * e, bodyRot: 6 * e, head: 18 * e, jaw: 0.1, hackle: 1.2, ear: 20 * e, glow: 1.4, brow: e, tail1: -12 * e,
        FN: [4 - 40 * e, -4 + 30 * e], FF: [4 - 36 * e, -4 + 30 * e], RN: [8 - 46 * e, -10 + 44 * e], RF: [8 - 46 * e, -10 + 44 * e] }; },
    lunge: (c) => KO(c.u, [[0, { bodyY: 14, bodyRot: 3, head: 14, jaw: 0.65, hackle: 1.5, brow: 1, glow: 1.5, FN: [-16, 8], FF: [-14, 6], RN: [-20, 16], RF: [-20, 16], tail1: -20 }],
      [0.28, { bodyY: 30, bodyRot: -4, head: 20, jaw: 0.5, FN: [-40, 24], FF: [-36, 24], RN: [-44, 40], RF: [-44, 40] }],
      [0.5, { bodyY: -6, bodyRot: 14, head: 6, jaw: 0.95, FN: [95, 82], FF: [88, 78], RN: [-80, -70], RF: [-74, -64], tail1: -35, tail2: -25, ear: 30 }],
      [0.85, { bodyY: 0, bodyRot: 12, jaw: 0.95, FN: [92, 80], FF: [86, 76], RN: [-78, -68], RF: [-72, -62] }],
      [1, { bodyRot: 10, jaw: 0.7, FN: [70, 62], FF: [64, 56], RN: [-60, -56], RF: [-56, -50] }]], 'inOut'),
    jump: (c) => KO(c.u, [[0, { bodyY: 26, bodyRot: 6, head: 18, jaw: 0.1, glow: 1.4, hackle: 1.2, FN: [-36, 26], FF: [-34, 26], RN: [-40, 40], RF: [-40, 40] }],
      [0.2, { bodyY: 36, bodyRot: 8, head: 22, FN: [-46, 34], FF: [-44, 34], RN: [-52, 50], RF: [-52, 50] }],
      [0.4, { bodyY: -4, bodyRot: -6, head: -6, jaw: 0.7, FN: [70, 40], FF: [64, 36], RN: [-70, -40], RF: [-66, -36], tail1: -25 }],
      [0.75, { bodyY: 0, bodyRot: 10, head: 8, jaw: 0.6, FN: [30, 10], FF: [24, 6], RN: [-30, -20], RF: [-26, -16], hackle: 1.4 }],
      [1, { bodyY: 8, bodyRot: 6, head: 10, jaw: 0.3, FN: [10, 0], FF: [8, -2], RN: [-10, -14], RF: [-8, -12] }]], 'inOut'),
    land: (c) => KO(c.u, [[0, { bodyY: 24, bodyRot: 6, head: 14, jaw: 0.4, FN: [-30, 20], FF: [-28, 20], RN: [-30, 26], RF: [-30, 26], sy: 0.94, sx: 1.04 }],
      [0.6, { bodyY: 8, bodyRot: 2, head: 6, jaw: 0.3, sy: 1, sx: 1 }], [1, { bodyY: 0, bodyRot: 0, head: 4, jaw: 0.1, FN: [4, -4], FF: [4, -4], RN: [8, -10], RF: [8, -10] }]], 'out'),
    bite: (c) => { const f = c.lt * 7 * Math.PI; const j = 0.5 + 0.45 * Math.sin(f - Math.PI / 2) * -1;
      return { bodyRot: 10, head: 18 + 8 * Math.abs(Math.sin(f)), jaw: clamp(0.5 + 0.45 * Math.cos(f), 0, 1), hackle: 1.4, glow: 1.5, brow: 1, bodyY: 6, FN: [52, 70], FF: [48, 66], RN: [-38, -60], RF: [-34, -56], shakeX: 2 * Math.sin(c.lt * 50) }; },
    maul: (c) => { const f = c.lt * 8 * Math.PI;
      return { bodyRot: 14 + 4 * Math.sin(f * 0.5), bodyY: 8 + 4 * Math.sin(f), head: 22 + 10 * Math.sin(f), jaw: clamp(0.55 + 0.45 * Math.cos(f), 0.1, 1), hackle: 1.6, glow: 1.7, brow: 1, ear: 32, tail1: -30, tail2: -18,
        FN: [78 + 26 * Math.sin(f), 64 + 22 * Math.cos(f)], FF: [68 - 26 * Math.sin(f), 54 - 22 * Math.cos(f)],
        RN: [-46, -54], RF: [-42, -50], shakeX: 5 * Math.sin(c.lt * 58) }; },
    blocked: (c) => { const e = env(c.lt, 0.2), f = c.lt * 2 * Math.PI * 2.2;
      return { bodyRot: -26 * e, bodyY: -10 * e, head: -4 * e, jaw: 0.7 * e, hackle: 1.5, glow: 1.5, brow: 1, ear: 30, shakeX: 2 * Math.sin(c.lt * 45) * e,
        FN: [4 + (121 + 18 * Math.sin(f)) * e, -4 + (116 + 12 * Math.sin(f)) * e], FF: [4 + (121 - 18 * Math.sin(f)) * e, -4 + (116 - 12 * Math.sin(f)) * e], RN: [8 + 10 * e, -10 + 4 * e], RF: [8 + 10 * e, -10 + 4 * e] }; },
    howl: (c) => { const e = env(c.lt, 0.5);
      return { bodyRot: -10 * e, bodyY: 4 * e, head: -46 * e, jaw: 0.1 + 0.5 * e + 0.05 * Math.sin(c.lt * 9) * e, eye: 1 - 0.55 * e, tail1: 18 * e, hackle: 1 + 0.15 * e, glow: 1.2, ear: -12 * e, sy: 1 + 0.02 * Math.sin(c.lt * 5) * e,
        FN: [4 + 6 * e, -4], FF: [4 + 6 * e, -4], RN: [8, -10], RF: [8, -10] }; },
    drag: (c) => { const f = 2 * Math.PI * 0.8 * c.lt;
      return { bodyRot: 9, bodyY: 14, head: 34, jaw: 0.25, hackle: 0.9, tail1: 18, glow: 1.2, FN: legPh(f, 36, 14, 16), FF: legPh(f + Math.PI, 36, 14, 16), RN: legPh(f + 1.5, 20, 14, 16), RF: legPh(f + 1.5 + Math.PI, 20, 14, 16) }; },
    recoil: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.18)) * (1 - 0.5 * EASE.smooth(clamp((c.lt - 0.2) / 0.5)));
      return { bodyRot: -14 * e, bodyY: 8 * e, head: -14 * e, jaw: 0.65 * e, eye: 1 - 0.5 * e, hackle: 1.3, glow: 1.5, FN: [4 + 30 * e, -4 + 20 * e], FF: [4 + 30 * e, -4 + 20 * e], RN: [8 - 20 * e, -10 - 10 * e], RF: [8 - 20 * e, -10 - 10 * e], shakeX: 3 * Math.sin(c.lt * 60) * (1 - EASE.smooth(clamp(c.lt / 0.6))) }; },
    fade: (c) => GRIM.idle(c),
    talk: (c) => { const a = c.amp || 0; return { jaw: 0.05 + 0.5 * a, head: 5 - 5 * a + 2 * Math.sin(c.t * 1.4), bodyY: 2 * Math.sin(c.t * 2.2), hackle: 0.75, glow: 0.85, brow: 0, amber: 0.6, ear: -6, eye: 0.9, tail1: 8 * Math.sin(c.t * 1.8), shakeX: 0 }; },
    'shake-fur': (c) => { const d = Math.exp(-c.lt * 2.2), e = EASE.smooth(clamp((c.lt - 0.9) / 0.4)); return { shakeX: 7 * Math.sin(c.lt * 48) * d, sx: 1 + 0.03 * Math.sin(c.lt * 48) * d, hackle: 1 + 0.5 * d, head: -14 * e + 3 * Math.sin(c.t * 1.6), jaw: 0.1, glow: 1.3, ear: 15 * e, tail1: 10 * Math.sin(c.t * 1.2) }; },
    sit: (c) => { const e = env(c.lt, 0.5); return { bodyRot: -30 * e, bodyY: 36 * e, head: 18 * e, jaw: 0.06, amber: e, glow: 0.9, brow: 0, tail1: 20 * Math.sin(c.t * 4), tail2: 15 * Math.sin(c.t * 4 + 1), RN: [8 + 78 * e, -10 - 60 * e], RF: [8 + 78 * e, -10 - 60 * e], FN: [4 - 4 * e, -4 + 4 * e], FF: [4 - 4 * e, -4 + 4 * e], hackle: 0.8, sy: 1 + 0.012 * Math.sin(c.t * 2) }; },
    down: (c) => { const e = env(c.lt, 0.45), br = Math.sin(c.t * 3.2); return { bodyY: 66 * e, bodyRot: -6 * e, head: 44 * e, jaw: 0.14 * e + 0.02 * br, eye: 1 - 0.62 * e + 0.0, glow: 0.7, hackle: 0.8, ear: 28 * e, tail1: 10 * e, sy: 1 + 0.02 * br, FN: [4 + 86 * e, -4 + 80 * e], FF: [4 + 70 * e, -4 + 62 * e], RN: [8 - 78 * e, -10 - 70 * e], RF: [8 - 66 * e, -10 - 56 * e], amber: 0.0 }; },
    weak: (c) => { const e = env(c.lt, 0.3), tr = Math.sin(c.lt * 26); return { bodyY: 18 * e, head: 26 * e, jaw: 0.1, ear: 30 * e, glow: 0.5, eye: 0.65, hackle: 0.7, tail1: 14 * e, shakeX: 1.4 * tr * e, FN: [4 - 14 * e + 3 * tr, -4 + 10 * e], FF: [4 - 12 * e - 3 * tr, -4 + 10 * e], RN: [8 - 26 * e + 3 * tr, -10 + 22 * e], RF: [8 - 26 * e - 3 * tr, -10 + 22 * e] }; },
    dangle: (c) => { const f = c.lt * 14; return { bodyRot: -68, bodyY: 0, head: -28, jaw: 0.55 + 0.1 * Math.sin(f), hackle: 1.4, glow: 1.4, brow: 1, ear: 30, tail1: 20 + 12 * Math.sin(f), shakeX: 1.5 * Math.sin(f * 2), FN: [30 + 18 * Math.sin(f), 10], FF: [24 - 18 * Math.sin(f), 6], RN: [-30 + 38 * Math.sin(f + 1), -40], RF: [-24 - 38 * Math.sin(f + 1), -30] }; },
    'bite-shake': (c) => { const f = c.lt * 30; return { bodyRot: 12, bodyY: 10, head: 22 + 6 * Math.sin(f), jaw: 0.1 + 0.05 * Math.sin(f * 0.5), shakeX: 9 * Math.sin(f), hackle: 1.5, glow: 1.6, brow: 1, ear: 30, FN: [52, 70], FF: [48, 66], RN: [-38, -60], RF: [-34, -56], tail1: -20 }; },
    crawl: (c) => { const f = 2 * Math.PI * 0.7 * c.lt, e = env(c.lt, 0.25); return { bodyY: 44 * e, bodyRot: 12 * e, head: 38 * e, jaw: 0.2, eye: 0.7, glow: 0.8, hackle: 0.8, ear: 26 * e, tail1: 14, FN: [50 + 34 * Math.sin(f), 60 + 20 * Math.sin(f)], FF: [50 - 34 * Math.sin(f), 60 - 20 * Math.sin(f)], RN: [-30, -12], RF: [-26, -10], sy: 0.98 }; },
    'paw-line': (c) => { const e = env(c.lt, 0.35), f = 2 * Math.PI * 1.0 * c.lt * (1 - e); return { bodyRot: -8 * e, bodyY: 4, head: 8, jaw: 0.1, glow: 1.4, brow: 0.6, hackle: 1.1, FN: [60 * e + 6 * Math.sin(f), 40 * e], FF: [10, 0], RN: [8, -10], RF: [8, -10] }; },
    stalk: (c) => { const f = 2 * Math.PI * (c.p.speed || 0.7) * c.lt; return { bodyY: 16, bodyRot: 4, head: 20, jaw: 0.5, hackle: 1.4, glow: 1.4, brow: 1, ear: 28, tail1: -14, RN: legPh(f, 0, 22, 18), FN: legPh(f + Math.PI / 2, -4, 22, 18), RF: legPh(f + Math.PI, 0, 22, 18), FF: legPh(f + 1.5 * Math.PI, -4, 22, 18) }; },
    dig: (c) => { const f = 2 * Math.PI * 2.4 * c.lt; return { bodyRot: 16, bodyY: 20, head: 30, jaw: 0.1, glow: 1, FN: [26 + 40 * Math.sin(f), 0], FF: [26 - 40 * Math.sin(f), 0], hackle: 0.9, tail1: 8 * Math.sin(f), shakeX: 2 * Math.sin(f) }; },
    bristle: (c) => { const e = env(c.lt, 0.5); return { sx: 1 + 0.1 * e, sy: 1 + 0.1 * e, hackle: 1 + 1.0 * e, glow: 1 + 1.0 * e, brow: e, jaw: 0.5 * e, head: 10 * e, ear: 34 * e, bodyY: -4 * e, shakeX: 1.2 * Math.sin(c.lt * 50) * e, FN: [4 + 8 * e, -4], FF: [4 + 8 * e, -4], RN: [8 - 6 * e, -10], RF: [8 - 6 * e, -10], tail1: -26 * e }; },
    alert: (c) => ({ head: -10, ear: -10, glow: 1.2, eye: 1, jaw: 0.04, bodyY: 0, tail1: 5 * Math.sin(c.t * 2), hackle: 1 }),
    'stand-up': (c) => KO(c.u, [[0, { bodyY: 66, head: 44, eye: 0.38, FN: [90, 84], FF: [74, 66], RN: [-70, -80], RF: [-58, -66], glow: 0.7, ear: 28, hackle: 0.8 }], [0.5, { bodyY: 30, head: 30, eye: 0.7, FN: [30, 40], FF: [20, 28], RN: [-30, -30], RF: [-24, -24] }], [0.85, { bodyY: 12, head: 20, eye: 1, FN: [0, 0], FF: [0, 0], RN: [0, 0], RF: [0, 0], glow: 1.1 }], [1, { bodyY: 4, head: 10, jaw: 0.1, glow: 1.2, hackle: 1.1, eye: 1, ear: 10 }]], 'inOut'),
  };

  const VRY = {
    idle: (c) => ({ bodyRot: 3 * Math.sin(c.t * 1.3), bodyY: 2 * Math.sin(c.t * 2.2), head: 4 * Math.sin(c.t * 1.1 + 1), headX: 3 * Math.sin(c.t * 1.1), aL: [-14 + 5 * Math.sin(c.t * 1.5), -8 + 6 * Math.sin(c.t * 1.9)], aR: [16 + 5 * Math.sin(c.t * 1.4 + 1), 10 + 6 * Math.sin(c.t * 1.7 + 2)], grip: 1 + 0.12 * Math.sin(c.t * 3), open: 0.05, flap: 1 }),
    rise: (c) => { const u = c.u; const shake = Math.sin(c.lt * 40) * clamp(1 - u * 1.5) * 3;
      return KO(u, [[0, { sink: 600, bodyRot: 18, head: 14, open: 0.4, aL: [160, 170], aR: [170, 176], lL: -10, lR: 10, grip: 1.4, wide: 0 }],
        [0.22, { sink: 470, aL: [150, 165], aR: [166, 172], grip: 1.5 }],
        [0.62, { sink: 170, bodyRot: 20, head: 12, open: 0.7, aL: [120, 100], aR: [150, 150], wide: 1, rage: 0.6 }],
        [0.85, { sink: 28, bodyRot: -4, head: -10, open: 0.9, aL: [50, 40], aR: [100, 80], grip: 1.3 }],
        [1, { sink: 0, bodyRot: 0, head: 0, open: 0.2, aL: [-12, -6], aR: [14, 8], lL: -6, lR: 6, grip: 1, wide: 0.3, rage: 0.5 }]], 'inOut', 0, shake); },
    walk: (c) => { const f = 2 * Math.PI * (c.p.speed || 0.75) * c.lt;
      return { bodyRot: 9, bodyY: 4 * Math.abs(Math.sin(f)), head: 10 + 4 * Math.sin(f), headX: 8, open: 0.25, grin: 0.5, aL: [78 + 10 * Math.sin(f), 92], aR: [84 - 10 * Math.sin(f), 96], lL: 24 * Math.sin(f), lR: -24 * Math.sin(f), trail: 40, rage: 0.4, wide: 0.2, grip: 1.1 }; },
    'claw-swipe': (c) => KO(c.u, [[0, { bodyRot: -3, head: -4, grin: 1, open: 0, aL: [-12, -6], aR: [14, 8], lL: -6, lR: 6 }],
      [0.35, { bodyRot: -14, head: -10, grin: 0, open: 0.35, aR: [-150, -168], aL: [-110, -130], grip: 1.5, rage: 0.8, lL: -14, lR: 12, bodyY: 4 }],
      [0.5, { bodyRot: -16, aR: [-155, -170], aL: [-112, -130], open: 0.5 }],
      [0.64, { bodyRot: 16, head: 10, open: 0.9, aR: [105, 150], aL: [88, 130], rage: 1, wide: 1, lL: -22, lR: 24, grip: 1.6, bodyY: -2, trail: -30 }],
      [0.82, { bodyRot: 14, aR: [118, 160], aL: [96, 140], open: 0.8, grip: 1.5 }],
      [1, { bodyRot: 8, head: 4, open: 0.4, aR: [100, 130], aL: [84, 110], lL: -14, lR: 14 }]], 'inOut'),
    grin: (c) => { const e = env(c.lt, 0.3), lg = Math.sin(c.lt * 17) * e;
      return { bodyY: 3 * lg, bodyRot: -3 * e + 1.5 * lg, head: -8 * e + 2 * lg, grin: 1, open: 0, aL: [-30 * e - 14 * (1 - e), -20], aR: [32 * e + 14 * (1 - e), 22], rage: 0.7 * e, wide: 0.4 * e, grip: 1.4, shakeX: 1.5 * lg }; },
    'grab-throw': (c) => KO(c.u, [[0, { bodyRot: 4, grin: 1, aL: [105, 100], aR: [110, 96], grip: 1.3, lL: -10, lR: 10 }],
      [0.35, { bodyRot: 12, head: 8, aL: [110, 98], aR: [112, 100], grip: 0.8, rage: 0.8 }],
      [0.55, { bodyRot: 14, aL: [112, 100], aR: [114, 100], grip: 0.6 }],
      [0.8, { bodyRot: -8, head: -8, aL: [-40, -30], aR: [-30, -20], grip: 1.6, open: 0.5, lL: -18, lR: 20, rage: 1 }],
      [1, { bodyRot: -6, aL: [-30, -20], aR: [-20, -10], open: 0.3 }]], 'inOut'),
    stagger: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.2)), w = Math.sin(c.lt * 12) * (1 - 0.6 * clamp(c.lt / c.dur));
      return { bodyRot: -18 * e + 7 * w, head: -14 * e + 5 * w, open: 0.8, wide: 1, eye: 1, aL: [-20 + 70 * Math.sin(c.lt * 9), 30], aR: [20 - 70 * Math.sin(c.lt * 9), 30], lL: -26 * e + 10 * w, lR: 28 * e - 10 * w, rage: 0.3, grin: 0, bodyY: 3 * Math.abs(w), grip: 1.5 }; },
    choke: (c) => { const tr = Math.sin(c.lt * 40);
      return { bodyRot: 9, head: 6, grin: 1, rage: 1, aL: [120 + 2 * tr, 100], aR: [110 - 2 * tr, 96], grip: 0.7 + 0.05 * tr, shakeX: 1.5 * tr, lL: -16, lR: 16, trail: 10 }; },
    fall: (c) => { const e = EASE.inCubic(clamp(c.u / 0.8)), b = c.u > 0.8 ? Math.sin((c.u - 0.8) / 0.2 * Math.PI) * 4 : 0;
      return { bodyRot: 88 * e - b, bodyY: 78 * e, head: -10 * e, open: 0.6 * (1 - e) + 0.05, eye: 1 - 0.9 * e, aL: [-30 + 130 * (1 - e) - 100 * e, -10], aR: [20 + 140 * (1 - e), 40], lL: -5 - 25 * e, lR: 8 + 10 * e, grin: 0, flap: 1 - e * 0.7, wide: 1 - e, rage: 0 }; },
    twitch: (c) => { const k = Math.floor(c.lt * 9), j = hash(k) > 0.55 ? Math.sin(c.lt * 70) : 0;
      return { bodyRot: 88 + 1.5 * j, bodyY: 78, head: -10 + 6 * j, eye: 0.1, open: 0.08 + 0.1 * Math.abs(j), aL: [-130 + 14 * j, -10], aR: [20 + 12 * hash(k + 5) * j, 40], lL: -30 + 8 * j, lR: 18, grin: 0, flap: 0.3, grip: 1 + 0.4 * j }; },
    circle: (c) => { const f = 2 * Math.PI * 0.9 * c.lt, e = env(c.lt, 0.3); return { bodyRot: 12 * e, bodyY: 20 * e + 2 * Math.sin(2 * f), head: 14 * e, open: 0.4 * e, rage: 0.6 * e, wide: 0.3, aL: [40 * e - 12 * (1 - e), 70 * e], aR: [60 * e, 90 * e], lL: 14 * Math.sin(f) - 6, lR: -14 * Math.sin(f) + 6, grip: 1.5, trail: 10 }; },
    'fall-back': (c) => { const e = EASE.inCubic(clamp(c.u / 0.75)), b = c.u > 0.75 ? Math.sin((c.u - 0.75) / 0.25 * Math.PI) * 4 : 0; return { bodyRot: -86 * e + b, bodyY: 76 * e, head: 8 * e, open: 0.9, wide: 1, eye: 1, aL: [-40 - 90 * e, -20], aR: [40 + 70 * e, 30], lL: -10 - 10 * e, lR: 10 + 20 * e, rage: 0.6, grin: 0, flap: 1 - e * 0.5, grip: 1.5 }; },
    pinned: (c) => { const f = c.lt * 16; return { bodyRot: -86, bodyY: 76, head: 10 + 4 * Math.sin(f * 0.7), open: 0.95, wide: 1, rage: 0.7, aL: [-120 + 50 * Math.sin(f), -60 + 40 * Math.cos(f)], aR: [110 - 50 * Math.sin(f + 1), 70 + 30 * Math.cos(f)], lL: -20 + 24 * Math.sin(f + 2), lR: 24 - 24 * Math.sin(f), shakeX: 2.5 * Math.sin(f * 3), grip: 1.6, flap: 0.5 }; },
    'crawl-back': (c) => { const f = 2 * Math.PI * 1.1 * c.lt; return { bodyRot: -78, bodyY: 62, head: -16, open: 0.4, wide: 0.7, rage: 0.5, aL: [-100 + 30 * Math.sin(f), -70], aR: [-90 - 30 * Math.sin(f), -60], lL: -20 + 28 * Math.sin(f), lR: 20 - 28 * Math.sin(f), grip: 1.3, flap: 0.6 }; },
    'stand-up': (c) => { const e = EASE.inOutCubic(clamp(c.u / 0.7)), n = clamp((c.u - 0.7) / 0.3), h = n > 0 ? (n < 0.4 ? 24 * n / 0.4 : n < 0.55 ? 24 - 40 * (n - 0.4) / 0.15 : -16 * (1 - (n - 0.55) / 0.45)) : 0; return { bodyRot: -86 * (1 - e), bodyY: 76 * (1 - e), head: h + 8 * (1 - e), open: 0.3 * (1 - n), wide: 0.5, rage: 0.6, aL: [-40 * (1 - e) - 14 * e, -10], aR: [40 * (1 - e) + 14 * e, 20], lL: -8, lR: 8, grip: 1.2 }; },
    'neck-grab': (c) => KO(c.u, [[0, { bodyRot: 4, grin: 1, aL: [105, 100], aR: [110, 96], grip: 1.3 }], [0.3, { bodyRot: 10, head: 6, aL: [112, 100], aR: [116, 100], grip: 0.65, rage: 1, open: 0.2, grin: 0 }], [0.65, { bodyRot: -6, head: -4, aL: [150, 140], aR: [155, 145], grip: 0.65, open: 0.5, trail: -10 }], [1, { bodyRot: -8, aL: [158, 150], aR: [162, 152], grip: 0.65, open: 0.5 }]], 'inOut'),
    'slash-down': (c) => { const f = c.lt / 0.46, ph = f - Math.floor(f), sw = ph < 0.35 ? -150 + 0 * ph : ph < 0.6 ? lerp(-150, 85, EASE.outCubic((ph - 0.35) / 0.25)) : lerp(85, -150, EASE.inOut((ph - 0.6) / 0.4)), alt = Math.floor(f) % 2; return { bodyRot: 16 + (ph > 0.4 && ph < 0.6 ? 6 : 0), bodyY: 8 * Math.sin(ph * 6.28), head: 10, open: 1, wide: 1, rage: 1, aR: alt ? [-20, -10] : [sw, sw + 14], aL: alt ? [sw, sw + 14] : [-20, -10], grip: 1.6, lL: -16, lR: 18, shakeX: 1.2 * Math.sin(c.lt * 40) }; },
    victory: (c) => { const e = env(c.lt, 0.4), lg = Math.sin(c.lt * 15) * e; return { head: -22 * e, bodyRot: -6 * e, open: 0.8 + 0.15 * lg, rage: 1, wide: 1, aL: [-150 * e, -170 * e], aR: [155 * e, 168 * e], grip: 1.7, shakeX: 1.5 * lg, bodyY: -2 * e }; },
    'lunge-at': (c) => { const f = 2 * Math.PI * 1.6 * c.lt; return { bodyRot: 16, bodyY: 3 * Math.abs(Math.sin(f)), head: 12, open: 0.9, wide: 1, rage: 1, aR: [100 + 30 * Math.sin(f), 130], aL: [90 - 30 * Math.sin(f), 120], lL: 30 * Math.sin(f), lR: -30 * Math.sin(f), trail: 40, grip: 1.6 }; },
    'cover-face': (c) => { const e = EASE.outCubic(clamp(c.lt / 0.18)), w = Math.sin(c.lt * 9) * (1 - 0.5 * clamp(c.lt / c.dur)); return { bodyRot: -14 * e + 6 * w, head: -14 * e, open: 0.1, wide: 1, eye: 0.5, aL: [110 * e, 200 * e], aR: [120 * e, 205 * e], grip: 0.9, lL: -22 * e + 8 * w, lR: 24 * e - 8 * w, rage: 0.2, grin: 0, shakeX: 2 * Math.sin(c.lt * 40) * e }; },
    'kneel-cough': (c) => { const f = Math.sin(c.lt * 16); return { bodyY: 92, bodyRot: 14 + 4 * f, head: 20 + 5 * f, open: 0.35 + 0.15 * f, wide: 0.6, eye: 0.6, aL: [40, 150], aR: [44, 158], grip: 1, lL: 66, lR: -74, shakeX: 2 * f, rage: 0.3, grin: 0 }; },
    disgust: (c) => { const e = env(c.lt, 0.25), tr = Math.sin(c.lt * 32) * e; return { bodyRot: 10 * e, bodyY: 6 * e, head: 16 * e, open: 0.22 * e, eye: 0.6, wide: 0.2, aL: [30 * e - 12 * (1 - e), 60 * e], aR: [34 * e + 14 * (1 - e), 70 * e], grin: 0, shakeX: 1.6 * tr, rage: 0.2, grip: 1.3 }; },
    hand: (c) => ({ sink: 500, bodyRot: 14, aR: [168 + 8 * Math.sin(c.lt * 25), 176], aL: [150, 160], grip: 1.5 + 0.4 * Math.sin(c.lt * 30), open: 0.3, lL: -10, lR: 10, eye: 0.1 }),
    talk: (c) => { const a = c.amp || 0; return { open: 0.08 + 0.7 * a, grin: 0.3, head: 3 * Math.sin(c.t * 1.5), bodyRot: 2 * Math.sin(c.t * 1.2), rage: 0.3, aL: [-14, -6], aR: [14, 8], eye: 0.9 }; },
    dead: (c) => ({ bodyRot: -86, bodyY: 78, head: 8, eye: 0.08, open: 0.05, aL: [-120, -60], aR: [100, 60], lL: -20, lR: 22, grin: 0, flap: 0.2, grip: 1 }),
    recoil: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.15)) * (1 - 0.5 * EASE.smooth(clamp((c.lt - 0.2) / 0.6)));
      return { bodyRot: -16 * e, head: -12 * e, open: 0.9, wide: 1, aL: [-130 * e, -150 * e], aR: [140 * e, 150 * e], lL: -12, lR: 14, grip: 1.5, shakeX: 3 * Math.sin(c.lt * 60) * (1 - EASE.smooth(clamp(c.lt / 0.6))), rage: 0.4 }; },
  };
  // KO with optional per-key extra offsets (used by rise for a tremor on shoulders)
  const _KO = KO;
  GRIM.__noop = null;



  // =============================================================== CERBERUS (three-headed hound, ep #002 guardian)
  function buildCerberus() {
    const rig = newRig(); const root = $('g'); const lift = $('g', { transform: 'translate(0 -42) scale(1.14)' }, root);
    const CF = rgb(54, 58, 82), CFL = rgb(150, 166, 208), CFD = rgb(30, 32, 48), CFAR = rgb(36, 38, 56), CRIM = rgb(176, 194, 236);
    const body = joint(lift, -100, -140); rig.body = body; const B = body.c;
    const tail = joint(B, -170, -246); poly(tail.c, [[-170, -246], [-250, -300], [-330, -330], [-300, -250], [-250, -226], [-186, -150]], CF); const tip = joint(tail.c, -300, -300); poly(tip.c, [[-300, -306], [-376, -350], [-392, -280], [-330, -262]], CFD); rig.tail = tail; rig.tip = tip;
    const SN = rgb(36, 52, 46), SNL = rgb(120, 160, 140);   // serpent tail head (jaw + forked tongue), strikes with P.serp
    rig.sjaw = joint(tip.c, -384, -312); poly(rig.sjaw.c, [[-384, -316], [-452, -330], [-456, -308], [-392, -296]], SN); poly(rig.sjaw.c, [[-432, -312], [-440, -302], [-428, -302]], '#f4f1e6');
    poly(tip.c, [[-376, -352], [-460, -338], [-456, -322], [-384, -314], [-374, -300], [-340, -330]], SN); poly(tip.c, [[-376, -352], [-440, -340], [-376, -338]], SNL); ell(tip.c, -430, -338, 5, 5, '#ffd86a');
    rig.tongue = $('polygon', { fill: '#d23a4a', points: '0,0' }, tip.c);
    const leg = (hx, hy, col, w) => {
      const th = joint(B, hx, hy); if (col === CF) limb(th.c, [hx - 4, hy - 3], [hx - 4, hy + 79], w, w * 0.78, CRIM); limb(th.c, [hx, hy], [hx, hy + 82], w, w * 0.78, col);
      const sh = joint(th.c, hx, hy + 82); if (col === CF) limb(sh.c, [hx - 3, hy + 80], [hx - 3, hy + 160], w * 0.78, w * 0.58, CRIM); limb(sh.c, [hx, hy + 82], [hx, hy + 164], w * 0.78, w * 0.58, col); ell(sh.c, hx + 16, hy + 170, 42, 17, col);
      return { th, sh };
    };
    rig.FF = leg(120, -146, CFAR, 74); rig.RF = leg(-120, -150, CFAR, 74);
    ell(B, 0, -212, 206, 112, CRIM); ell(B, 0, -200, 202, 108, CF); ell(B, 138, -228, 98, 108, CRIM); ell(B, 138, -216, 96, 104, CF); ell(B, -130, -200, 100, 110, CF);
    rig.spikes = spikeRow(B, 0, -208, 206, 112, 196, 340, 12, 30, mixc2(CF, CRIM, 0.45), 21).concat(spikeRow(B, 0, -208, 206, 112, 200, 336, 12, 18, CFD, 29));
    rig.RN = leg(-120, -150, CF, 74); rig.FN = leg(120, -146, CF, 74);
    rig.manes = []; for (let i = 0; i < 7; i++) { const px = 96 + i * 18, py = -300 - (i % 2) * 10, j = joint(B, px, py); const L = 54 + (i % 3) * 14; poly(j.c, [[px - 6, py], [px + 6, py], [px + 14, py - L * 0.5], [px + 2, py - L], [px - 8, py - L * 0.5]], i % 2 ? SN : mixc2(SN, SNL, 0.35)); poly(j.c, [[px - 3, py - L], [px + 12, py - L - 8], [px + 7, py - L + 6]], SN); ell(j.c, px + 5, py - L - 2, 2.4, 2.4, '#ffd86a'); j.px0 = i; rig.manes.push(j); }
    rig.heads = [];
    const specs = [{ px: 112, py: -276, hx: 262, hy: -418, s: 0.8, col: CFAR }, { px: 150, py: -250, hx: 372, hy: -318, s: 1.0, col: CF }, { px: 136, py: -226, hx: 318, hy: -226, s: 0.82, col: CF }];
    const order = [0, 2, 1];
    for (const i of order) {
      const sp = specs[i], hj = joint(B, sp.px, sp.py), Hc = hj.c, col = sp.col, rimc = i === 0 ? mixc2(CRIM, CFD, 0.5) : CRIM;
      limb(Hc, [sp.px, sp.py], [sp.hx - 20, sp.hy + 10], 96 * sp.s, 76 * sp.s, col);
      const g = $('g', { transform: `translate(${sp.hx} ${sp.hy}) scale(${sp.s})` }, Hc);
      const H = { hj, i, s: sp.s };
      ell(g, 0, -4, 78, 70, rimc); ell(g, -3, 2, 76, 66, col);
      H.ear = joint(g, -34, -56); poly(H.ear.c, [[-52, -40], [-16, -66], [-42, -156]], col); poly(H.ear.c, [[-44, -46], [-24, -62], [-40, -126]], CFD, {});
      H.cav = $('polygon', { fill: rgb(120, 10, 28), points: '0,0' }, g);
      H.jaw = joint(g, 30, 30); poly(H.jaw.c, [[20, 22], [166, 22], [156, 56], [20, 64]], col);
      H.lt = $('g', {}, H.jaw.c); for (let k = 0; k < 4; k++) { const tx = 62 + k * 28; poly(H.lt, [[tx, 22], [tx + 14, 22], [tx + 7, 2]], TOOTH); }
      poly(g, [[20, -38], [166, -14], [166, 22], [20, 40]], col); poly(g, [[20, -38], [166, -14], [166, -4], [20, -24]], rimc);
      H.ut = $('g', {}, g); for (let k = 0; k < 4; k++) { const tx = 68 + k * 26; poly(H.ut, [[tx, 24], [tx + 13, 22], [tx + 6, 46]], TOOTH); }
      ell(g, 166, -4, 18, 14, rgb(8, 8, 16)); ell(g, 160, -9, 5, 4, rimc);
      const ex = 56, ey = -22;
      H.glow = $('circle', { cx: ex, cy: ey, r: 44, fill: 'url(#gRed)' }, g); H.eye = joint(g, ex, ey); H.eyeEll = ell(H.eye.c, ex, ey, 17, 13, '#ffb347'); G.reg(H.eyeEll, '#ffb347'); ell(H.eye.c, ex + 3, ey, 7, 9, rgb(255, 232, 200)); ell(H.eye.c, ex - 5, ey - 4, 3.4, 3.4, '#fff');
      H.brow = joint(g, ex, ey - 10); poly(H.brow.c, [[ex - 28, ey - 22], [ex + 26, ey - 6], [ex + 26, ey - 17], [ex - 28, ey - 40]], CFD);
      H.lid = $('path', { d: `M${ex - 20} ${ey + 2} Q${ex} ${ey + 14} ${ex + 20} ${ey + 2}`, stroke: '#0a0a14', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round', opacity: 0 }, g);
      rig.heads[i] = H;
    }
    rig.mk = {}; const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('tailtip', rig.tip.c, -440, -336); mk('head', rig.heads[1].hj.c, 372, -318); mk('head0', rig.heads[0].hj.c, 262, -418); mk('head2', rig.heads[2].hj.c, 318, -226); mk('body', B, 0, -200);
    rig.root = root;
    const A3 = (a, b, c) => [a, b, c];
    rig.N = { bodyY: 0, bodyRot: 0, tail1: 0, tail2: 0, hackle: 1, FN: [4, -4], FF: [4, -4], RN: [8, -10], RF: [8, -10], mane: 0.35, serp: 0, hrot: A3(0, 0, 0), jaw: A3(0.06, 0.06, 0.06), eyeO: A3(1, 1, 1), anger: A3(0, 0, 0), ear: A3(0, 0, 0), sleepy: A3(0, 0, 0), glow: 1, shakeX: 0, shakeY: 0, sx: 1, sy: 1 };
    const hinge = [30, 30];
    rig.apply = (P, t) => {
      body.set(P.bodyRot, P.sx, P.sy, P.shakeX, P.bodyY + P.shakeY);
      tail.set(-P.tail1 + 5 * Math.sin(t * 1.5), 1, 1); tip.set(-P.tail2 + 8 * Math.sin(t * 2.1 + 1), 1, 1);
      for (const k of ['FN', 'FF', 'RN', 'RF']) { const L = rig[k], a = P[k]; L.th.set(-a[0]); L.sh.set(-(a[1] - a[0])); }
      rig.spikes.forEach((sp, i) => sp.set(sp.base + 2.5 * Math.sin(t * 8 + i) * (P.hackle > 1.2 ? 1.5 : 0.3), 1, P.hackle));
      rig.manes.forEach((m, i) => m.set(-8 + 6 * i + P.mane * 14 * Math.sin(t * (7 + P.mane * 6) + i * 1.7), 1, 0.25 + 0.8 * clamp(P.mane, 0, 1.6), 0, 0));
      rig.sjaw.set(clamp(P.serp) * 34 * (0.7 + 0.3 * Math.sin(t * 20)), 1, 1); { const w = clamp(P.serp), tp = [[-452, -318], [-452 - 40 * w, -318 + 8 * Math.sin(t * 30)], [-452 - 52 * w, -330], [-452 - 40 * w, -318 - 8 * Math.sin(t * 30)], [-452 - 52 * w, -306]]; rig.tongue.setAttribute('points', w < 0.05 ? '0,0' : tp.map((q) => f2(q[0]) + ',' + f2(q[1])).join(' ')); }
      for (let i = 0; i < 3; i++) {
        const H = rig.heads[i], sl = P.sleepy[i], breath = Math.sin(t * 1.6 + i * 2.1);
        H.hj.set(P.hrot[i] + 50 * sl + 2.2 * Math.sin(t * 1.2 + i * 1.9) + 1.5 * breath * sl);
        H.ear.set(-P.ear[i] + 24 * sl + 2 * Math.sin(t * 1.3 + i));
        const jw = clamp(P.jaw[i] + 0.0, 0, 1.2); H.jaw.set(jw * 30);
        const a = jw * 30 * rad, jt = (px, py) => { const dx = px - hinge[0], dy = py - hinge[1]; return [hinge[0] + dx * Math.cos(a) - dy * Math.sin(a), hinge[1] + dx * Math.sin(a) + dy * Math.cos(a)]; };
        const l0 = jt(20, 22), l1 = jt(166, 22); H.cav.setAttribute('points', [[24, 24], [166, 18], l1, l0].map((q) => f2(q[0]) + ',' + f2(q[1])).join(' ')); H.cav.setAttribute('opacity', jw > 0.15 ? 1 : 0);
        const to = clamp((jw - 0.18) * 6); H.lt.setAttribute('opacity', to); H.ut.setAttribute('opacity', to);
        const bl = (1 - blink(t + i * 0.9, 3.4 + i * 0.5)) * P.eyeO[i] * (1 - 0.92 * sl); H.eye.set(0, 1, Math.max(0.05, bl));
        H.eyeEll.setAttribute('fill', mixc('#ffb347', '#ff2a38', clamp(P.anger[i]))); H.glow.setAttribute('r', 44 * P.glow * (0.7 + 0.5 * P.anger[i])); H.glow.setAttribute('opacity', clamp((0.35 + 0.6 * P.anger[i]) * (1 - 0.85 * sl)));
        H.brow.set(P.anger[i] * 14, 1, 1, 0, P.anger[i] * 6); H.lid.setAttribute('opacity', clamp(sl * 1.6 - 0.3));
      }
    };
    return rig;
  }
  const CERB = (() => {
    const N3 = (a) => [a, a, a], env_ = (lt, a) => EASE.smooth(clamp(lt / a));
    const sw = (t, i, amp) => amp * Math.sin(t * 1.3 + i * 2.0);
    const base = (c, extra) => Object.assign({ hrot: [sw(c.t, 0, 4), sw(c.t, 1, 3), sw(c.t, 2, 5)], tail1: 7 * Math.sin(c.t * 1.2) }, extra);
    const sleepyArr = (n, u, hold) => [0, 1, 2].map((i) => (i < n ? 1 : i === n ? u : 0));
    return {
      idle: (c) => ({ bodyY: 2 * Math.sin(c.t * 2), hrot: [sw(c.t, 0, 5), sw(c.t, 1, 3), sw(c.t, 2, 6)], jaw: [0.06 + 0.03 * Math.sin(c.t * 2.2), 0.05, 0.07], tail1: 7 * Math.sin(c.t * 1.2), ear: [3 * Math.sin(c.t * 1.9), 0, 2] }),
      growl: (c) => { const e = env_(c.lt, 0.3), ph = [0, 2.1, 4.0]; const j = ph.map((p) => 0.1 + 0.5 * e * (0.55 + 0.45 * Math.sin(c.lt * 8 + p))); return { bodyY: 16 * e, bodyRot: 3 * e, hackle: 1 + 0.6 * e, anger: N3(e), jaw: j, hrot: [10 * e + 2 * Math.sin(c.lt * 40), 14 * e, 18 * e - 2 * Math.sin(c.lt * 44)], ear: N3(26 * e), glow: 1 + 0.5 * e, shakeX: 2 * Math.sin(c.lt * 55) * e, tail1: -22 * e, FN: [4 - 20 * e, -4 + 12 * e], FF: [4 - 18 * e, -4 + 10 * e], RN: [8 - 28 * e, -10 + 26 * e], RF: [8 - 28 * e, -10 + 26 * e] }; },
      lunge: (c) => KO(c.u, [[0, { bodyY: 14, bodyRot: 3, hackle: 1.5, anger: N3(1), jaw: N3(0.65), hrot: [10, 14, 18], FN: [-16, 8], FF: [-14, 6], RN: [-20, 16], RF: [-20, 16], tail1: -20 }], [0.28, { bodyY: 32, bodyRot: -4, jaw: N3(0.5), hrot: [14, 20, 24], FN: [-40, 24], FF: [-36, 24], RN: [-44, 40], RF: [-44, 40] }], [0.5, { bodyY: -6, bodyRot: 14, jaw: N3(1.0), hrot: [22, 26, 30], FN: [95, 82], FF: [88, 78], RN: [-80, -70], RF: [-74, -64], tail1: -35, tail2: -25 }], [0.85, { bodyY: 0, bodyRot: 12, jaw: N3(1.0), FN: [92, 80], FF: [86, 76], RN: [-78, -68], RF: [-72, -62] }], [1, { bodyRot: 10, jaw: N3(0.7), FN: [70, 62], FF: [64, 56], RN: [-60, -56], RF: [-56, -50] }]], 'inOut'),
      bite: (c) => { const k = c.p.head === undefined ? 1 : c.p.head, f = c.lt * 7 * Math.PI, snap = clamp(0.5 + 0.5 * Math.cos(f), 0, 1) * 1.0; const j = [0.2, 0.2, 0.2], hr = [8, 10, 12]; j[k] = clamp(snap, 0, 1); hr[k] = 24 + 8 * Math.abs(Math.sin(f)); return { bodyRot: 8, bodyY: 8, hackle: 1.4, anger: N3(0.8), jaw: j, hrot: hr, FN: [40, 56], FF: [36, 52], RN: [-30, -48], RF: [-26, -44], shakeX: 1.5 * Math.sin(c.lt * 50), glow: 1.4 }; },
      block: (c) => { const e = env_(c.lt, 0.3), br = Math.sin(c.lt * 2.4); return { bodyY: 20 * e, bodyRot: 2 * e, hackle: 1.3 + 0.2 * br, anger: [0.7 * e, 0.9 * e, 0.7 * e], jaw: [0.2 + 0.1 * br, 0.3, 0.2 - 0.05 * br], hrot: [-6 * e, 6 * e, 14 * e], ear: N3(14 * e), glow: 1.2, tail1: -12 * e, FN: [4 - 22 * e, -4 + 14 * e], FF: [4 + 12 * e, -4 + 6 * e], RN: [8 - 30 * e, -10 + 28 * e], RF: [8 - 26 * e, -10 + 24 * e], shakeX: 0.8 * Math.sin(c.lt * 30) * e }; },
      sleepy: (c) => { const n = c.p.head === undefined ? 0 : c.p.head, u = EASE.inOut(c.u), sl = sleepyArr(n, u), aw = (i) => 1 - sl[i]; return { bodyY: 10 * (sl[0] + sl[1] + sl[2]) / 3 * 1.2, hackle: 0.85, anger: [0.5 * aw(0), 0.5 * aw(1), 0.5 * aw(2)], sleepy: sl, jaw: [0.06 + 0.06 * sl[0] * Math.sin(c.t * 1.6), 0.06 + 0.06 * sl[1] * Math.sin(c.t * 1.6 + 1), 0.06 + 0.08 * sl[2]], hrot: [sw(c.t, 0, 3) * aw(0), sw(c.t, 1, 3) * aw(1), sw(c.t, 2, 3) * aw(2)], tail1: 4 * Math.sin(c.t * 1.2), glow: 0.9 - 0.3 * (sl[0] + sl[1] + sl[2]) / 3 }; },
      'fight-sleep': (c) => { const f = 0.72 + 0.2 * Math.sin(c.lt * 2.2) - 0.1 * Math.max(0, Math.sin(c.lt * 5.3)), jerk = Math.max(0, Math.sin(c.lt * 3.1 + 0.7)) > 0.97 ? 1 : 0; return { bodyY: 26, hackle: 0.8, anger: [0, 0, 0.35 + 0.3 * Math.sin(c.lt * 2.2)], sleepy: [1, 1, clamp(f - 0.3 * jerk)], jaw: [0.04, 0.04, 0.1 + 0.08 * Math.sin(c.lt * 2.2)], hrot: [0, 0, -8 * jerk], eyeO: [1, 1, 0.55 + 0.4 * jerk], glow: 0.7, FN: [4 - 16, -4 + 12], FF: [4 - 14, -4 + 10], RN: [8 - 24, -10 + 22], RF: [8 - 24, -10 + 22], shakeX: 1.2 * Math.sin(c.lt * 24) * (0.4 + 0.6 * jerk) }; },
      talk: (c) => { const a = c.amp || 0, ph = [1.7, 0, 3.1]; const j = ph.map((p, i) => 0.06 + (i === 1 ? 0.6 : 0.36) * a * (0.6 + 0.4 * Math.abs(Math.sin(c.t * 22 + p)))); return { jaw: j, hrot: [sw(c.t, 0, 4) - 4 * a, sw(c.t, 1, 3) - 6 * a, sw(c.t, 2, 4) - 3 * a], anger: [0.15, 0.1, 0.15], hackle: 0.8, glow: 0.9, ear: N3(-4), bodyY: 2 * Math.sin(c.t * 2), tail1: 6 * Math.sin(c.t * 1.4) }; },
      'open-gate': (c) => { const e = env_(c.lt, 0.5), st = Math.sin(c.lt * 9) * e; return { bodyRot: -6 * e, bodyY: -4 * e, hackle: 1.6, anger: N3(e), jaw: [0.5 * e, 0.8 * e, 0.5 * e], hrot: [-24 * e, -28 * e, -18 * e], ear: N3(24 * e), glow: 1.7, shakeX: 1.6 * Math.sin(c.lt * 50) * e, FN: [4 + 56 * Math.max(0, st), -4 + 40 * Math.max(0, st)], FF: [4, -4], RN: [8 - 12 * e, -10 + 10 * e], RF: [8 - 12 * e, -10 + 10 * e], tail1: 18 * e }; },
      'bite-hold': (c) => { const k = c.p.head === undefined ? 1 : c.p.head, e = env_(c.lt, 0.2), sh = Math.sin(c.lt * 15) * (c.p.shake === undefined ? 1 : c.p.shake); const j = [0.34 + 0.2 * Math.sin(c.lt * 7 + 1), 0.34 + 0.2 * Math.sin(c.lt * 7 + 3), 0.34 + 0.2 * Math.sin(c.lt * 7 + 5)], hr = [8 + 3 * Math.sin(c.lt * 9), 8, 12 + 3 * Math.sin(c.lt * 9 + 2)]; j[k] = 0.1; hr[k] = 20 * e + 4 * sh; return { bodyY: 16 * e, bodyRot: 6 * e, hackle: 1.5, anger: N3(0.9), jaw: j, hrot: hr, shakeX: 2.5 * sh * e, FN: [4 + 36 * e, -4 + 40 * e], FF: [4 + 30 * e, -4 + 34 * e], RN: [8 - 30 * e, -10 + 28 * e], RF: [8 - 28 * e, -10 + 26 * e], glow: 1.5, ear: N3(24), tail1: -18 * e }; },
      'drag-down': (c) => { const k = c.p.head === undefined ? 1 : c.p.head, e = env_(c.lt, 0.3), f = -2 * Math.PI * (c.p.speed || 0.9) * c.lt; const j = [0.3, 0.3, 0.3], hr = [10, 10, 14]; j[k] = 0.1; hr[k] = 24 + 3 * Math.sin(f * 2); const lp = (ph, ctr, A, B) => { const a1 = ctr + A * Math.sin(ph), lift = Math.max(0, Math.cos(ph)); return [a1, a1 - B * lift]; }; return { bodyY: 24 * e, bodyRot: -8 * e, hackle: 1.4, anger: N3(0.8), jaw: j, hrot: hr, ear: N3(22), glow: 1.4, tail1: -10 * e, FN: lp(f, 20 * e, 22, 18), FF: lp(f + Math.PI, 20 * e, 22, 18), RN: lp(f + 1.5, -8 * e, 20, 18), RF: lp(f + 1.5 + Math.PI, -8 * e, 20, 18), shakeX: 1.2 * Math.sin(c.lt * 18) * e }; },
      'snake-hiss': (c) => { const e = env_(c.lt, 0.25); return { mane: 1.5 * e, hackle: 1.5, anger: N3(0.8 * e), jaw: [0.5 * e, 0.4 * e, 0.4 * e], hrot: [-12 * e, -8 * e, -4 * e], ear: N3(20 * e), glow: 1.4, bodyY: 10 * e, serp: 0.8 * e, tail1: 14 * Math.sin(c.lt * 6) * e, shakeX: 1.2 * Math.sin(c.lt * 45) * e }; },
      'tail-strike': (c) => { const f = c.lt * 2.4, ph = f - Math.floor(f), k = ph < 0.3 ? EASE.outCubic(ph / 0.3) : 1 - EASE.inOut((ph - 0.3) / 0.7); return { mane: 1.2, hackle: 1.3, anger: N3(0.9), jaw: N3(0.4), serp: 1, tail1: 40 * k - 10, tail2: 30 * k, hrot: [4, 6, 8], bodyY: 8, glow: 1.4 }; },
      'venom-drool': (c) => { const e = env_(c.lt, 0.4); return { bodyY: 20 * e, bodyRot: 8 * e, hackle: 1.1, anger: N3(0.7), jaw: [0.2, 0.4 + 0.2 * Math.sin(c.lt * 4), 0.2], hrot: [14 * e, 36 * e, 20 * e], mane: 0.8, ear: N3(14 * e), glow: 1.2, FN: [4 - 16 * e, -4 + 10 * e], FF: [4 - 14 * e, -4 + 8 * e], tail1: -12 * e }; },
      'tail-coil': (c) => { const e = env_(c.lt, 0.2); return { mane: 1.4, hackle: 1.4, anger: N3(1), jaw: N3(0.4), serp: 0.9, tail1: 10 + 28 * Math.sin(c.lt * 6) * e, tail2: -40 * e, bodyY: 14, bodyRot: 4 * e, hrot: [10, 14, 20], glow: 1.5 }; },
      fade: (c) => CERB.idle(c),
      wounded: (c) => { const e = env_(c.lt, 0.4), tr = Math.sin(c.lt * 20) * e; return { bodyY: 26 * e, bodyRot: 5 * e, hackle: 0.7, anger: N3(0.15), eyeO: N3(1 - 0.35 * e), jaw: N3(0.1), hrot: [24 * e, 30 * e, 36 * e], ear: N3(30 * e), glow: 0.6, shakeX: 1.4 * tr, tail1: 12 * e, FN: [4 - 8 * e + 3 * tr, -4 + 20 * e], FF: [4 - 6 * e - 3 * tr, -4 + 18 * e], RN: [8 - 26 * e, -10 + 24 * e], RF: [8 - 26 * e, -10 + 24 * e] }; },
    };
  })();
  // =============================================================== BEC: Black-Eyed Child (ep #002 monster; variant 0 = grey hoodie + messy light hair, 1 = old olive coat + black bowl cut)
  function buildBec(variant = 0) {
    const rig = newRig(); const root = $('g'); const lift = $('g', {}, root);
    const sk = rgb(218, 212, 220), skD = rgb(176, 170, 190), blk = rgb(4, 4, 8), v = variant % 2;
    const coat = v ? rgb(88, 94, 72) : rgb(120, 124, 144), coatD = v ? rgb(58, 62, 48) : rgb(84, 88, 108), pants = v ? rgb(34, 34, 44) : rgb(46, 52, 82), shoe = v ? rgb(40, 34, 32) : rgb(86, 64, 52), hair = v ? rgb(14, 12, 18) : rgb(112, 94, 76), hairL = v ? rgb(38, 34, 48) : rgb(150, 128, 104);
    const body = joint(lift, 0, -70); rig.body = body; const B = body.c;
    rig.legs = [-18, 18].map((hx) => { const j = joint(B, hx, -76); limb(j.c, [hx, -76], [hx, -8], 34, 28, pants); ell(j.c, hx + 6, -2, 24, 11, shoe); return j; });
    // coat / hoodie torso (slightly long, hangs past the hips)
    poly(B, [[-46, -204], [46, -204], [58, -60], [-58, -60]], coat); poly(B, [[14, -204], [46, -204], [58, -60], [24, -60]], coatD); ell(B, 0, -60, 58, 10, coatD);
    if (v) { poly(B, [[-46, -204], [-10, -204], [0, -150], [-30, -190]], coatD); poly(B, [[46, -204], [10, -204], [0, -150], [30, -190]], coatD); for (const by of [-150, -118, -86]) ell(B, 0, by, 4, 4, rgb(150, 140, 110)); }
    else { poly(B, [[-40, -112], [40, -112], [34, -76], [-34, -76]], coatD); $('path', { d: 'M-8 -200 L-12 -150 M8 -200 L12 -150', stroke: '#c8ccd8', 'stroke-width': 3, fill: 'none' }, B); }
    rig.arms = [-1, 1].map((sd) => { const sx = sd * 52, a = joint(B, sx, -194); limb(a.c, [sx, -194], [sx, -112], 26, 22, coat); const f = joint(a.c, sx, -112); limb(f.c, [sx, -112], [sx, -34], 22, 18, coat); ell(f.c, sx, -30, 11, 13, sk); a.fore = f; return a; });
    // head
    const hd = joint(B, 0, -208); rig.head = hd; const H = hd.c, hy = -262;
    if (!v) poly(H, [[-44, -210], [44, -210], [58, -234], [-58, -234]], coatD);
    poly(H, [[-14, -204], [14, -204], [12, -226], [-12, -226]], skD);
    ell(H, 0, hy + 2, 48, 54, skD); ell(H, -2, hy, 46, 52, sk); ell(H, -46, hy + 4, 7, 11, skD); ell(H, 46, hy + 4, 7, 11, skD);
    rig.face = joint(H, 0, hy); const F = rig.face.c;
    rig.eyes = [-1, 1].map((sd) => { ell(F, sd * 17, hy + 18 - 14, 20, 13, skD, { opacity: 0.55 }); const j = joint(F, sd * 17, hy + 4); ell(j.c, sd * 17, hy + 4, 14, 20, blk); return j; });  // pure black eyes: no whites, no pupils
    ell(F, 0, hy + 24, 4, 3, skD);
    rig.mouth = ell(F, 0, hy + 36, 8, 2.4, rgb(120, 96, 110)); G.reg(rig.mouth, rgb(120, 96, 110)); rig.smile = $('path', { d: `M-14 ${hy + 32} Q0 ${hy + 46} 14 ${hy + 32}`, stroke: rgb(110, 88, 104), 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', opacity: 0 }, F);
    rig.cheeks = $('g', { opacity: 0 }, F); $('path', { d: `M-26 ${hy + 30} Q-30 ${hy + 36} -26 ${hy + 40} M26 ${hy + 30} Q30 ${hy + 36} 26 ${hy + 40}`, stroke: skD, 'stroke-width': 2.4, fill: 'none' }, rig.cheeks);
    // hair (drawn over the top of the head)
    if (v) { ell(H, 0, hy - 24, 52, 38, hair); poly(H, [[-52, hy - 20], [52, hy - 20], [48, hy - 2], [-48, hy - 10]], hair); poly(H, [[-48, hy - 12], [-10, hy - 6], [-48, hy + 12]], hair); poly(H, [[48, hy - 12], [10, hy - 8], [48, hy + 12]], hair); }
    else { ell(H, 0, hy - 28, 50, 32, hair); for (let i = 0; i < 8; i++) { const th = (200 + i * 20) * Math.PI / 180, px = 48 * Math.cos(th), py = hy - 20 + 44 * Math.sin(th); poly(H, [[px - 8, py], [px + 8, py], [px + 14 * Math.cos(th), py + 30 * Math.sin(th) - 6]], i % 2 ? hairL : hair); } poly(H, [[-30, hy - 22], [-4, hy - 22], [-16, hy - 2]], hair); poly(H, [[6, hy - 22], [30, hy - 22], [22, hy - 6]], hair); }
    rig.mk = {}; const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); }; mk('head', H, 0, hy); mk('eye', H, 0, hy + 4); mk('body', B, 0, -130);
    rig.root = root;
    rig.N = { bodyY: 0, bodyRot: 0, head: 0, headX: 0, look: 0, aL: -3, aR: 3, fL: 0, fR: 0, lL: 0, lR: 0, mouth: 0, smile: 0, shakeX: 0, shakeY: 0, sx: 1, sy: 1, twitch: 0, dis: 0 };
    rig.apply = (P, t) => {
      body.set(P.bodyRot, P.sx, P.sy, P.shakeX, P.bodyY + P.shakeY); rig.legs[0].set(-P.lL); rig.legs[1].set(-P.lR);
      rig.arms[0].set(-P.aL); rig.arms[0].fore.set(-P.fL); rig.arms[1].set(-P.aR); rig.arms[1].fore.set(-P.fR);
      hd.set(P.head, 1, 1, P.headX, 0); rig.face.set(0, 1 - 0.18 * Math.abs(P.look), 1, 20 * P.look, 0);
      const mo = clamp(P.mouth, 0, 1.2); rig.mouth.setAttribute('rx', 8 + mo * 4.5); rig.mouth.setAttribute('ry', 2.4 + mo * 13); rig.mouth.setAttribute('opacity', P.smile > 0.5 ? 0 : 1); rig.mouth.setAttribute('fill', mixc(rgb(120, 96, 110), rgb(8, 5, 12), clamp(mo * 1.6))); rig.root.setAttribute('opacity', f2(1 - clamp(P.dis)));
      rig.smile.setAttribute('opacity', clamp(P.smile)); rig.cheeks.setAttribute('opacity', clamp(P.smile));
    };
    return rig;
  }
  const BEC = {
    'idle-still': (c) => ({ bodyY: 0.5 * Math.sin(c.t * 1.1), head: 0.6 * Math.sin(c.t * 0.7), twitch: 0 }),
    knock: (c) => { const f = c.lt / (c.p.period || 0.9), ph = f - Math.floor(f), hit = ph < 0.18 ? Math.sin(ph / 0.18 * Math.PI) : 0; return { aR: 70 + 20 * hit, fR: 40 + 55 * hit, bodyRot: 2 * hit, head: 2, mouth: 0 }; },
    'head-tilt': (c) => { const e = EASE.inOut(clamp(c.lt / (c.p.dur || 1.4))); return { head: 22 * e * (c.p.dir || 1), headX: 6 * e, bodyRot: 1 * e }; },
    step: (c) => ({ bodyY: 0.4 * Math.sin(c.t * 0.9), lL: 2 * Math.sin(c.lt * 1.2), lR: -2 * Math.sin(c.lt * 1.2), head: 0.5 * Math.sin(c.t * 0.7) }),
    hum: (c) => { const a = c.amp === undefined ? 0.5 + 0.5 * Math.sin(c.t * 5.2) : c.amp; return { mouth: 0.25 + 0.2 * a, head: 4 * Math.sin(c.t * 1.6), bodyRot: 1.2 * Math.sin(c.t * 1.6), bodyY: 0.4 * Math.sin(c.t * 1.1) }; },
    point: (c) => { const e = EASE.inOut(clamp(c.lt / 0.8)); return { aR: 8 + 82 * e, fR: 0 + 6 * e, head: 4 * e }; },
    smile: (c) => { const e = EASE.inOut(clamp(c.lt / (c.p.dur || 1.2))); return { smile: e, head: 6 * e, mouth: 0 }; },
    mimic: (c) => { const a = c.amp || 0; return { mouth: 0.1 + 0.8 * a, head: 3 * Math.sin(c.t * 2) + 4, bodyY: 0.4 * Math.sin(c.t * 1.1) }; },
    enter: (c) => { const e = clamp(c.lt / (c.dur || 1)); return { bodyY: 0.5 * Math.sin(c.t * 0.9), lL: 3 * Math.sin(c.lt * 1.4), lR: -3 * Math.sin(c.lt * 1.4), head: -6 * (1 - e) + 2, smile: 0.4 * e }; },
    shriek: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.12)), tr = Math.sin(c.lt * 44) * e; return { mouth: 1.15 * e, head: -18 * e, bodyRot: -3 * e, aL: -14 * e, aR: 14 * e, fL: 6 * e, fR: -6 * e, shakeX: 2.2 * tr, bodyY: -2 * e, look: 0 }; },
    dragged: (c) => { const e = EASE.smooth(clamp(c.lt / 0.25)), cl = Math.sin(c.lt * 9); return { bodyRot: -16 * e, bodyY: 14 * e, lL: 38 * e, lR: 30 * e, aL: 128 * e + 16 * cl * e, aR: 118 * e - 16 * cl * e, fL: 10 * e + 22 * cl * e, fR: 10 * e - 22 * cl * e, head: -10 * e, mouth: (c.p.mouth === undefined ? 0.45 : c.p.mouth) * e, shakeX: 1.4 * Math.sin(c.lt * 31) * e }; },
    'dissolve-smoke': (c) => { const u = EASE.inOut(clamp(c.u)); return { dis: u, sy: 1 + 0.45 * u, sx: 1 - 0.3 * u, bodyY: -12 * u, shakeX: 3.2 * u * Math.sin(c.lt * 37), head: 8 * u * Math.sin(c.lt * 13), mouth: 0.3 * u }; },
    'turn-to-camera': (c) => { const e = EASE.inOut(clamp(c.lt / (c.p.dur || 1.0))); return { look: 1 - e, head: -10 * (1 - e) + 8 * e, headX: 8 * (1 - e) }; },
  };
  BEC['no-blink-stare'] = BEC['idle-still'];
  BEC['hypno-chant'] = (c) => { const a = c.amp === undefined ? 0.5 + 0.5 * Math.sin(c.t * 9) : c.amp; return { mouth: 0.12 + 0.12 * a, head: 8 + 1.5 * Math.sin(c.t * 40), headX: 1.4 * Math.sin(c.t * 44), bodyY: 0.5 * Math.sin(c.t * 1.1), aL: -4, aR: 4 }; };
  BEC['claw-planks'] = (c) => { const e = EASE.smooth(clamp(c.lt / 0.3)), d = Math.sin(c.lt * 7) * e, slide = clamp(c.lt / (c.dur || 2)); return { bodyRot: -20 * e - 8 * slide, bodyY: 18 * e + 24 * slide, aR: 150 * e - 10 * d, fR: 14 * e + 20 * d, aL: 120 * e, fL: 10 * e, head: -12 * e, mouth: 0.5, shakeX: 1.6 * Math.sin(c.lt * 33) * e, lL: 40 * slide }; };
  BEC.idle = BEC['idle-still'];

  // =============================================================== THE KID v2 (no hood: messy dark hair, big eyes, baggy striped pyjamas, red scarf + shoes, big flashlight)
  function buildXmasKid() {
    const rig = newRig(); const root = $('g'); const lift = $('g', {}, root);
    const skin = rgb(246, 214, 192), skinD = rgb(216, 174, 152), coat = rgb(182, 36, 44), coatD = rgb(132, 22, 28), fur = rgb(240, 232, 220), boot = rgb(52, 38, 34), ink = rgb(32, 24, 36), scarfC = rgb(218, 178, 92), hairC = rgb(88, 58, 42), hairL = rgb(120, 82, 58);
    const body = joint(lift, 0, -62); rig.body = body; const B = body.c;
    // Winter boots & legs
    rig.legs = [-18, 18].map((hx) => { const j = joint(B, hx, -66); limb(j.c, [hx, -66], [hx, -10], 26, 22, rgb(56, 54, 68)); ell(j.c, hx + 6, -4, 20, 11, boot); ell(j.c, hx, -12, 16, 6, fur); return j; });
    rig.scarf = G.reg($('path', { fill: scarfC }, B), scarfC);
    const arm = (sx, parent) => { const j = joint(parent, sx, -162); limb(j.c, [sx, -162], [sx, -88], 26, 22, coat); ell(j.c, sx, -86, 13, 8, fur); ell(j.c, sx, -78, 11, 11, skin); return j; };
    rig.aL = arm(-42, B);
    // Warm red winter cloak/coat with cream fur hem
    poly(B, [[-44, -186], [44, -186], [62, -56], [-62, -56]], coat);
    poly(B, [[16, -186], [44, -186], [62, -56], [24, -56]], coatD);
    ell(B, 0, -56, 63, 10, fur);
    for (const by of [-152, -122, -92]) ell(B, 0, by, 4, 4, scarfC);
    poly(B, [[-38, -200], [38, -200], [42, -174], [-42, -174]], scarfC);
    // Right arm holding warm brass Christmas candle lantern
    const aR = arm(42, B); rig.aR = aR;
    rig.beam = $('polygon', { points: '42,-28 110,120 -26,120', fill: '#ffe89a', opacity: 0 }, aR.c);
    $('rect', { x: 38, y: -76, width: 8, height: 18, rx: 3, fill: '#b88a32' }, aR.c);
    $('polygon', { points: '26,-58 58,-58 52,-18 32,-18', fill: '#ffe696', stroke: '#8c621c', 'stroke-width': 3 }, aR.c);
    $('polygon', { points: '24,-58 60,-58 42,-70', fill: '#6e4c18' }, aR.c);
    ell(aR.c, 42, -38, 9, 12, '#fff8d6');
    // Balanced, cute head with chestnut hair & red hooded beret
    const hd = joint(B, 0, -192); rig.head = hd; const H = hd.c; const hy = -244;
    rig.hairBack = ell(H, 0, hy + 2, 46, 44, hairC);
    poly(H, [[-14, -196], [14, -196], [12, -214], [-12, -214]], skinD);
    ell(H, -40, hy + 4, 7, 10, skinD); ell(H, 40, hy + 4, 7, 10, skinD);
    ell(H, 0, hy + 2, 41, 43, skinD); ell(H, -1, hy + 1, 39, 41, skin);
    rig.locks = [];
    // Soft hair fringe + warm red hood/beret
    ell(H, 0, hy - 22, 42, 24, hairC);
    for (const [fx, fw, fl_] of [[-22, 10, 12], [-4, 12, 14], [16, 10, 11]]) poly(H, [[fx - fw, hy - 22], [fx + fw, hy - 22], [fx + 1, hy - 22 + fl_]], hairC);
    $('path', { d: `M-44,${hy - 12} Q-36,${hy - 58} 0,${hy - 62} Q36,${hy - 58} 44,${hy - 12} Q20,${hy - 26} 0,${hy - 26} Q-20,${hy - 26} -44,${hy - 12} Z`, fill: coat, stroke: coatD, 'stroke-width': 2 }, H);
    ell(H, 0, hy - 62, 10, 10, fur); // pom-pom
    // Natural expressive eyes
    rig.eyes = [-1, 1].map((s) => { const j = joint(H, s * 15, hy + 3); ell(j.c, s * 15, hy + 3, 9, 11, '#ffffff'); const iris = ell(j.c, s * 15, hy + 4, 6, 7.5, rgb(86, 56, 42)); const pu = ell(j.c, s * 15, hy + 4, 3.6, 4.6, ink); ell(j.c, s * 15 - 2, hy, 2.4, 2.4, '#ffffff'); $('path', { d: `M${s * 15 - 10} ${hy - 4} Q${s * 15} ${hy - 14} ${s * 15 + 10} ${hy - 4}`, stroke: ink, 'stroke-width': 2.5, fill: 'none', 'stroke-linecap': 'round' }, j.c); return { j, s, pu, iris }; });
    rig.brows = [-1, 1].map((s) => { const j = joint(H, s * 15, hy - 14); poly(j.c, [[s * 24, hy - 14], [s * 7, hy - 12], [s * 7, hy - 16], [s * 24, hy - 18]], hairC); return { j, s }; });
    ell(H, 0, hy + 13, 3.5, 2.2, skinD);
    rig.mouth = ell(H, 0, hy + 25, 6, 2.5, rgb(148, 72, 74)); rig.tongue = ell(H, 0, hy + 27, 4, 2, rgb(220, 110, 120), { opacity: 0 });
    for (const s of [-1, 1]) ell(H, s * 26, hy + 16, 8, 4.5, rgb(236, 140, 146), { opacity: 0.48 });
    rig.mk = {}; const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('head', H, 0, hy); mk('eye', H, 0, hy + 3); mk('body', B, 0, -120); mk('lens', aR.c, 42, -38);
    rig.root = root;
    rig.N = { bodyRot: 0, bodyY: 0, head: 0, lookX: 0, lookY: 0, aL: -14, aR: 45, lL: -6, lR: 6, scarf: [150, 95], beam: 0, beamOn: 0, wide: 0.2, mouth: 0.15, sleep: 0, brow: 0.5, shakeX: 0, shakeY: 0, sx: 1, sy: 1, hair: 0.1, smile: 0.3 };
    rig.apply = (P, t) => {
      body.set(P.bodyRot, P.sx, P.sy, P.shakeX, P.bodyY + P.shakeY);
      rig.legs[0].set(-P.lL); rig.legs[1].set(-P.lR); rig.aL.set(-P.aL); aR.set(-P.aR);
      hd.set(P.head);
      const bl = P.sleep > 0.5 ? 0.08 : Math.max(0.1, 1 - blink(t, 3.6));
      rig.eyes.forEach((E) => { E.j.set(0, 1 + P.wide * 0.12, Math.max(0.08, bl * (1 + P.wide * 0.12) * (1 - P.sleep))); E.pu.setAttribute('cx', E.s * 15 + P.lookX * 3); E.iris.setAttribute('cx', E.s * 15 + P.lookX * 3); E.pu.setAttribute('cy', hy + 4 + P.lookY * 3); E.iris.setAttribute('cy', hy + 4 + P.lookY * 3); });
      rig.brows.forEach((E) => E.j.set(E.s * (P.brow - 0.5) * -16, 1, 1, 0, -P.wide * 5));
      const mo = clamp(P.mouth, 0, 1.0); rig.mouth.setAttribute('rx', 5 + mo * 3 + P.smile * 3); rig.mouth.setAttribute('ry', 2.2 + mo * 6); rig.tongue.setAttribute('opacity', mo > 0.65 ? 0.8 : 0);
      rig.beam.setAttribute('opacity', 0.25 * P.beam);
      const ta = P.scarf[0] + 10 * Math.sin(t * 2.5), tl = P.scarf[1], pl = [], pr = [];
      for (let i = 0; i <= 10; i++) { const u = i / 10, d = [Math.sin(ta * rad), Math.cos(ta * rad)], wv = 12 * Math.sin(u * 6.9 + t * 4) * u, px = 22 + d[0] * tl * u - d[1] * wv, py = -182 + d[1] * tl * u + d[0] * wv, wd = 18 - 6 * u;
        pl.push([px - d[1] * wd / 2, py + d[0] * wd / 2]); pr.push([px + d[1] * wd / 2, py - d[0] * wd / 2]); }
      rig.scarf.setAttribute('d', 'M' + pl.concat(pr.reverse()).map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L') + 'Z');
    };
    return rig;
  }
  // =============================================================== PEOPLE: kid (variants) + villager (variants), one parametric builder
  // Frontal cutout, origin = feet, +x = facing. Pose params (shared): bodyRot bodyY head lookX lookY aL aR lL lR scarf[a,len] beam wide mouth sleep brow shakeX/Y sx sy hair smile.
  // kid variants: 'village' (0, default: yukata + straw sandals + paper lantern), 'curly' (1), 'buzz' (2), 'braids' (3), 'bob' (4: glasses). villager variants: 'elder' (0), 'woman' (1), 'torch' (2), 'child' (3), 'farmer' (4).
  const KID_VARS = ['village', 'curly', 'buzz', 'braids', 'bob'], VIL_VARS = ['elder', 'woman', 'torch', 'child', 'farmer'];
  const PCFG = {
    village: { k: 1, hs: 1, skin: [244, 214, 190], hair: '#17141e', hairL: '#3a3450', style: 'bun', outfit: 'yukata', top: '#26397a', topL: '#4a62b0', sleeveW: 40, obi: '#c9503a', cover: -38, shoe: 'waraji', item: 'lantern', lant: '#e8503a', trail: [30, -104], trailCol: '#c9503a', eyeK: 1, iris: [70, 44, 36], blush: 1 },
    curly: { k: 1, hs: 1, skin: [150, 100, 72], hair: '#120b0a', hairL: '#3a2a24', style: 'curly', outfit: 'hoodie', top: '#d8a028', topL: '#f0c860', sleeveW: 8, cover: -8, bot: '#34466a', shoe: 'sneaker', shoeC: '#e8e8f0', item: 'flash', trail: [34, -190], trailCol: '#d8a028', eyeK: 1, iris: [50, 30, 22], blush: 0.6 },
    buzz: { k: 1.02, hs: 1.02, skin: [212, 164, 118], hair: '#2a1e18', hairL: '#4a382c', style: 'buzz', outfit: 'overalls', top: '#d04a3a', topL: '#e87a68', bot: '#3c5a8a', sleeveW: 6, cover: -8, shoe: 'boot', shoeC: '#5a3a24', item: 'flash', trail: [34, -190], trailCol: '#e8d8a0', eyeK: 1, iris: [60, 90, 50], blush: 0.8 },
    braids: { k: 0.98, hs: 1, skin: [250, 224, 206], hair: '#a64a28', hairL: '#d8803c', style: 'braids', outfit: 'dress', top: '#2a8a86', topL: '#58c0b8', sleeveW: 8, cover: -46, shoe: 'shoe', shoeC: '#6a2a2a', item: 'lantern', lant: '#e8c050', trail: [34, -190], trailCol: '#f0e0b0', eyeK: 1, iris: [60, 120, 90], freckles: 1, blush: 1 },
    bob: { k: 1, hs: 1, skin: [226, 190, 150], hair: '#0e0e16', hairL: '#2a2a40', style: 'bob', outfit: 'sweater', top: '#6a4a9a', topL: '#9a7ad0', sleeveW: 8, cover: -44, bot: '#3a3040', shoe: 'boot', shoeC: '#222230', item: 'flash', glasses: 1, trail: [34, -190], trailCol: '#c8c0e0', eyeK: 1, iris: [60, 50, 40], blush: 0.8 },
    elder: { k: 1.02, hs: 0.8, skin: [226, 190, 160], hair: '#e8e8ee', hairL: '#ffffff', style: 'elder', outfit: 'kimono', top: '#5a5448', topL: '#8a8270', sleeveW: 34, obi: '#6a3a2a', cover: -30, shoe: 'waraji', item: 'cane', beard: 1, wrinkles: 1, stoop: 13, eyeK: 0.6, iris: [60, 44, 36], noTrail: 1, blush: 0.3 },
    woman: { k: 1.06, hs: 0.8, skin: [244, 214, 190], hair: '#17141e', hairL: '#3a3450', style: 'bun2', outfit: 'kimono', top: '#8a3a52', topL: '#b86a80', sleeveW: 34, obi: '#e0c070', cover: -30, shoe: 'waraji', item: 'bucket', apron: 1, eyeK: 0.62, iris: [70, 44, 36], noTrail: 1, blush: 1 },
    torch: { k: 1.16, hs: 0.8, skin: [212, 168, 128], hair: '#1a1410', hairL: '#3a2a20', style: 'short', outfit: 'happi', top: '#2a3a52', topL: '#4a5e80', sleeveW: 12, cover: -8, bot: '#40382e', shoe: 'waraji', item: 'torch', headband: 1, stubble: 1, eyeK: 0.62, iris: [50, 34, 26], noTrail: 1, blush: 0.4 },
    child: { k: 0.74, hs: 0.98, skin: [240, 204, 172], hair: '#1c1620', hairL: '#3a3048', style: 'bowl', outfit: 'shorts', top: '#c8c0a0', topL: '#e8e0c0', sleeveW: 6, cover: -34, bot: '#4a5a6a', shoe: 'waraji', item: 'none', eyeK: 0.9, iris: [60, 40, 30], noTrail: 1, blush: 1.3, runny: 1 },
    farmer: { k: 1.12, hs: 0.8, skin: [196, 146, 104], hair: '#2a2018', hairL: '#4a3a2a', style: 'short', outfit: 'mino', top: '#6a5a3a', topL: '#a89258', sleeveW: 10, cover: -8, bot: '#3a4a3a', shoe: 'waraji', item: 'hoe', kasa: 1, stubble: 1, eyeK: 0.6, iris: [50, 34, 26], noTrail: 1, blush: 0.4 },
  };
  function buildPerson(cfg) {
    const rig = newRig(); const root = $('g'); const lift = $('g', { transform: `scale(${cfg.k})` }, root);
    const skin = rgb(...cfg.skin), skinD = rgb(Math.max(0, cfg.skin[0] - 32), Math.max(0, cfg.skin[1] - 42), Math.max(0, cfg.skin[2] - 36)), ink = rgb(30, 24, 40), hairC = cfg.hair, hairL = cfg.hairL;
    const top = cfg.top, topL = cfg.topL, topD = G.mixc(top, '#000000', 0.35), bot = cfg.bot || top, botD = G.mixc(bot, '#000000', 0.3);
    const body = joint(lift, 0, -62); rig.body = body; const B = body.c;
    const stoop = cfg.stoop || 0;
    // legs
    rig.legs = [-24, 24].map((hx) => { const j = joint(B, hx, -66); const bare = cfg.outfit === 'yukata' || cfg.outfit === 'kimono' || cfg.outfit === 'dress' || cfg.outfit === 'shorts' || cfg.outfit === 'sweater';
      limb(j.c, [hx, -66], [hx, -8], 40, 34, bare ? skin : botD);
      if (cfg.outfit === 'yukata' || cfg.outfit === 'kimono') { limb(j.c, [hx, -66], [hx, cfg.cover], 52, 48, topD); poly(j.c, [[hx - 24, cfg.cover - 8], [hx + 24, cfg.cover - 8], [hx + 24, cfg.cover], [hx - 24, cfg.cover]], topL, { opacity: 0.6 }); }
      else if (cfg.outfit === 'dress' || cfg.outfit === 'sweater') { poly(j.c, [[hx - 26, -66], [hx + 26, -66], [hx + 30, cfg.cover], [hx - 30, cfg.cover]], cfg.outfit === 'dress' ? topD : botD); poly(j.c, [[hx - 30, cfg.cover - 8], [hx + 30, cfg.cover - 8], [hx + 30, cfg.cover], [hx - 30, cfg.cover]], cfg.outfit === 'dress' ? topL : '#8a7aa8'); }
      else if (cfg.outfit === 'shorts') { limb(j.c, [hx, -66], [hx, cfg.cover], 48, 46, botD); }
      else if (cfg.outfit === 'overalls' || cfg.outfit === 'hoodie' || cfg.outfit === 'happi' || cfg.outfit === 'mino') { poly(j.c, [[hx - 22, -30], [hx + 14, -30], [hx + 14, -18], [hx - 22, -18]], G.mixc(bot, '#ffffff', 0.18), { opacity: 0.8 }); }
      if (cfg.shoe === 'waraji') { ell(j.c, hx + 8, -4, 30, 11, '#d8c088'); ell(j.c, hx + 12, -14, 20, 12, rgb(240, 236, 226)); poly(j.c, [[hx + 4, -22], [hx + 12, -22], [hx + 8, -6]], '#a02820'); ell(j.c, hx + 8, 3, 30, 5, '#a08650'); }
      else if (cfg.shoe === 'sneaker') { ell(j.c, hx + 10, -4, 32, 14, cfg.shoeC); ell(j.c, hx + 12, 5, 32, 5, '#c82838'); ell(j.c, hx + 18, -8, 12, 6, '#b8b8c8'); }
      else if (cfg.shoe === 'boot') { poly(j.c, [[hx - 18, -40], [hx + 18, -40], [hx + 20, -8], [hx + 40, -2], [hx + 40, 8], [hx - 20, 8]], cfg.shoeC); ell(j.c, hx + 8, 6, 34, 5, G.mixc(cfg.shoeC, '#000000', 0.4)); }
      else { ell(j.c, hx + 10, -4, 30, 13, cfg.shoeC); ell(j.c, hx + 10, -14, 14, 6, '#f0e8e0'); }
      return j; });
    rig.scarf = cfg.noTrail ? null : G.reg($('path', { fill: cfg.trailCol }, B), cfg.trailCol);
    const sleeveCol = cfg.outfit === 'overalls' ? top : top;
    const arm = (sx, parent, side) => { const j = joint(parent, sx, -168); const sw = cfg.sleeveW;
      limb(j.c, [sx, -168], [sx, -84], 40, 30, skin);
      if (cfg.outfit === 'yukata' || cfg.outfit === 'kimono') { poly(j.c, [[sx - 28, -174], [sx + 28, -174], [sx + 28 + sw * 0.6, -104], [sx - 28 - sw * 0.6, -104]], top); poly(j.c, [[sx - 28 - sw * 0.6, -112], [sx + 28 + sw * 0.6, -112], [sx + 28 + sw * 0.6, -104], [sx - 28 - sw * 0.6, -104]], topL, { opacity: 0.6 }); }
      else if (cfg.outfit === 'overalls' || cfg.outfit === 'shorts') { limb(j.c, [sx, -170], [sx, -128], 46, 42, top); }
      else if (cfg.outfit === 'mino') { limb(j.c, [sx, -170], [sx, -110], 46, 42, top); for (let q = 0; q < 5; q++) poly(j.c, [[sx - 24, -170 + q * 14], [sx + 24, -170 + q * 14], [sx + 8, -146 + q * 14]], topL, { opacity: 0.5 }); }
      else { limb(j.c, [sx, -170], [sx, -100], 48, 40, top); poly(j.c, [[sx - 22, -108], [sx + 22, -108], [sx + 22, -98], [sx - 22, -98]], topL, { opacity: 0.7 }); }
      ell(j.c, sx, -82, 20, 19, skin); ell(j.c, sx + 6, -78, 8, 8, skinD, { opacity: 0.3 }); return j; };
    rig.aL = arm(-56, B, -1);
    rig.finger = poly(rig.aL.c, [[-60, -78], [-52, -78], [-56, -48]], skin, { opacity: 0 });
    // torso by outfit
    const T = [[-64, -196], [64, -196], [80, -58], [-80, -58]];
    poly(B, T, top); poly(B, [[24, -196], [64, -196], [80, -58], [34, -58]], topD, { opacity: 0.55 });
    if (cfg.outfit === 'yukata' || cfg.outfit === 'kimono') {
      poly(B, [[-30, -196], [30, -196], [0, -120]], skin); poly(B, [[-34, -196], [-24, -196], [6, -118], [-2, -118]], '#f0ece0'); poly(B, [[34, -196], [24, -196], [-6, -118], [2, -118]], topL);
      if (cfg.outfit === 'yukata') { for (let r = 0; r < 4; r++) for (let c = -3; c <= 3; c++) { const x = c * 22 + (r % 2) * 11, y = -170 + r * 22; if (Math.abs(x) < 66 - r * 0) $('path', { d: `M${x - 9} ${y}Q${x} ${y - 11} ${x + 9} ${y}M${x - 5} ${y}Q${x} ${y - 6} ${x + 5} ${y}`, stroke: '#cfe0ff', 'stroke-width': 2.4, fill: 'none', opacity: 0.55 }, B); } }
      else { poly(B, [[-80, -80], [80, -80], [76, -60], [-76, -60]], topD, { opacity: 0.5 }); }
      if (cfg.apron) poly(B, [[-52, -150], [52, -150], [62, -58], [-62, -58]], '#e8e2d0', { opacity: 0.92 });
      poly(B, [[-78, -126], [78, -126], [82, -84], [-82, -84]], cfg.obi); poly(B, [[-78, -126], [78, -126], [78, -118], [-78, -118]], G.mixc(cfg.obi, '#ffffff', 0.3), { opacity: 0.7 }); poly(B, [[-18, -126], [18, -126], [18, -84], [-18, -84]], G.mixc(cfg.obi, '#000000', 0.25), { opacity: 0.5 });
    } else if (cfg.outfit === 'hoodie') {
      poly(B, [[-60, -200], [60, -200], [70, -170], [-70, -170]], topL, { opacity: 0.6 }); ell(B, 0, -192, 52, 18, topD); poly(B, [[-30, -176], [30, -176], [24, -112], [-24, -112]], topD, { opacity: 0.4 }); poly(B, [[-34, -110], [34, -110], [38, -84], [-38, -84]], topD, { opacity: 0.55 }); for (const x of [-10, 10]) poly(B, [[x - 2, -190], [x + 2, -190], [x + 3, -142], [x - 3, -142]], '#f4efe0');
    } else if (cfg.outfit === 'overalls') {
      poly(B, [[-52, -150], [52, -150], [78, -58], [-78, -58]], bot); poly(B, [[-52, -196], [-38, -196], [-38, -148], [-52, -150]], bot); poly(B, [[38, -196], [52, -196], [52, -150], [38, -148]], bot); for (const x of [-45, 45]) ell(B, x, -150, 6, 6, '#e8c860'); poly(B, [[-26, -130], [26, -130], [26, -100], [-26, -100]], G.mixc(bot, '#000000', 0.2));
    } else if (cfg.outfit === 'dress') {
      poly(B, [[-64, -196], [64, -196], [60, -128], [-60, -128]], '#f0e8dc'); poly(B, [[-60, -150], [60, -150], [86, -58], [-86, -58]], top); poly(B, [[-60, -150], [60, -150], [60, -140], [-60, -140]], topL, { opacity: 0.7 }); for (let c = -2; c <= 2; c++) ell(B, c * 28, -100, 6, 6, topL, { opacity: 0.7 }); poly(B, [[-60, -196], [-30, -196], [-34, -150], [-60, -150]], top); poly(B, [[30, -196], [60, -196], [60, -150], [34, -150]], top);
    } else if (cfg.outfit === 'sweater') {
      for (let q = 0; q < 5; q++) poly(B, [[-66 - q, -184 + q * 26], [66 + q, -184 + q * 26], [67 + q, -178 + q * 26], [-67 - q, -178 + q * 26]], topL, { opacity: 0.45 }); poly(B, [[-60, -200], [60, -200], [56, -176], [-56, -176]], topL, { opacity: 0.75 });
    } else if (cfg.outfit === 'happi') {
      poly(B, [[-66, -196], [66, -196], [84, -58], [-84, -58]], top); poly(B, [[-30, -196], [30, -196], [0, -110]], skin); poly(B, [[-34, -196], [-22, -196], [4, -108], [-6, -108]], '#e8e0d0'); poly(B, [[34, -196], [22, -196], [-4, -108], [6, -108]], '#e8e0d0'); poly(B, [[-80, -112], [80, -112], [84, -82], [-84, -82]], '#e8e0d0'); poly(B, [[-80, -102], [80, -102], [80, -92], [-80, -92]], '#c83030');
    } else if (cfg.outfit === 'mino') {
      poly(B, [[-66, -196], [66, -196], [84, -58], [-84, -58]], '#5a4a30'); for (let r = 0; r < 7; r++) for (let c = -4; c <= 4; c++) { const x = c * 18 + (r % 2) * 9, y = -190 + r * 20; poly(B, [[x - 9, y], [x + 9, y], [x + 2, y + 34]], r % 2 ? '#a89258' : '#7a6a3c', { opacity: 0.85 }); } poly(B, [[-26, -196], [26, -196], [0, -150]], skin);
    } else if (cfg.outfit === 'shorts') {
      poly(B, [[-60, -150], [60, -150], [80, -58], [-80, -58]], bot); poly(B, [[-18, -196], [18, -196], [0, -170]], skin);
    }
    ell(B, 0, -58, 80, 12, botD, { opacity: cfg.outfit === 'yukata' || cfg.outfit === 'kimono' ? 0 : 0.8 });
    // right arm + held item
    const aR = arm(56, B, 1); rig.aR = aR;
    rig.itemJ = joint(aR.c, 56, -84); const IJ = rig.itemJ.c; const it = cfg.item; rig.mode = 'none';
    if (it === 'flash') { rig.beam = $('polygon', { points: '56,44 128,780 -16,780', fill: '#fff0aa', opacity: 0 }, aR.c); const fl = rgb(62, 70, 104), flL = rgb(112, 120, 156);
      limb(aR.c, [56, -128], [56, -4], 42, 44, fl); limb(aR.c, [56, -66], [56, -50], 46, 46, flL); limb(aR.c, [56, -8], [56, 38], 60, 68, fl); limb(aR.c, [56, 34], [56, 44], 58, 58, rgb(255, 238, 170)); ell(aR.c, 56, -84, 19, 19, skin); }
    else { rig.beam = null; ell(aR.c, 56, -84, 19, 19, skin); }
    if (it === 'lantern') { rig.mode = 'hang'; poly(IJ, [[53, -86], [59, -86], [59, -30], [53, -30]], '#6a4a2a'); $('path', { d: 'M56 -30Q76 -30 74 -6', stroke: '#6a4a2a', 'stroke-width': 4, fill: 'none' }, IJ);
      rig.glow = $('circle', { cx: 56, cy: 6, r: 170, fill: 'url(#gGold)', opacity: 0.6 }, IJ); const lc = cfg.lant;
      ell(IJ, 56, 8, 36, 46, G.mixc(lc, '#000000', 0.25)); ell(IJ, 56, 8, 31, 41, lc); ell(IJ, 52, 4, 20, 30, G.mixc(lc, '#ffffff', 0.55), { opacity: 0.75 });
      for (const rr of [14, 26, 36]) $('path', { d: `M${56 - rr} 8Q56 ${-34} ${56 + rr} 8`, stroke: G.mixc(lc, '#000000', 0.45), 'stroke-width': 2, fill: 'none', opacity: 0.6, transform: 'scale(1 1)' }, IJ);
      poly(IJ, [[28, -36], [84, -36], [76, -26], [36, -26]], '#2a1a14'); poly(IJ, [[32, 52], [80, 52], [72, 62], [40, 62]], '#2a1a14'); poly(IJ, [[53, 62], [59, 62], [56, 84]], lc); rig.mk_lens = [56, 8]; }
    else if (it === 'cane') { rig.mode = 'up'; poly(IJ, [[51, 4], [61, 4], [58, -110], [54, -110]], '#6a4a2a'); $('path', { d: 'M56 -108Q56 -128 74 -122Q80 -118 74 -108', stroke: '#6a4a2a', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, IJ); }
    else if (it === 'bucket') { rig.mode = 'hang'; $('path', { d: 'M18 -10Q56 -76 94 -10', stroke: '#4a3220', 'stroke-width': 4, fill: 'none' }, IJ); poly(IJ, [[20, -4], [92, -4], [82, 62], [30, 62]], '#9a6a3a'); poly(IJ, [[20, -4], [44, -4], [38, 62], [30, 62]], '#7a5028', { opacity: 0.7 }); for (const y of [8, 46]) poly(IJ, [[21 + (y - 8) * 0.1, y], [91 - (y - 8) * 0.1, y], [90 - (y - 8) * 0.1, y + 7], [22 + (y - 8) * 0.1, y + 7]], '#3a2a1c'); ell(IJ, 56, -4, 36, 8, '#bfe0f0'); rig.mk_lens = [56, 30]; }
    else if (it === 'torch') { rig.mode = 'up'; poly(IJ, [[50, -80], [62, -80], [60, -250], [52, -250]], '#5a3a20'); poly(IJ, [[46, -250], [66, -250], [70, -290], [42, -290]], '#2a1e16'); rig.glow = $('circle', { cx: 56, cy: -300, r: 220, fill: 'url(#gGold)', opacity: 0.75 }, IJ); rig.fl1 = $('polygon', { fill: '#ff7a1e' }, IJ); rig.fl2 = $('polygon', { fill: '#ffe08a' }, IJ); rig.mk_lens = [56, -300]; }
    else if (it === 'hoe') { rig.mode = 'fixed'; IJ.parentNode.setAttribute('data-hoe', 1); poly(IJ, [[50, -90], [60, -90], [34, -380], [24, -380]], '#6a4a2a'); poly(IJ, [[10, -386], [60, -380], [66, -352], [38, -350], [38, -366], [14, -366]], '#8a8a96'); }
    // head
    const hd = joint(B, 0, -200); rig.head = hd; const H = hd.c; const hy = -264;
    const hc = (c) => G.mixc(c, '#000000', 0);
    const st = cfg.style;
    rig.locks = [];
    const lockAt = (j, k) => { j.k = k; rig.locks.push(j); return j; };
    // back hair
    if (st === 'bun' || st === 'bun2' || st === 'elder') ell(H, 0, hy - 26, 70, 60, hairC);
    if (st === 'curly') { ell(H, 0, hy - 24, 72, 56, hairC); }
    if (st === 'braids') ell(H, 0, hy - 26, 70, 60, hairC);
    if (st === 'bob') { poly(H, [[-72, hy - 40], [72, hy - 40], [80, hy + 50], [58, hy + 62], [-58, hy + 62], [-80, hy + 50]], hairC); }
    if (st === 'bowl' || st === 'short') ell(H, 0, hy - 24, 68, 52, hairC);
    if (st === 'buzz') ell(H, 0, hy - 20, 66, 50, hairC);
    poly(H, [[-22, -204], [22, -204], [20, -226], [-20, -226]], skinD);
    ell(H, -62, hy + 6, 11, 15, skinD); ell(H, 62, hy + 6, 11, 15, skinD); ell(H, 0, hy + 4, 64, 66, skinD); ell(H, -2, hy + 2, 62, 63, skin);
    if (cfg.freckles) for (const [x, y] of [[-36, 24], [-26, 30], [-42, 32], [36, 24], [26, 30], [42, 32]]) ell(H, x, hy + y, 2.8, 2.8, rgb(190, 110, 70), { opacity: 0.7 });
    // front hair
    if (st === 'bun') { const tk = lockAt(joint(H, 0, hy - 70), 0); ell(tk.c, 0, hy - 92, 28, 26, hairC); ell(tk.c, -6, hy - 98, 16, 10, hairL, { opacity: 0.6 }); poly(tk.c, [[-30, hy - 76], [30, hy - 76], [30, hy - 68], [-30, hy - 68]], '#c83030'); poly(tk.c, [[-6, hy - 114], [8, hy - 114], [14, hy - 140], [-2, hy - 128]], hairC);
      for (const s of [-1, 1]) { const j = lockAt(joint(H, s * 56, hy - 6), 1 + s); poly(j.c, [[s * 50, hy - 10], [s * 66, hy - 10], [s * 62, hy + 62], [s * 54, hy + 54]], hairC); }
      ell(H, 0, hy - 30, 60, 34, hairC); ell(H, -10, hy - 42, 40, 16, hairL, { opacity: 0.6 }); for (const [fx, fw, fh] of [[-40, 14, 22], [-14, 12, 28], [10, 12, 20], [34, 14, 26]]) poly(H, [[fx - fw, hy - 44], [fx + fw, hy - 44], [fx + 2, hy - 44 + fh]], hairC); }
    if (st === 'bun2') { const tk = lockAt(joint(H, 0, hy - 70), 0); ell(tk.c, 0, hy - 90, 36, 24, hairC); ell(tk.c, 0, hy - 90, 12, 10, hairL, { opacity: 0.5 }); poly(tk.c, [[22, hy - 100], [60, hy - 124], [64, hy - 118], [28, hy - 92]], '#e0c070'); ell(tk.c, 62, hy - 124, 7, 7, '#d8402a');
      ell(H, 0, hy - 30, 62, 36, hairC); poly(H, [[-62, hy - 30], [-4, hy - 62], [-4, hy - 20]], hairC); poly(H, [[62, hy - 30], [4, hy - 62], [4, hy - 20]], hairC); ell(H, -12, hy - 46, 40, 14, hairL, { opacity: 0.6 }); for (const s of [-1, 1]) poly(H, [[s * 56, hy - 20], [s * 66, hy - 10], [s * 60, hy + 40], [s * 52, hy + 20]], hairC); }
    if (st === 'elder') { const tk = lockAt(joint(H, 0, hy - 70), 0); ell(tk.c, 6, hy - 88, 18, 12, '#f0f0f4'); ell(H, 0, hy - 40, 56, 22, '#e8e8ee', { opacity: 0.9 }); for (const s of [-1, 1]) poly(H, [[s * 50, hy - 36], [s * 68, hy - 20], [s * 62, hy + 10], [s * 54, hy - 10]], '#e8e8ee'); }
    if (st === 'curly') { for (let i = 0; i < 11; i++) { const th = (192 + i * 15.5) * rad, px = 64 * Math.cos(th), py = hy - 14 + 54 * Math.sin(th), r0 = 24 + 9 * ((i * 7) % 3); const j = lockAt(joint(H, px * 0.7, py * 0.9 + 0), i); ell(j.c, px * 1.05, py * 1.05 - 6, r0, r0, i % 3 ? hairC : hairL); ell(j.c, px * 1.05 - 5, py * 1.05 - 12, r0 * 0.5, r0 * 0.4, hairL, { opacity: 0.35 }); }
      ell(H, 0, hy - 40, 52, 24, hairC); for (const [x, y] of [[-34, -36], [-6, -30], [24, -34], [44, -28]]) ell(H, x, hy + y, 15, 14, hairC); }
    if (st === 'buzz') { ell(H, 0, hy - 36, 58, 22, hairC); poly(H, [[-56, hy - 30], [56, hy - 30], [50, hy - 18], [-50, hy - 18]], hairC, { opacity: 0.8 }); ell(H, -8, hy - 48, 34, 8, hairL, { opacity: 0.4 }); }
    if (st === 'braids') { for (const s of [-1, 1]) { const j = lockAt(joint(H, s * 56, hy + 16), s > 0 ? 3 : 1); for (let q = 0; q < 5; q++) ell(j.c, s * (60 + q * 1.5), hy + 30 + q * 24, 15 - q, 17, q % 2 ? hairC : hairL); poly(j.c, [[s * 50, hy + 10], [s * 70, hy + 10], [s * 62, hy + 32]], hairC); ell(j.c, s * 64, hy + 148, 9, 8, '#e8d8a0'); ell(j.c, s * 58, hy + 18, 10, 8, '#d84a4a'); }
      ell(H, 0, hy - 30, 60, 34, hairC); ell(H, -10, hy - 44, 36, 14, hairL, { opacity: 0.55 }); for (const [fx, fw, fh] of [[-40, 14, 24], [-16, 12, 30], [10, 12, 24], [34, 14, 22]]) poly(H, [[fx - fw, hy - 44], [fx + fw, hy - 44], [fx + 4, hy - 44 + fh]], hairC); }
    if (st === 'bob') { ell(H, 0, hy - 34, 66, 32, hairC); poly(H, [[-66, hy - 34], [66, hy - 34], [62, hy - 6], [-62, hy - 6]], hairC); ell(H, -12, hy - 46, 40, 12, hairL, { opacity: 0.55 }); for (const s of [-1, 1]) { const j = lockAt(joint(H, s * 60, hy - 4), 1 + s); poly(j.c, [[s * 54, hy - 10], [s * 76, hy - 10], [s * 78, hy + 56], [s * 54, hy + 62]], hairC); } }
    if (st === 'bowl') { ell(H, 0, hy - 32, 64, 34, hairC); poly(H, [[-64, hy - 32], [64, hy - 32], [60, hy - 12], [-60, hy - 12]], hairC); ell(H, -10, hy - 46, 36, 10, hairL, { opacity: 0.5 }); for (const s of [-1, 1]) { const j = lockAt(joint(H, s * 58, hy - 10), 1 + s); poly(j.c, [[s * 56, hy - 14], [s * 68, hy - 14], [s * 66, hy + 14], [s * 56, hy + 8]], hairC); } }
    if (st === 'short') { ell(H, 0, hy - 36, 62, 30, hairC); poly(H, [[-62, hy - 36], [62, hy - 36], [58, hy - 14], [-58, hy - 14]], hairC); for (const [x, w] of [[-36, 12], [-10, 14], [18, 12], [40, 12]]) poly(H, [[x - w, hy - 40], [x + w, hy - 40], [x, hy - 40 + 22]], hairC); ell(H, -10, hy - 50, 36, 10, hairL, { opacity: 0.5 }); }
    // eyes
    const ek = cfg.eyeK; rig.ek = ek; rig.eyes = [-1, 1].map((s) => { const j = joint(H, s * 24, hy + 2); ell(j.c, s * 24, hy + 2, 17 * ek, 21 * ek, '#ffffff'); const iris = ell(j.c, s * 24, hy + 4, 11 * ek, 14 * ek, rgb(...cfg.iris)); const pu = ell(j.c, s * 24, hy + 4, 6.4 * ek, 8.4 * ek, ink); ell(j.c, s * 24 - 3, hy - 3, 4.6 * ek, 4.6 * ek, '#ffffff'); ell(j.c, s * 24 + 4, hy + 8, 2.2 * ek, 2.2 * ek, '#ffffff'); $('path', { d: `M${s * 24 - 18 * ek} ${hy - 6} Q${s * 24} ${hy - 26 * ek} ${s * 24 + 18 * ek} ${hy - 6}`, stroke: ink, 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, j.c); return { j, s, pu, iris }; });
    const bw = cfg.wrinkles ? 1.9 : 1;
    rig.brows = [-1, 1].map((s) => { const j = joint(H, s * 24, hy - 30); poly(j.c, [[s * 38, hy - 30], [s * 10, hy - 26], [s * 10, hy - 32 - (bw > 1 ? 4 : 0)], [s * 38, hy - 38 - (bw > 1 ? 6 : 0)]], cfg.wrinkles ? '#f2f2f6' : (cfg.style === 'buzz' ? hairC : hairC)); return { j, s }; });
    ell(H, 0, hy + 20, 5, 3.4, skinD);
    if (cfg.glasses) { for (const s of [-1, 1]) $('circle', { cx: s * 26, cy: hy + 4, r: 26, stroke: '#1a1a24', 'stroke-width': 4, fill: '#ffffff', 'fill-opacity': 0.1 }, H); $('line', { x1: -2, y1: hy + 2, x2: 2, y2: hy + 2, stroke: '#1a1a24', 'stroke-width': 4 }, H); $('path', { d: `M${-26 - 16} ${hy - 10}L${-26 - 26} ${hy - 4}`, stroke: '#7a7aa0', 'stroke-width': 3 }, H); }
    rig.mouth = ell(H, 0, hy + 42, 10, 6, ink); rig.tongue = ell(H, 0, hy + 46, 6, 3, rgb(220, 110, 120), { opacity: 0 });
    if (cfg.blush) for (const s of [-1, 1]) ell(H, s * 40, hy + 28, 12, 7, rgb(236, 140, 146), { opacity: 0.5 * cfg.blush });
    if (cfg.stubble) { $('path', { d: `M-40 ${hy + 34}Q0 ${hy + 90} 40 ${hy + 34}Q0 ${hy + 64} -40 ${hy + 34}Z`, fill: '#2a2018', opacity: 0.4 }, H); }
    if (cfg.beard) { poly(H, [[-34, hy + 38], [34, hy + 38], [26, hy + 80], [6, hy + 124], [-8, hy + 120], [-28, hy + 76]], '#f0f0f4'); poly(H, [[-24, hy + 40], [-6, hy + 40], [-10, hy + 100], [-22, hy + 70]], '#d8d8e0', { opacity: 0.6 }); poly(H, [[-26, hy + 34], [26, hy + 34], [14, hy + 44], [-14, hy + 44]], '#f0f0f4'); }
    if (cfg.wrinkles) { $('path', { d: `M-50 ${hy - 56}Q0 ${hy - 70} 50 ${hy - 56}M-50 ${hy - 46}Q0 ${hy - 58} 50 ${hy - 46}M-52 ${hy + 28}Q-44 ${hy + 40} -38 ${hy + 44}M52 ${hy + 28}Q44 ${hy + 40} 38 ${hy + 44}`, stroke: skinD, 'stroke-width': 2.4, fill: 'none', opacity: 0.8 }, H); }
    if (cfg.runny) { rig.snot = ell(H, 8, hy + 28, 3.4, 8, '#d8ecf4', { opacity: 0.8 }); }
    if (cfg.headband) { poly(H, [[-62, hy - 36], [62, hy - 36], [60, hy - 18], [-60, hy - 18]], '#f4f0e4'); poly(H, [[-62, hy - 28], [62, hy - 28], [62, hy - 24], [-62, hy - 24]], '#c83030', { opacity: 0.0 }); ell(H, 64, hy - 28, 10, 10, '#f4f0e4'); poly(H, [[64, hy - 30], [96, hy - 6], [88, hy + 2]], '#f4f0e4'); poly(H, [[64, hy - 26], [90, hy + 22], [80, hy + 24]], '#d8d4c4'); }
    if (cfg.kasa) { poly(H, [[-120, hy - 22], [0, hy - 118], [120, hy - 22], [92, hy - 12], [0, hy - 70], [-92, hy - 12]], '#c8aa62'); poly(H, [[-120, hy - 22], [0, hy - 118], [0, hy - 70], [-92, hy - 12]], '#a88a46', { opacity: 0.7 }); for (let q = 1; q < 6; q++) $('path', { d: `M${-120 + q * 20} ${hy - 22 + q * 3}L0 ${hy - 118}`, stroke: '#8a6a30', 'stroke-width': 2, opacity: 0.6 }, H); $('path', { d: `M-58 ${hy - 14}Q-66 ${hy + 50} -34 ${hy + 66}M58 ${hy - 14}Q66 ${hy + 50} 34 ${hy + 66}`, stroke: '#3a2a1a', 'stroke-width': 3, fill: 'none' }, H); }
    rig.mk = {}; const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('head', H, 0, hy); mk('eye', H, 0, hy + 2); mk('body', B, 0, -130); mk('lens', rig.itemJ.c, ...(rig.mk_lens || [56, 44])); mk('hand', aR.c, 56, -84); mk('handL', rig.aL.c, -56, -84);
    rig.root = root;
    rig.N = { bodyRot: 0, bodyY: 0, head: 0, lookX: 0, lookY: 0, aL: -14, aR: 95, lL: -6, lR: 6, scarf: [150, 130], beam: 0, beamOn: 0, wide: 0.3, mouth: 0.2, sleep: 0, brow: 0.5, shakeX: 0, shakeY: 0, sx: 1, sy: 1, hair: 0.15, smile: 0, point: 0 };
    const hs = cfg.hs;
    rig.apply = (P, t) => {
      body.set(P.bodyRot + stoop, P.sx, P.sy, P.shakeX, P.bodyY + P.shakeY);
      rig.legs[0].set(-P.lL); rig.legs[1].set(-P.lR); rig.aL.set(-P.aL); aR.set(-P.aR);
      hd.set(P.head - stoop * 0.6, hs, hs);
      rig.finger.setAttribute('opacity', P.point > 0.3 ? 1 : 0);
      const itj = rig.itemJ; if (rig.mode === 'hang') itj.set(P.aR - P.bodyRot - stoop + 6 * Math.sin(t * 3.1) * (0.4 + Math.abs(P.lL) / 30) + P.shakeX * 3); else if (rig.mode === 'up') itj.set(P.aR - P.bodyRot - stoop + 1.5 * Math.sin(t * 2.3)); else itj.set(0);
      if (rig.glow) rig.glow.setAttribute('opacity', f2(cfg.item === 'torch' ? 0.65 + 0.15 * Math.sin(t * 17) : 0.35 + 0.45 * P.beam + 0.08 * Math.sin(t * 9)));
      if (rig.fl1) { const fx = 56, fy = -290, w = 8 * Math.sin(t * 19), h = 54 + 12 * Math.sin(t * 23); rig.fl1.setAttribute('points', `${fx - 26},${fy} ${fx - 12 + w},${fy - h * 0.7} ${fx + w},${fy - h - 14} ${fx + 14 + w},${fy - h * 0.6} ${fx + 26},${fy}`); rig.fl2.setAttribute('points', `${fx - 13},${fy} ${fx + w * 0.6},${fy - h * 0.62} ${fx + 13},${fy}`); }
      const bl = P.sleep > 0.5 ? 0.08 : Math.max(0.1, 1 - blink(t, 3.6)), ek2 = rig.ek;
      rig.eyes.forEach((E) => { E.j.set(0, 1 + P.wide * 0.18, Math.max(0.06, bl * (1 + P.wide * 0.16) * (1 - P.sleep))); E.pu.setAttribute('cx', E.s * 24 + P.lookX * 6); E.iris.setAttribute('cx', E.s * 24 + P.lookX * 6); E.pu.setAttribute('cy', hy + 4 + P.lookY * 6); E.iris.setAttribute('cy', hy + 4 + P.lookY * 6); const k = 1 - P.wide * 0.18; E.pu.setAttribute('rx', 6.4 * ek2 * k); E.pu.setAttribute('ry', 8.4 * ek2 * k); });
      rig.brows.forEach((E) => E.j.set(E.s * (P.brow - 0.5) * -22, 1, 1, 0, -P.wide * 9));
      const mo = clamp(P.mouth, 0, 1.2); rig.mouth.setAttribute('rx', 8 + mo * 5 + P.smile * 5); rig.mouth.setAttribute('ry', 3.4 + mo * 13); rig.tongue.setAttribute('opacity', mo > 0.5 ? 0.9 : 0); rig.tongue.setAttribute('cy', hy + 42 + mo * 7);
      if (rig.beam) rig.beam.setAttribute('opacity', 0.32 * P.beam);
      const hairAmp = clamp(Math.abs(P.lL) / 24 + P.hair, 0, 2.2);
      rig.locks.forEach((j) => j.set(hairAmp * 8 * Math.sin(t * 13 + j.k * 1.7) + 3 * Math.sin(t * 1.9 + j.k) + P.bodyRot * -0.3, 1, 1));
      if (rig.scarf) { const ta = P.scarf[0] + 12 * Math.sin(t * 2.5), tl = P.scarf[1], pl = [], pr = [], ax = cfg.trail[0], ay = cfg.trail[1];
        for (let i = 0; i <= 10; i++) { const u = i / 10, d = [Math.sin(ta * rad), Math.cos(ta * rad)], wv = 18 * Math.sin(u * 6.9 + t * 4) * u, px = ax + d[0] * tl * u - d[1] * wv, py = ay + d[1] * tl * u + d[0] * wv, wd = 28 - 10 * u;
          pl.push([px - d[1] * wd / 2, py + d[0] * wd / 2]); pr.push([px + d[1] * wd / 2, py - d[0] * wd / 2]); }
        rig.scarf.setAttribute('d', 'M' + pl.concat(pr.reverse()).map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L') + 'Z'); }
    };
    return rig;
  }
  function buildKid(variant) {
    if (variant === 'xmas') return buildXmasKid();
    const v = typeof variant === 'number' ? KID_VARS[variant % KID_VARS.length] : (KID_VARS.includes(variant) ? variant : 'village');
    return buildPerson(PCFG[v]);
  }
  function buildVillager(variant) {
    const v = typeof variant === 'number' ? VIL_VARS[variant % VIL_VARS.length] : (VIL_VARS.includes(variant) ? variant : 'elder');
    return buildPerson(PCFG[v]);
  }
  const KID = {
    'idle-scared': (c) => { const tr = Math.sin(c.t * 22); return { bodyY: 2 * Math.sin(c.t * 2.4), shakeX: 0.8 * tr, head: 3 * Math.sin(c.t * 1.8), wide: 0.9, mouth: 0.5, brow: 1, aL: -24 + 6 * Math.sin(c.t * 3), aR: 70, lookX: Math.sin(c.t * 1.1), lookY: 0.2, beam: 1, scarf: [140, 120] }; },
    walk: (c) => { const f = 2 * Math.PI * (c.p.speed || 1.4) * c.lt; return { bodyY: 3 * Math.abs(Math.sin(f)), bodyRot: 3, lL: 22 * Math.sin(f), lR: -22 * Math.sin(f), aL: -24 * Math.sin(f), aR: 75 + 22 * Math.sin(f * 0.5), head: 4 + 6 * Math.sin(f * 0.5), lookX: Math.sin(f * 0.5), wide: 0.5, mouth: 0.3, beam: 1, scarf: [120, 140] }; },
    run: (c) => { const f = 2 * Math.PI * (c.p.speed || 2.6) * c.lt; return { bodyY: 6 * Math.abs(Math.sin(f)) - 4, bodyRot: 16, lL: 48 * Math.sin(f), lR: -48 * Math.sin(f), aL: -75 * Math.sin(f), aR: 75 + 35 * Math.sin(f), head: 4, wide: 1, mouth: 0.8, brow: 1, beam: 1, scarf: [95, 230], lookX: -0.5 }; },
    hide: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.4)), pk = Math.sin(c.t * 1.3) * 0.5 + 0.5; return { bodyY: 62 * e, bodyRot: 4 * e, head: 6 * e, lookX: 0.9, lookY: -0.2, wide: 1, mouth: 0.5, brow: 1, aL: -150 * e - 14 * (1 - e), aR: 150 * e + 95 * (1 - e), beam: 0.5 * e, lL: -40 * e - 6 * (1 - e), lR: 40 * e, shakeX: 0.7 * Math.sin(c.lt * 28) * e, scarf: [150, 90] }; },
    peek: (c) => { const f = (c.lt / Math.max(0.5, c.dur)); const up = Math.sin(clamp(f) * Math.PI); return { bodyY: 62 - 30 * up, bodyRot: 4, head: 6 - 6 * up, lookX: 0.9, wide: 1, mouth: 0.4, brow: 1, aL: -150, aR: 150, beam: 0.5, lL: -40, lR: 40, scarf: [150, 90] }; },
    cower: (c) => { const e = env(c.lt, 0.3), tr = Math.sin(c.lt * 26) * e; return { bodyY: 98 * e, bodyRot: 12 * e, head: 36 * e, aL: 55 * e - 14 * (1 - e), aR: 62 * e + 95 * (1 - e), lL: -78 * e, lR: -70 * e, shakeX: 2.2 * tr, shakeY: 0.8 * Math.sin(c.lt * 31) * e, wide: 1, mouth: 0.9, brow: 1, beam: 0, scarf: [160, 70], lookX: -0.4 }; },
    gasp: (c) => { const e = env(c.lt, 0.15); return { bodyY: -3 * e, bodyRot: -6 * e, head: -6 * e, wide: 1, mouth: 1, brow: 1, aL: -150 * e, aR: 95, beam: 0.8, shakeX: 1.4 * Math.sin(c.lt * 34) * e, scarf: [160, 100] }; },
    'scared-back': (c) => { const f = 2 * Math.PI * 1.8 * c.lt, e = env(c.lt, 0.15); return { bodyRot: -10 * e, bodyY: 2 * Math.abs(Math.sin(f)), lL: -18 * Math.sin(f) * e, lR: 18 * Math.sin(f) * e, wide: 1, mouth: 0.8, brow: 1, aL: -60 * e - 14 * (1 - e), aR: 40, head: -6, beam: 1 - 0.5 * Math.sin(c.lt * 40), shakeX: 1.2 * Math.sin(c.lt * 40), scarf: [160, 100], lookX: 1 }; },
    chase: (c) => { const f = 2 * Math.PI * (c.p.speed || 1.5) * c.lt; return { bodyY: 3 * Math.abs(Math.sin(f)), bodyRot: 4, lL: 24 * Math.sin(f), lR: -24 * Math.sin(f), aL: 130 + 15 * Math.sin(f * 2), aR: 75 + 22 * Math.sin(f * 0.5), head: -10 + 4 * Math.sin(f * 0.5), lookX: Math.sin(c.lt * 1.4), lookY: -0.7, wide: 0.5, mouth: 0.7, beam: 1, brow: 0, scarf: [120, 140] }; },
    lost: (c) => ({ bodyY: 2 * Math.sin(c.t * 2), head: 8 * Math.sin(c.t * 1.9), lookX: Math.sin(c.t * 1.9), lookY: 0.2, wide: 0.7, mouth: 0.35, brow: 1, aL: -20 + 5 * Math.sin(c.t * 2), aR: 70 + 30 * Math.sin(c.t * 1.9), beam: 1, scarf: [140, 120] }),
    'bed-wake': (c) => KO(c.u, [[0, { bodyRot: 88, bodyY: 62, sleep: 1, mouth: 0.1, beam: 0, aL: -30, aR: 20, brow: 1, head: -8 }], [0.2, { bodyRot: 88, bodyY: 62, sleep: 0, wide: 1, mouth: 0.6, brow: 1 }], [0.55, { bodyRot: 30, bodyY: 20, sleep: 0, wide: 1, mouth: 0.7, aL: -60, aR: 50, head: 6, lookX: 1 }], [1, { bodyRot: 2, bodyY: 6, sleep: 0, wide: 1, mouth: 0.8, aL: -50, aR: 50, head: -4, lookX: 1, brow: 1 }]], 'inOut'),
    'look-up': (c) => { const e = env(c.lt, 0.4); return { head: -26 * e, bodyRot: -4 * e, lookY: -1 * e, wide: 1 * e, mouth: 0.8 * e, aR: 95 + 70 * e, beam: 1, aL: -20, brow: 1, scarf: [160, 110] }; },
    sleep: (c) => ({ bodyRot: 88, bodyY: 62, head: -8, sleep: 1, mouth: 0.1 + 0.15 * Math.sin(c.t * 1.8), aL: -30, aR: 5, lL: -4, lR: 4, brow: 1, beam: 0, wide: 0, sy: 1 + 0.015 * Math.sin(c.t * 1.8), scarf: [150, 90] }),
    wake: (c) => KO(c.u, [[0, { bodyRot: 88, bodyY: 62, sleep: 1, mouth: 0.1, beam: 0, aL: -30, aR: 20 }], [0.25, { bodyRot: 88, bodyY: 62, sleep: 0, wide: 1, mouth: 0.7 }], [0.7, { bodyRot: 20, bodyY: 14, sleep: 0, wide: 1, mouth: 0.6, aL: -50, aR: 40, head: 8 }], [1, { bodyRot: 0, bodyY: 0, sleep: 0, wide: 0.9, mouth: 0.5, aL: -24, aR: 70, brow: 1 }]], 'inOut'),
  };
  KID.talk = (c) => ({ bodyY: 1.5 * Math.sin(c.t * 2.2), head: 3 * Math.sin(c.t * 1.7) + 2, mouth: 0.08 + 0.85 * (c.amp || 0), wide: 0.4 + 0.3 * (c.amp || 0), brow: 0.6, aL: -20 + 8 * Math.sin(c.t * 3), aR: c.p.aR === undefined ? 35 : c.p.aR, beam: c.p.beam === undefined ? 0.6 : c.p.beam, smile: 0.2, lookX: c.p.look === undefined ? 0.5 : c.p.look, scarf: [150, 120] });
  KID.wave = (c) => ({ bodyRot: -2, aL: 140 + 28 * Math.sin(c.lt * 9), aR: 80, mouth: 0.4, smile: 1, wide: 0.3, brow: 0.2, head: 4 * Math.sin(c.lt * 4.5), beam: 0.7, scarf: [140, 120], hair: 0.5 });
  KID['look-back'] = (c) => { const e = env(c.lt, 0.25); return { bodyRot: -6 * e, head: -14 * e, lookX: -1 * e, lookY: -0.2 * e, wide: 0.9 * e, mouth: 0.4 * e, brow: 1, aR: 80, aL: -20, beam: 0.6, scarf: [150, 130], hair: 0.5 }; };
  KID['in-bed'] = (c) => ({ bodyRot: 88, bodyY: 62, head: -8, sleep: 0, lookY: -0.9, lookX: 0, wide: 0.4, mouth: 0.1 + 0.04 * Math.sin(c.t * 1.8), aL: -30, aR: 5, lL: -4, lR: 4, brow: 0.9, beam: 0, scarf: [150, 90], sy: 1 + 0.015 * Math.sin(c.t * 1.8) });
  KID['bed-turn'] = (c) => { const u = EASE.inOut(c.u); return { bodyRot: 88, bodyY: 62, head: -8 - 22 * u, sleep: 0, lookY: -0.9 + 0.2 * u, lookX: -1 * u, wide: 0.4 + 0.6 * u, mouth: 0.1 + 0.5 * u, aL: -30, aR: 5, lL: -4, lR: 4, brow: 1, beam: 0, scarf: [150, 90], shakeX: 0.6 * u * Math.sin(c.lt * 30) }; };
  KID['shake-head'] = (c) => { const e = env(c.lt, 0.12); return { head: 16 * Math.sin(c.lt * 15) * e, bodyRot: -4 * e, lookX: 0.8 * Math.sin(c.lt * 15) * e, wide: 1, mouth: 0.5, brow: 1, aL: -150 * e - 14 * (1 - e), aR: 80, beam: 0.3, scarf: [150, 110], hair: 0.8, shakeX: 1.2 * Math.sin(c.lt * 30) * e }; };
  KID['hand-drift'] = (c) => { const u = EASE.inOut(clamp(c.u)); return { bodyRot: 2 * u, bodyY: 1 * Math.sin(c.t * 1.4), head: -3 * u, lookX: 0, lookY: 0, wide: 0.0, brow: 0.5, mouth: 0.08, aL: -14, aR: 40 + 70 * u, fx: 0, beam: 0.35 * (1 - u), scarf: [150, 100], hair: 0.1, shakeX: 0.4 * Math.sin(c.lt * 24) * u }; };
  KID['snap-awake'] = (c) => { const e = EASE.outCubic(clamp(c.lt / 0.15)); return { bodyRot: -8 * e, head: -8 * e, wide: 1, mouth: 0.7 * e, brow: 1, aL: -60 * e, aR: 110 - 70 * e, beam: 0.6, scarf: [160, 100], shakeX: 1.6 * Math.sin(c.lt * 40) * e, lookX: 0.6 }; };
  KID.idle = KID['idle-scared'];

  const VILL = Object.assign({}, KID);
  const vSway = (c) => 2 * Math.sin(c.t * 1.4);
  Object.assign(VILL, {
    idle: (c) => ({ bodyY: 1.5 * Math.sin(c.t * 1.9), bodyRot: vSway(c) * 0.5, head: 3 * Math.sin(c.t * 1.2), lookX: Math.sin(c.t * 0.8), wide: 0.3, mouth: 0.12, brow: 0.5, aL: -12 + 3 * Math.sin(c.t * 1.6), aR: 20 + 3 * Math.sin(c.t * 1.3), hair: 0.1, beam: 0.6, scarf: [150, 100] }),
    walk: (c) => { const f = 2 * Math.PI * (c.p.speed || 1.3) * c.lt; return { bodyY: 3 * Math.abs(Math.sin(f)), bodyRot: 2, lL: 20 * Math.sin(f), lR: -20 * Math.sin(f), aL: -22 * Math.sin(f), aR: 22 + 14 * Math.sin(f * 0.5), head: 2 * Math.sin(f * 0.5), lookX: 0.4, wide: 0.3, mouth: 0.15, beam: 0.8, scarf: [130, 120] }; },
    run: (c) => { const f = 2 * Math.PI * (c.p.speed || 2.7) * c.lt; return { bodyY: 6 * Math.abs(Math.sin(f)) - 4, bodyRot: 15, lL: 46 * Math.sin(f), lR: -46 * Math.sin(f), aL: -70 * Math.sin(f), aR: 40 + 30 * Math.sin(f), head: 3, wide: 1, mouth: 0.8, brow: 1, beam: 1, scarf: [95, 230], lookX: -0.6, hair: 0.6 }; },
    carry: (c) => { const f = 2 * Math.PI * (c.p.speed || 1.0) * c.lt; return { bodyY: 2.5 * Math.abs(Math.sin(f)), bodyRot: -3, lL: 16 * Math.sin(f), lR: -16 * Math.sin(f), aL: -16 * Math.sin(f) + 6, aR: 38 + 4 * Math.sin(f * 2), head: 2, lookX: 0.3, wide: 0.2, mouth: 0.1, brow: 0.5, beam: 0.8, scarf: [140, 100] }; },
    point: (c) => { const e = env(c.lt, 0.2); return { point: 1, bodyRot: 3 * e, bodyY: -2 * e, aL: -14 + 134 * e, aR: 30, lL: -6, lR: 8, head: -4 * e, lookX: 0.9, wide: 0.9 * e + 0.2, mouth: 0.4 + 0.5 * Math.max(0, Math.sin(c.t * 9)) * e, brow: 1, shakeX: 0.8 * Math.sin(c.lt * 24) * e, beam: 0.8, scarf: [140, 110], hair: 0.4 }; },
    cower: (c) => { const e = env(c.lt, 0.3), tr = Math.sin(c.lt * 26) * e; return { bodyY: 92 * e, bodyRot: 14 * e, head: 30 * e, aL: 168 * e - 14 * (1 - e), aR: 160 * e + 30 * (1 - e), lL: -78 * e, lR: -70 * e, shakeX: 2.4 * tr, shakeY: 0.8 * Math.sin(c.lt * 31) * e, wide: 1, mouth: 0.8, brow: 1, beam: 0.2, scarf: [160, 70], lookX: -0.4 }; },
    talk: (c) => ({ bodyY: 1.5 * Math.sin(c.t * 2.2), head: 3 * Math.sin(c.t * 1.7) + 2, mouth: 0.08 + 0.85 * (c.amp || 0), wide: 0.4 + 0.3 * (c.amp || 0), brow: 0.6, aL: -14 + 10 * Math.sin(c.t * 3) * (c.amp || 0.3), aR: c.p.aR === undefined ? 24 : c.p.aR, beam: 0.8, smile: 0.1, lookX: c.p.look === undefined ? 0.4 : c.p.look, scarf: [150, 120] }),
  });
  VILL.fade = VILL.idle;

  // =============================================================== APEP (Egyptian chaos serpent, ep #003 monster, screen-LEFT, faces +x)
  // Local origin = ground point where the raised neck leaves the sand. The body is 17 spine joints (tail tip = 0 ... head = 16) following
  // a ground slither wave + a Bezier neck (rear / reach / headRot), optionally wrapped into a helix (coil) around a point (wrapX, wrapY).
  // Spine is Catmull-Rom resampled (4 sub-steps/segment) and drawn as flat vector quads+circles (no outlines).
  // layer: 0 = whole snake, 1 = only back parts (head hidden), 2 = only front arcs + head -> use two actors around Thor for the squeeze.
  function buildApep() {
    const rig = newRig(); const root = $('g'); const lift = $('g', {}, root);
    const OB = rgb(38, 24, 60), OB2 = rgb(62, 38, 94), SHEEN = rgb(104, 66, 152), BEL = rgb(146, 114, 188), SPK = rgb(66, 40, 104), FANG = rgb(238, 232, 212), VEIN = '#b07aff', ACID = '#c8ff3c';
    const body = joint(lift, 0, 0); rig.body = body; const B = body.c;
    const NJ = 17, SUB = 4, M = (NJ - 1) * SUB + 1;
    const PLY = (g, col) => poly(g, [[0, 0], [1, 0], [1, 1]], col);
    // ---- spikes (behind the body), asymmetric: a few skipped, sizes vary
    rig.spk = []; const spg = $('g', {}, B);
    for (let i = 1; i < NJ; i++) { const h = hash(i * 3.7 + 2); if (h < 0.18) continue; rig.spk.push({ k: i * SUB - 1, h: (30 + 60 * hash(i * 5.1)) * (0.6 + 0.6 * i / NJ), lean: 0.5 + hash(i * 1.3), e: PLY(spg, SPK), e2: PLY(spg, VEIN) }); }
    // ---- body samples (type-layered so strips never get covered by the next circle)
    const gQ = $('g', {}, B), gBel = $('g', {}, B), gSh = $('g', {}, B), gRid = $('g', {}, B), gVn = $('g', {}, B), gGs = $('g', {}, B);
    rig.Q = []; rig.Ce = []; rig.Be = []; rig.Sh = [];
    for (let k = 0; k < M; k++) { rig.Q.push(PLY(gQ, OB)); rig.Ce.push(ell(gQ, 0, 0, 5, 5, OB)); }
    for (let k = 0; k < M - 1; k++) rig.Be.push(PLY(gBel, BEL));
    for (let k = 0; k < M - 1; k++) rig.Sh.push(PLY(gSh, SHEEN));
    rig.rid = []; for (let i = 0; i < NJ; i++) rig.rid.push($('polyline', { fill: 'none', stroke: i % 2 ? OB2 : '#9cff5a', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: i % 2 ? 0.9 : 0.5 }, gRid));
    rig.vnG = $('polyline', { fill: 'none', stroke: VEIN, 'stroke-width': 16, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', opacity: 0.25 }, gVn);
    rig.vn = $('polyline', { fill: 'none', stroke: '#e3c8ff', 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', opacity: 0.85 }, gVn);
    // knife-cut gashes (cartoon, cut open pale violet, no gore)
    rig.gash = [11, 27, 41, 55].map((k) => ({ k, a: $('line', { stroke: '#0b0516', 'stroke-width': 11, 'stroke-linecap': 'round' }, gGs), b: $('line', { stroke: '#e6d2ff', 'stroke-width': 4, 'stroke-linecap': 'round' }, gGs), c: $('line', { stroke: '#e6d2ff', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.7 }, gGs) }));
    // ---- head
    const hd = joint(B, 0, 0); rig.head = hd; const Hc = hd.c; rig.hdg = hd.g;
    // hood: fan behind the skull, spiky rim, glowing pattern
    const hood = joint(Hc, -26, -8); rig.hood = hood;
    const fan = (rx, ry, cx, cy, n, col, sd) => { const pts = []; for (let i = 0; i <= n * 2; i++) { const a = -Math.PI * 0.62 + (Math.PI * 1.24) * i / (n * 2), rr = i % 2 ? 0.8 : 1 + 0.12 * hash(sd + i); pts.push([cx + Math.cos(a) * rx * rr * (a > 0 ? 1 : 1), cy + Math.sin(a) * ry * rr]); } pts.push([cx + 10, cy + ry * 0.35]); pts.push([cx + 10, cy - ry * 0.35]); return poly(hood.c, pts, col); };
    const fanL = (rx, ry, cx, cy, col) => ell(hood.c, cx, cy, rx, ry, col);
    fan(120, 250, -34, -10, 11, OB2, 3); fanL(86, 190, -26, -8, rgb(70, 40, 108));
    for (let i = 0; i < 3; i++) $('path', { d: `M-20 ${-150 + i * 8} Q${-110 - i * 6} ${-20 - i * 8} -20 ${150 - i * 8}`, stroke: VEIN, 'stroke-width': 5, fill: 'none', opacity: 0.55 }, hood.c);
    $('circle', { cx: -42, cy: -10, r: 44, fill: 'none', stroke: VEIN, 'stroke-width': 5, opacity: 0.6 }, hood.c); $('circle', { cx: -42, cy: -10, r: 14, fill: VEIN, opacity: 0.5 }, hood.c);
    // upper cavity, tongue, jaw, skull
    const hinge = [36, 42]; rig.hinge = hinge;
    rig.cav = PLY(Hc, rgb(78, 8, 56)); rig.gul = $('ellipse', { cx: 70, cy: 44, rx: 40, ry: 22, fill: 'url(#gViolet)' }, Hc);
    rig.tng = PLY(Hc, rgb(206, 38, 128));
    const jaw = joint(Hc, hinge[0], hinge[1]); rig.jaw = jaw;
    poly(jaw.c, [[10, 26], [302, 20], [298, 42], [252, 72], [170, 92], [70, 100], [0, 86]], OB);
    poly(jaw.c, [[0, 86], [70, 100], [170, 92], [252, 72], [298, 42], [288, 46], [244, 80], [170, 102], [66, 110], [-8, 94]], BEL);
    poly(jaw.c, [[88, 100], [104, 146], [128, 96]], SPK); poly(jaw.c, [[160, 94], [176, 130], [196, 90]], SPK);
    rig.lt = $('g', {}, jaw.c); for (const x of [110, 150, 190, 232, 268]) poly(rig.lt, [[x, 26], [x + 13, 26], [x + 6, 2]], FANG);
    poly(Hc, [[-60, -74], [10, -108], [90, -110], [150, -92], [215, -70], [270, -50], [312, -26], [318, 6], [300, 22], [220, 26], [120, 32], [40, 40], [-60, 66]], OB);
    poly(Hc, [[0, -106], [90, -110], [150, -92], [215, -70], [270, -50], [312, -26], [302, -14], [262, -34], [200, -56], [140, -76], [80, -92], [10, -90]], SHEEN);
    poly(Hc, [[-20, -90], [-96, -156], [-62, -66]], SPK); poly(Hc, [[20, -102], [30, -160], [58, -104]], SPK); poly(Hc, [[78, -108], [112, -172], [128, -100]], SPK);   // asymmetric horns
    $('polyline', { points: '20,-80 80,-98 140,-80 200,-54 250,-40', fill: 'none', stroke: VEIN, 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.8 }, Hc);
    ell(Hc, 292, -14, 9, 5, rgb(8, 4, 16)); ell(Hc, 292, -15, 4, 2, ACID, { opacity: 0.7 });
    rig.ut = $('g', {}, Hc);
    const lipY = (x) => 40 - 0.054 * (x - 40);
    for (const x of [86, 112, 138, 166, 192]) poly(rig.ut, [[x, lipY(x) - 2], [x + 14, lipY(x) - 2], [x + 6, lipY(x) + 22]], FANG);
    poly(rig.ut, [[226, 24], [258, 20], [252, 66], [244, 94], [238, 126], [234, 92], [228, 58]], FANG);      // big jagged fang
    poly(rig.ut, [[150, 34], [174, 31], [166, 70], [160, 92]], FANG);
    // gash across the snout
    $('line', { x1: 214, y1: -66, x2: 252, y2: -30, stroke: '#0b0516', 'stroke-width': 10, 'stroke-linecap': 'round' }, Hc); $('line', { x1: 214, y1: -66, x2: 252, y2: -30, stroke: '#e6d2ff', 'stroke-width': 4, 'stroke-linecap': 'round' }, Hc);
    // eye (hypnotic): halo, almond, slit pupil, spiral
    const ex = 176, ey = -58;
    rig.glow = $('circle', { cx: ex, cy: ey, r: 76, fill: 'url(#gAcid)' }, Hc);
    const eye = joint(Hc, ex, ey); rig.eye = eye;
    rig.eyeEll = poly(eye.c, [[ex - 36, ey + 10], [ex - 8, ey - 20], [ex + 26, ey - 22], [ex + 50, ey - 4], [ex + 22, ey + 16], [ex - 10, ey + 20]], ACID); G.reg(rig.eyeEll, ACID);
    rig.pupil = ell(eye.c, ex + 8, ey - 1, 6, 19, rgb(12, 4, 22));
    const sp = joint(eye.c, ex + 8, ey - 1); rig.spiral = sp; const sp1 = [], sp2 = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * 4 * Math.PI, rr = 3 + 24 * i / 48; sp1.push([ex + 8 + Math.cos(a) * rr, ey - 1 + Math.sin(a) * rr]); sp2.push([ex + 8 + Math.cos(a + Math.PI) * rr, ey - 1 + Math.sin(a + Math.PI) * rr]); }
    rig.spG = $('g', { opacity: 0 }, sp.c); const pl = (pts, col, w) => $('polyline', { points: pts.map((q) => f2(q[0]) + ',' + f2(q[1])).join(' '), fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' }, rig.spG);
    ell(rig.spG, ex + 8, ey - 1, 28, 28, rgb(70, 20, 110), { opacity: 0.8 }); pl(sp1, '#ffffff', 5); pl(sp2, '#1a0630', 5);
    poly(Hc, [[ex - 52, ey - 6], [ex + 58, ey - 36], [ex + 62, ey - 20], [ex - 46, ey + 2]], OB);                // angry brow
    poly(Hc, [[ex + 20, ey - 32], [ex + 56, ey - 98], [ex + 66, ey - 30]], SPK); poly(Hc, [[ex - 22, ey - 18], [ex - 34, ey - 62], [ex - 6, ey - 24]], SPK);
    rig.mk = {}; const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('head', Hc, 130, -10); mk('eye', Hc, ex + 10, ey); mk('mouth', Hc, 280, 28); mk('fang', Hc, 238, 126); mk('tail', B, -900, 0); mk('body', B, 0, -120); rig.dynHead = true;
    rig.root = root;
    rig.N = { bodyY: 0, shakeX: 0, shakeY: 0, rear: 0.2, reach: 150, headRot: 0, headDrop: 0, hs: 1, waveA: 34, waveP: 0, tailUp: 0, tailSwing: 0, sway: 0, coil: 0, wrapX: 520, wrapY: 0, wrapR: 170, wrapH: 900, turns: 2.75, squeeze: 0, layer: 0, jaw: 0.04, unhinge: 0, tongue: 0, eyeGlow: 1, hypno: 0, hood: 0.3, sink: 0, hurt: 0, girth: 1.25, tlen: 900, len: 1, lam: 330, rearK: 1, coilLift: 0, bulge: -1, bulgeAmp: 0, eye: 1 };
    const wprof = (s) => (s < 0.55 ? 8 + 142 * Math.pow(Math.sin(s / 0.55 * Math.PI / 2), 0.7) : lerp(150, 116, (s - 0.55) / 0.45));
    const sm = (x) => x * x * (3 - 2 * x);
    function spine(P, t) {
      const pts = [], zz = [], TLEN = P.tlen * P.len, A = P.waveA, ph = P.waveP, lam = P.lam;
      for (let i = 0; i <= 9; i++) { const x = -TLEN * (1 - i / 9), env = clamp(-x / 170), tt = 1 - i / 9; let y = -A * (0.5 + 0.5 * Math.sin(2 * Math.PI * x / lam - ph)) * env; y -= P.tailUp * tt * tt * 460; pts.push([x + P.tailSwing * tt * tt * 160, y]); }
      const hy = -P.rear * 620 * P.rearK + P.headDrop, hx = P.reach, a = P.headRot * rad, L2 = 80 + 140 * P.rear;
      const p0 = pts[9], p1 = [-40 + hx * 0.25 + P.sway, hy * 0.68], p2 = [hx - Math.cos(a) * L2, hy - Math.sin(a) * L2], p3 = [hx, hy];
      for (let j = 1; j <= 7; j++) { const u = j / 7, v = 1 - u; pts.push([v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0] + P.sway * 0.5 * Math.sin(Math.PI * u), v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]); }
      for (let i = 0; i < NJ; i++) zz.push(0);
      if (P.coil > 0.001) {
        const c0 = 1, R = P.wrapR * (1 - 0.14 * P.squeeze), sq = P.squeeze;
        for (let j = c0; j < NJ; j++) {
          const q = (j - c0) / (NJ - 1 - c0), w = sm(clamp(P.coil * 1.8 - (1 - q) * 0.8)), th = Math.PI + P.turns * 2 * Math.PI * q + 0.15 * Math.sin(t * 3 + j) * sq;
          const hx2 = P.wrapX + Math.cos(th) * R, hy2 = P.wrapY - P.wrapH * Math.pow(q, 0.92) - 6 * Math.sin(t * 11 + j) * sq;
          pts[j] = [lerp(pts[j][0], hx2, w), lerp(pts[j][1], hy2, w)]; zz[j] = Math.sin(th) * w;
        }
        if (P.coilLift) for (let j = NJ - 5; j < NJ; j++) { const u = (j - (NJ - 5)) / 4; pts[j][1] -= P.coilLift * u * u * sm(clamp(P.coil * 1.8)); }   // v2: raise the head above the last coil (keeps the victim's face clear)
      }
      return { pts, zz };
    }
    function resample(p, z) {
      const out = [], oz = [];
      for (let i = 0; i < p.length - 1; i++) { const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
        for (let k = 0; k < SUB; k++) { const u = k / SUB, u2 = u * u, u3 = u2 * u, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3); out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); oz.push(lerp(z[i], z[i + 1], u)); } }
      out.push(p[p.length - 1].slice()); oz.push(z[z.length - 1]); return { out, oz };
    }
    const setP = (e, pts) => e.setAttribute('points', pts.map((q) => f2(q[0]) + ',' + f2(q[1])).join(' '));
    rig.apply = (P, t) => {
      body.set(0, 1, 1, P.shakeX, P.bodyY + P.sink * 900 + P.shakeY);
      const { pts, zz } = spine(P, t), { out, oz } = resample(pts, zz), n = out.length, layer = Math.round(P.layer);
      const tan = [], nor = [], wd = [];
      for (let k = 0; k < n; k++) { const a = out[Math.max(0, k - 1)], b = out[Math.min(n - 1, k + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; tan.push([dx / L, dy / L]); nor.push([-dy / L, dx / L]);
        const s = k / (n - 1); let w = wprof(s) * P.girth; if (P.bulge >= 0) w *= 1 + P.bulgeAmp * 0.5 * Math.exp(-Math.pow((s - P.bulge) / 0.05, 2)); w *= 1 + 0.05 * P.squeeze * Math.sin(t * 10 + k * 0.7); wd.push(w); }
      const front = (k) => oz[k] > 0.05, show = (fr) => (layer === 0 ? 1 : (layer === 2 || layer === 3) ? (fr ? 1 : 0) : (fr ? 0 : 1));
      const at = (k, off) => [out[k][0] + nor[k][0] * wd[k] * 0.5 * off, out[k][1] + nor[k][1] * wd[k] * 0.5 * off];
      for (let k = 0; k < n; k++) {
        const fr = front(k) || (k < n - 1 && front(k + 1)), vis = show(fr);
        rig.Ce[k].setAttribute('cx', f2(out[k][0])); rig.Ce[k].setAttribute('cy', f2(out[k][1])); rig.Ce[k].setAttribute('rx', f2(wd[k] / 2)); rig.Ce[k].setAttribute('ry', f2(wd[k] / 2)); rig.Ce[k].setAttribute('display', vis ? 'inline' : 'none');
        if (k < n - 1) {
          setP(rig.Q[k], [at(k, 1), at(k + 1, 1), at(k + 1, -1), at(k, -1)]); rig.Q[k].setAttribute('display', vis ? 'inline' : 'none');
          const bsh = [at(k, 0.55), at(k + 1, 0.55), at(k + 1, 0.97), at(k, 0.97)]; setP(rig.Be[k], bsh); rig.Be[k].setAttribute('display', vis ? 'inline' : 'none');
          const ssh = [at(k, -0.62), at(k + 1, -0.62), at(k + 1, -0.84), at(k, -0.84)]; setP(rig.Sh[k], ssh); rig.Sh[k].setAttribute('display', vis ? 'inline' : 'none');
        }
      }
      for (let i = 0; i < NJ; i++) { const k = Math.min(n - 1, i * SUB), tg = tan[k], pa = at(k, -0.95), pb = at(k, 0.6), pm = [(pa[0] + pb[0]) / 2 + tg[0] * wd[k] * 0.22, (pa[1] + pb[1]) / 2 + tg[1] * wd[k] * 0.22]; setP(rig.rid[i], [pa, pm, pb]); rig.rid[i].setAttribute('display', show(front(k)) ? 'inline' : 'none'); rig.rid[i].setAttribute('opacity', (i % 2 ? 0.9 : 0.35 + 0.3 * Math.sin(t * 3 + i)) * 1); }
      const vp = []; for (let k = 0; k < n; k++) vp.push(at(k, -0.34 + 0.12 * Math.sin(k * 0.8 + t * 2))); setP(rig.vn, vp); setP(rig.vnG, vp);
      const vv = layer === 0 ? 1 : 0; rig.vn.setAttribute('display', vv ? 'inline' : 'none'); rig.vnG.setAttribute('display', vv ? 'inline' : 'none'); rig.vnG.setAttribute('opacity', f2(0.18 + 0.12 * Math.sin(t * 3)));
      rig.spk.forEach((s) => { const k = Math.max(1, Math.min(n - 2, s.k)), tg = tan[k], w = wd[k], base = at(k, -0.96), hh = s.h * (w / 150 + 0.25), bw = Math.max(8, w * 0.1); const vis = show(front(k)); setP(s.e, [[base[0] - tg[0] * bw, base[1] - tg[1] * bw], [base[0] + tg[0] * bw, base[1] + tg[1] * bw], [base[0] + nor[k][0] * -hh - tg[0] * hh * s.lean * 0.7, base[1] + nor[k][1] * -hh - tg[1] * hh * s.lean * 0.7]]); setP(s.e2, [[base[0] - tg[0] * bw * 0.4, base[1] - tg[1] * bw * 0.4], [base[0] + tg[0] * bw * 0.4, base[1] + tg[1] * bw * 0.4], [base[0] + nor[k][0] * -hh * 0.55 - tg[0] * hh * s.lean * 0.4, base[1] + nor[k][1] * -hh * 0.55 - tg[1] * hh * s.lean * 0.4]]); s.e.setAttribute('display', vis ? 'inline' : 'none'); s.e2.setAttribute('display', vis ? 'inline' : 'none'); s.e2.setAttribute('opacity', f2(0.35 + 0.3 * Math.sin(t * 4 + s.k))); });
      rig.gash.forEach((g) => { const k = Math.min(n - 2, g.k), tg = tan[k], a = at(k, -0.85), b = at(k, 0.55); const A2 = [a[0] + tg[0] * wd[k] * 0.28, a[1] + tg[1] * wd[k] * 0.28], B2 = [b[0] - tg[0] * wd[k] * 0.28, b[1] - tg[1] * wd[k] * 0.28]; const vis = show(front(k)) ? 'inline' : 'none'; for (const e of [g.a, g.b, g.c]) { e.setAttribute('display', vis); e.setAttribute('x1', f2(A2[0])); e.setAttribute('y1', f2(A2[1])); e.setAttribute('x2', f2(B2[0])); e.setAttribute('y2', f2(B2[1])); } g.c.setAttribute('x1', f2(A2[0] + tg[0] * 14)); g.c.setAttribute('y1', f2(A2[1] + tg[1] * 14)); g.c.setAttribute('x2', f2(B2[0] + tg[0] * 14)); g.c.setAttribute('y2', f2(B2[1] + tg[1] * 14)); g.b.setAttribute('opacity', f2(0.75 + 0.25 * P.hurt)); });
      // tail marker
      rig.mk.tail.setAttribute('cx', f2(out[0][0])); rig.mk.tail.setAttribute('cy', f2(out[0][1]));
      // head
      const hp = out[n - 1], hv = (layer === 1 || layer === 3) ? 'none' : 'inline'; hd.g.setAttribute('display', hv);
      hd.set(P.headRot, P.hs * (1 + 0.13 * P.unhinge), P.hs * (1 + 0.04 * P.unhinge), hp[0], hp[1]);
      const hdv = clamp(P.hood); hood.set(0, 0.5 + 0.5 * hdv + 0.02 * Math.sin(t * 3), 0.2 + 0.8 * hdv + 0.02 * Math.sin(t * 2.3));
      const ja = clamp(P.jaw, 0, 1.2) * 34 + clamp(P.unhinge) * 38; jaw.set(ja);
      const aa = ja * rad, hx = hinge[0], hy = hinge[1], jt = (px, py) => { const dx = px - hx, dy = py - hy; return [hx + dx * Math.cos(aa) - dy * Math.sin(aa), hy + dx * Math.sin(aa) + dy * Math.cos(aa)]; };
      const l0 = jt(24, 26), l1 = jt(298, 22); setP(rig.cav, [[30, 26], [300, 16], l1, l0]); rig.cav.setAttribute('opacity', ja > 4 ? 1 : 0);
      rig.gul.setAttribute('opacity', f2(clamp((ja - 8) / 24) * (0.5 + 0.5 * clamp(P.unhinge + P.eyeGlow * 0.3)))); rig.gul.setAttribute('cx', f2(lerp(70, 70, 0) + 0)); rig.gul.setAttribute('cy', f2(lerp(46, 46 + ja * 0.9, 0.5)));
      rig.lt.setAttribute('opacity', ja > 6 ? 1 : 0); rig.ut.setAttribute('opacity', 1);
      const tg = clamp(P.tongue), tl = 70 + tg * 230, tp = [], tq = [];
      for (let i = 0; i <= 8; i++) { const s = i / 8, x = 80 + tl * s, yy = 34 + ja * 0.45 + Math.sin(s * 8 - t * 34) * 9 * tg * s, w = 9 * (1 - 0.5 * s); tp.push([x, yy - w]); tq.push([x, yy + w]); }
      const tip = tp[8], fk = 30 * tg; setP(rig.tng, tp.concat([[tip[0] + fk, tip[1] - 14 * tg - 2], [tip[0] + fk * 0.2, tip[1] + 8], [tip[0] + fk, tip[1] + 22 * tg + 6]], tq.reverse())); rig.tng.setAttribute('opacity', tg > 0.02 ? 1 : 0);
      const bl = P.eye * (1 - blink(t, 4.9)) * (1 - 0.55 * P.hurt); eye.set(0, 1, Math.max(0.08, bl)); rig.glow.setAttribute('r', f2(76 * P.eyeGlow * (1 + 0.08 * Math.sin(t * 6)))); rig.glow.setAttribute('opacity', f2(clamp(0.45 + 0.45 * P.eyeGlow)));
      rig.spG.setAttribute('opacity', f2(clamp(P.hypno))); rig.spiral.set(t * 260 * (P.hypno > 0.02 ? 1 : 0)); rig.pupil.setAttribute('opacity', f2(1 - 0.8 * clamp(P.hypno)));
    };
    return rig;
  }
  const APEP = {
    idle: (c) => ({ waveP: c.t * 3.4, waveA: 34, rear: 0.22 + 0.04 * Math.sin(c.t * 1.3), reach: 150 + 30 * Math.sin(c.t * 0.9), headRot: 5 + 4 * Math.sin(c.t * 1.1), sway: 26 * Math.sin(c.t * 1.2), tailSwing: Math.sin(c.t * 1.7), hood: 0.3, tongue: 0.7 * Math.pow(Math.max(0, Math.sin(c.t * 2.6)), 8), jaw: 0.05 }),
    'rise-from-sand': (c) => Object.assign(KO(c.u, [[0, { sink: 1, rear: 0.1, reach: 120, headRot: 0, hood: 0, jaw: 0, eyeGlow: 0.2, waveA: 10 }], [0.35, { sink: 0.55, rear: 0.45, hood: 0.3, eyeGlow: 0.8, waveA: 24 }], [0.72, { sink: 0.08, rear: 0.97, reach: 100, headRot: -10, hood: 0.95, eyeGlow: 1.6, jaw: 0.35, waveA: 34 }], [1, { sink: 0, rear: 0.9, reach: 130, headRot: 2, hood: 1, eyeGlow: 1.3, jaw: 0.1 }]], 'inOut'), { waveP: c.t * 3, shakeX: 6 * Math.sin(c.lt * 47) * clamp(1 - c.u * 1.3) }),
    strike: (c) => Object.assign(KO(c.u, [[0, { rear: 0.95, reach: 110, headRot: -8, hood: 1, jaw: 0.1, tongue: 0.4 }], [0.28, { rear: 1, reach: 30, headRot: -24, hood: 1, jaw: 0.2, tongue: 0.9, eyeGlow: 1.6 }], [0.44, { rear: c.p.rear2 === undefined ? 0.36 : c.p.rear2, reach: c.p.reach || 760, headRot: 16, hood: 0.7, jaw: 1, tongue: 0, eyeGlow: 1.6 }], [0.7, { jaw: 0.9 }], [1, { rear: 0.82, reach: 140, headRot: 0, hood: 0.8, jaw: 0.15, eyeGlow: 1.2 }]], 'inOut'), { waveP: c.t * 3, shakeX: 7 * Math.sin(c.lt * 60) * (c.u > 0.4 && c.u < 0.55 ? 1 : 0) }),
    'coil-squeeze': (c0) => { const c = Object.assign({}, c0, { lt: c0.lt + (c0.p.age || 0) }), e = EASE.outCubic(clamp(c.lt / 0.55)), p = c.p; return { coil: e, coilLift: p.coilLift || 0, wrapX: p.wrapX === undefined ? 520 : p.wrapX, wrapY: p.wrapY || 0, wrapR: p.wrapR || 170, wrapH: p.wrapH || 900, turns: p.turns || 2.75, squeeze: clamp((c.lt - 0.4) / 0.4) * (0.55 + 0.45 * Math.sin(c.lt * 9)), layer: p.layer || 0, headRot: p.headRot === undefined ? 14 : p.headRot, hood: 1, jaw: p.jaw === undefined ? 0.35 + 0.1 * Math.sin(c.lt * 7) : p.jaw, tongue: 0.6 * Math.pow(Math.max(0, Math.sin(c.lt * 6)), 4), eyeGlow: 1.7, hypno: p.hypno || 0, waveP: c.t * 2, shakeX: 1.5 * Math.sin(c.lt * 40) * e }; },
    'hypno-gaze': (c) => { const e = env(c.lt, 0.4); return { rear: 0.82, reach: 130 + 14 * Math.sin(c.t * 1.4), headRot: 8 * e, hs: 1 + 0.05 * e, hood: 1, hypno: e, eyeGlow: 1 + 0.9 * e, jaw: 0.05, sway: 30 * Math.sin(c.t * 1.1), tongue: 0.3 * Math.pow(Math.max(0, Math.sin(c.t * 3)), 6), waveP: c.t * 2.2, waveA: 30 }; },
    roar: (c) => { const e = env(c.lt, 0.25), tr = Math.sin(c.lt * 55) * e; return { rear: 0.96, reach: 70 * (1 - e) + 90, headRot: -30 * e + 2 * tr, jaw: 1.0 + 0.08 * tr, hood: 1, eyeGlow: 1.7, shakeX: 5 * tr, shakeY: 2.5 * Math.sin(c.lt * 71) * e, hs: 1 + 0.06 * e, tongue: 0.25, waveP: c.t * 3, waveA: 40 }; },
    swallow: (c) => Object.assign(KO(c.u, [[0, { rear: 0.95, reach: 90, headRot: -14, hood: 1, jaw: 0.3, unhinge: 0, eyeGlow: 1.5 }], [0.3, { rear: 1, reach: 20, headRot: -28, jaw: 0.8, unhinge: 0.5 }], [0.5, { rear: 0.38, reach: c.p.reach || 620, headRot: 28, jaw: 1.1, unhinge: 1, hood: 0.8, eyeGlow: 1.8 }], [0.68, { jaw: 0.5, unhinge: 0.6, rear: 0.5, reach: 400, headRot: 10 }], [0.85, { jaw: 0.08, unhinge: 0, rear: 0.78, reach: 160, headRot: -6, hood: 0.7 }], [1, { rear: 0.85, reach: 140, headRot: 0 }]], 'inOut'), { bulge: clamp((c.u - 0.62) / 0.3), bulgeAmp: c.u > 0.62 && c.u < 0.96 ? 0.9 : 0, waveP: c.t * 3, shakeX: 5 * Math.sin(c.lt * 55) * (c.u > 0.42 && c.u < 0.56 ? 1 : 0) }),
    recoil: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.16)) * (1 - 0.45 * EASE.smooth(clamp((c.lt - 0.2) / 0.6))); return { rear: 0.9, reach: 140 - 120 * e, headRot: -32 * e, jaw: 0.8 * e, hood: 1, eye: 1, hurt: e, eyeGlow: 1.2 - 0.6 * e, shakeX: 6 * Math.sin(c.lt * 60) * (1 - EASE.smooth(clamp(c.lt / 0.6))), waveP: c.t * 3, tailUp: 0.4 * e }; },
    hurt: (c) => { const f = Math.sin(c.lt * 28) * Math.exp(-c.lt * 2.4); return { rear: 0.7 + 0.1 * f, reach: 100, headRot: -12 + 8 * f, jaw: 0.5 + 0.2 * f, hood: 0.9, hurt: 1, eyeGlow: 0.9, shakeX: 5 * f, waveP: c.t * 6, waveA: 40, tailUp: 0.25, tongue: 0.3 }; },
    sink: (c) => Object.assign(KO(c.u, [[0, { rear: 0.85, reach: 140, headRot: 0, hood: 0.7, eyeGlow: 1.2 }], [0.35, { rear: 0.45, reach: 200, headRot: 22, hood: 0.3, eyeGlow: 0.7, jaw: 0.1 }], [0.75, { sink: 0.5, rear: 0.2, headRot: 10, eyeGlow: 0.4 }], [1, { sink: 1, rear: 0.1, headRot: 0, eyeGlow: 0.2 }]], 'inOut'), { waveP: c.t * 2.4, waveA: 28 }),
    talk: (c) => { const a = c.amp || 0; return { rear: 0.55 + 0.02 * Math.sin(c.t * 1.4), reach: 150, headRot: 4 + 3 * Math.sin(c.t * 1.2), jaw: 0.05 + 0.65 * a, hood: 0.6 + 0.2 * a, tongue: 0.35 * Math.pow(Math.max(0, Math.sin(c.t * 5)), 6) + 0.15 * a, eyeGlow: 1.15, hypno: c.p.hypno || 0, sway: 22 * Math.sin(c.t * 1.1), waveP: c.t * 2.6, waveA: 30, hs: 1.04 }; },
  };
  APEP['idle-card'] = (c) => ({ tlen: 400, rear: 0.97 + 0.02 * Math.sin(c.t * 1.3), reach: 90 + 10 * Math.sin(c.t * 0.9), headRot: 6 + 3 * Math.sin(c.t * 1.1), hood: 0.95, waveA: 22, waveP: c.t * 2.4, sway: 14 * Math.sin(c.t * 1.2), jaw: 0.08, tongue: 0.8 * Math.pow(Math.max(0, Math.sin(c.t * 2.2)), 6), eyeGlow: 1.3, tailSwing: 0.4 * Math.sin(c.t * 1.5) });
  APEP.fade = APEP.idle;

  // =============================================================== THOR (Eddic thunder god, ep #003 guardian, screen-RIGHT: flip -1 to face left)
  // Local origin = feet, +x = facing. Red hair + big red beard, short-handled Mjolnir, Megingjord belt (glowing runes), iron gloves (Jarngreipr),
  // Viking-age tunic + grey fur mantle + slate-blue cloak. NOT Marvel (no red cape, no winged helmet, no armour plates).
  // Arm angles: degrees from straight down, + = forward/up (180 = straight up). The hammer continues along the forearm (head at the far end).
  function buildThor() {
    const rig = newRig(); const root = $('g'); const lift = $('g', {}, root);
    const TUN = rgb(64, 86, 134), TUND = rgb(40, 54, 88), TUNL = rgb(106, 132, 184), WOOL = rgb(96, 88, 78), WOOLD = rgb(66, 60, 54), LEA = rgb(108, 72, 46), LEAD = rgb(66, 43, 28), FURC = rgb(170, 154, 134), FURD = rgb(112, 100, 88);
    const SKIN = rgb(234, 186, 150), SKIND = rgb(198, 144, 112), HAIR = rgb(206, 64, 28), HAIRD = rgb(146, 38, 16), HAIRL = rgb(246, 124, 56), STEEL = rgb(142, 152, 170), STEELD = rgb(76, 84, 102), STEELL = rgb(208, 220, 236), GOLD = rgb(255, 208, 96), CLK = rgb(46, 60, 98), CLKL = rgb(88, 68, 56);
    rig.skin = [];
    const skin = (el, base) => { rig.skin.push([el, base]); return el; };
    const body = joint(lift, 0, -215); rig.body = body; const B = body.c;
    rig.cloak = $('path', { fill: CLK }, B); G.reg(rig.cloak, CLK); rig.cloak2 = $('path', { fill: CLKL }, B); G.reg(rig.cloak2, CLKL);
    const leg = (hx, wool, boot) => { const th = joint(B, hx, -215); limb(th.c, [hx, -215], [hx, -112], 58, 48, wool); const sh = joint(th.c, hx, -112); limb(sh.c, [hx, -112], [hx, -36], 46, 40, wool);
      for (let k = 0; k < 3; k++) poly(sh.c, [[hx - 21, -102 + k * 17], [hx + 21, -102 + k * 17], [hx + 21, -96 + k * 17], [hx - 21, -96 + k * 17]], LEAD);
      poly(sh.c, [[hx - 22, -72], [hx + 22, -72], [hx + 24, -32], [hx + 64, -12], [hx + 64, 2], [hx - 24, 2]], boot); ell(sh.c, hx, -72, 28, 12, FURC); ell(sh.c, hx, -66, 26, 8, FURD);
      return { th, sh }; };
    rig.lB = leg(-26, WOOLD, LEAD); rig.lF = leg(26, WOOL, LEA);
    // ---- arms
    const arm = (sx, sy, parent, front, withHammer) => {
      const up = joint(parent, sx, sy); limb(up.c, [sx, sy], [sx, sy + 108], 52, 44, front ? TUN : TUND); poly(up.c, [[sx - 22, sy + 94], [sx + 22, sy + 94], [sx + 21, sy + 108], [sx - 21, sy + 108]], LEAD);
      const fo = joint(up.c, sx, sy + 108); const n0 = rig.fills.length; limb(fo.c, [sx, sy + 108], [sx, sy + 200], 40, 34, front ? SKIN : SKIND); rig.fills.slice(n0).forEach(([el, cc]) => skin(el, cc));
      poly(fo.c, [[sx - 22, sy + 132], [sx + 22, sy + 132], [sx + 24, sy + 204], [sx - 24, sy + 204]], front ? STEEL : STEELD); poly(fo.c, [[sx - 22, sy + 132], [sx - 8, sy + 132], [sx - 8, sy + 204], [sx - 24, sy + 204]], STEELL, { opacity: 0.5 });
      for (const dy of [140, 170]) poly(fo.c, [[sx - 24, sy + dy], [sx + 24, sy + dy], [sx + 24, sy + dy + 5], [sx - 24, sy + dy + 5]], STEELD); ell(fo.c, sx, sy + 156, 5, 5, GOLD);
      ell(fo.c, sx, sy + 214, 24, 27, front ? STEEL : STEELD); poly(fo.c, [[sx - 20, sy + 204], [sx + 20, sy + 204], [sx + 22, sy + 212], [sx - 22, sy + 212]], STEELD); for (const dx of [-12, 0, 12]) ell(fo.c, sx + dx, sy + 226, 6, 7, STEELL, { opacity: 0.8 });
      return { up, fo, sx, sy };
    };
    rig.aL = arm(-72, -425, B, false);
    // ---- torso
    poly(B, [[-88, -440], [88, -440], [96, -400], [66, -250], [80, -160], [-80, -160], [-66, -250], [-96, -400]], TUN);
    poly(B, [[-88, -440], [-20, -440], [-34, -250], [-66, -250], [-96, -400]], TUND, { opacity: 0.5 });
    poly(B, [[-80, -184], [80, -184], [82, -160], [-82, -160]], LEAD); for (let x = -64; x <= 64; x += 32) ell(B, x, -172, 5, 5, GOLD);
    poly(B, [[56, -440], [80, -420], [-34, -246], [-62, -262]], LEA); ell(B, 54, -418, 7, 7, GOLD);
    poly(B, [[-30, -440], [30, -440], [0, -378]], SKIND);
    // belt (Megingjord)
    rig.beltG = $('ellipse', { cx: 0, cy: -272, rx: 130, ry: 56, fill: 'url(#gGold)', opacity: 0.2 }, B);
    poly(B, [[-72, -296], [72, -296], [76, -248], [-76, -248]], LEA); poly(B, [[-72, -296], [72, -296], [72, -286], [-72, -286]], rgb(140, 98, 62));
    poly(B, [[-28, -302], [28, -302], [30, -244], [-30, -244]], STEELD); poly(B, [[-22, -296], [22, -296], [22, -250], [-22, -250]], STEEL); ell(B, 0, -273, 10, 10, STEELL);
    rig.runes = $('path', { d: 'M-64 -282 l8 -10 l8 10 M-62 -262 l6 0 l0 12 M-46 -280 l10 24 M-40 -280 l-10 24 M44 -282 l8 -10 l8 10 M46 -262 l6 0 l0 12 M62 -280 l-10 24 M56 -280 l10 24', stroke: GOLD, 'stroke-width': 4.5, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, B);
    rig.runesW = $('path', { d: 'M-14 -290 l14 -8 l14 8 l-14 38 z', stroke: GOLD, 'stroke-width': 3.5, fill: 'none', 'stroke-linejoin': 'round' }, B);
    rig.aR = arm(70, -425, B, true);
    // hammer: pivot at the front hand, head at the far end of the forearm direction
    const hx = rig.aR.sx, hy = rig.aR.sy + 214, hmJ = joint(rig.aR.fo.c, hx, hy); rig.hmJ = hmJ; rig.hm = hmJ.g; const Hm = hmJ.c;
    poly(Hm, [[hx - 9, hy - 40], [hx + 9, hy - 40], [hx + 9, hy + 118], [hx - 9, hy + 118]], LEA); for (let k = 0; k < 5; k++) poly(Hm, [[hx - 10, hy - 30 + k * 16], [hx + 10, hy - 30 + k * 16], [hx + 10, hy - 25 + k * 16], [hx - 10, hy - 25 + k * 16]], LEAD);
    ell(Hm, hx, hy - 42, 14, 10, GOLD); $('path', { d: `M${hx} ${hy - 48} q-34 -26 -12 -58 q22 -24 30 6`, stroke: LEAD, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, Hm);
    const hcx = hx, hcy = hy + 158; rig.hcx = hcx; rig.hcy = hcy;
    rig.hglow = $('circle', { cx: hcx, cy: hcy, r: 130, fill: 'url(#gBlue)', opacity: 0 }, Hm);
    poly(Hm, [[hcx - 78, hcy - 50], [hcx + 78, hcy - 50], [hcx + 88, hcy - 36], [hcx + 88, hcy + 36], [hcx + 78, hcy + 50], [hcx - 78, hcy + 50], [hcx - 88, hcy + 36], [hcx - 88, hcy - 36]], STEEL);
    poly(Hm, [[hcx - 78, hcy - 50], [hcx + 78, hcy - 50], [hcx + 66, hcy - 34], [hcx - 66, hcy - 34]], STEELL); poly(Hm, [[hcx + 66, hcy - 34], [hcx + 78, hcy - 50], [hcx + 88, hcy - 36], [hcx + 88, hcy + 36], [hcx + 78, hcy + 50], [hcx + 66, hcy + 34]], STEELD);
    poly(Hm, [[hcx - 88, hcy - 36], [hcx - 78, hcy - 50], [hcx - 66, hcy - 34], [hcx - 66, hcy + 34], [hcx - 78, hcy + 50], [hcx - 88, hcy + 36]], rgb(110, 120, 140));
    poly(Hm, [[hx - 14, hcy - 54], [hx + 14, hcy - 54], [hx + 14, hcy - 44], [hx - 14, hcy - 44]], GOLD);
    rig.hrune = $('path', { d: `M${hcx - 52} ${hcy - 14} l16 -14 l16 14 l-16 14 z M${hcx} ${hcy - 20} l0 40 M${hcx + 20} ${hcy - 18} l16 36 M${hcx + 52} ${hcy - 18} l-16 36`, stroke: '#bfe6ff', 'stroke-width': 4.5, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.35 }, Hm);
    rig.crkH = [0, 1, 2].map(() => $('polyline', { fill: 'none', stroke: '#e4f6ff', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 }, Hm));
    // ---- mantle (grey fur) + neck
    skin(poly(B, [[-26, -472], [26, -472], [30, -440], [-30, -440]], SKIND), SKIND);
    const mant = [[-104, -412], [-98, -440], [-82, -434], [-76, -458], [-58, -450], [-44, -470], [-26, -454], [0, -472], [26, -454], [44, -470], [58, -450], [76, -458], [82, -434], [98, -440], [104, -412], [116, -380], [92, -372], [98, -348], [72, -352], [62, -328], [32, -352], [0, -334], [-32, -352], [-62, -328], [-72, -352], [-98, -348], [-92, -372], [-116, -380]];
    poly(B, mant, FURD); poly(B, mant.map((q) => [q[0] * 0.93, -400 + (q[1] + 400) * 0.9 - 4]), FURC);
    for (let i = 0; i < 9; i++) poly(B, [[-80 + i * 20, -420], [-72 + i * 20, -392], [-66 + i * 20, -420]], FURD, { opacity: 0.55 });
    // ---- head
    const hd = joint(B, 0, -450); rig.head = hd; const Hc = hd.c;
    const hairB = joint(Hc, 0, -545); rig.hairB = hairB;
    poly(hairB.c, [[-62, -572], [54, -578], [74, -540], [82, -470], [94, -420], [72, -392], [44, -440], [-46, -440], [-78, -392], [-92, -428], [-82, -500]], HAIRD);
    poly(hairB.c, [[-70, -470], [-60, -420], [-84, -400], [-88, -440]], HAIR); poly(hairB.c, [[78, -470], [70, -418], [92, -398], [92, -440]], HAIR);
    skin(ell(Hc, -46, -510, 9, 14, SKIND), SKIND);
    skin(ell(Hc, 6, -512, 50, 60, SKIN), SKIN); skin(ell(Hc, 22, -496, 22, 40, SKIN, { opacity: 0.0 }), SKIN);
    skin(poly(Hc, [[-2, -520], [18, -520], [26, -496], [4, -494]], SKIND), SKIND);
    rig.venomV = $('g', { opacity: 0 }, Hc); for (const d of ['M-30 -540 q8 14 -2 30 q-6 10 4 22', 'M40 -534 q-10 16 2 30 q8 12 -4 26', 'M-4 -560 q4 14 -4 24']) $('path', { d, stroke: '#7fd04a', 'stroke-width': 3.5, fill: 'none', 'stroke-linecap': 'round' }, rig.venomV);
    const beard = joint(Hc, 6, -476); rig.beard = beard;
    poly(beard.c, [[-48, -504], [58, -504], [66, -464], [56, -424], [34, -384], [8, -352], [-16, -384], [-42, -424], [-58, -464]], HAIR);
    poly(beard.c, [[-30, -470], [-18, -470], [-14, -380], [-28, -392]], HAIRL, { opacity: 0.8 }); poly(beard.c, [[20, -470], [32, -470], [30, -392], [18, -380]], HAIRL, { opacity: 0.8 }); poly(beard.c, [[-6, -440], [6, -440], [8, -358], [-4, -362]], HAIRD);
    for (const bx of [-18, 26]) { poly(beard.c, [[bx - 7, -378], [bx + 7, -378], [bx + 4, -318], [bx - 3, -318]], HAIRD); ell(beard.c, bx, -366, 8, 5, GOLD); ell(beard.c, bx, -322, 6, 8, HAIR); }
    rig.mouth = ell(Hc, 8, -476, 16, 4, rgb(54, 18, 18)); rig.teeth = poly(Hc, [[-6, -480], [22, -480], [22, -474], [-6, -474]], rgb(246, 240, 226));
    rig.mou = joint(Hc, 8, -482);
    poly(rig.mou.c, [[-44, -494], [8, -500], [60, -494], [72, -482], [40, -476], [8, -484], [-22, -476], [-56, -482]], HAIR); poly(rig.mou.c, [[-40, -490], [8, -495], [56, -490], [40, -484], [8, -490], [-24, -484]], HAIRL, { opacity: 0.55 });
    // eyes
    rig.eyes = []; const mkEye = (cx, cy) => { const gl = $('circle', { cx, cy, r: 24, fill: 'url(#gBlue)', opacity: 0.5 }, Hc); const e = joint(Hc, cx, cy); const w = ell(e.c, cx, cy, 11, 9, rgb(240, 250, 255)); const ir = ell(e.c, cx + 2, cy, 6.5, 7.5, rgb(150, 218, 255)); G.reg(ir, rgb(150, 218, 255)); ell(e.c, cx + 3, cy, 3, 4, rgb(16, 20, 40)); ell(e.c, cx - 1, cy - 3, 2, 2, '#fff'); rig.eyes.push({ gl, e, ir }); };
    mkEye(-14, -520); mkEye(30, -520);
    rig.browL = joint(Hc, -18, -528); poly(rig.browL.c, [[-40, -542], [-2, -524], [-2, -513], [-40, -530]], HAIRD); rig.browR = joint(Hc, 34, -528); poly(rig.browR.c, [[48, -542], [10, -524], [10, -513], [48, -530]], HAIRD);
    // front hair + leather band (no winged helmet)
    poly(Hc, [[-60, -556], [-42, -594], [-22, -566], [0, -604], [18, -568], [42, -598], [54, -562], [64, -540], [46, -538], [26, -554], [6, -542], [-14, -554], [-34, -540], [-52, -536]], HAIR);
    poly(Hc, [[-56, -548], [58, -552], [60, -540], [-56, -536]], LEA); ell(Hc, 4, -544, 6, 6, GOLD);
    poly(Hc, [[-8, -588], [10, -594], [22, -566], [4, -566]], HAIRL, { opacity: 0.7 });
    // lightning arcs around the body
    rig.crkB = [0, 1, 2, 3].map(() => $('polyline', { fill: 'none', stroke: '#e4f6ff', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 }, B));
    rig.mk = {}; const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('head', Hc, 6, -512); mk('eye', Hc, 8, -520); mk('mouth', Hc, 8, -476); mk('hand', rig.aR.fo.c, hx, hy); mk('hammer', Hm, hcx, hcy); mk('body', B, 0, -300);
    rig.root = root;
    rig.N = { bodyY: 0, bodyRot: 0, shakeX: 0, shakeY: 0, sx: 1, sy: 1, head: 0, aL: [-14, -8], aR: [18, 22], lF: [4, 2], lB: [-4, -2], hammer: 1, hAng: -18, hglow: 0, crackle: 0, eye: 1, eyeGlow: 1, belt: 0.35, mouth: 0, brow: 0, beard: 0, hair: 0, cloak: 1, trail: 0, lift: 0, venom: 0 };
    const FRn = (t) => Math.floor(t * 30);
    const zig = (x0, y0, x1, y1, n, amp, sd) => { const pts = []; for (let i = 0; i <= n; i++) { const s = i / n, nx = -(y1 - y0), ny = (x1 - x0), L = Math.hypot(nx, ny) || 1, o = (i === 0 || i === n ? 0 : (hash(sd + i * 7.3) - 0.5) * 2 * amp); pts.push([x0 + (x1 - x0) * s + nx / L * o, y0 + (y1 - y0) * s + ny / L * o]); } return pts.map((q) => f2(q[0]) + ',' + f2(q[1])).join(' '); };
    rig.apply = (P, t) => {
      body.set(P.bodyRot, P.sx, P.sy, P.shakeX, P.bodyY + P.shakeY);
      for (const [L, a] of [[rig.lF, P.lF], [rig.lB, P.lB]]) { L.th.set(-a[0]); L.sh.set(-(a[1] - a[0])); }
      for (const [A, a] of [[rig.aL, P.aL], [rig.aR, P.aR]]) { A.up.set(-a[0]); A.fo.set(-(a[1] - a[0])); }
      rig.hmJ.set(P.hAng); rig.hm.setAttribute('display', P.hammer > 0.02 ? 'inline' : 'none'); rig.hm.setAttribute('opacity', f2(clamp(P.hammer)));
      const hg = clamp(P.hglow + P.crackle * 0.5); rig.hglow.setAttribute('opacity', f2(hg * (0.75 + 0.25 * Math.sin(t * 40)))); rig.hrune.setAttribute('opacity', f2(0.3 + 0.7 * clamp(P.hglow + P.crackle)));
      hd.set(P.head + 0.6 * Math.sin(t * 1.3), 1.14, 1.14);
      beard.set(P.beard + 2.2 * Math.sin(t * 1.7), 1, 1 + 0.03 * P.mouth, 0, 0); rig.hairB.set(P.hair + 1.6 * Math.sin(t * 1.4 + 1));
      const mo = clamp(P.mouth, 0, 1.2); rig.mouth.setAttribute('ry', f2(3 + mo * 15)); rig.mouth.setAttribute('cy', f2(-476 + mo * 6)); rig.teeth.setAttribute('opacity', mo > 0.25 ? 1 : 0); rig.mou.set(0, 1, 1, 0, -mo * 1.5);
      const bl = P.eye * (1 - blink(t, 3.7)); rig.eyes.forEach((E, i) => { E.e.set(0, 1, Math.max(0.08, bl)); E.gl.setAttribute('r', f2(24 * P.eyeGlow)); E.gl.setAttribute('opacity', f2(clamp(0.1 + 0.35 * P.eyeGlow))); E.ir.setAttribute('fill', G.mixc(rgb(150, 218, 255), rgb(150, 190, 90), clamp(P.venom))); });
      rig.browL.set(P.brow * 5, 1, 1, 0, P.brow * 5); rig.browR.set(-P.brow * 5, 1, 1, 0, P.brow * 5);
      const bg = clamp(P.belt, 0, 2.2); rig.beltG.setAttribute('opacity', f2(clamp(bg * 0.45) * (0.8 + 0.2 * Math.sin(t * 9)))); rig.runes.setAttribute('stroke', G.mixc(rgb(255, 196, 80), '#ffffff', clamp(bg - 1) * 0.8)); rig.runes.setAttribute('opacity', f2(0.35 + 0.65 * clamp(bg))); rig.runes.setAttribute('stroke-width', f2(4 + 1.5 * clamp(bg - 1, 0, 1))); rig.runesW.setAttribute('opacity', f2(0.3 + 0.7 * clamp(bg)));
      // cloak
      const tr = P.trail, fl = P.cloak * 7, f = (i) => fl * Math.sin(t * 3.1 + i * 1.7) - P.lift * (1 + i * 0.5) * 20;
      const cp = [[-24, -440], [-96, -432], [-122 - 0.3 * tr, -300], [-148 - tr, -136 + f(0)], [-122 - 0.8 * tr, -104 + f(1)], [-88 - 0.6 * tr, -128 + f(2)], [-56 - 0.4 * tr, -98 + f(3)], [-20, -132 + f(4) * 0.4], [-8, -300]];
      rig.cloak.setAttribute('d', 'M' + cp.map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L') + 'Z');
      rig.cloak2.setAttribute('d', 'M' + [cp[1], cp[2], cp[3], cp[4], [cp[4][0] + 22, cp[4][1] - 30], [cp[2][0] + 22, cp[2][1]]].map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L') + 'Z');
      // crackle
      const fr = FRn(t), cr = clamp(P.crackle);
      rig.crkH.forEach((e, i) => { const a = hash(fr * 3 + i) * 6.283, a2 = a + 0.9 + hash(fr + i * 5), r0 = 52, r1 = 118 + 40 * hash(fr * 2 + i); e.setAttribute('points', zig(rig.hcx + Math.cos(a) * r0, rig.hcy + Math.sin(a) * r0 * 0.7, rig.hcx + Math.cos(a2) * r1, rig.hcy + Math.sin(a2) * r1 * 0.8, 6, 16, fr * 11 + i)); e.setAttribute('opacity', f2(cr > 0.02 && hash(fr + i * 9) > 0.15 ? cr : 0)); });
      rig.crkB.forEach((e, i) => { const sx0 = [-70, 70, -30, 40][i] + (hash(fr * 4 + i) - 0.5) * 60, sy0 = [-430, -430, -300, -200][i], ex = sx0 + (hash(fr * 5 + i + 3) - 0.5) * 220, ey = sy0 + (hash(fr * 7 + i + 1) - 0.5) * 200 - 40; e.setAttribute('points', zig(sx0, sy0, ex, ey, 5, 14, fr * 13 + i)); e.setAttribute('opacity', f2(cr > 0.3 && hash(fr + i * 17) > 0.35 ? clamp(cr) : 0)); });
      // venom: sickly skin + green veins
      const v = clamp(P.venom); rig.skin.forEach(([el, base]) => el.setAttribute('fill', v > 0 ? G.mixc(base, rgb(150, 178, 110), v * 0.65) : base)); rig.venomV.setAttribute('opacity', f2(v));
    };
    return rig;
  }
  const THOR = {
    idle: (c) => ({ bodyY: 2 * Math.sin(c.t * 2.1), sy: 1 + 0.008 * Math.sin(c.t * 2.1), head: 2 * Math.sin(c.t * 1.2), aL: [-12 + 3 * Math.sin(c.t * 1.5), -6], aR: [20 + 3 * Math.sin(c.t * 1.3), 26 + 4 * Math.sin(c.t * 1.7)], hAng: -18, belt: 0.35, cloak: 1, beard: 3 * Math.sin(c.t * 1.1), crackle: 0.08 * Math.max(0, Math.sin(c.t * 0.8)), lF: [6, 3], lB: [-6, -3] }),
    'land-hero': (c) => KO(c.u, [[0, { bodyY: -20, aL: [150, 160], aR: [165, 175], lF: [-10, -30], lB: [-24, -50], cloak: 3, lift: 1.4, trail: -30, hAng: -10, eyeGlow: 1.8, mouth: 0.6, head: -8, crackle: 0.5 }],
      [0.4, { bodyY: -10, aL: [140, 150], aR: [155, 165], lF: [0, -10], lB: [-10, -30], lift: 1.4 }],
      [0.5, { bodyY: 98, bodyRot: 10, head: 18, aL: [30, 60], aR: [50, 70], lF: [74, 6], lB: [-8, -86], cloak: 2, lift: 0.1, trail: 40, mouth: 0.2, crackle: 1, hglow: 1, shakeY: 6 }],
      [0.7, { bodyY: 92, bodyRot: 8, head: 8, crackle: 0.6, shakeY: 0 }],
      [1, { bodyY: 2, bodyRot: 0, head: 0, aL: [-14, -8], aR: [22, 26], lF: [6, 3], lB: [-6, -3], cloak: 1, lift: 0, trail: 0, mouth: 0, crackle: 0.2, hglow: 0.3, eyeGlow: 1.2, hAng: -18 }]], 'inOut'),
    walk: (c) => { const sp = c.p.speed || 1.0, f = 2 * Math.PI * sp * c.lt; return { bodyY: 3 * Math.abs(Math.sin(f)), bodyRot: 2, head: 2 * Math.sin(f), lF: legPh(f, 2, 24, 24), lB: legPh(f + Math.PI, 2, 24, 24), aL: [-22 * Math.sin(f) - 6, -16 * Math.sin(f)], aR: [18 + 10 * Math.sin(f), 22 + 10 * Math.sin(f)], trail: 20, cloak: 1.4, beard: 5 * Math.sin(f) }; },
    run: (c) => { const sp = c.p.speed || 2.2, f = 2 * Math.PI * sp * c.lt; return { bodyY: 6 * Math.abs(Math.sin(f)) - 8, bodyRot: 10, head: 4 - 4 * Math.sin(f), lF: legPh(f, 6, 52, 58), lB: legPh(f + Math.PI, 6, 52, 58), aL: [-50 * Math.sin(f), -80 * Math.sin(f) - 20], aR: [32 + 16 * Math.sin(f), 52 + 14 * Math.sin(f)], hAng: -50, trail: 90, cloak: 2.4, beard: 12, hair: 10, eyeGlow: 1.4, mouth: 0.25, brow: 1 }; },
    'throw-hammer': (c) => KO(c.u, [[0, { bodyRot: 0, aL: [-14, -8], aR: [30, 34], lF: [6, 3], lB: [-6, -3], hammer: 1, hAng: -18, brow: 1, eyeGlow: 1.4 }],
      [0.28, { bodyRot: -12, head: -6, aL: [60, 80], aR: [196, 222], lF: [14, 6], lB: [-20, -26], hAng: -4, crackle: 1, hglow: 1, brow: 1, mouth: 0.4, eyeGlow: 1.8, cloak: 2, trail: -20 }],
      [0.5, { bodyRot: 14, head: 6, aL: [-40, -30], aR: [96, 90], lF: [30, 16], lB: [-24, -30], hAng: 0, hammer: 1, mouth: 0.8, trail: 60 }],
      [0.56, { hammer: 0, crackle: 0.5 }],
      [0.8, { bodyRot: 10, aR: [92, 88], hammer: 0, crackle: 0, hglow: 0 }],
      [1, { bodyRot: 4, aL: [-14, -8], aR: [70, 62], hammer: 0, lF: [14, 8], lB: [-12, -8], mouth: 0.1, trail: 0 }]], 'inOut'),
    'catch-hammer': (c) => KO(c.u, [[0, { bodyRot: 4, aR: [96, 90], aL: [-20, -14], hammer: 0, lF: [14, 8], lB: [-12, -8], eyeGlow: 1.2 }],
      [0.22, { aR: [100, 94], hammer: 0 }], [0.28, { hammer: 1, hglow: 1, crackle: 1, bodyRot: -6, aR: [66, 60], shakeX: 6, eyeGlow: 1.8 }],
      [0.5, { aR: [40, 40], bodyRot: -2, shakeX: 0, crackle: 0.6, hglow: 0.6, mouth: 0.3 }], [1, { aR: [22, 26], bodyRot: 0, lF: [6, 3], lB: [-6, -3], crackle: 0.2, hglow: 0.2, aL: [-12, -6], hAng: -18, mouth: 0 }]], 'inOut'),
    swing: (c) => KO(c.u, [[0, { bodyRot: 0, aR: [22, 26], aL: [-14, -8], lF: [6, 3], lB: [-6, -3] }], [0.32, { bodyRot: -14, head: -8, aR: [176, 198], aL: [150, 170], lF: [10, 4], lB: [-16, -20], hAng: -4, crackle: 0.8, hglow: 1, brow: 1, mouth: 0.5, cloak: 2, trail: -20, eyeGlow: 1.8 }],
      [0.5, { bodyRot: 16, head: 8, aR: [74, 62], aL: [60, 80], lF: [34, 20], lB: [-24, -30], hAng: 0, crackle: 1, mouth: 0.9, trail: 80, shakeX: 4 }], [0.66, { bodyRot: 12, aR: [70, 58], shakeX: 0 }], [1, { bodyRot: 4, aR: [40, 40], aL: [-14, -8], lF: [10, 6], lB: [-8, -6], crackle: 0.3, mouth: 0.1, hAng: -18, trail: 0 }]], 'inOut'),
    'lightning-call': (c) => { const e = env(c.lt, 0.35); return { bodyRot: -5 * e, head: -22 * e + 2 * Math.sin(c.t * 1.3), aR: [lerp(22, 172, e), lerp(26, 178, e)], aL: [lerp(-14, 40, e), lerp(-8, 60, e)], lF: [6 + 14 * e, 3 + 10 * e], lB: [-6 - 14 * e, -3 - 14 * e], hAng: -2, hglow: e, crackle: e, eyeGlow: 1 + 1.0 * e, belt: 0.4 + 0.9 * e, mouth: 0.5 * e, brow: e, cloak: 2.2 * e + 1, trail: 20 * e, lift: 0.6 * e, hair: 8 * e, beard: 8 * e, shakeX: 1.2 * e * Math.sin(c.lt * 50) }; },
    'belt-power': (c) => { const e = env(c.lt, 0.25), p = 0.5 + 0.5 * Math.sin(c.lt * 14); return { bodyRot: -2 * e, bodyY: -4 * e, sx: 1 + 0.05 * e + 0.015 * p * e, sy: 1 + 0.05 * e + 0.015 * p * e, head: -8 * e, aR: [lerp(22, 24, e), lerp(26, 70 , e)], aL: [lerp(-14, -26, e), lerp(-8, 56, e)], lF: [6 + 16 * e, 3 + 14 * e], lB: [-6 - 16 * e, -3 - 14 * e], hAng: -6, belt: 0.4 + 1.8 * e, crackle: 0.9 * e, hglow: 0.8 * e, eyeGlow: 1 + 1.1 * e, mouth: 0.55 * e, brow: e, cloak: 2.4 * e + 1, trail: 30 * e, hair: 9 * e, beard: 9 * e, shakeX: 2 * e * Math.sin(c.lt * 45) }; },
    block: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.14)), w = Math.sin(c.lt * 40) * (1 - 0.6 * clamp(c.lt / c.dur)); return { bodyRot: -8 * e, bodyY: 10 * e, head: 6 * e, aR: [100 * e + 22 * (1 - e), 120 * e + 26 * (1 - e)], aL: [70 * e - 14 * (1 - e), 110 * e - 8 * (1 - e)], hAng: -80 * e - 18 * (1 - e), lF: [20 * e + 6, 14 * e + 3], lB: [-24 * e - 6, -20 * e - 3], crackle: 0.9 * e, hglow: 0.8 * e, brow: e, mouth: 0.5 * e, eyeGlow: 1.6, shakeX: 2.5 * w * e, trail: -20 * e }; },
    strangled: (c) => { const tr = Math.sin(c.lt * 31), e = env(c.lt, 0.3); return { bodyRot: -3 * e, bodyY: 6 * e, head: -20 * e + 3 * tr, aR: [lerp(22, 140, e) + 4 * tr, lerp(26, 150, e) + 4 * tr], aL: [lerp(-14, -90, e) - 4 * tr, lerp(-8, -100, e) - 4 * tr], hAng: -4, mouth: 0.7 * e, eye: 1 - 0.45 * e, eyeGlow: 1.0 + 0.4 * Math.sin(c.lt * 9), brow: e, belt: 0.5 + 0.7 * (0.5 + 0.5 * Math.sin(c.lt * 7)), crackle: 0.4 * e * (0.5 + 0.5 * Math.sin(c.lt * 5)), venom: 0.15 * e, shakeX: 2.5 * tr * e, shakeY: 1.4 * Math.sin(c.lt * 37) * e, lF: [10 + 4 * tr, 8], lB: [-10 - 4 * tr, -8], cloak: 2, beard: 6 * tr }; },
    'stagger-venom': (c) => { const e = env(c.lt, 0.4), w = Math.sin(c.lt * 3.4); return { bodyRot: -6 * e + 8 * w * e, bodyY: 16 * e, head: 26 * e + 6 * w, aR: [lerp(22, 12, e), lerp(26, 8, e)], aL: [-8 + 14 * w, 6 + 10 * w], hAng: -2, lF: [8 + 12 * w, 4 + 14 * Math.max(0, w)], lB: [-10 - 10 * w, -6 - 14 * Math.max(0, -w)], venom: 0.95 * e, eyeGlow: 1 - 0.55 * e, eye: 1 - 0.3 * e, mouth: 0.25 * e + 0.1 * Math.sin(c.lt * 6), brow: 0.4 * e, belt: 0.35 - 0.2 * e + 0.15 * Math.max(0, Math.sin(c.lt * 6)), crackle: 0.1 * Math.max(0, Math.sin(c.lt * 8)), cloak: 0.4, trail: -10 * e, beard: -6 * e, hair: -6 * e, shakeX: 1.2 * Math.sin(c.lt * 23) * e }; },
    kneel: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.45)); return { bodyY: 112 * e, bodyRot: 8 * e, head: 22 * e + 2 * Math.sin(c.t * 2.4), aR: [lerp(22, 30, e), lerp(26, 10, e)], aL: [lerp(-14, 52, e), lerp(-8, 22, e)], hAng: lerp(-18, 4, e), lF: [lerp(6, 90, e), lerp(3, 0, e)], lB: [lerp(-6, 6, e), lerp(-3, -88, e)], eyeGlow: 1 - 0.4 * e, eye: 1 - 0.35 * e, mouth: 0.2 * e, venom: 0.9 * e, belt: 0.2, cloak: 0.3, trail: -20 * e, shakeX: 1.4 * Math.sin(c.lt * 15) * e, beard: 4 * Math.sin(c.t * 2) }; },
    recoil: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.16)) * (1 - 0.5 * EASE.smooth(clamp((c.lt - 0.2) / 0.6))); return { bodyRot: -14 * e, head: -12 * e, aL: [-14 - 30 * e, -8], aR: [22 + 30 * e, 26 + 20 * e], lF: [6 + 12 * e, 3 + 10 * e], lB: [-6 - 16 * e, -3], mouth: 0.8 * e, brow: e, trail: -40 * e, shakeX: 4 * Math.sin(c.lt * 60) * (1 - EASE.smooth(clamp(c.lt / 0.6))), crackle: 0.5 * e }; },
    talk: (c) => { const a = c.amp || 0; return { bodyY: 1.5 * Math.sin(c.t * 2), head: 2 * Math.sin(c.t * 1.5) - 2 * a, mouth: 0.08 + 0.75 * a, brow: 0.5 * a, aL: [-12, -6], aR: [20 + 3 * Math.sin(c.t * 1.3), 26], hAng: -18, belt: 0.4, beard: 4 * a + 2 * Math.sin(c.t * 1.2), venom: c.p.venom || 0, eyeGlow: c.p.eyeGlow === undefined ? 1.1 : c.p.eyeGlow, bodyRot: c.p.venom ? 3 : 0, crackle: 0.1 }; },
  };
  THOR.fade = THOR.idle;

  // ================================================================== TYPHON (Titan-grade overhaul: volcanic basalt musculature with glowing magma fissures, 12 articulated dragon/serpent heads, intertwined giant scaled serpent coils + lower vipers, massive flaming storm wings, horned demon-titan main head)
  let _rigUid = 0;
  function buildTyphon() {
    const uid = ++_rigUid;
    const rig = newRig();
    const root = $('g'); rig.root = root; rig.mk = {};
    const defs = $('defs', {}, root);
    const mkRad = (id, stops) => { const g = $('radialGradient', { id: `${id}_${uid}` }, defs); stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, g)); return `url(#${id}_${uid})`; };
    const mkLin = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => { const g = $('linearGradient', { id: `${id}_${uid}`, x1, y1, x2, y2 }, defs); stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a === undefined ? 1 : a }, g)); return `url(#${id}_${uid})`; };
    const gLava = mkRad('tyLava', [[0, '#fff4b8', 1], [0.3, '#ff8c24', 0.85], [0.65, '#e82e0a', 0.4], [1, '#7a0a00', 0]]);
    const gEye = mkRad('tyEye', [[0, '#fffbe0', 1], [0.35, '#ffae28', 0.85], [0.7, '#ff340a', 0.35], [1, '#ff2000', 0]]);
    const gWingF = mkLin('tyWF', [[0, '#140c10', 1], [0.55, '#2b1414', 1], [0.85, '#b82a0c', 1], [1, '#ff9a24', 1]], 0, 0, 1, 0.3);
    const gWingB = mkLin('tyWB', [[0, '#0d070a', 1], [0.6, '#210e10', 1], [0.88, '#96200a', 1], [1, '#ff7a1c', 1]], 1, 0, 0, 0.3);

    const BAS = rgb(32, 26, 30), BASD = rgb(16, 13, 18), BASM = rgb(48, 38, 44), BASL = rgb(74, 58, 64);
    const OBS = rgb(22, 17, 26), OBSH = rgb(58, 44, 62), BEL = rgb(78, 42, 34);
    const MAG = rgb(255, 78, 18), MAGD = rgb(196, 34, 8), MAGL = rgb(255, 206, 78), HOT = rgb(255, 246, 196);
    const CLAW = rgb(244, 214, 152), HORN = rgb(26, 18, 22), HORNL = rgb(88, 62, 54);
    const pathR = (p, d, fill, extra) => G.reg($('path', Object.assign({ d, fill }, extra || {}), p), fill);
    const Pstr = (pts) => pts.map((q) => f2(q[0]) + ',' + f2(q[1])).join(' ');

    const body = joint(root, 0, -240); rig.body = body; const B = body.c;

    // ---- MASSIVE FLAMING STORM WINGS (2 layered tiers per side, tattered demon/eagle feathers with burning rims)
    const mkWing = (sx, sy, dir, isFront) => {
      const w = joint(B, sx, sy);
      const wg = w.c, colMain = isFront ? BAS : BASD, colEdge = isFront ? gWingF : gWingB;
      // back fiery aura feather silhouette
      const outer = `M${sx} ${sy} C${sx + dir * 110} ${sy - 210} ${sx + dir * 240} ${sy - 320} ${sx + dir * 415} ${sy - 295}`
        + ` C${sx + dir * 375} ${sy - 235} ${sx + dir * 388} ${sy - 205} ${sx + dir * 440} ${sy - 175}`
        + ` C${sx + dir * 355} ${sy - 145} ${sx + dir * 360} ${sy - 110} ${sx + dir * 395} ${sy - 72}`
        + ` C${sx + dir * 310} ${sy - 75} ${sx + dir * 295} ${sy - 35} ${sx + dir * 335} ${sy + 18}`
        + ` C${sx + dir * 255} ${sy - 10} ${sx + dir * 235} ${sy + 30} ${sx + dir * 260} ${sy + 86}`
        + ` C${sx + dir * 190} ${sy + 48} ${sx + dir * 165} ${sy + 76} ${sx + dir * 175} ${sy + 126}`
        + ` C${sx + dir * 115} ${sy + 78} ${sx + dir * 70} ${sy + 88} ${sx} ${sy + 115} Z`;
      pathR(wg, outer, colMain);
      // burning gradient outer membrane overlay
      $('path', { d: outer, fill: colEdge, opacity: isFront ? 0.72 : 0.58 }, wg);
      // secondary feathered covert tier
      const mid = `M${sx} ${sy + 6} C${sx + dir * 95} ${sy - 155} ${sx + dir * 210} ${sy - 230} ${sx + dir * 320} ${sy - 195}`
        + ` C${sx + dir * 265} ${sy - 140} ${sx + dir * 280} ${sy - 100} ${sx + dir * 295} ${sy - 68}`
        + ` C${sx + dir * 225} ${sy - 68} ${sx + dir * 215} ${sy - 20} ${sx + dir * 228} ${sy + 20}`
        + ` C${sx + dir * 160} ${sy - 12} ${sx + dir * 145} ${sy + 26} ${sx + dir * 148} ${sy + 62}`
        + ` C${sx + dir * 95} ${sy + 32} ${sx + dir * 50} ${sy + 52} ${sx} ${sy + 78} Z`;
      pathR(wg, mid, isFront ? BASM : BAS);
      // wing leading-edge skeletal arm + jagged firebone ribs
      const bone = `M${sx} ${sy} Q${sx + dir * 140} ${sy - 220} ${sx + dir * 340} ${sy - 265} L${sx + dir * 412} ${sy - 292}`;
      $('path', { d: bone, stroke: BASL, 'stroke-width': 15, fill: 'none', 'stroke-linecap': 'round' }, wg);
      $('path', { d: bone, stroke: MAG, 'stroke-width': 4.5, fill: 'none', 'stroke-linecap': 'round', opacity: 0.85 }, wg);
      // flaming feather tips & veins
      const ribs = [
        [dir * 200, -205, dir * 435, -174], [dir * 210, -188, dir * 392, -72],
        [dir * 185, -162, dir * 332, 16], [dir * 145, -120, dir * 256, 84], [dir * 100, -76, dir * 172, 122],
      ];
      const flames = ribs.map(([x0, y0, x1, y1], i) => {
        $('path', { d: `M${sx + x0} ${sy + y0} Q${sx + (x0 + x1) * 0.52} ${sy + (y0 + y1) * 0.45 - 24} ${sx + x1} ${sy + y1}`, stroke: isFront ? MAG : MAGD, 'stroke-width': 4.2, fill: 'none', opacity: 0.8 }, wg);
        return $('path', { d: `M${sx + x1 - dir * 26} ${sy + y1 - 8} Q${sx + x1 + dir * 22} ${sy + y1 - 24} ${sx + x1 + dir * 42} ${sy + y1 + 4} Q${sx + x1 + dir * 6} ${sy + y1 + 14} ${sx + x1 - dir * 26} ${sy + y1 - 8} Z`, fill: i % 2 ? MAGL : MAG, opacity: 0.85 }, wg);
      });
      return { w, flames };
    };
    const wB = mkWing(-52, -415, -1, false); rig.wB = wB.w;
    const wF = mkWing(52, -415, 1, true); rig.wF = wF.w;
    rig.wingFlames = [...wB.flames, ...wF.flames];

    // ---- REAR DRAGON NECKS & HEADS (layer 1 behind shoulders: 6 fierce dark dragon heads)
    const mkDragonHead = (parent, sx, sy, ang, len, sc, dir, rear) => {
      const g = joint(parent, sx, sy);
      const radA = ang * rad;
      const ex = sx + Math.sin(radA) * len, ey = sy - Math.cos(radA) * len;
      const c1x = sx + dir * (44 + sc * 26), c1y = sy - len * 0.42;
      const c2x = ex - dir * (28 + sc * 14), c2y = ey + len * 0.22;
      const neckD = `M${f2(sx)} ${f2(sy)} C${f2(c1x)} ${f2(c1y)} ${f2(c2x)} ${f2(c2y)} ${f2(ex)} ${f2(ey)}`;
      const nkW = 30 * sc;
      // neck base + subtle organic scale chevrons + glowing lava vein
      $('path', { d: neckD, stroke: rear ? BASD : OBS, 'stroke-width': nkW, fill: 'none', 'stroke-linecap': 'round' }, g.c);
      $('path', { d: neckD, stroke: rear ? BAS : OBSH, 'stroke-width': nkW * 0.78, 'stroke-dasharray': `${f2(nkW * 0.1)} ${f2(nkW * 0.22)}`, fill: 'none', opacity: 0.42 }, g.c);
      $('path', { d: neckD, stroke: MAG, 'stroke-width': 3.2 * sc, fill: 'none', opacity: rear ? 0.45 : 0.78 }, g.c);
      $('path', { d: neckD, stroke: MAGL, 'stroke-width': 1.4 * sc, 'stroke-dasharray': `${f2(12 * sc)} ${f2(14 * sc)}`, fill: 'none', opacity: rear ? 0.35 : 0.68 }, g.c);
      // dorsal neck spikes
      for (let k = 1; k <= 4; k++) {
        const u = k / 5, v = 1 - u;
        const px = v * v * v * sx + 3 * v * v * u * c1x + 3 * v * u * u * c2x + u * u * u * ex;
        const py = v * v * v * sy + 3 * v * v * u * c1y + 3 * v * u * u * c2y + u * u * u * ey;
        poly(g.c, [[px - 5 * sc, py], [px + 5 * sc, py], [px - dir * 16 * sc, py - 16 * sc]], rear ? BASD : HORN);
      }
      // detailed horned dragon skull + articulated roaring jaw + fire tongue
      const h = joint(g.c, ex, ey);
      const hc = h.c;
      // back horns
      poly(hc, [[ex - 8 * dir * sc, ey - 14 * sc], [ex - 36 * dir * sc, ey - 38 * sc], [ex - 4 * dir * sc, ey - 24 * sc]], HORN);
      poly(hc, [[ex - 12 * dir * sc, ey - 8 * sc], [ex - 34 * dir * sc, ey - 18 * sc], [ex - 10 * dir * sc, ey - 18 * sc]], HORNL);
      // fiery mouth cavity & flame tongue
      const tongue = $('path', { d: `M${f2(ex + 16 * dir * sc)} ${f2(ey + 6 * sc)} Q${f2(ex + 48 * dir * sc)} ${f2(ey + 4 * sc)} ${f2(ex + 66 * dir * sc)} ${f2(ey - 4 * sc)} Q${f2(ex + 44 * dir * sc)} ${f2(ey + 14 * sc)} ${f2(ex + 16 * dir * sc)} ${f2(ey + 10 * sc)} Z`, fill: MAGL, opacity: 0.85 }, hc);
      // lower jaw
      const jaw = joint(hc, ex - 2 * dir * sc, ey + 6 * sc);
      pathR(jaw.c, `M${f2(ex - 12 * dir * sc)} ${f2(ey + 6 * sc)} L${f2(ex + 44 * dir * sc)} ${f2(ey + 10 * sc)} L${f2(ex + 32 * dir * sc)} ${f2(ey + 24 * sc)} Q${f2(ex + 8 * dir * sc)} ${f2(ey + 25 * sc)} ${f2(ex - 14 * dir * sc)} ${f2(ey + 16 * sc)} Z`, rear ? BASD : BAS);
      for (const f of [14, 26, 36]) poly(jaw.c, [[ex + f * dir * sc, ey + 10 * sc], [ex + (f + 5) * dir * sc, ey + 10 * sc], [ex + (f + 2) * dir * sc, ey + 1 * sc]], CLAW);
      // upper skull & snout
      pathR(hc, `M${f2(ex - 18 * dir * sc)} ${f2(ey - 10 * sc)} Q${f2(ex + 2 * dir * sc)} ${f2(ey - 28 * sc)} ${f2(ex + 34 * dir * sc)} ${f2(ey - 14 * sc)} L${f2(ex + 54 * dir * sc)} ${f2(ey - 2 * sc)} L${f2(ex + 46 * dir * sc)} ${f2(ey + 9 * sc)} L${f2(ex - 12 * dir * sc)} ${f2(ey + 10 * sc)} Z`, rear ? BAS : BASM);
      // snout ridge highlight + upper fangs
      $('path', { d: `M${f2(ex - 4 * dir * sc)} ${f2(ey - 18 * sc)} L${f2(ex + 44 * dir * sc)} ${f2(ey - 5 * sc)}`, stroke: BASL, 'stroke-width': 3 * sc, fill: 'none' }, hc);
      for (const f of [16, 28, 40]) poly(hc, [[ex + f * dir * sc, ey + 8 * sc], [ex + (f + 6) * dir * sc, ey + 7 * sc], [ex + (f + 3) * dir * sc, ey + 20 * sc]], CLAW);
      // glowing infernal eye
      const eX = ex + 16 * dir * sc, eY = ey - 7 * sc;
      const gl = $('circle', { cx: eX, cy: eY, r: 15 * sc, fill: gEye, opacity: 0.72 }, hc);
      poly(hc, [[eX - 8 * dir * sc, eY - 3 * sc], [eX + 8 * dir * sc, eY - 1 * sc], [eX + 4 * dir * sc, eY + 4 * sc], [eX - 6 * dir * sc, eY + 3 * sc]], HOT);
      return { g, h, jaw, gl, tongue, dir };
    };

    const rearSpecs = [
      [-126, -412, -74, 155, 0.78, -1], [-102, -432, -52, 200, 0.86, -1], [-62, -448, -26, 230, 0.92, -1],
      [126, -412, 74, 155, 0.78, 1], [102, -432, 52, 200, 0.86, 1], [62, -448, 26, 230, 0.92, 1],
    ];
    rig.dHeads = rearSpecs.map((sp, idx) => Object.assign(mkDragonHead(B, ...sp, true), { idx, rear: true }));

    // ---- LOWER HALF: DYNAMIC INTERTWINED SERPENT COILS + 4 STRIKING LOWER VIPERS (organic S-loops, NOT horizontal bars)
    rig.coilsG = $('g', {}, B);
    const coilSpecs = [
      { x0: -92, y0: -195, x1: 158, y1: -110, w: 96, amp: 32, col: BASD, belly: BEL, ph: 0.0 },
      { x0: 155, y0: -115, x1: -188, y1: -34, w: 108, amp: 38, col: OBS, belly: BEL, ph: 1.7 },
      { x0: -184, y0: -38, x1: 215, y1: 14, w: 98, amp: 34, col: BAS, belly: BEL, ph: 3.3 },
      { x0: 185, y0: 4, x1: -145, y1: 28, w: 82, amp: 28, col: OBS, belly: BEL, ph: 4.8 },
    ];
    rig.coilPaths = coilSpecs.map((cs, i) => ({
      cs,
      shadow: $('path', { fill: 'none', stroke: '#050208', 'stroke-width': cs.w + 14, 'stroke-linecap': 'round', opacity: 0.65 }, rig.coilsG),
      body: $('path', { fill: 'none', stroke: cs.col, 'stroke-width': cs.w, 'stroke-linecap': 'round' }, rig.coilsG),
      scales: $('path', { fill: 'none', stroke: OBSH, 'stroke-width': cs.w * 0.84, 'stroke-dasharray': `${f2(cs.w * 0.12)} ${f2(cs.w * 0.28)}`, 'stroke-linecap': 'butt', opacity: 0.45 }, rig.coilsG),
      belly: $('path', { fill: 'none', stroke: cs.belly, 'stroke-width': cs.w * 0.24, 'stroke-dasharray': `${f2(cs.w * 0.14)} ${f2(cs.w * 0.14)}`, 'stroke-linecap': 'butt', opacity: 0.48 }, rig.coilsG),
      veinG: $('path', { fill: 'none', stroke: MAG, 'stroke-width': 11, 'stroke-linecap': 'round', opacity: 0.22 }, rig.coilsG),
      vein: $('path', { fill: 'none', stroke: MAGL, 'stroke-width': 3.5, 'stroke-dasharray': '28 18', 'stroke-linecap': 'round', opacity: 0.78 }, rig.coilsG),
    }));
    // 4 lower viper heads erupting from the serpent coils!
    const lowSpecs = [
      [-150, -155, -108, 128, 0.76, -1], [-178, -64, -95, 138, 0.80, -1],
      [150, -155, 108, 128, 0.76, 1], [178, -64, 95, 138, 0.80, 1],
    ];
    lowSpecs.forEach((sp, k) => rig.dHeads.push(Object.assign(mkDragonHead(B, ...sp, false), { idx: 12 + k, rear: false, lower: true })));

    // ---- MUSCULAR VOLCANIC ARMS (organic Bezier deltoid + bicep + forearm + elbow spikes + 5 claws + lava orb)
    const mkArm = (p, sx, sy, dark, dir) => {
      const up = joint(p, sx, sy);
      const col1 = dark ? BASD : BAS, col2 = dark ? BAS : BASM;
      // deltoid & bicep organic silhouette
      pathR(up.c, `M${sx - 34} ${sy - 26} C${sx - 56} ${sy + 14} ${sx - 44} ${sy + 92} ${sx - 26} ${sy + 132} L${sx + 28} ${sy + 132} C${sx + 48} ${sy + 86} ${sx + 54} ${sy + 12} ${sx + 34} ${sy - 26} Q${sx} ${sy - 46} ${sx - 34} ${sy - 26} Z`, col1);
      // shoulder basalt spikes
      poly(up.c, [[sx + dir * 24, sy - 28], [sx + dir * 68, sy - 64], [sx + dir * 42, sy + 2]], HORN);
      poly(up.c, [[sx + dir * 32, sy + 4], [sx + dir * 66, sy - 14], [sx + dir * 36, sy + 30]], HORNL);
      // glowing bicep lava fissure
      $('path', { d: `M${sx - 6} ${sy - 6} L${sx + 10} ${sy + 44} L${sx - 4} ${sy + 92} L${sx + 8} ${sy + 122}`, stroke: MAG, 'stroke-width': 4.8, fill: 'none', 'stroke-linecap': 'round' }, up.c);
      $('path', { d: `M${sx - 6} ${sy - 6} L${sx + 10} ${sy + 44} L${sx - 4} ${sy + 92}`, stroke: MAGL, 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round' }, up.c);

      const fo = joint(up.c, sx, sy + 126);
      // muscular tapered forearm + elbow spur
      pathR(fo.c, `M${sx - 30} ${sy + 118} C${sx - 40} ${sy + 160} ${sx - 32} ${sy + 216} ${sx - 24} ${sy + 252} L${sx + 24} ${sy + 252} C${sx + 36} ${sy + 212} ${sx + 42} ${sy + 160} ${sx + 30} ${sy + 118} Z`, col2);
      poly(fo.c, [[sx - dir * 24, sy + 122], [sx - dir * 56, sy + 108], [sx - dir * 28, sy + 154]], HORN);
      $('path', { d: `M${sx + 4} ${sy + 132} L${sx - 8} ${sy + 188} L${sx + 8} ${sy + 242}`, stroke: MAG, 'stroke-width': 4.2, fill: 'none', 'stroke-linecap': 'round' }, fo.c);
      // clawed monster hand (palm + 5 curved molten claws)
      pathR(fo.c, `M${sx - 26} ${sy + 246} Q${sx - 38} ${sy + 272} ${sx - 24} ${sy + 288} L${sx + 26} ${sy + 288} Q${sx + 40} ${sy + 272} ${sx + 26} ${sy + 246} Z`, col1);
      for (const [cx, len, lean] of [[-24, 52, -14], [-12, 64, -6], [2, 70, 0], [16, 62, 7], [28, 48, 16]]) {
        pathR(fo.c, `M${sx + cx - 5} ${sy + 280} Q${sx + cx + lean * 0.5} ${sy + 280 + len * 0.55} ${sx + cx + lean} ${sy + 280 + len} Q${sx + cx + 4 + lean * 0.3} ${sy + 280 + len * 0.5} ${sx + cx + 5} ${sy + 280} Z`, CLAW);
      }
      // molten energy orb crackling in palm (visible during attacks/high glow)
      const orb = $('circle', { cx: sx, cy: sy + 305, r: 42, fill: gLava, opacity: 0 }, fo.c);
      return { up, fo, orb };
    };
    rig.aL = mkArm(B, -124, -408, true, -1);

    // ---- COLOSSAL MUSCULAR VOLCANIC TORSO (V-taper titan chest, pecs, abs, organic jagged magma fissures)
    pathR(B, 'M-136 -438 C-110 -466 -54 -474 0 -470 C54 -474 110 -466 136 -438 C144 -378 122 -306 102 -246 C92 -208 86 -184 74 -168 L-74 -168 C-86 -184 -92 -208 -102 -246 C-122 -306 -144 -378 -136 -438 Z', BAS);
    // trapezius + broad volcanic shoulder armor
    pathR(B, 'M-134 -436 C-92 -482 -44 -484 0 -468 C44 -484 92 -482 134 -436 C112 -404 64 -390 0 -392 C-64 -390 -112 -404 -134 -436 Z', BASM);
    // sculpted pectoral plates & ribcage shadow
    pathR(B, 'M-110 -416 C-62 -424 -14 -412 -6 -360 C-18 -332 -74 -328 -108 -358 Z', BASL, { opacity: 0.52 });
    pathR(B, 'M110 -416 C62 -424 14 -412 6 -360 C18 -332 74 -328 108 -358 Z', BASL, { opacity: 0.52 });
    // abdominal muscle blocks
    for (let r = 0; r < 3; r++) {
      const y = -326 + r * 42;
      pathR(B, `M-52 ${y} Q-26 ${y - 8} -5 ${y + 2} L-8 ${y + 30} Q-28 ${y + 34} -48 ${y + 26} Z`, BASM, { opacity: 0.72 });
      pathR(B, `M52 ${y} Q26 ${y - 8} 5 ${y + 2} L8 ${y + 30} Q28 ${y + 34} 48 ${y + 26} Z`, BASM, { opacity: 0.72 });
    }
    // organic lightning-like molten fissures across chest & abs (thinner, jagged, natural cracks)
    const veinD = 'M-88 -424 L-66 -402 L-48 -394 L-32 -374 L-12 -366 L0 -376 L18 -362 L40 -372 L62 -396 L88 -420'
      + ' M0 -376 L-6 -344 L6 -314 L-8 -282 L4 -248 L-10 -212 L4 -176'
      + ' M-48 -394 L-64 -356 L-52 -320 L-72 -284 L-60 -244'
      + ' M40 -372 L68 -348 L56 -312 L74 -276 L62 -236'
      + ' M-6 -344 L-36 -336 L-52 -320 M6 -314 L34 -306 L56 -312 M-8 -282 L-42 -270 M4 -248 L44 -238';
    rig.veinsGlow = $('path', { d: veinD, stroke: MAGD, 'stroke-width': 11, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.42 }, B);
    rig.veins = $('path', { d: veinD, stroke: MAG, 'stroke-width': 4.4, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, B);
    rig.veinsCore = $('path', { d: veinD, stroke: HOT, 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, B);

    // ---- FOREGROUND DRAGON NECKS & HEADS (layer 2 framing shoulders: 6 bright fierce dragon heads)
    const frontSpecs = [
      [-112, -424, -64, 175, 0.84, -1], [-82, -444, -38, 205, 0.90, -1], [-44, -456, -16, 215, 0.86, -1],
      [112, -424, 64, 175, 0.84, 1], [82, -444, 38, 205, 0.90, 1], [44, -456, 16, 215, 0.86, 1],
    ];
    frontSpecs.forEach((sp, k) => rig.dHeads.push(Object.assign(mkDragonHead(B, ...sp, false), { idx: 6 + k, rear: false })));

    // ---- MAIN DEMON-TITAN HEAD (angular demonic skull, sculpted cheekbones, ram horns, blazing volcanic mane/beard, fanged maw, razor eyes)
    const hd = joint(B, 4, -452); rig.head = hd; const Hc = hd.c;
    // thick muscular neck
    pathR(Hc, 'M-42 -442 C-44 -482 -38 -508 -34 -528 L38 -528 C44 -506 48 -480 46 -442 Z', BASD);
    // jagged billowing smoke & fire mane behind skull
    rig.mane = $('path', { d: 'M-76 -516 L-108 -548 L-84 -578 L-102 -614 L-58 -612 L-40 -652 L-4 -624 L26 -658 L48 -618 L96 -624 L82 -582 L114 -554 L84 -514 L98 -476 L54 -454 L-48 -454 L-92 -478 Z', fill: BASD, opacity: 0.94 }, Hc);
    $('path', { d: 'M-76 -516 L-102 -548 L-80 -578 L-94 -608 L-56 -608 L-36 -642 M30 -648 L48 -614 L90 -618 L78 -580 L108 -554', stroke: MAG, 'stroke-width': 4.5, fill: 'none', opacity: 0.65 }, Hc);
    // colossal sweeping curved demon-ram horns (matching image_2.png)
    pathR(Hc, 'M-34 -574 C-78 -628 -140 -624 -148 -564 C-154 -524 -126 -488 -94 -500 C-114 -520 -116 -558 -96 -576 C-76 -592 -46 -572 -24 -556 Z', HORN);
    pathR(Hc, 'M38 -574 C84 -630 150 -624 158 -564 C164 -522 134 -486 102 -498 C122 -520 124 -558 104 -576 C84 -592 54 -572 28 -556 Z', HORN);
    $('path', { d: 'M-44 -578 C-84 -614 -130 -606 -140 -562 M48 -578 C90 -614 138 -606 148 -562', stroke: HORNL, 'stroke-width': 4.5, fill: 'none', 'stroke-linecap': 'round' }, Hc);
    $('path', { d: 'M-116 -592 L-142 -560 M122 -592 L150 -560', stroke: MAG, 'stroke-width': 3, fill: 'none' }, Hc);
    poly(Hc, [[-26, -580], [-42, -654], [-4, -590]], HORN);
    poly(Hc, [[30, -580], [50, -656], [8, -590]], HORN);

    // roaring molten mouth cavity
    rig.mouthGlow = $('ellipse', { cx: 14, cy: -492, rx: 44, ry: 18, fill: gLava, opacity: 0.45 }, Hc);
    // articulated lower jaw + volcanic beard + lower tusks
    const jaw = joint(Hc, 12, -496); rig.jaw = jaw;
    pathR(jaw.c, 'M-38 -500 L66 -500 L52 -460 L14 -446 L-26 -462 Z', BASD);
    pathR(jaw.c, 'M-36 -472 L-48 -428 L-20 -450 L-4 -408 L18 -442 L40 -412 L52 -450 L70 -434 L56 -476 Z', BAS);
    $('path', { d: 'M-20 -450 L-4 -412 L18 -442 L40 -416', stroke: MAG, 'stroke-width': 3, fill: 'none', opacity: 0.72 }, jaw.c);
    for (const [fx, h] of [[-18, 22], [-2, 16], [14, 15], [30, 17], [46, 24]]) {
      poly(jaw.c, [[fx - 4.5, -496], [fx + 4.5, -496], [fx, -496 - h]], CLAW);
    }

    // angular sculpted demon-titan skull (gaunt cheekbones, sharp temple ridges, fierce snout)
    pathR(Hc, 'M-56 -564 L-34 -594 L8 -602 L50 -594 L68 -564 L76 -524 L62 -492 L36 -486 L-12 -486 L-44 -492 L-64 -524 Z', BAS);
    // brow-crest & gaunt cheekbone planes
    pathR(Hc, 'M-48 -562 L-24 -586 L8 -592 L40 -586 L58 -562 L44 -542 L8 -530 L-32 -542 Z', BASM);
    pathR(Hc, 'M-58 -524 L-26 -518 L-16 -496 L-44 -496 Z', BASL, { opacity: 0.45 });
    pathR(Hc, 'M70 -524 L38 -518 L28 -496 L56 -496 Z', BASL, { opacity: 0.45 });
    // sharp ridged nose & fiery facial cracks
    pathR(Hc, 'M0 -536 L20 -536 L26 -504 L10 -496 L-6 -504 Z', BASL, { opacity: 0.58 });
    poly(Hc, [[1, -508], [6, -504], [2, -500]], BASD);
    poly(Hc, [[19, -508], [14, -504], [18, -500]], BASD);
    $('path', { d: 'M-40 -570 L-24 -536 L-36 -502 M52 -570 L38 -536 L50 -502', stroke: MAG, 'stroke-width': 2.6, fill: 'none', opacity: 0.72 }, Hc);
    // upper predator fangs
    for (const [fx, h] of [[-22, 26], [-5, 16], [11, 15], [27, 16], [44, 28]]) {
      poly(Hc, [[fx - 4.5, -490], [fx + 4.5, -490], [fx, -490 + h]], CLAW);
    }
    // heavy furrowed V-shaped volcanic brow ridges (fierce angry glare)
    pathR(Hc, 'M-60 -556 L10 -528 L74 -556 L66 -534 L10 -514 L-52 -534 Z', BASD);
    // fierce narrowed blazing eyes (tighter halo so sharp angry eye slits read unmistakably!)
    rig.eyes = [];
    for (const [ex, ey, dir] of [[-14, -532, -1], [36, -532, 1]]) {
      const gl = $('circle', { cx: ex, cy: ey, r: 22, fill: gEye, opacity: 0.65 }, Hc);
      poly(Hc, [[ex - 20 * dir, ey - 8], [ex + 16 * dir, ey - 1], [ex + 10 * dir, ey + 7], [ex - 14 * dir, ey + 5]], MAGL);
      poly(Hc, [[ex - 12 * dir, ey - 4], [ex + 9 * dir, ey], [ex + 4 * dir, ey + 4], [ex - 8 * dir, ey + 3]], HOT);
      rig.eyes.push({ gl });
    }

    // ---- FRONT ARM (overlaps torso for 3D mass)
    rig.aR = mkArm(B, 126, -408, false, 1);

    const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('head', Hc, 12, -528); mk('eye', Hc, 20, -534); mk('mouth', Hc, 42, -490); mk('hand', rig.aR.fo.c, 126, -120); mk('body', B, 0, -320);

    rig.N = { bodyY: 0, bodyRot: 0, shakeX: 0, shakeY: 0, sx: 1, sy: 1, head: 0, jaw: 0, aL: [-20, -10], aR: [24, 30], wL: 0, wR: 0, dAmp: 1, dSpread: 0, glow: 1, sink: 0, coilW: 1 };
    rig.apply = (P, t) => {
      body.set(P.bodyRot, P.sx, P.sy, P.shakeX, P.bodyY + P.shakeY + P.sink * 720);
      rig.aL.up.set(-P.aL[0]); rig.aL.fo.set(-(P.aL[1] - P.aL[0]));
      rig.aR.up.set(-P.aR[0]); rig.aR.fo.set(-(P.aR[1] - P.aR[0]));
      const orbA = clamp((P.glow - 1.15) * 0.95) * (0.75 + 0.25 * Math.sin(t * 24));
      rig.aR.orb.setAttribute('opacity', f2(orbA)); rig.aR.orb.setAttribute('r', f2(34 + 22 * orbA));
      rig.aL.orb.setAttribute('opacity', f2(orbA * 0.65));
      rig.wB.set(-P.wL + 4 * Math.sin(t * 2.2)); rig.wF.set(P.wR + 4 * Math.sin(t * 2.2 + 0.5));
      rig.wingFlames.forEach((f, i) => f.setAttribute('opacity', f2(clamp(0.45 + 0.4 * P.glow * (0.65 + 0.35 * Math.sin(t * 14 + i * 1.9))))));
      hd.set(P.head + 1.4 * Math.sin(t * 1.8));
      jaw.set(P.jaw * 26, 1, 1, 0, P.jaw * 14);
      rig.mouthGlow.setAttribute('opacity', f2(clamp(0.22 + 0.78 * P.jaw * P.glow)));
      rig.mouthGlow.setAttribute('ry', f2(10 + 26 * P.jaw));
      const vp = clamp(0.55 + 0.45 * P.glow * (0.8 + 0.2 * Math.sin(t * 8)));
      rig.veins.setAttribute('opacity', f2(vp));
      rig.veinsCore.setAttribute('opacity', f2(clamp(vp * 0.9)));
      rig.veinsGlow.setAttribute('opacity', f2(clamp(0.22 + 0.4 * P.glow)));
      rig.eyes.forEach((E) => { E.gl.setAttribute('r', f2(18 + 12 * P.glow)); E.gl.setAttribute('opacity', f2(clamp(0.38 + 0.38 * P.glow))); });
      rig.dHeads.forEach((D) => {
        const w = Math.sin(t * (2.5 + (D.idx % 4) * 0.6) + D.idx * 1.37) * 11 * P.dAmp;
        D.g.set(w + D.dir * P.dSpread * (D.lower ? 0.6 : 1));
        D.h.set(w * 0.55 + P.head * 0.35);
        D.jaw.set(D.dir * (6 + P.jaw * 24));
        D.gl.setAttribute('opacity', f2(clamp(0.42 + 0.45 * P.glow)));
        D.tongue.setAttribute('opacity', f2(clamp((P.jaw * 0.9 + (P.glow - 1.0) * 0.5) * (0.6 + 0.4 * Math.sin(t * 18 + D.idx)))));
      });
      // animated giant S-curved serpent coils with travelling scales & lava veins
      const cw = P.coilW;
      rig.coilPaths.forEach((c, i) => {
        const cs = c.cs, ph = t * 2.8 + cs.ph, dx = Math.sin(ph) * cs.amp * cw;
        const x0 = cs.x0 * cw + dx * 0.6, x1 = cs.x1 * cw + dx;
        const cx1 = lerp(x0, x1, 0.33) + (i % 2 ? -55 : 55), cy1 = lerp(cs.y0, cs.y1, 0.25) + 46 + Math.cos(ph) * 16;
        const cx2 = lerp(x0, x1, 0.68) + (i % 2 ? 45 : -45), cy2 = lerp(cs.y0, cs.y1, 0.8) - 24 + Math.sin(ph * 1.2) * 14;
        const d = `M${f2(x0)} ${f2(cs.y0)} C${f2(cx1)} ${f2(cy1)} ${f2(cx2)} ${f2(cy2)} ${f2(x1)} ${f2(cs.y1)}`;
        for (const el of [c.shadow, c.body, c.scales, c.belly, c.veinG, c.vein]) el.setAttribute('d', d);
        c.scales.setAttribute('stroke-dashoffset', f2(-t * 36 * (i % 2 ? 1 : -1)));
        c.vein.setAttribute('stroke-dashoffset', f2(-t * 54 * (i % 2 ? 1 : -1)));
        c.vein.setAttribute('opacity', f2(clamp(0.42 + 0.48 * P.glow)));
      });
    };
    return rig;
  }
  const TYPHON = {
    idle: (c) => ({ bodyY: 6 * Math.sin(c.t * 2), head: 3 * Math.sin(c.t * 1.5), jaw: 0.18 + 0.08 * Math.sin(c.t * 2.4), wL: 10 + 5 * Math.sin(c.t * 1.7), wR: 10 + 5 * Math.sin(c.t * 1.7), aL: [-24, -14], aR: [24, 34], glow: 1.05 }),
    'idle-card': (c) => ({ bodyY: 4 * Math.sin(c.t * 2), jaw: 0.42, wL: 18, wR: 18, dSpread: 12, glow: 1.4 }),
    rise: (c) => { const e = EASE.outCubic(clamp(c.u)); return { sink: 1 - e, bodyRot: -6 * (1 - e), jaw: 0.65 * e, wL: 30 * e, wR: 30 * e, dSpread: 15 * e, glow: 0.9 + 0.9 * e }; },
    'rise-from-sea': (c) => { const e = EASE.outCubic(clamp(c.u)); return { sink: 1.05 * (1 - e), bodyRot: -8 * (1 - e), jaw: 0.88 * e, wL: 36 * e, wR: 36 * e, aL: [-62 * e, -22], aR: [74 * e, 44], dSpread: 20 * e, glow: 1.6 }; },
    roar: (c) => { const e = env(c.lt, 0.25); return { bodyRot: -10 * e, head: -14 * e, jaw: 1.05 * e, wL: 40 * e, wR: 40 * e, dAmp: 2.3, dSpread: 24 * e, aL: [-78 * e, -42], aR: [84 * e, 54], glow: 1.9, shakeX: 4 * e * Math.sin(c.lt * 55) }; },
    'fire-breath': (c) => { const e = env(c.lt, 0.2); return { bodyRot: 12 * e, head: 10 * e, jaw: 1.15 * e, wL: 26 * e, wR: 26 * e, dAmp: 1.9, dSpread: 14 * e, aL: [-52, -32], aR: [96 * e, 112 * e], glow: 2.1, shakeX: 3 * e * Math.sin(c.lt * 48) }; },
    'wing-charge': (c) => { const e = EASE.outCubic(clamp(c.u)); return { bodyRot: -12 * e, wL: 54 * e, wR: 54 * e, aL: [-82 * e, -52], aR: [82 * e, 52], jaw: 0.65 * e, dSpread: 22 * e, glow: 1.7 }; },
    strike: (c) => KO(c.u, [[0, { bodyRot: -14, wL: 48, wR: 48, aR: [122, 142], glow: 1.6 }], [0.45, { bodyRot: 18, wL: -20, wR: -20, aR: [40, 10], jaw: 0.95, glow: 2.0, shakeX: 6 }], [1, { bodyRot: 6, wL: 12, wR: 12, aR: [30, 35], jaw: 0.25, glow: 1.15 }]], 'inOut'),
    'throw-rock': (c) => KO(c.u, [[0, { bodyRot: -16, aL: [-112, -92], aR: [168, 188], jaw: 0.55, glow: 1.6 }], [0.5, { bodyRot: 16, aL: [-30, -10], aR: [65, 55], jaw: 0.98, glow: 2.0, shakeX: 5 }], [1, { bodyRot: 4, aR: [30, 35], jaw: 0.22, glow: 1.15 }]], 'inOut'),
    'coil-squeeze': (c) => { const e = env(c.lt, 0.3); return { bodyRot: 14 * e, coilW: 1.38 + 0.16 * Math.sin(c.lt * 16), aL: [75 * e, 110 * e], aR: [95 * e, 130 * e], jaw: 0.85 * e, glow: 1.8, shakeX: 3 * e * Math.sin(c.lt * 40) }; },
    recoil: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.18)) * (1 - 0.5 * clamp((c.lt - 0.25) / 0.6)); return { bodyRot: -18 * e, head: -16 * e, jaw: 0.75 * e, wL: -12 * e, wR: -12 * e, glow: 0.65, shakeX: 6 * e * Math.sin(c.lt * 60) }; },
    'confused-stagger': (c) => { const w = Math.sin(c.lt * 11); return { bodyRot: -10 + 12 * w, head: 18 * Math.sin(c.lt * 15), jaw: 0.65, dAmp: 3.4, dSpread: 26, aL: [-60 + 30 * w, -30], aR: [60 - 30 * w, 30], glow: 0.8, shakeX: 5 * Math.sin(c.lt * 45) }; },
    'beam-charge': (c) => { const e = EASE.outCubic(clamp(c.u)); return { bodyRot: -10 * e, head: -8 * e, jaw: 1.05 * e, wL: 44 * e, wR: 44 * e, dSpread: 26 * e, glow: 1.3 + 1.2 * e, shakeX: 3.5 * e * Math.sin(c.lt * 55) }; },
    sink: (c) => { const e = EASE.inOut(clamp(c.u)); return { sink: 1.15 * e, bodyRot: -12 * e, head: -18 * e, jaw: 0.8 * (1 - e), glow: 1.2 * (1 - e), shakeX: 4 * (1 - e) * Math.sin(c.lt * 40) }; },
    talk: (c) => { const a = c.amp || 0; return { bodyY: 4 * Math.sin(c.t * 2), head: 2 * Math.sin(c.t * 1.4) - 4 * a, jaw: 0.15 + 0.85 * a, wL: 14 + 10 * a, wR: 14 + 10 * a, dAmp: 1.2 + 0.8 * a, glow: 1.15 + 0.75 * a }; },
  };
  TYPHON.fade = TYPHON.idle;

  // ================================================================== CTHULHU (Titan-grade Lovecraftian overhaul: ridged cephalopod cranium, 6 fierce glowing eyes under heavy brow, 16 tapered Bezier suction-cup tentacles in 3 depth layers, massive scaled trapezius/muscular dragon torso with abyssal veins, huge skeletal tattered bat-dragon wings, prodigious curved claws)
  function buildCthulhu() {
    const uid = ++_rigUid;
    const rig = newRig();
    const root = $('g'); rig.root = root; rig.mk = {};
    const defs = $('defs', {}, root);
    const mkRad = (id, stops) => { const g = $('radialGradient', { id: `${id}_${uid}` }, defs); stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, g)); return `url(#${id}_${uid})`; };
    const mkLin = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => { const g = $('linearGradient', { id: `${id}_${uid}`, x1, y1, x2, y2 }, defs); stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a === undefined ? 1 : a }, g)); return `url(#${id}_${uid})`; };
    const gEmr = mkRad('ctEmr', [[0, '#eafff4', 1], [0.3, '#38ff9a', 0.85], [0.68, '#0b9c5e', 0.35], [1, '#043824', 0]]);
    const gEyeR = mkRad('ctEyeR', [[0, '#fff4e0', 1], [0.35, '#38ff9a', 0.9], [0.72, '#0fa660', 0.38], [1, '#052b1c', 0]]);
    const gWing = mkLin('ctWg', [[0, '#0a1c18', 1], [0.5, '#17382e', 1], [1, '#265c4a', 0.92]], 0, 0, 1, 1);

    const SKIND = rgb(11, 30, 24), SKIN = rgb(22, 56, 44), SKINM = rgb(36, 86, 66), SKINL = rgb(62, 134, 102), WET = rgb(124, 212, 168);
    const WINGD = rgb(10, 22, 20), WINGM = rgb(18, 42, 36), BONE = rgb(44, 88, 70), SUCK = rgb(94, 166, 128);
    const CLAW = rgb(198, 232, 210), CLAWD = rgb(94, 126, 112), EMR = rgb(56, 255, 154), EMRL = rgb(226, 255, 240);
    const pathR = (p, d, fill, extra) => G.reg($('path', Object.assign({ d, fill }, extra || {}), p), fill);
    const Pstr = (pts) => pts.map((q) => f2(q[0]) + ',' + f2(q[1])).join(' ');

    const body = joint(root, 0, -240); rig.body = body; const B = body.c;

    // ---- HUGE SKELETAL BAT-DRAGON WINGS (arched wing-arm + apex thumb claw + 5 curved bone fingers + scalloped tattered membranes)
    const mkBatWing = (sx, sy, dir, isFront) => {
      const w = joint(B, sx, sy);
      const wg = w.c;
      const apexX = sx + dir * 218, apexY = sy - 335;
      const tips = [
        [sx + dir * 412, sy - 235],
        [sx + dir * 375, sy - 68],
        [sx + dir * 296, sy + 52],
        [sx + dir * 204, sy + 116],
        [sx + dir * 116, sy + 128],
      ];
      // scalloped tattered membrane path connecting the 5 bone tips
      const memD = `M${sx} ${sy - 14} Q${sx + dir * 110} ${sy - 205} ${apexX} ${apexY}`
        + ` Q${sx + dir * 320} ${sy - 305} ${tips[0][0]} ${tips[0][1]}`
        + ` Q${sx + dir * 350} ${sy - 140} ${tips[1][0]} ${tips[1][1]}`
        + ` Q${sx + dir * 298} ${sy - 22} ${tips[2][0]} ${tips[2][1]}`
        + ` Q${sx + dir * 224} ${sy + 54} ${tips[3][0]} ${tips[3][1]}`
        + ` Q${sx + dir * 142} ${sy + 86} ${tips[4][0]} ${tips[4][1]}`
        + ` Q${sx + dir * 64} ${sy + 72} ${sx} ${sy + 110} Z`;
      pathR(wg, memD, isFront ? WINGM : WINGD);
      $('path', { d: memD, fill: gWing, opacity: isFront ? 0.65 : 0.42 }, wg);
      // subtle membrane folds/veins
      for (let i = 0; i < 4; i++) {
        const mx = (tips[i][0] + tips[i + 1][0]) * 0.5, my = (tips[i][1] + tips[i + 1][1]) * 0.5;
        $('path', { d: `M${f2(apexX)} ${f2(apexY)} Q${f2((apexX + mx) * 0.52)} ${f2((apexY + my) * 0.48)} ${f2(mx - dir * 18)} ${f2(my - 18)}`, stroke: EMR, 'stroke-width': 2.2, fill: 'none', opacity: isFront ? 0.34 : 0.2 }, wg);
      }
      // leading skeletal wing arm + curved bone fingers
      $('path', { d: `M${sx} ${sy} Q${sx + dir * 112} ${sy - 200} ${apexX} ${apexY}`, stroke: isFront ? SKINM : SKIND, 'stroke-width': 18, fill: 'none', 'stroke-linecap': 'round' }, wg);
      $('path', { d: `M${sx} ${sy} Q${sx + dir * 112} ${sy - 200} ${apexX} ${apexY}`, stroke: isFront ? WET : BONE, 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round', opacity: 0.7 }, wg);
      // sharp wing-thumb claw at apex
      pathR(wg, `M${apexX - dir * 6} ${apexY + 4} Q${apexX + dir * 14} ${apexY - 48} ${apexX + dir * 40} ${apexY - 62} Q${apexX + dir * 24} ${apexY - 22} ${apexX + dir * 14} ${apexY + 8} Z`, CLAW);
      // 5 bone ribs radiating from apex
      tips.forEach(([tx, ty], i) => {
        const cx = (apexX + tx) * 0.5 + dir * (16 - i * 4), cy = (apexY + ty) * 0.5 - 24;
        $('path', { d: `M${apexX} ${apexY} Q${f2(cx)} ${f2(cy)} ${tx} ${ty}`, stroke: isFront ? BONE : SKIN, 'stroke-width': 9 - i * 1.1, fill: 'none', 'stroke-linecap': 'round' }, wg);
        $('path', { d: `M${apexX} ${apexY} Q${f2(cx)} ${f2(cy)} ${tx} ${ty}`, stroke: WET, 'stroke-width': 2.2, fill: 'none', opacity: isFront ? 0.55 : 0.3 }, wg);
      });
      return w;
    };
    rig.wB = mkBatWing(-46, -425, -1, false);
    rig.wF = mkBatWing(46, -425, 1, true);

    // ---- HEAVY ORGANIC MUSCULAR LEGS & TALONED FEET
    const mkLeg = (p, sx, sy, dark) => {
      const col1 = dark ? SKIND : SKIN, col2 = dark ? SKIN : SKINM;
      const th = joint(p, sx, sy);
      pathR(th.c, `M${sx - 38} ${sy - 14} C${sx - 50} ${sy + 42} ${sx - 40} ${sy + 96} ${sx - 30} ${sy + 132} L${sx + 32} ${sy + 132} C${sx + 46} ${sy + 86} ${sx + 50} ${sy + 34} ${sx + 36} ${sy - 14} Z`, col1);
      // knee scale ridge
      pathR(th.c, `M${sx - 22} ${sy + 104} Q${sx + 4} ${sy + 94} ${sx + 28} ${sy + 112} L${sx + 18} ${sy + 136} L${sx - 20} ${sy + 132} Z`, dark ? SKIN : SKINL, { opacity: 0.7 });
      const sh = joint(th.c, sx, sy + 126);
      pathR(sh.c, `M${sx - 30} ${sy + 118} C${sx - 44} ${sy + 168} ${sx - 36} ${sy + 216} ${sx - 28} ${sy + 246} L${sx + 34} ${sy + 246} C${sx + 40} ${sy + 204} ${sx + 44} ${sy + 162} ${sx + 28} ${sy + 118} Z`, col2);
      // calf dorsal fin
      pathR(sh.c, `M${sx - 34} ${sy + 148} L${sx - 60} ${sy + 178} L${sx - 32} ${sy + 206} Z`, dark ? SKIND : SKINL);
      // webbed foot + 4 sharp curved talons
      pathR(sh.c, `M${sx - 32} ${sy + 236} L${sx + 42} ${sy + 236} L${sx + 54} ${sy + 258} L${sx - 36} ${sy + 258} Z`, col1);
      for (const [cx, dx] of [[-20, 6], [-2, 12], [18, 18], [36, 22]]) {
        pathR(sh.c, `M${sx + cx - 5} ${sy + 244} Q${sx + cx + dx * 0.6} ${sy + 252} ${sx + cx + dx} ${sy + 272} Q${sx + cx + 4} ${sy + 260} ${sx + cx + 6} ${sy + 244} Z`, CLAW);
      }
      return { th, sh };
    };
    rig.lB = mkLeg(B, -48, -238, true);
    rig.lF = mkLeg(B, 48, -238, false);

    // ---- TITAN ARMS WITH SCALED FINS & PRODIGIOUS CURVED CLAWS
    const mkArm = (p, sx, sy, dark, dir) => {
      const col1 = dark ? SKIND : SKIN, col2 = dark ? SKIN : SKINM;
      const up = joint(p, sx, sy);
      pathR(up.c, `M${sx - 34} ${sy - 26} C${sx - 54} ${sy + 16} ${sx - 44} ${sy + 92} ${sx - 28} ${sy + 132} L${sx + 28} ${sy + 132} C${sx + 46} ${sy + 86} ${sx + 52} ${sy + 14} ${sx + 34} ${sy - 26} Q${sx} ${sy - 44} ${sx - 34} ${sy - 26} Z`, col1);
      // jagged aquatic shoulder fin
      pathR(up.c, `M${sx + dir * 24} ${sy - 22} Q${sx + dir * 68} ${sy - 44} ${sx + dir * 74} ${sy - 2} Q${sx + dir * 48} ${sy + 24} ${sx + dir * 32} ${sy + 48} Z`, dark ? SKIN : SKINL, { opacity: 0.85 });
      $('path', { d: `M${sx} ${sy} Q${sx + dir * 8} ${sy + 62} ${sx - dir * 4} ${sy + 118}`, stroke: EMR, 'stroke-width': 3.5, fill: 'none', opacity: 0.55 }, up.c);

      const fo = joint(up.c, sx, sy + 124);
      pathR(fo.c, `M${sx - 30} ${sy + 118} C${sx - 44} ${sy + 162} ${sx - 34} ${sy + 214} ${sx - 26} ${sy + 248} L${sx + 26} ${sy + 248} C${sx + 38} ${sy + 208} ${sx + 44} ${sy + 162} ${sx + 30} ${sy + 118} Z`, col2);
      // forearm serrated fin
      pathR(fo.c, `M${sx - dir * 28} ${sy + 132} L${sx - dir * 62} ${sy + 158} L${sx - dir * 42} ${sy + 186} L${sx - dir * 56} ${sy + 206} L${sx - dir * 26} ${sy + 224} Z`, dark ? SKIND : SKINL);
      $('path', { d: `M${sx + dir * 4} ${sy + 130} L${sx - dir * 6} ${sy + 186} L${sx + dir * 4} ${sy + 240}`, stroke: EMR, 'stroke-width': 3.2, fill: 'none', opacity: 0.65 }, fo.c);
      // prodigious clawed hand (palm + 5 long razor claws with dark shadow & specular edge)
      pathR(fo.c, `M${sx - 28} ${sy + 242} Q${sx - 42} ${sy + 268} ${sx - 26} ${sy + 286} L${sx + 28} ${sy + 286} Q${sx + 44} ${sy + 268} ${sx + 28} ${sy + 242} Z`, col1);
      for (const [cx, len, lean] of [[-26, 62, -18], [-12, 78, -8], [3, 86, 0], [18, 76, 9], [30, 58, 20]]) {
        pathR(fo.c, `M${sx + cx - 6} ${sy + 278} Q${sx + cx + lean * 0.55} ${sy + 278 + len * 0.56} ${sx + cx + lean} ${sy + 278 + len} Q${sx + cx + 5 + lean * 0.3} ${sy + 278 + len * 0.5} ${sx + cx + 6} ${sy + 278} Z`, CLAW);
        $('path', { d: `M${sx + cx - 2} ${sy + 280} Q${sx + cx + lean * 0.55} ${sy + 280 + len * 0.56} ${sx + cx + lean} ${sy + 278 + len}`, stroke: EMRL, 'stroke-width': 1.8, fill: 'none', opacity: 0.65 }, fo.c);
      }
      const orb = $('circle', { cx: sx, cy: sy + 312, r: 44, fill: gEmr, opacity: 0 }, fo.c);
      return { up, fo, orb };
    };
    rig.aL = mkArm(B, -118, -408, true, -1);

    // ---- MASSIVE HUNCHED SCALED TITAN TORSO (broad trapezius, pectorals, rib plates, abyssal emerald veins, wet sheen)
    pathR(B, 'M-134 -434 C-102 -478 -52 -492 0 -486 C52 -492 102 -478 134 -434 C144 -368 120 -298 96 -244 C82 -214 68 -196 54 -192 L-54 -192 C-68 -196 -82 -214 -96 -244 C-120 -298 -144 -368 -134 -434 Z', SKIN);
    // muscular shoulder hump / trapezius highlight
    pathR(B, 'M-118 -432 C-86 -472 -38 -480 0 -470 C38 -480 86 -472 118 -432 C98 -394 56 -378 0 -382 C-56 -378 -98 -394 -118 -432 Z', SKINM, { opacity: 0.78 });
    // pectoral & sternal ridges
    pathR(B, 'M-104 -410 C-62 -418 -14 -404 -6 -356 C-20 -326 -72 -324 -102 -354 Z', SKINL, { opacity: 0.45 });
    pathR(B, 'M104 -410 C62 -418 14 -404 6 -356 C20 -326 72 -324 102 -354 Z', SKINL, { opacity: 0.45 });
    // segmented dragon belly plates & wet rib ridges
    for (let i = 0; i < 5; i++) {
      const y = -352 + i * 32, w = 64 - i * 4;
      pathR(B, `M${-w} ${y} Q0 ${y + 14} ${w} ${y} L${w - 6} ${y + 20} Q0 ${y + 30} ${-(w - 6)} ${y + 20} Z`, i % 2 ? SKINM : SKIND, { opacity: 0.65 });
      $('path', { d: `M${-w + 8} ${y + 4} Q0 ${y + 16} ${w - 8} ${y + 4}`, stroke: WET, 'stroke-width': 2.6, fill: 'none', opacity: 0.42 }, B);
    }
    // glowing abyssal emerald veins on chest & sides
    const cVein = 'M-84 -420 Q-48 -384 -16 -366 M84 -420 Q48 -384 16 -366 M0 -376 L0 -216 M-68 -334 Q-82 -290 -64 -248 M68 -334 Q82 -290 64 -248';
    rig.chestVeins = $('path', { d: cVein, stroke: EMR, 'stroke-width': 3.5, fill: 'none', 'stroke-linecap': 'round', opacity: 0.55 }, B);
    // dripping sea-slime / seaweed strands off shoulders
    for (const [dx, dy, ln] of [[-96, -424, 58], [-64, -448, 46], [74, -444, 54], [104, -418, 64]]) {
      $('path', { d: `M${dx} ${dy} Q${dx + 6} ${dy + ln * 0.5} ${dx - 4} ${dy + ln}`, stroke: WET, 'stroke-width': 3, fill: 'none', opacity: 0.42, 'stroke-linecap': 'round' }, B);
    }

    // ---- TERRIFYING CEPHALOPOD HEAD (ridged organic cranium, deep scowling brow, 6 fierce glowing eyes, 16 tapered suction-cup tentacles in 3 layers)
    const hd = joint(B, 4, -445); rig.head = hd; const Hc = hd.c;

    // 1. Background layer of 6 dark tentacles (draping behind front beard & over chest)
    const mkTentacle = (parent, spec) => {
      const sh = $('path', { fill: SKIND, opacity: 0.72 }, parent);
      const bodyP = G.reg($('path', { fill: spec.col }, parent), spec.col);
      const hi = $('path', { fill: 'none', stroke: WET, 'stroke-width': spec.w * 0.16, 'stroke-linecap': 'round', opacity: spec.layer === 2 ? 0.58 : 0.28 }, parent);
      const suckers = spec.suck ? Array.from({ length: 5 }, () => $('ellipse', { rx: spec.w * 0.22, ry: spec.w * 0.14, fill: SUCK, opacity: 0.78 }, parent)) : [];
      return Object.assign({ sh, bodyP, hi, suckers }, spec);
    };
    const tentSpecs = [
      // layer 0 (back, 6 wide dark tentacles flaring out)
      { x0: -60, y0: -502, len: 196, w: 22, spread: -1.65, col: SKIND, layer: 0, ph: 0.2, suck: false },
      { x0: -38, y0: -496, len: 214, w: 23, spread: -1.05, col: SKIND, layer: 0, ph: 1.1, suck: false },
      { x0: -14, y0: -494, len: 226, w: 24, spread: -0.35, col: SKIND, layer: 0, ph: 2.0, suck: false },
      { x0: 14, y0: -494, len: 228, w: 24, spread: 0.35, col: SKIND, layer: 0, ph: 2.8, suck: false },
      { x0: 40, y0: -496, len: 214, w: 23, spread: 1.05, col: SKIND, layer: 0, ph: 3.7, suck: false },
      { x0: 64, y0: -502, len: 196, w: 22, spread: 1.65, col: SKIND, layer: 0, ph: 4.6, suck: false },
      // layer 1 (mid, 6 thick muscular tentacles with suction cups)
      { x0: -52, y0: -496, len: 184, w: 23, spread: -1.35, col: SKIN, layer: 1, ph: 0.7, suck: true },
      { x0: -30, y0: -492, len: 204, w: 24, spread: -0.8, col: SKINM, layer: 1, ph: 1.6, suck: true },
      { x0: -10, y0: -490, len: 218, w: 25, spread: -0.22, col: SKIN, layer: 1, ph: 2.4, suck: true },
      { x0: 12, y0: -490, len: 220, w: 25, spread: 0.24, col: SKINM, layer: 1, ph: 3.2, suck: true },
      { x0: 34, y0: -492, len: 202, w: 24, spread: 0.82, col: SKIN, layer: 1, ph: 4.1, suck: true },
      { x0: 56, y0: -496, len: 182, w: 23, spread: 1.38, col: SKINM, layer: 1, ph: 5.0, suck: true },
      // layer 2 (front, 4 prominent curling tentacles with bright wet highlights & suction cups)
      { x0: -38, y0: -490, len: 162, w: 22, spread: -0.95, col: SKINM, layer: 2, ph: 0.4, suck: true },
      { x0: -14, y0: -488, len: 182, w: 24, spread: -0.32, col: SKINL, layer: 2, ph: 1.9, suck: true },
      { x0: 16, y0: -488, len: 184, w: 24, spread: 0.34, col: SKINL, layer: 2, ph: 3.5, suck: true },
      { x0: 42, y0: -490, len: 160, w: 22, spread: 0.98, col: SKINM, layer: 2, ph: 5.2, suck: true },
    ];
    const tentBackG = $('g', {}, Hc);
    rig.tents = tentSpecs.slice(0, 6).map((sp, i) => mkTentacle(tentBackG, Object.assign({ i }, sp)));

    // 2. Bulbous ridged organic cephalopod cranium (NOT a simple ellipse!)
    pathR(Hc, 'M-68 -518 C-82 -554 -76 -602 -36 -626 C-12 -640 24 -640 48 -626 C88 -602 92 -554 78 -518 C72 -494 52 -480 4 -480 C-44 -480 -62 -494 -68 -518 Z', SKIN);
    // cranial mantle lobes & glowing cephalopod grooves
    pathR(Hc, 'M-48 -536 C-56 -578 -36 -616 6 -620 C48 -616 66 -578 58 -536 C36 -548 -26 -548 -48 -536 Z', SKINM, { opacity: 0.78 });
    pathR(Hc, 'M-26 -552 C-28 -588 -12 -612 6 -614 C24 -612 38 -588 34 -552 Z', SKINL, { opacity: 0.42 });
    // deep organic cranial ridges & glistening highlight arcs
    for (const d of [
      'M-46 -598 C-56 -572 -54 -544 -42 -526', 'M-18 -616 C-24 -588 -22 -558 -14 -536',
      'M24 -616 C30 -588 28 -558 20 -536', 'M52 -598 C62 -572 60 -544 48 -526',
    ]) {
      $('path', { d, stroke: SKIND, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round', opacity: 0.72 }, Hc);
      $('path', { d, stroke: WET, 'stroke-width': 2.2, fill: 'none', 'stroke-linecap': 'round', opacity: 0.36 }, Hc);
    }
    // lateral cheek gill ridges / flanges
    pathR(Hc, 'M-66 -528 C-88 -522 -94 -498 -74 -482 C-66 -496 -60 -510 -56 -522 Z', SKINM);
    pathR(Hc, 'M76 -528 C98 -522 104 -498 84 -482 C76 -496 70 -510 66 -522 Z', SKINM);

    // 3. Heavy scowling overhanging brow ridges & deep shadowed eye sockets
    pathR(Hc, 'M-68 -538 C-40 -554 -14 -542 6 -524 C26 -542 52 -554 78 -538 L70 -504 C44 -512 22 -504 6 -496 C-10 -504 -32 -512 -60 -504 Z', SKIND);
    pathR(Hc, 'M-64 -542 C-38 -558 -12 -548 6 -532 C24 -548 50 -558 74 -542 C48 -536 26 -530 6 -518 C-14 -530 -38 -536 -64 -542 Z', SKINL, { opacity: 0.56 });

    // 4. Mid & Front tentacle layers (10 muscular tapered tentacles emerging from under the facial mantle)
    const tentFrontG = $('g', {}, Hc);
    tentSpecs.slice(6).forEach((sp, k) => rig.tents.push(mkTentacle(tentFrontG, Object.assign({ i: 6 + k }, sp))));

    // 5. Fleshy sculpted cephalopod nose/cheek ridge overlapping tentacle roots for seamless organic anatomy
    pathR(Hc, 'M-64 -506 C-42 -508 -18 -500 6 -492 C30 -500 54 -508 72 -506 C62 -488 38 -480 6 -484 C-26 -480 -54 -488 -64 -506 Z', SKIN);
    pathR(Hc, 'M-48 -502 C-28 -502 -10 -494 6 -486 C22 -494 40 -502 56 -502 C44 -490 26 -486 6 -488 C-14 -486 -34 -490 -48 -502 Z', SKINM, { opacity: 0.78 });
    $('path', { d: 'M-56 -502 Q-26 -494 6 -488 Q38 -494 64 -502', stroke: SKIND, 'stroke-width': 4, fill: 'none', opacity: 0.72 }, Hc);

    // 6. 6 FIERCE GLOWING LOVECRAFTIAN EYES (3 pairs slanted under brow: crisp, chilling, non-washed glow)
    rig.eyes = [];
    const eyeSpecs = [
      [-18, -514, 15, 7.2, -20], [28, -514, 15, 7.2, 20],
      [-40, -522, 10, 5.2, -26], [50, -522, 10, 5.2, 26],
      [-52, -509, 7, 4.0, -14], [62, -509, 7, 4.0, 14],
    ];
    for (const [ex, ey, rx, ry, rot] of eyeSpecs) {
      const gl = $('circle', { cx: ex, cy: ey, r: rx * 1.9, fill: gEyeR, opacity: 0.58 }, Hc);
      const eg = $('g', { transform: `translate(${ex} ${ey}) rotate(${rot})` }, Hc);
      ell(eg, 0, 0, rx * 1.15, ry * 1.25, '#03120c', { opacity: 0.75 });
      const ir = poly(eg, [[-rx, 0], [-rx * 0.3, -ry], [rx * 0.5, -ry * 0.85], [rx, 0], [rx * 0.4, ry], [-rx * 0.4, ry * 0.85]], EMR);
      poly(eg, [[-rx * 0.52, 0], [0, -ry * 0.52], [rx * 0.58, 0], [0, ry * 0.52]], EMRL);
      ell(eg, 0.8, 0, rx * 0.14, ry * 0.76, '#031a0f');
      rig.eyes.push({ gl, ir, rx });
    }

    // ---- FRONT ARM (overlapping chest & wings)
    rig.aR = mkArm(B, 118, -408, false, 1);

    // ---- NEBULOUS EMERALD MIST FORM (for disperse-mist / reform-mist)
    rig.mistG = $('g', { opacity: 0 }, root);
    for (const [mx, my, mr] of [[-95, -390, 120], [80, -450, 130], [0, -320, 150], [-45, -535, 110], [105, -290, 115], [15, -490, 135]]) {
      $('circle', { cx: mx, cy: my, r: mr, fill: gEmr, opacity: 0.55 }, rig.mistG);
    }
    // spectral glowing eyes peeking through mist
    for (const [ex, ey] of [[-18, -514], [28, -514], [-40, -522], [50, -522]]) {
      $('ellipse', { cx: ex, cy: ey, rx: 12, ry: 5, fill: EMRL, opacity: 0.9 }, rig.mistG);
    }

    const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('head', Hc, 6, -528); mk('eye', Hc, 8, -516); mk('mouth', Hc, 6, -478); mk('hand', rig.aR.fo.c, 118, -120); mk('body', B, 0, -320);

    rig.N = { bodyY: 0, bodyRot: 0, shakeX: 0, shakeY: 0, sx: 1, sy: 1, head: 0, aL: [-16, -10], aR: [20, 26], lF: [6, 3], lB: [-6, -3], wL: 10, wR: 10, tentA: 1, tentSpread: 0, eyeGlow: 1.1, sink: 0, mist: 0 };

    // helper: build a smooth tapered organic tentacle polygon along a cubic Bezier + update suction cups
    const updateTent = (T, t, tentA, tentSpread) => {
      const ph = t * (2.4 + (T.i % 4) * 0.42) + T.ph;
      const sp = T.spread * (28 + 38 * tentSpread);
      const p0 = [T.x0, T.y0];
      const p1 = [T.x0 + sp * 0.45 + Math.sin(ph) * 20 * tentA, T.y0 + T.len * 0.36];
      const p2 = [T.x0 + sp * 0.92 + Math.cos(ph * 1.15) * 32 * tentA, T.y0 + T.len * 0.72];
      const p3 = [T.x0 + sp * 1.15 + Math.sin(ph * 1.35 + 1.2) * 44 * tentA, T.y0 + T.len - Math.abs(T.spread) * 10];
      const N = 8, L = [], R = [], mid = [];
      const bz = (u) => { const v = 1 - u; return [v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]; };
      for (let k = 0; k <= N; k++) mid.push(bz(k / N));
      for (let k = 0; k <= N; k++) {
        const a = mid[Math.max(0, k - 1)], b = mid[Math.min(N, k + 1)], dx = b[0] - a[0], dy = b[1] - a[1], ln = Math.hypot(dx, dy) || 1;
        const nx = -dy / ln, ny = dx / ln, u = k / N, rootTap = k === 0 ? 0.74 : 1.0, hw = T.w * 0.5 * rootTap * Math.pow(1 - u * 0.88, 0.82);
        L.push([mid[k][0] + nx * hw, mid[k][1] + ny * hw]);
        R.push([mid[k][0] - nx * hw, mid[k][1] - ny * hw]);
      }
      const polyD = 'M' + Pstr(L) + ' L' + Pstr(R.reverse()) + ' Z';
      T.bodyP.setAttribute('d', polyD);
      T.sh.setAttribute('d', polyD);
      T.sh.setAttribute('transform', 'translate(3 4)');
      T.hi.setAttribute('d', `M${f2(p0[0])} ${f2(p0[1])} C${f2(p1[0])} ${f2(p1[1])} ${f2(p2[0])} ${f2(p2[1])} ${f2(p3[0])} ${f2(p3[1])}`);
      if (T.suckers.length) {
        T.suckers.forEach((s, idx) => {
          const u = 0.24 + idx * 0.14, q = bz(u), sc = 1 - u * 0.65;
          s.setAttribute('cx', f2(q[0] + (T.spread < 0 ? 4 : -4) * sc));
          s.setAttribute('cy', f2(q[1]));
          s.setAttribute('rx', f2(T.w * 0.22 * sc));
          s.setAttribute('ry', f2(T.w * 0.14 * sc));
        });
      }
    };

    rig.apply = (P, t) => {
      const vis = clamp(1 - P.mist * 0.92);
      body.g.setAttribute('opacity', f2(vis));
      rig.mistG.setAttribute('opacity', f2(clamp(P.mist * 1.15)));
      rig.mistG.setAttribute('transform', `scale(${f2(1 + P.mist * 0.55)}) translate(0,${f2(-P.mist * 30)})`);
      body.set(P.bodyRot, P.sx, P.sy, P.shakeX, P.bodyY + P.shakeY + P.sink * 720);
      for (const [L, a] of [[rig.lF, P.lF], [rig.lB, P.lB]]) { L.th.set(-a[0]); L.sh.set(-(a[1] - a[0])); }
      for (const [A, a] of [[rig.aL, P.aL], [rig.aR, P.aR]]) { A.up.set(-a[0]); A.fo.set(-(a[1] - a[0])); }
      const orbA = clamp((P.eyeGlow - 1.45) * 0.9) * (0.75 + 0.25 * Math.sin(t * 22));
      rig.aR.orb.setAttribute('opacity', f2(orbA)); rig.aR.orb.setAttribute('r', f2(32 + 24 * orbA));
      rig.aL.orb.setAttribute('opacity', f2(orbA * 0.75));
      rig.wB.set(-P.wL + 3 * Math.sin(t * 1.6)); rig.wF.set(P.wR + 3 * Math.sin(t * 1.6 + 0.4));
      hd.set(P.head + 1.3 * Math.sin(t * 1.2));
      rig.chestVeins.setAttribute('opacity', f2(clamp(0.35 + 0.35 * P.eyeGlow * (0.8 + 0.2 * Math.sin(t * 6)))));
      rig.eyes.forEach((E) => { E.gl.setAttribute('r', f2(E.rx * (1.35 + 0.72 * P.eyeGlow))); E.gl.setAttribute('opacity', f2(clamp(0.28 + 0.34 * P.eyeGlow))); });
      rig.tents.forEach((T) => updateTent(T, t, P.tentA, P.tentSpread));
    };
    return rig;
  }
  const CTHULHU = {
    idle: (c) => ({ bodyY: 5 * Math.sin(c.t * 1.7), head: 2 * Math.sin(c.t * 1.1), wL: 12 + 4 * Math.sin(c.t * 1.4), wR: 12 + 4 * Math.sin(c.t * 1.4), aL: [-18, -10], aR: [22, 28], eyeGlow: 1.15 }),
    'idle-card': (c) => ({ bodyY: 4 * Math.sin(c.t * 1.8), wL: 24, wR: 24, tentA: 1.4, eyeGlow: 1.55 }),
    rise: (c) => { const e = EASE.outCubic(clamp(c.u)); return { sink: 1 - e, wL: 34 * e, wR: 34 * e, tentA: 1.5, eyeGlow: 1.4 + 0.55 * e }; },
    'land-hero': (c) => KO(c.u, [[0, { sink: 0.7, wL: 45, wR: 45, aL: [70, 90], aR: [80, 100], eyeGlow: 1.85 }], [0.5, { sink: 0, bodyY: 40, bodyRot: 8, wL: 30, wR: 30, aL: [65, 110], aR: [85, 120], eyeGlow: 2.05 }], [1, { sink: 0, bodyY: 0, bodyRot: 0, wL: 16, wR: 16, eyeGlow: 1.3 }]], 'inOut'),
    block: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.16)); return { bodyRot: -8 * e, bodyY: 12 * e, aL: [80 * e, 120 * e], aR: [95 * e, 130 * e], wL: 26 * e, wR: 26 * e, eyeGlow: 1.75, shakeX: 3 * e * Math.sin(c.lt * 45) }; },
    'wave-sweep': (c) => KO(c.u, [[0, { bodyRot: -12, aR: [-40, -20], wL: 20, wR: 20 }], [0.48, { bodyRot: 14, aR: [125, 145], aL: [-40, -20], wL: 35, wR: 35, eyeGlow: 1.7 }], [1, { bodyRot: 4, aR: [40, 45], eyeGlow: 1.2 }]], 'inOut'),
    'claw-slash': (c) => KO(c.u, [[0, { bodyRot: -14, aR: [165, 185], aL: [-40, -20], eyeGlow: 1.6 }], [0.46, { bodyRot: 16, aR: [45, 25], aL: [60, 80], eyeGlow: 2.0, shakeX: 5 }], [1, { bodyRot: 4, aR: [25, 30], eyeGlow: 1.2 }]], 'inOut'),
    'wing-surge': (c) => { const e = EASE.outCubic(clamp(c.u)); return { bodyRot: -8 * e, bodyY: -24 * e, wL: 62 * e, wR: 62 * e, aL: [-70 * e, -40], aR: [70 * e, 40], tentA: 2.0, eyeGlow: 2.05 }; },
    'psychic-cast': (c) => { const e = env(c.lt, 0.25); return { bodyRot: 8 * e, head: 6 * e, aL: [75 * e, 95 * e], aR: [95 * e, 115 * e], tentA: 2.2, tentSpread: 1.35 * e, eyeGlow: 2.25, shakeX: 2.5 * e * Math.sin(c.lt * 42) }; },
    stagger: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.18)) * (1 - 0.5 * clamp((c.lt - 0.3) / 0.6)); return { bodyRot: -16 * e, head: -12 * e, aL: [-50 * e, -20], aR: [50 * e, 20], eyeGlow: 0.7, shakeX: 5 * e * Math.sin(c.lt * 55) }; },
    strangled: (c) => { const tr = Math.sin(c.lt * 28); return { bodyRot: -5, head: -16 + 4 * tr, aL: [-80 + 6 * tr, -90], aR: [130 + 6 * tr, 145], tentA: 2.4, eyeGlow: 1.2 + 0.4 * tr, shakeX: 3 * tr }; },
    'disperse-mist': (c) => { const e = EASE.outCubic(clamp(c.u)); return { mist: e, sx: 1 + 0.25 * e, sy: 1 + 0.15 * e, eyeGlow: 1.8 * (1 - e), shakeX: 6 * (1 - e) * Math.sin(c.lt * 60) }; },
    'reform-mist': (c) => { const e = EASE.outCubic(clamp(c.u)); return { mist: 1 - e, wL: 40 * e, wR: 40 * e, tentA: 2.0, eyeGlow: 0.8 + 1.45 * e }; },
    'power-up': (c) => { const e = env(c.lt, 0.25); return { bodyY: -18 * e, wL: 48 * e, wR: 48 * e, aL: [-50 * e, -20], aR: [50 * e, 20], tentA: 2.0, tentSpread: 1.2 * e, eyeGlow: 2.35, shakeX: 2.5 * e * Math.sin(c.lt * 48) }; },
    'psychic-gaze': (c) => { const e = env(c.lt, 0.2); return { head: 4 * e, tentA: 2.4, tentSpread: 1.45 * e, eyeGlow: 2.55 }; },
    'monolith-crush': (c) => KO(c.u, [[0, { bodyRot: -10, aL: [140, 155], aR: [150, 165], wL: 45, wR: 45, eyeGlow: 1.85 }], [0.5, { bodyRot: 14, aL: [65, 85], aR: [75, 95], eyeGlow: 2.25, shakeX: 5 }], [1, { bodyRot: 4, aR: [30, 35], eyeGlow: 1.4 }]], 'inOut'),
    'beam-charge': (c) => { const e = EASE.outCubic(clamp(c.u)); return { bodyRot: -6 * e, aL: [95 * e, 120 * e], aR: [105 * e, 130 * e], wL: 48 * e, wR: 48 * e, tentA: 2.2, tentSpread: 1.55 * e, eyeGlow: 1.5 + 1.25 * e, shakeX: 3 * e * Math.sin(c.lt * 52) }; },
    talk: (c) => { const a = c.amp || 0; return { bodyY: 4 * Math.sin(c.t * 1.8), head: 2 * Math.sin(c.t * 1.2) - 2 * a, tentA: 1.2 + 1.4 * a, tentSpread: 0.75 * a, wL: 14 + 8 * a, wR: 14 + 8 * a, eyeGlow: 1.25 + 0.65 * a }; },
  };
  CTHULHU.fade = CTHULHU.idle;

  // ================================================================== FISHERMAN (deep-sea trawler sailor: yellow oilskin slicker raincoat, sou'wester hat, weathered beard, rubber boots, bright lantern/flashlight)
  function buildFisherman() {
    const rig = newRig();
    const root = $('g'); rig.root = root; rig.mk = {};
    const COAT = rgb(214, 158, 36), COATD = rgb(146, 102, 20), COATL = rgb(246, 202, 76);
    const NAVY = rgb(26, 40, 56), BOOT = rgb(20, 24, 30), SKIN = rgb(218, 172, 138), BEARD = rgb(72, 54, 42);
    const body = joint(root, 0, -145); rig.body = body; const B = body.c;
    // legs + rubber storm boots
    const mkLeg = (hx, dark) => {
      const th = joint(B, hx, -135); limb(th.c, [hx, -135], [hx, -68], 34, 28, dark ? BOOT : NAVY);
      const sh = joint(th.c, hx, -68); limb(sh.c, [hx, -68], [hx, -14], 28, 24, BOOT);
      poly(sh.c, [[hx - 14, -22], [hx + 16, -22], [hx + 34, -4], [hx + 34, 4], [hx - 16, 4]], BOOT);
      return { th, sh };
    };
    rig.lB = mkLeg(-18, true); rig.lF = mkLeg(18, false);
    // back arm
    const mkArm = (sx, sy, dark, hasLamp) => {
      const up = joint(B, sx, sy); limb(up.c, [sx, sy], [sx, sy + 68], 30, 26, dark ? COATD : COAT);
      const fo = joint(up.c, sx, sy + 66); limb(fo.c, [sx, sy + 66], [sx, sy + 126], 24, 20, dark ? COATD : COAT);
      ell(fo.c, sx, sy + 132, 12, 12, SKIN);
      let beam = null;
      if (hasLamp) {
        poly(fo.c, [[sx - 6, sy + 126], [sx + 34, sy + 120], [sx + 34, sy + 144], [sx - 6, sy + 138]], rgb(52, 62, 74));
        ell(fo.c, sx + 36, sy + 132, 5, 11, '#fff3b0');
        beam = $('polygon', { points: `${sx + 36},${sy + 122} ${sx + 340},${sy + 48} ${sx + 340},${sy + 216} ${sx + 36},${sy + 142}`, fill: 'url(#gBeam)', opacity: 0.48 }, fo.c);
      }
      return { up, fo, beam };
    };
    rig.aL = mkArm(-44, -242, true, false);
    // oilskin raincoat torso + high storm collar + reflective stripes
    poly(B, [[-48, -252], [48, -252], [60, -112], [-60, -112]], COAT);
    poly(B, [[-48, -252], [-10, -252], [-18, -112], [-60, -112]], COATD, { opacity: 0.5 });
    poly(B, [[22, -252], [48, -252], [58, -112], [32, -112]], COATL, { opacity: 0.42 });
    poly(B, [[-56, -148], [56, -148], [58, -138], [-58, -138]], '#e8eef4', { opacity: 0.72 }); // reflective safety band
    poly(B, [[-26, -264], [26, -264], [34, -240], [-34, -240]], COATD); // storm collar
    // head + bearded sailor face + sou'wester hat
    const hd = joint(B, 0, -258); rig.head = hd; const Hc = hd.c;
    ell(Hc, 4, -298, 28, 34, SKIN);
    poly(Hc, [[-22, -296], [30, -296], [26, -268], [6, -258], [-18, -270]], BEARD);
    rig.mouth = ell(Hc, 12, -282, 8, 3, '#3a1414');
    ell(Hc, 14, -304, 4, 4.5, '#141820'); ell(Hc, -4, -304, 3.5, 4, '#141820');
    // sou'wester rain hat (wide sloping back brim)
    poly(Hc, [[-48, -310], [-18, -338], [28, -336], [42, -314], [18, -316], [-34, -300]], COAT);
    poly(Hc, [[-48, -310], [-18, -338], [6, -337], [-12, -308]], COATD, { opacity: 0.6 });
    rig.aR = mkArm(44, -242, false, true);
    const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('head', Hc, 4, -298); mk('eye', Hc, 12, -304); mk('mouth', Hc, 12, -282); mk('body', B, 0, -185);
    rig.N = { bodyY: 0, bodyRot: 0, shakeX: 0, head: 0, aL: [-12, -8], aR: [28, 52], lF: [4, 2], lB: [-4, -2], mouth: 0, beam: 1 };
    rig.apply = (P, t) => {
      body.set(P.bodyRot, 1, 1, P.shakeX, P.bodyY);
      for (const [L, a] of [[rig.lF, P.lF], [rig.lB, P.lB]]) { L.th.set(-a[0]); L.sh.set(-(a[1] - a[0])); }
      for (const [A, a] of [[rig.aL, P.aL], [rig.aR, P.aR]]) { A.up.set(-a[0]); A.fo.set(-(a[1] - a[0])); }
      hd.set(P.head + Math.sin(t * 1.8));
      rig.mouth.setAttribute('ry', f2(2.5 + clamp(P.mouth) * 8));
      if (rig.aR.beam) rig.aR.beam.setAttribute('opacity', f2(clamp(P.beam) * (0.42 + 0.1 * Math.sin(t * 17))));
    };
    return rig;
  }
  const FISHERMAN = {
    idle: (c) => ({ bodyY: 3 * Math.sin(c.t * 2.2), head: 2 * Math.sin(c.t * 1.4), aL: [-12, -6], aR: [24, 34] }),
    haul: (c) => { const w = Math.sin(c.t * 4.2); return { bodyRot: -6 + 10 * w, bodyY: 4 * Math.abs(w), aL: [44 + 18 * w, 72 + 16 * w], aR: [36 + 16 * w, 46 + 12 * w], lF: [12, 8], lB: [-12, -8], beam: 0.35 }; },
    'idle-scared': (c) => ({ bodyRot: -6, head: -14, aL: [-24, -10], aR: [32, 34], mouth: 0.45, shakeX: 2.2 * Math.sin(c.t * 26) }),
    run: (c) => { const sp = c.p.speed || 2.5, f = 2 * Math.PI * sp * c.lt; return { bodyY: 5 * Math.abs(Math.sin(f)) - 6, bodyRot: 12, head: 6, lF: legPh(f, 8, 48, 54), lB: legPh(f + Math.PI, 8, 48, 54), aL: [-44 * Math.sin(f), -66 * Math.sin(f)], aR: [24 * Math.sin(f) + 18, 30 * Math.sin(f) + 22], mouth: 0.4 }; },
    cower: (c) => ({ bodyY: 58, bodyRot: 24, head: 18, aL: [85, 130], aR: [75, 105], lF: [64, -18], lB: [48, -28], shakeX: 2.8 * Math.sin(c.t * 32), beam: 0.35 }),
    peek: (c) => ({ bodyY: 22, bodyRot: 10, head: -10, aL: [12, 24], aR: [30, 36], beam: 0.9 }),
    talk: (c) => { const a = c.amp || 0; return { bodyY: 2 * Math.sin(c.t * 2), head: -4 - 2 * a, mouth: 0.1 + 0.8 * a, aL: [-10, -4], aR: [28, 34], beam: 0.95 }; },
  };
  FISHERMAN.fade = FISHERMAN.idle;

  // ================================================================== SCP-682 (Hard-to-Destroy Reptile: pale exposed bone skull, jagged jaws, dual-tone chartreuse/crimson eyes, ragged dark mane, olive-slate muscular predator body, exposed crimson bloody ribcage with curved pale ribs, white dorsal bone spines & spiked tail, dynamic obsidian-chitin armor, tattered skeletal bone-wings, bio-spike glands, scorched damage & crimson/acid regen)
  function buildScp682() {
    const uid = ++_rigUid;
    const rig = newRig();
    const root = $('g'); rig.root = root; rig.mk = {};
    const defs = $('defs', {}, root);
    const mkRad = (id, stops) => { const g = $('radialGradient', { id: `${id}_${uid}` }, defs); stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, g)); return `url(#${id}_${uid})`; };
    const mkLin = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => { const g = $('linearGradient', { id: `${id}_${uid}`, x1, y1, x2, y2 }, defs); stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a === undefined ? 1 : a }, g)); return `url(#${id}_${uid})`; };
    const gEye = mkRad('s682Eye', [[0, '#F4FF99', 1], [0.28, '#D9FF3F', 0.92], [0.62, '#FF3B1F', 0.55], [1, '#8F0E16', 0]]);
    const gAcid = mkRad('s682Acid', [[0, '#C6FF5E', 0.95], [0.45, '#7CFF3B', 0.55], [1, '#2B3028', 0]]);
    const gEmber = mkRad('s682Emb', [[0, '#FFD27A', 1], [0.38, '#FF6A1A', 0.85], [1, '#5A1006', 0]]);
    const gWMem = mkLin('s682Wm', [[0, '#1F1218', 0.96], [0.5, '#3D0D14', 0.94], [1, '#5A121C', 0.86]], 0, 0, 1, 1);

    const HIDE_D = '#151814', HIDE = '#2B3028', HIDE_M = '#434A3C', HIDE_L = '#68735E';
    const BONE = '#E8E2D0', BONE_D = '#C7BEA6', BONE_L = '#FFFBF0', BONE_S = '#6E6655';
    const GORE_D = '#8F0E16', GORE = '#D92626', GORE_L = '#FF4D4D';
    const MANE = '#1B1A1E', MANE_L = '#2F2D35';
    const ACID_C = '#D9FF3F', ACID = '#5CE62E', EYE_RIM = '#FF3B1F';
    const ARM_D = '#0E1116', ARM = '#1F242B', ARM_M = '#3A4352', ARM_L = '#8FA0B8', ARM_B = '#E5DFCC';
    const W_BONE = '#E6DEC8', W_MEM = '#3D0D14', W_EDGE = '#1F1218', W_VEIN = '#66FF33';
    const pathR = (p, d, fill, extra) => G.reg($('path', Object.assign({ d, fill }, extra || {}), p), fill);

    const body = joint(root, -40, -175); rig.body = body; const B = body.c;

    // ---- MASSIVE TATTERED SKELETAL BONE-WINGS (dynamic evolution: P.wings 0..1)
    const mkHorrorWing = (sx, sy, dir, isFront) => {
      const w = joint(B, sx, sy);
      const wg = w.c;
      const apexX = sx + dir * 185, apexY = sy - 275;
      const tips = [
        [sx + dir * 390, sy - 220],
        [sx + dir * 360, sy - 70],
        [sx + dir * 285, sy + 36],
        [sx + dir * 195, sy + 88],
        [sx + dir * 110, sy + 96],
      ];
      const memD = `M${sx} ${sy - 8} Q${sx + dir * 92} ${sy - 168} ${apexX} ${apexY}`
        + ` Q${sx + dir * 295} ${sy - 278} ${tips[0][0]} ${tips[0][1]}`
        + ` Q${sx + dir * 320} ${sy - 135} ${tips[1][0]} ${tips[1][1]}`
        + ` Q${sx + dir * 265} ${sy - 26} ${tips[2][0]} ${tips[2][1]}`
        + ` Q${sx + dir * 196} ${sy + 34} ${tips[3][0]} ${tips[3][1]}`
        + ` Q${sx + dir * 125} ${sy + 58} ${tips[4][0]} ${tips[4][1]}`
        + ` Q${sx + dir * 55} ${sy + 48} ${sx} ${sy + 72} Z`;
      pathR(wg, memD, isFront ? W_MEM : W_EDGE);
      $('path', { d: memD, fill: gWMem, opacity: isFront ? 0.85 : 0.65 }, wg);
      // tattered holes & toxic-green pulsing veins
      const veins = [];
      for (let i = 0; i < 4; i++) {
        const mx = (tips[i][0] + tips[i + 1][0]) * 0.5, my = (tips[i][1] + tips[i + 1][1]) * 0.5;
        veins.push($('path', { d: `M${f2(apexX)} ${f2(apexY)} Q${f2((apexX + mx) * 0.52)} ${f2((apexY + my) * 0.46)} ${f2(mx - dir * 14)} ${f2(my - 14)}`, stroke: W_VEIN, 'stroke-width': isFront ? 3 : 2, fill: 'none', opacity: isFront ? 0.65 : 0.35, 'stroke-linecap': 'round' }, wg));
      }
      // leading skeletal bone arm + apex claw
      $('path', { d: `M${sx} ${sy} Q${sx + dir * 95} ${sy - 165} ${apexX} ${apexY}`, stroke: isFront ? W_BONE : BONE_D, 'stroke-width': 16, fill: 'none', 'stroke-linecap': 'round' }, wg);
      $('path', { d: `M${sx} ${sy} Q${sx + dir * 95} ${sy - 165} ${apexX} ${apexY}`, stroke: BONE_L, 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round', opacity: 0.7 }, wg);
      pathR(wg, `M${apexX - dir * 6} ${apexY + 4} Q${apexX + dir * 16} ${apexY - 46} ${apexX + dir * 42} ${apexY - 56} Q${apexX + dir * 24} ${apexY - 18} ${apexX + dir * 14} ${apexY + 8} Z`, BONE_L);
      // 5 pale bone wing-fingers
      tips.forEach(([tx, ty], i) => {
        const cx = (apexX + tx) * 0.5 + dir * (14 - i * 3), cy = (apexY + ty) * 0.5 - 20;
        $('path', { d: `M${apexX} ${apexY} Q${f2(cx)} ${f2(cy)} ${tx} ${ty}`, stroke: isFront ? W_BONE : BONE_D, 'stroke-width': 8.5 - i * 1.0, fill: 'none', 'stroke-linecap': 'round' }, wg);
        $('path', { d: `M${apexX} ${apexY} Q${f2(cx)} ${f2(cy)} ${tx} ${ty}`, stroke: BONE_L, 'stroke-width': 2.2, fill: 'none', opacity: isFront ? 0.6 : 0.3 }, wg);
      });
      w.veins = veins;
      return w;
    };
    rig.wB = mkHorrorWing(-25, -285, -1, false);

    // ---- ARTICULATED SPIKED TAIL (3 segments with sharp pale bone spines)
    const tail = joint(B, -145, -205); rig.tail = tail;
    pathR(tail.c, 'M-140 -238 Q-205 -242 -260 -224 L-256 -178 Q-200 -168 -140 -174 Z', HIDE);
    pathR(tail.c, 'M-144 -235 Q-205 -238 -258 -220 L-256 -208 Q-202 -224 -144 -222 Z', HIDE_L, { opacity: 0.45 });
    for (const [tx, ty, h] of [[-168, -236, 34], [-204, -234, 30], [-238, -228, 26]]) {
      poly(tail.c, [[tx - 10, ty + 4], [tx + 10, ty + 2], [tx - 16, ty - h]], BONE);
      poly(tail.c, [[tx - 4, ty + 2], [tx + 4, ty + 2], [tx - 14, ty - h * 0.85]], BONE_L, { opacity: 0.65 });
    }
    const tail2 = joint(tail.c, -252, -200); rig.tail2 = tail2;
    pathR(tail2.c, 'M-246 -222 Q-312 -218 -366 -188 L-358 -156 Q-305 -168 -248 -178 Z', HIDE);
    for (const [tx, ty, h] of [[-276, -218, 24], [-314, -210, 22], [-348, -196, 18]]) {
      poly(tail2.c, [[tx - 8, ty + 4], [tx + 8, ty + 2], [tx - 14, ty - h]], BONE);
    }
    const tail3 = joint(tail2.c, -356, -172); rig.tail3 = tail3;
    pathR(tail3.c, 'M-352 -188 Q-410 -174 -452 -140 Q-410 -144 -352 -156 Z', HIDE_M);
    poly(tail3.c, [[-386, -178], [-372, -174], [-398, -206]], BONE_L);
    poly(tail3.c, [[-416, -166], [-404, -162], [-434, -186]], BONE_L);
    poly(tail3.c, [[-436, -150], [-424, -142], [-468, -134]], BONE_L);

    // ---- MUSCULAR CLAWED REPTILIAN LIMBS (lB rear-far, aL front-far, lF rear-near, aR front-near)
    const mkLimb = (sx, sy, dark, isFront) => {
      const c1 = dark ? HIDE_D : HIDE, c2 = dark ? HIDE : HIDE_M, cHi = dark ? HIDE_M : HIDE_L;
      const th = joint(B, sx, sy);
      pathR(th.c, `M${sx - 34} ${sy - 18} C${sx - 50} ${sy + 26} ${sx - 38} ${sy + 76} ${sx - 24} ${sy + 104} L${sx + 30} ${sy + 102} C${sx + 48} ${sy + 64} ${sx + 46} ${sy + 16} ${sx + 32} ${sy - 18} Z`, c1);
      pathR(th.c, `M${sx - 18} ${sy - 12} C${sx - 26} ${sy + 28} ${sx - 16} ${sy + 68} ${sx - 6} ${sy + 94} L${sx + 16} ${sy + 92} C${sx + 24} ${sy + 52} ${sx + 22} ${sy + 18} ${sx + 14} ${sy - 12} Z`, cHi, { opacity: 0.32 });
      // ragged dark hair tuft on upper leg
      if (!dark) pathR(th.c, `M${sx - 36} ${sy - 8} L${sx - 52} ${sy + 22} L${sx - 30} ${sy + 18} L${sx - 44} ${sy + 44} L${sx - 24} ${sy + 32} Z`, MANE);
      const sh = joint(th.c, sx + 4, sy + 96);
      pathR(sh.c, `M${sx - 22} ${sy + 90} C${sx - 34} ${sy + 132} ${sx - 28} ${sy + 164} ${sx - 18} ${sy + 184} L${sx + 28} ${sy + 184} C${sx + 38} ${sy + 154} ${sx + 38} ${sy + 124} ${sx + 26} ${sy + 90} Z`, c2);
      // splayed clawed reptilian paw + 4 razor bone claws
      pathR(sh.c, `M${sx - 26} ${sy + 174} L${sx + 44} ${sy + 174} L${sx + 54} ${sy + 194} L${sx - 30} ${sy + 194} Z`, c1);
      const claws = isFront ? [[-18, 22, -8], [2, 30, 8], [22, 34, 18], [40, 28, 26]] : [[-20, 18, -6], [0, 24, 6], [20, 28, 16], [38, 22, 22]];
      for (const [cx, ln, dx] of claws) {
        pathR(sh.c, `M${sx + cx - 5} ${sy + 184} Q${sx + cx + dx * 0.6} ${sy + 184 + ln * 0.5} ${sx + cx + dx} ${sy + 184 + ln} Q${sx + cx + 4} ${sy + 184 + ln * 0.55} ${sx + cx + 6} ${sy + 184} Z`, dark ? BONE_D : BONE_L);
      }
      return { th, sh };
    };
    rig.lB = mkLimb(-115, -182, true, false);
    rig.aL = mkLimb(72, -188, true, true);

    // ---- MASSIVE PREDATOR TORSO (low-slung hunched crocodile-beast silhouette)
    pathR(B, 'M-168 -216 C-152 -282 -82 -318 8 -314 C82 -310 132 -282 146 -228 C154 -184 128 -142 74 -132 C12 -120 -74 -124 -136 -146 C-166 -158 -176 -184 -168 -216 Z', HIDE);
    // weathered upper hide scale contour & wet moonlight rim
    pathR(B, 'M-150 -238 C-118 -292 -48 -312 24 -306 C82 -300 124 -274 136 -236 C96 -262 32 -272 -44 -268 C-98 -264 -132 -254 -150 -238 Z', HIDE_M, { opacity: 0.78 });
    pathR(B, 'M-136 -256 C-92 -298 -22 -310 42 -302 C82 -296 112 -280 124 -260 C84 -282 28 -290 -36 -284 C-86 -280 -116 -270 -136 -256 Z', HIDE_L, { opacity: 0.42 });
    // deep scar crevices
    for (const d of ['M-112 -224 Q-92 -248 -68 -244', 'M-24 -284 Q4 -266 28 -276', 'M68 -254 Q94 -238 112 -218']) {
      $('path', { d, stroke: HIDE_D, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round', opacity: 0.75 }, B);
    }

    // ---- ICONIC EXPOSED BLOODY RIBCAGE (crimson muscle cavity + 6 curved pale bone ribs)
    pathR(B, 'M-78 -244 C-46 -266 24 -266 64 -242 C78 -216 74 -172 48 -154 C8 -140 -52 -144 -82 -166 C-96 -190 -94 -226 -78 -244 Z', GORE_D);
    pathR(B, 'M-68 -236 C-40 -254 18 -254 54 -234 C64 -212 60 -178 40 -164 C8 -152 -44 -156 -70 -174 C-80 -194 -78 -220 -68 -236 Z', GORE, { opacity: 0.9 });
    // wet arterial muscle striations
    for (let i = 0; i < 4; i++) {
      const yy = -232 + i * 20;
      $('path', { d: `M-66 ${yy} Q-6 ${yy - 10} 52 ${yy + 4}`, stroke: GORE_L, 'stroke-width': 3.5, fill: 'none', opacity: 0.65, 'stroke-linecap': 'round' }, B);
    }
    // 6 curved pale bone ribs arching over the exposed crimson flesh
    for (let i = 0; i < 6; i++) {
      const rx = -62 + i * 22;
      const ribD = `M${rx} -248 C${rx + 14} -224 ${rx + 16} -186 ${rx + 2} -156 L${rx - 10} -158 C${rx + 4} -186 ${rx + 2} -222 ${rx - 10} -246 Z`;
      pathR(B, ribD, BONE);
      $('path', { d: `M${rx - 2} -244 C${rx + 10} -222 ${rx + 11} -188 ${rx - 1} -160`, stroke: BONE_L, 'stroke-width': 2.5, fill: 'none', opacity: 0.78 }, B);
      $('path', { d: `M${rx - 8} -240 C${rx + 2} -218 ${rx + 3} -188 ${rx - 8} -162`, stroke: BONE_S, 'stroke-width': 2, fill: 'none', opacity: 0.55 }, B);
    }

    // ---- SHARP WHITE DORSAL BONE SPINES + RAGGED DARK MANE ALONG BACK/SHOULDERS
    for (const [sx, sy, h, lean] of [[-126, -256, 42, -16], [-94, -278, 52, -14], [-58, -296, 60, -12], [-20, -308, 66, -10], [18, -310, 62, -8], [54, -302, 54, -6], [88, -286, 44, -4]]) {
      poly(B, [[sx - 12, sy + 12], [sx + 14, sy + 8], [sx + lean, sy - h]], BONE);
      poly(B, [[sx - 3, sy + 8], [sx + 8, sy + 6], [sx + lean * 0.9, sy - h * 0.9]], BONE_L, { opacity: 0.7 });
      poly(B, [[sx - 12, sy + 12], [sx - 2, sy + 8], [sx + lean * 0.7, sy - h * 0.7]], BONE_D, { opacity: 0.55 });
    }
    // ragged matted dark mane draping over shoulders and upper back
    rig.maneBack = pathR(B, 'M-64 -290 L-96 -252 L-72 -258 L-88 -226 L-44 -256 L-56 -218 L-16 -254 L-12 -214 L24 -252 L38 -206 L64 -248 L88 -198 L108 -238 L128 -206 L124 -268 C82 -298 12 -310 -64 -290 Z', MANE);
    pathR(B, 'M-36 -284 L-62 -250 L-24 -262 L-32 -232 L12 -260 L26 -226 L62 -256 L84 -222 L106 -262 C68 -292 12 -298 -36 -284 Z', MANE_L, { opacity: 0.55 });

    // ---- DYNAMIC BIO-SPIKE GLANDS (P.spikes 0..1)
    rig.spikesG = $('g', { opacity: 0 }, B);
    for (const [gx, gy, ang, len] of [[-52, -292, -38, 64], [-18, -304, -22, 74], [18, -306, -8, 78], [54, -296, 8, 70], [88, -280, 22, 62]]) {
      ell(rig.spikesG, gx, gy + 6, 20, 12, GORE_D);
      ell(rig.spikesG, gx, gy + 4, 13, 7, ACID, { opacity: 0.75 });
      const spg = $('g', { transform: `translate(${gx} ${gy}) rotate(${ang})` }, rig.spikesG);
      poly(spg, [[-9, 6], [9, 6], [0, -len]], BONE_L);
      poly(spg, [[-9, 6], [9, 6], [0, -len * 0.35]], GORE);
    }

    // ---- DYNAMIC LIGHTNING-PROOF OBSIDIAN-CHITIN ARMOR (P.armor 0..1)
    rig.armorG = $('g', { opacity: 0 }, B);
    // interlocking obsidian plates across back, shoulders, and ribcage flank
    for (const pts of [
      [[-132, -252], [-66, -306], [-38, -256], [-98, -214]],
      [[-72, -304], [4, -324], [18, -264], [-46, -250]],
      [[-4, -322], [74, -310], [84, -248], [14, -256]],
      [[64, -304], [136, -266], [126, -206], [72, -238]],
      [[-76, -242], [44, -246], [56, -182], [-64, -176]],
    ]) {
      poly(rig.armorG, pts, ARM);
      poly(rig.armorG, [pts[0], pts[1], [(pts[1][0] + pts[2][0]) * 0.5, (pts[1][1] + pts[2][1]) * 0.5], [(pts[0][0] + pts[3][0]) * 0.5, (pts[0][1] + pts[3][1]) * 0.5]], ARM_M, { opacity: 0.72 });
      $('polygon', { points: pts.map((q) => q.join(',')).join(' '), fill: 'none', stroke: ARM_L, 'stroke-width': 3, 'stroke-linejoin': 'round' }, rig.armorG);
    }
    // pale bone lightning-grounding ridges across the chitin plates
    for (const d of ['M-112 -246 L-56 -288 L-12 -296 L58 -286 L112 -250', 'M-58 -226 L-10 -228 L38 -220', 'M-44 -198 L24 -196']) {
      $('path', { d, stroke: ARM_B, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rig.armorG);
    }
    rig.armSparks = $('path', { d: 'M-82 -260 L-44 -276 L-20 -248 L22 -272 L64 -244 L96 -264', stroke: '#4DF3FF', 'stroke-width': 3.5, fill: 'none', 'stroke-linecap': 'round', opacity: 0.75 }, rig.armorG);

    // ---- DYNAMIC SCORCHED DAMAGE OVERLAY (P.damage 0..1)
    rig.dmgG = $('g', { opacity: 0 }, B);
    pathR(rig.dmgG, 'M-92 -264 C-42 -292 42 -288 94 -248 C108 -204 88 -154 44 -144 C-14 -134 -74 -144 -102 -178 C-116 -208 -110 -244 -92 -264 Z', '#0B090A', { opacity: 0.68 });
    rig.embers = [[-62, -238, 22], [-18, -264, 28], [26, -242, 24], [64, -214, 20], [-36, -182, 26], [14, -172, 22]].map(([ex, ey, er]) => {
      const c = $('circle', { cx: ex, cy: ey, r: er, fill: gEmber }, rig.dmgG);
      $('path', { d: `M${ex - 12} ${ey} L${ex + 10} ${ey - 8}`, stroke: '#FF6A1A', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, rig.dmgG);
      return c;
    });

    // ---- DYNAMIC EXTREME REGEN OVERLAY (P.regen 0..1: crimson sinew webbing + rising green HCl vapor)
    rig.regenG = $('g', { opacity: 0 }, B);
    for (const d of ['M-76 -234 Q-32 -214 14 -238 Q48 -216 64 -184', 'M-68 -174 Q-20 -196 36 -166', 'M-44 -248 Q-12 -196 -22 -156', 'M12 -246 Q34 -202 22 -154']) {
      $('path', { d, stroke: '#FF2438', 'stroke-width': 5.5, fill: 'none', 'stroke-linecap': 'round' }, rig.regenG);
      $('path', { d, stroke: '#FF8A94', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round', opacity: 0.75 }, rig.regenG);
    }
    rig.acidVapors = Array.from({ length: 7 }, (_, i) => ({ e: $('circle', { cx: -65 + i * 24, cy: -220, r: 22 + (i % 3) * 8, fill: gAcid }, rig.regenG), x0: -65 + i * 24, y0: -200 - (i % 2) * 35, ph: i * 0.17 }));

    // ---- NEAR LIMBS (lF rear-near, aR front-near)
    rig.lF = mkLimb(-102, -176, false, false);
    rig.aR = mkLimb(94, -184, false, true);

    // ---- NECK & EXPOSED PALE BONE SKULL HEAD
    const hd = joint(B, 108, -262); rig.head = hd; const Hc = hd.c;
    // thick muscular neck + ragged dark mane
    pathR(Hc, 'M82 -294 C118 -314 166 -312 198 -288 L184 -216 C146 -208 104 -214 78 -232 Z', HIDE);
    pathR(Hc, 'M74 -296 L112 -328 L138 -314 L168 -334 L196 -298 L174 -268 L194 -244 L152 -260 L132 -232 L114 -268 L84 -242 Z', MANE);
    // skull armor crest (visible when P.armor > 0)
    rig.headArmor = $('g', { opacity: 0 }, Hc);
    poly(rig.headArmor, [[154, -318], [218, -334], [254, -304], [202, -296]], ARM_M);
    $('polyline', { points: '162,-316 218,-328 248,-306', fill: 'none', stroke: ARM_B, 'stroke-width': 5, 'stroke-linecap': 'round' }, rig.headArmor);

    // inner mouth cavity (crimson) + acid saliva strings
    rig.cav = $('polygon', { fill: '#5A0810', points: '0,0' }, Hc);
    rig.saliva = $('g', { opacity: 0 }, Hc);
    for (const sx of [232, 260, 288]) $('line', { x1: sx, y1: -244, x2: sx - 4, y2: -214, stroke: ACID_C, 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: 0.85 }, rig.saliva);

    // articulated jagged lower bone jaw
    const hinge = [194, -242]; rig.hinge = hinge;
    const jaw = joint(Hc, hinge[0], hinge[1]); rig.jaw = jaw;
    pathR(jaw.c, 'M188 -244 L314 -238 L302 -214 L244 -208 L184 -216 Z', BONE_D);
    pathR(jaw.c, 'M194 -240 L310 -235 L300 -224 L194 -226 Z', BONE);
    rig.lteeth = $('g', {}, jaw.c);
    for (const [tx, h] of [[214, 18], [234, 22], [256, 20], [278, 24], [298, 19]]) {
      poly(rig.lteeth, [[tx - 6, -240], [tx + 6, -240], [tx + 1, -240 - h]], BONE_L);
    }

    // exposed pale reptilian bone skull cranium + elongated snout
    pathR(Hc, 'M158 -282 C168 -314 202 -324 238 -310 L328 -282 C336 -272 332 -254 320 -246 L186 -238 C166 -244 154 -262 158 -282 Z', BONE);
    pathR(Hc, 'M172 -298 C202 -316 236 -312 276 -296 L324 -278 L318 -268 L234 -288 C204 -294 182 -292 172 -298 Z', BONE_L, { opacity: 0.82 });
    // skull suture cracks & dark nasal/cheek fenestra
    $('path', { d: 'M198 -310 L214 -292 L206 -276 M252 -298 L266 -284 L256 -270', stroke: BONE_S, 'stroke-width': 2.5, fill: 'none', opacity: 0.72 }, Hc);
    ell(Hc, 312, -268, 10, 6, '#1B1416'); // nostril cavity
    poly(Hc, [[174, -274], [198, -280], [194, -256], [172, -258]], '#261418'); // temporal fenestra
    // upper jagged bone fangs
    rig.uteeth = $('g', {}, Hc);
    for (const [tx, h] of [[208, 20], [228, 26], [250, 22], [272, 28], [294, 24], [312, 20]]) {
      poly(rig.uteeth, [[tx - 6, -246], [tx + 6, -246], [tx + 1, -246 + h]], BONE_L);
    }

    // dual-tone glowing eye (chartreuse core #D9FF3F + inflamed crimson rim #FF3B1F)
    const ex = 228, ey = -282;
    rig.eyeGlow = $('circle', { cx: ex, cy: ey, r: 46, fill: gEye, opacity: 0.85 }, Hc);
    ell(Hc, ex, ey, 19, 13, '#1A0808');
    const eye = joint(Hc, ex, ey); rig.eye = eye;
    ell(eye.c, ex, ey, 15, 10, EYE_RIM);
    rig.eyeCore = ell(eye.c, ex + 1, ey, 11, 7.5, ACID_C);
    ell(eye.c, ex + 3, ey, 3.5, 6.5, '#151814'); // reptile slit pupil
    ell(eye.c, ex - 4, ey - 3, 3.2, 2.2, '#F4FF99');

    // ---- NEAR HORROR WING (P.wings 0..1)
    rig.wF = mkHorrorWing(18, -298, 1, true);

    const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('eye', Hc, ex, ey); mk('head', Hc, 238, -278); mk('mouth', Hc, 294, -238);
    mk('claw', rig.aR.sh.c, 126, -6); mk('body', B, 0, -215); mk('tail', tail3.c, -445, -144);
    rig.dynHead = true;

    rig.N = {
      bodyY: 0, bodyRot: 0, sx: 1, sy: 1, shakeX: 0, shakeY: 0,
      head: 0, jaw: 0.14, eyeGlow: 1.1,
      tail: 0, tail2: 0, tail3: 0,
      lB: [6, -8], lF: [10, -12], aL: [-8, 6], aR: [-4, 10],
      armor: 0, wings: 0, wingAng: 12, spikes: 0, damage: 0, regen: 0, sink: 0,
    };

    rig.apply = (P, t) => {
      body.set(P.bodyRot, P.sx, P.sy, P.shakeX, P.bodyY + P.shakeY + P.sink * 600);
      for (const [L, a] of [[rig.lB, P.lB], [rig.lF, P.lF], [rig.aL, P.aL], [rig.aR, P.aR]]) { L.th.set(-a[0]); L.sh.set(-(a[1] - a[0])); }
      tail.set(P.tail + 4 * Math.sin(t * 2.1));
      tail2.set(P.tail2 + 7 * Math.sin(t * 2.4 + 0.8));
      tail3.set(P.tail3 + 10 * Math.sin(t * 2.7 + 1.6));
      hd.set(P.head + 1.5 * Math.sin(t * 1.6));

      const jw = clamp(P.jaw, 0, 1.25), ja = jw * 36;
      jaw.set(ja);
      const aa = ja * rad, hx = hinge[0], hy = hinge[1];
      const jt = (px, py) => { const dx = px - hx, dy = py - hy; return [hx + dx * Math.cos(aa) - dy * Math.sin(aa), hy + dx * Math.sin(aa) + dy * Math.cos(aa)]; };
      const l0 = jt(194, -242), l1 = jt(312, -238);
      rig.cav.setAttribute('points', [[194, -244], [318, -246], l1, l0].map((q) => f2(q[0]) + ',' + f2(q[1])).join(' '));
      rig.cav.setAttribute('opacity', jw > 0.12 ? 1 : 0);
      rig.saliva.setAttribute('opacity', f2(clamp((jw - 0.25) * 1.8)));

      const eg = clamp(P.eyeGlow, 0.2, 2.6);
      rig.eyeGlow.setAttribute('r', f2(38 * eg * (1 + 0.08 * Math.sin(t * 11))));
      rig.eyeGlow.setAttribute('opacity', f2(clamp(0.45 + 0.35 * eg)));
      eye.set(0, 1, Math.max(0.12, 1 - blink(t, 4.3)));

      // Dynamic evolutions
      const arm = clamp(P.armor);
      rig.armorG.setAttribute('opacity', f2(arm));
      rig.headArmor.setAttribute('opacity', f2(arm));
      rig.armSparks.setAttribute('opacity', f2(arm * (0.45 + 0.55 * Math.abs(Math.sin(t * 23)))));

      const spk = clamp(P.spikes);
      rig.spikesG.setAttribute('opacity', f2(spk));
      rig.spikesG.setAttribute('transform', spk > 0.01 ? `translate(0 ${f2((1 - spk) * 18)})` : '');

      const dmg = clamp(P.damage);
      rig.dmgG.setAttribute('opacity', f2(dmg));
      if (dmg > 0.01) rig.embers.forEach((c, i) => c.setAttribute('r', f2((18 + (i % 3) * 5) * (0.8 + 0.35 * Math.sin(t * 19 + i * 2.1)))));

      const reg = clamp(P.regen);
      rig.regenG.setAttribute('opacity', f2(reg));
      if (reg > 0.01) rig.acidVapors.forEach((v, i) => {
        const q = (t * 0.9 + v.ph) % 1;
        v.e.setAttribute('cx', f2(v.x0 + 16 * Math.sin(t * 4 + i)));
        v.e.setAttribute('cy', f2(v.y0 - q * 110));
        v.e.setAttribute('opacity', f2(Math.sin(q * Math.PI) * 0.85 * reg));
      });

      const wg = clamp(P.wings);
      const wVis = wg > 0.01 ? 'inline' : 'none';
      rig.wB.g.setAttribute('display', wVis); rig.wF.g.setAttribute('display', wVis);
      if (wg > 0.01) {
        const flap = P.wingAng + 5 * Math.sin(t * 3.2);
        rig.wB.set(-flap * 0.9, wg, wg);
        rig.wF.set(flap, wg, wg);
        const vp = 0.4 + 0.45 * Math.sin(t * 7);
        rig.wB.veins.forEach((v) => v.setAttribute('opacity', f2(vp * 0.55)));
        rig.wF.veins.forEach((v) => v.setAttribute('opacity', f2(vp)));
      }
    };
    return rig;
  }

  const SCP682 = {
    idle: (c) => ({ bodyY: 5 * Math.sin(c.t * 2.2), bodyRot: 1.5 * Math.sin(c.t * 1.5), head: 3 * Math.sin(c.t * 1.8), jaw: 0.14 + 0.08 * Math.sin(c.t * 2.6), tail: 6 * Math.sin(c.t * 1.9), eyeGlow: 1.1 }),
    'idle-card': (c) => ({ bodyY: 4 * Math.sin(c.t * 2), bodyRot: -8, head: -6, jaw: 0.52 + 0.06 * Math.sin(c.t * 3), aR: [28, 12], tail: 12, eyeGlow: 1.55 }),
    rise: (c) => { const e = EASE.outCubic(clamp(c.u)); return { sink: 1 - e, bodyRot: -14 * e, head: -12 * e, jaw: 0.72 * e, aR: [42 * e, 16 * e], eyeGlow: 0.8 + 0.9 * e }; },
    run: (c) => { const sp = c.p.speed || 2.8, f = 2 * Math.PI * sp * c.lt; return { bodyY: 14 * Math.abs(Math.sin(f)) - 10, bodyRot: 8 + 6 * Math.sin(f), head: -4 + 4 * Math.cos(f), jaw: 0.42, lF: legPh(f, 10, 42, 46), lB: legPh(f + 1.4, 8, 42, 46), aR: legPh(f + Math.PI, -4, 46, 52), aL: legPh(f + Math.PI + 1.2, -6, 46, 52), tail: -14 + 14 * Math.sin(f), eyeGlow: 1.45 }; },
    lunge: (c) => KO(c.u, [[0, { bodyY: 22, bodyRot: -12, head: -10, jaw: 0.35, aR: [-24, -10], lF: [-22, -40], eyeGlow: 1.4 }], [0.42, { bodyY: -44, bodyRot: 16, head: 10, jaw: 1.05, aR: [68, 86], aL: [54, 72], lF: [-48, -62], tail: -28, eyeGlow: 2.0, shakeX: 6 }], [1, { bodyY: 0, bodyRot: 4, head: 0, jaw: 0.3, aR: [12, 16], eyeGlow: 1.3 }]], 'inOut'),
    'claw-swipe': (c) => KO(c.u, [[0, { bodyRot: -18, head: -12, jaw: 0.5, aR: [115, 138], aL: [30, 42], eyeGlow: 1.6 }], [0.46, { bodyRot: 18, head: 8, jaw: 0.95, aR: [-38, -56], aL: [54, 70], eyeGlow: 2.1, shakeX: 7 }], [1, { bodyRot: 2, head: 0, jaw: 0.25, aR: [0, 12], eyeGlow: 1.2 }]], 'inOut'),
    bite: (c) => KO(c.u, [[0, { bodyRot: -14, head: -22, jaw: 1.15, aR: [36, 20], eyeGlow: 1.8 }], [0.48, { bodyRot: 16, head: 14, jaw: 0.08, aR: [18, 28], eyeGlow: 2.1, shakeX: 8 }], [1, { bodyRot: 2, head: 0, jaw: 0.22, eyeGlow: 1.3 }]], 'inOut'),
    'tail-whip': (c) => KO(c.u, [[0, { bodyRot: 10, tail: -38, tail2: -32, tail3: -28, jaw: 0.4 }], [0.45, { bodyRot: -18, tail: 54, tail2: 46, tail3: 42, jaw: 0.85, eyeGlow: 1.85, shakeX: 6 }], [1, { bodyRot: 0, tail: 6, tail2: 0, tail3: 0, jaw: 0.2 }]], 'inOut'),
    hurt: (c) => { const f = Math.sin(c.lt * 34) * Math.exp(-c.lt * 1.8); return { bodyY: 16, bodyRot: -18 + 8 * f, head: -24 + 10 * f, jaw: 0.85, aR: [28, 10], damage: 0.95, eyeGlow: 0.65, shakeX: 8 * f, shakeY: 4 * Math.cos(c.lt * 41) }; },
    regen: (c) => { const e = EASE.smooth(clamp(c.u)); return { bodyY: 14 * (1 - e), bodyRot: -10 + 6 * e, head: -12 + 12 * e, jaw: 0.45 + 0.4 * Math.sin(c.lt * 9), damage: Math.max(0, 1 - e * 1.25), regen: Math.sin(clamp(c.u) * Math.PI) * 1.1 + 0.25, eyeGlow: 0.8 + 1.1 * e, shakeX: 2.5 * Math.sin(c.lt * 38) }; },
    'adapt-armor': (c) => { const e = EASE.outCubic(clamp(c.u)); return { bodyY: 10 * Math.sin(c.u * Math.PI), bodyRot: -16 * e, head: -14 * e, jaw: 0.92 * e, armor: e, aR: [44 * e, 24 * e], eyeGlow: 1.2 + 0.95 * e, shakeX: 4 * (1 - e * 0.5) * Math.sin(c.lt * 48) }; },
    'spike-barrage': (c) => { const e = env(c.lt, 0.22); return { bodyY: 16 * e, bodyRot: 12 * e, head: -22 * e, jaw: 0.82 * e, spikes: e, eyeGlow: 1.9, shakeX: 4 * e * Math.sin(c.lt * 55) }; },
    'grow-wings': (c) => { const e = EASE.outCubic(clamp(c.u)); return { bodyY: -28 * e, bodyRot: -22 * e, head: -24 * e, jaw: 1.05 * e, wings: e, wingAng: lerp(-28, 36, e), regen: Math.sin(clamp(c.u) * Math.PI), aR: [62 * e, 40 * e], eyeGlow: 1.4 + 1.0 * e, shakeX: 5 * (1 - e * 0.4) * Math.sin(c.lt * 52) }; },
    'fly-hover': (c) => { const fl = Math.sin(c.t * 6.5); return { bodyY: -120 + 22 * Math.sin(c.t * 6.5 - 0.8), bodyRot: -14 + 4 * fl, head: 10, jaw: 0.45 + 0.15 * Math.sin(c.t * 4), wings: 1, wingAng: 12 + 38 * fl, aR: [32, 48], aL: [22, 38], lF: [-28, -42], lB: [-34, -48], tail: -18 + 10 * fl, eyeGlow: 1.7 }; },
    'fly-slash': (c) => { const fl = Math.sin(c.t * 9); return Object.assign(KO(c.u, [[0, { bodyY: -135, bodyRot: -22, head: -10, jaw: 0.75, aR: [122, 146], wingAng: 44, eyeGlow: 1.85 }], [0.46, { bodyY: -95, bodyRot: 18, head: 14, jaw: 1.08, aR: [-42, -58], aL: [64, 82], wingAng: -32, eyeGlow: 2.3, shakeX: 7 }], [1, { bodyY: -120, bodyRot: -10, head: 6, jaw: 0.4, aR: [28, 42], wingAng: 16, eyeGlow: 1.6 }]], 'inOut'), { wings: 1, tail: -20 + 12 * fl }); },
    roar: (c) => { const e = env(c.lt, 0.22); return { bodyRot: -20 * e, head: -24 * e, jaw: 1.15 * e, aR: [56 * e, 36 * e], aL: [42 * e, 26 * e], tail: 24 * e, eyeGlow: 2.2, shakeX: 5 * e * Math.sin(c.lt * 60) }; },
    talk: (c) => { const a = c.amp || 0; return { bodyY: 4 * Math.sin(c.t * 2), head: -4 - 4 * a, jaw: 0.14 + 0.86 * a, tail: 6 * Math.sin(c.t * 2), eyeGlow: 1.15 + 0.75 * a }; },
  };
  SCP682.fade = SCP682.idle;

  // ================================================================== PEGASUS (Olympian Winged Stallion: pearl-white muscular body with cool sky-lavender cel-shading, blazing golden-amber-white mane & tail, sweeping multi-layered iridescent feathered wings with sky-cyan/violet/gold glints, blazing sky-gold eyes, glowing golden hooves, diveFlame meteor cone, stormCharge lightning crackle, Hippocrene aqua-gold surge)
  function buildPegasus() {
    const uid = ++_rigUid;
    const rig = newRig();
    const root = $('g'); rig.root = root; rig.mk = {};
    const defs = $('defs', {}, root);
    const mkRad = (id, stops) => { const g = $('radialGradient', { id: `${id}_${uid}` }, defs); stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, g)); return `url(#${id}_${uid})`; };
    const mkLin = (id, stops, x1 = 0, y1 = 0, x2 = 1, y2 = 1) => { const g = $('linearGradient', { id: `${id}_${uid}`, x1, y1, x2, y2 }, defs); stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a === undefined ? 1 : a }, g)); return `url(#${id}_${uid})`; };

    const gEye = mkRad('pgEye', [[0, '#FFFFFF', 1], [0.3, '#4CE8FF', 0.92], [0.65, '#FFD859', 0.55], [1, '#B366FF', 0]]);
    const gHoof = mkRad('pgHoof', [[0, '#FFFCE0', 1], [0.4, '#FFB830', 0.8], [1, '#FF7A1A', 0]]);
    const gMane = mkLin('pgMane', [[0, '#FFF6C2', 1], [0.35, '#FFB830', 1], [0.75, '#FF7A1A', 1], [1, '#CC4B00', 0.92]], 0, 0, 1, 1);
    const gWingIrid = mkLin('pgWI', [[0, '#FFFFFF', 0.98], [0.45, '#4CE8FF', 0.45], [0.78, '#B366FF', 0.48], [1, '#FF9E3D', 0.65]], 0, 0, 1, 1);
    const gDive = mkRad('pgDive', [[0, '#FFFCE0', 0.95], [0.35, '#FFB82E', 0.78], [0.7, '#FF6A00', 0.45], [1, '#9D5CFF', 0]]);
    const gSurge = mkRad('pgSurge', [[0, '#F5FAFF', 0.95], [0.35, '#2EF2D4', 0.72], [0.72, '#FFD147', 0.45], [1, '#C77DFF', 0]]);

    const PEARL = '#F8FAFF', SKY_M = '#D8E4F8', LAV_D = '#9EB4DE', DEEP_S = '#768EC2', SPEC = '#FFFFFF';
    const GOLD = '#FFB830', AMBER = '#FF7A1A', WGOLD = '#FFF6C2', EMBER = '#CC4B00';
    const W_CYAN = '#4CE8FF', W_VIO = '#B366FF', W_AMB = '#FF9E3D';
    const pathR = (p, d, fill, extra) => G.reg($('path', Object.assign({ d, fill }, extra || {}), p), fill);

    const body = joint(root, 0, -210); rig.body = body; const B = body.c;

    // ---- HIPPOCRENE SACRED SURGE SPHERE (P.surge 0..1)
    rig.surgeG = $('g', { opacity: 0 }, B);
    $('circle', { cx: 10, cy: -240, r: 310, fill: gSurge }, rig.surgeG);
    rig.surgeR1 = $('circle', { cx: 10, cy: -240, r: 210, fill: 'none', stroke: '#2EF2D4', 'stroke-width': 10, opacity: 0.85 }, rig.surgeG);
    rig.surgeR2 = $('circle', { cx: 10, cy: -240, r: 270, fill: 'none', stroke: '#FFD147', 'stroke-width': 6, 'stroke-dasharray': '42 18', opacity: 0.75 }, rig.surgeG);
    rig.surgeR3 = $('circle', { cx: 10, cy: -240, r: 165, fill: 'none', stroke: '#C77DFF', 'stroke-width': 5, opacity: 0.7 }, rig.surgeG);

    // ---- SWEEPING MULTI-LAYERED FEATHERED WINGS (cohesive overlapping bird-wing silhouette: solid arched wing-blade + overlapping primaries + scalloped coverts + iridescent cyan/violet/gold glints)
    const mkFeatheredWing = (sx, sy, isFront) => {
      const w = joint(B, sx, sy);
      const wg = w.c;
      const baseCol = isFront ? PEARL : SKY_M;
      const midCol = isFront ? SKY_M : LAV_D;
      const shCol = isFront ? LAV_D : DEEP_S;
      const sc = isFront ? 1.0 : 0.88;
      // 1. Cohesive swept wing-blade backing silhouette so feathers overlap seamlessly with zero awkward gaps
      const backD = `M${sx - 10} ${sy + 10}`
        + ` C${f2(sx - 68 * sc)} ${f2(sy - 110 * sc)} ${f2(sx - 175 * sc)} ${f2(sy - 235 * sc)} ${f2(sx - 285 * sc)} ${f2(sy - 265 * sc)}`
        + ` C${f2(sx - 260 * sc)} ${f2(sy - 145 * sc)} ${f2(sx - 188 * sc)} ${f2(sy - 42 * sc)} ${f2(sx - 72 * sc)} ${f2(sy + 18 * sc)} Z`;
      pathR(wg, backD, midCol);
      $('path', { d: backD, fill: gWingIrid, opacity: isFront ? 0.36 : 0.22 }, wg);

      // 2. 10 broad overlapping sweeping primary feathers curving gracefully upward & backward
      const nPri = 10;
      for (let i = 0; i < nPri; i++) {
        const u = i / (nPri - 1);
        const bx = sx - (18 + u * 115) * sc, by = sy - (18 + Math.sin(u * Math.PI * 0.72) * 110) * sc;
        const tipX = sx - (295 - u * 155) * sc, tipY = sy - (278 - u * 238) * sc;
        const mx = (bx + tipX) * 0.5 - 26 * sc, my = (by + tipY) * 0.5 - 24 * sc;
        const wF = (24 - u * 6) * sc;
        const ang = Math.atan2(tipY - by, tipX - bx);
        const nx = -Math.sin(ang) * wF, ny = Math.cos(ang) * wF;
        const d = `M${f2(bx)} ${f2(by)} Q${f2(mx + nx)} ${f2(my + ny)} ${f2(tipX)} ${f2(tipY)} Q${f2(mx - nx * 0.45)} ${f2(my - ny * 0.45)} ${f2(bx + 12 * sc)} ${f2(by + 16 * sc)} Z`;
        pathR(wg, d, i % 2 === 0 ? baseCol : midCol);
        // subtle cool shadow line separating feathers + iridescent alternating cyan/violet/amber edge glint
        const rimCol = i % 3 === 0 ? W_CYAN : i % 3 === 1 ? W_VIO : W_AMB;
        $('path', { d: `M${f2(mx + nx * 0.4)} ${f2(my + ny * 0.4)} Q${f2((mx + tipX) * 0.5 + nx * 0.35)} ${f2((my + tipY) * 0.5 + ny * 0.35)} ${f2(tipX)} ${f2(tipY)}`, stroke: rimCol, 'stroke-width': isFront ? 3.8 : 2.5, fill: 'none', 'stroke-linecap': 'round', opacity: isFront ? 0.85 : 0.48 }, wg);
      }
      // 3. 8 layered secondary covert feathers creating rich depth
      for (let i = 0; i < 8; i++) {
        const u = i / 7;
        const bx = sx - (8 + u * 68) * sc, by = sy - (10 + u * 62) * sc;
        const tipX = sx - (195 - u * 105) * sc, tipY = sy - (190 - u * 155) * sc;
        const mx = (bx + tipX) * 0.5 - 16 * sc, my = (by + tipY) * 0.5 - 14 * sc;
        const d = `M${f2(bx)} ${f2(by)} Q${f2(mx - 14 * sc)} ${f2(my + 10 * sc)} ${f2(tipX)} ${f2(tipY)} Q${f2(mx + 12 * sc)} ${f2(my - 8 * sc)} ${f2(bx + 10 * sc)} ${f2(by + 12 * sc)} Z`;
        pathR(wg, d, isFront ? SPEC : PEARL);
        $('path', { d, fill: gWingIrid, opacity: isFront ? 0.25 : 0.16 }, wg);
      }
      // 4. Sculpted leading wing-shoulder arch + starlight edge
      pathR(wg, `M${sx - 10} ${sy + 8} Q${f2(sx - 82 * sc)} ${f2(sy - 102 * sc)} ${f2(sx - 188 * sc)} ${f2(sy - 196 * sc)} Q${f2(sx - 110 * sc)} ${f2(sy - 122 * sc)} ${sx - 12} ${sy - 26} Z`, SPEC);
      pathR(wg, `M${sx - 6} ${sy + 12} Q${f2(sx - 64 * sc)} ${f2(sy - 72 * sc)} ${f2(sx - 142 * sc)} ${f2(sy - 146 * sc)} Q${f2(sx - 76 * sc)} ${f2(sy - 78 * sc)} ${sx + 2} ${sy - 4} Z`, shCol, { opacity: 0.35 });
      return w;
    };
    rig.wB = mkFeatheredWing(-10, -280, false);

    // ---- FLOWING LUMINOUS GOLDEN-AMBER-WHITE TAIL
    const tail = joint(B, -118, -238); rig.tail = tail;
    rig.tailFlames = [
      pathR(tail.c, 'M-114 -244 C-166 -268 -226 -246 -266 -192 C-222 -198 -182 -214 -146 -188 C-182 -164 -216 -136 -236 -104 C-182 -124 -140 -164 -110 -216 Z', EMBER),
      pathR(tail.c, 'M-114 -242 C-162 -258 -216 -236 -250 -190 C-210 -196 -172 -208 -142 -186 C-170 -166 -196 -144 -212 -118 C-168 -136 -134 -172 -112 -220 Z', gMane),
      pathR(tail.c, 'M-116 -240 C-152 -246 -192 -226 -218 -194 C-184 -198 -154 -202 -132 -188 C-146 -174 -162 -162 -174 -144 C-146 -160 -126 -188 -114 -224 Z', WGOLD, { opacity: 0.88 }),
    ];

    // ---- ARTICULATED EQUINE LEGS WITH GLOWING GOLDEN HOOVES
    const mkHorseLeg = (sx, sy, dark, isFront) => {
      const c1 = dark ? SKY_M : PEARL, c2 = dark ? LAV_D : SKY_M;
      const th = joint(B, sx, sy);
      pathR(th.c, `M${sx - 24} ${sy - 14} C${sx - 30} ${sy + 26} ${sx - 20} ${sy + 68} ${sx - 13} ${sy + 96} L${sx + 15} ${sy + 96} C${sx + 26} ${sy + 60} ${sx + 28} ${sy + 20} ${sx + 22} ${sy - 14} Z`, c1);
      pathR(th.c, `M${sx - 24} ${sy - 12} C${sx - 28} ${sy + 26} ${sx - 18} ${sy + 68} ${sx - 12} ${sy + 96} L${sx - 2} ${sy + 96} C${sx - 8} ${sy + 62} ${sx - 10} ${sy + 24} ${sx - 8} ${sy - 12} Z`, c2, { opacity: 0.65 });
      const sh = joint(th.c, sx + 2, sy + 92);
      pathR(sh.c, `M${sx - 12} ${sy + 86} L${sx + 14} ${sy + 86} L${sx + 10} ${sy + 174} L${sx - 10} ${sy + 174} Z`, c1);
      // golden flame fetlock tuft
      pathR(sh.c, `M${sx - 10} ${sy + 154} L${sx - 28} ${sy + 174} L${sx - 12} ${sy + 172} L${sx - 22} ${sy + 188} L${sx - 4} ${sy + 176} Z`, GOLD);
      // glowing golden hoof
      const hGlow = $('circle', { cx: sx + 4, cy: sy + 184, r: 30, fill: gHoof, opacity: 0.65 }, sh.c);
      pathR(sh.c, `M${sx - 10} ${sy + 172} L${sx + 12} ${sy + 172} L${sx + 19} ${sy + 194} L${sx - 11} ${sy + 194} Z`, GOLD);
      pathR(sh.c, `M${sx - 6} ${sy + 174} L${sx + 10} ${sy + 174} L${sx + 15} ${sy + 186} L${sx - 6} ${sy + 186} Z`, WGOLD, { opacity: 0.8 });
      return { th, sh, hGlow };
    };
    rig.lB = mkHorseLeg(-86, -192, true, false);
    rig.aL = mkHorseLeg(64, -196, true, true);

    // ---- MUSCULAR PEARL-WHITE STALLION TORSO
    pathR(B, 'M-126 -236 C-112 -284 -48 -296 18 -292 C78 -288 118 -266 122 -224 C124 -184 96 -156 54 -154 C-4 -152 -64 -154 -106 -172 C-128 -182 -136 -208 -126 -236 Z', PEARL);
    // cool sky-blue & lavender-silver cel shading along underside & barrel
    pathR(B, 'M-116 -202 C-82 -184 -16 -178 54 -180 C92 -182 114 -198 120 -224 C122 -184 96 -156 54 -154 C-4 -152 -64 -154 -106 -172 C-120 -178 -124 -190 -116 -202 Z', SKY_M, { opacity: 0.85 });
    pathR(B, 'M-104 -182 C-66 -168 4 -164 62 -168 C90 -170 108 -182 114 -198 C104 -168 82 -156 50 -154 C-4 -152 -64 -154 -106 -172 Z', LAV_D, { opacity: 0.72 });
    // starlight specular highlight along muscular chest & back
    pathR(B, 'M-96 -264 C-46 -288 26 -288 86 -268 C104 -260 112 -244 108 -232 C84 -256 26 -270 -44 -268 C-74 -266 -88 -262 -96 -264 Z', SPEC, { opacity: 0.9 });

    // ---- NEAR LEGS
    rig.lF = mkHorseLeg(-74, -188, false, false);
    rig.aR = mkHorseLeg(78, -192, false, true);

    // ---- DIVINE HOOF-DIVE METEOR FLAME ENVELOPE (P.diveFlame 0..1)
    rig.diveG = $('g', { opacity: 0 }, B);
    $('ellipse', { cx: 112, cy: -145, rx: 140, ry: 110, fill: gDive }, rig.diveG);
    pathR(rig.diveG, 'M186 -96 C140 -168 72 -224 -24 -258 C56 -212 104 -162 128 -108 C88 -128 36 -136 -28 -134 C46 -108 118 -86 186 -96 Z', AMBER, { opacity: 0.78 });
    pathR(rig.diveG, 'M178 -102 C142 -156 88 -196 18 -220 C84 -176 116 -140 134 -106 C100 -116 62 -118 22 -114 C78 -98 128 -90 178 -102 Z', WGOLD, { opacity: 0.92 });
    $('ellipse', { cx: 126, cy: -128, rx: 46, ry: 96, fill: 'none', stroke: '#63F2FF', 'stroke-width': 6, transform: 'rotate(-36 126 -128)', opacity: 0.85 }, rig.diveG);

    // ---- ARCHED EQUINE NECK, BLAZING GOLDEN MANE & NOBLE HEAD
    const hd = joint(B, 78, -274); rig.head = hd; const Hc = hd.c;
    // blazing solar-flame mane cascading behind arched neck
    rig.maneFlames = [
      pathR(Hc, 'M74 -304 C54 -348 64 -404 114 -444 C82 -438 42 -422 18 -384 C44 -392 60 -384 36 -350 C14 -320 4 -296 22 -268 C44 -286 58 -288 74 -304 Z', EMBER),
      pathR(Hc, 'M82 -306 C64 -348 76 -400 124 -438 C94 -432 58 -416 38 -382 C60 -388 74 -378 52 -348 C34 -322 28 -302 44 -278 C62 -292 70 -294 82 -306 Z', gMane),
      pathR(Hc, 'M92 -310 C80 -346 90 -392 132 -428 C108 -422 82 -408 66 -380 C84 -384 92 -374 76 -348 C64 -328 62 -314 74 -296 Z', WGOLD, { opacity: 0.88 }),
    ];
    // sculpted arched pearl-white neck
    pathR(Hc, 'M52 -264 C66 -324 88 -384 128 -426 L176 -394 C150 -354 134 -304 122 -248 Z', PEARL);
    pathR(Hc, 'M52 -264 C66 -324 88 -384 128 -426 L142 -416 C106 -372 86 -318 76 -256 Z', SKY_M, { opacity: 0.72 });
    // noble pointed equine ears
    const ear1 = joint(Hc, 134, -424); rig.ear1 = ear1;
    poly(ear1.c, [[124, -420], [142, -424], [128, -464]], SKY_M);
    const ear2 = joint(Hc, 152, -422); rig.ear2 = ear2;
    poly(ear2.c, [[142, -418], [160, -420], [154, -462]], PEARL);
    poly(ear2.c, [[147, -422], [156, -422], [153, -450]], WGOLD, { opacity: 0.6 });

    // articulated lower muzzle/jaw (for talk)
    const jaw = joint(Hc, 178, -372); rig.jaw = jaw;
    pathR(jaw.c, 'M174 -376 L232 -356 L224 -344 L170 -358 Z', SKY_M);
    // sculpted equine head & muzzle
    pathR(Hc, 'M122 -426 C146 -438 176 -430 198 -406 L242 -368 C246 -358 238 -348 226 -350 L176 -362 C152 -366 132 -382 124 -404 Z', PEARL);
    pathR(Hc, 'M132 -404 C152 -384 176 -372 228 -358 L224 -350 L176 -362 C152 -366 132 -382 124 -404 Z', LAV_D, { opacity: 0.6 });
    // flared nostril & forelock flame
    ell(Hc, 226, -366, 5.5, 3.2, DEEP_S);
    pathR(Hc, 'M142 -426 C164 -444 192 -440 210 -418 C190 -426 172 -422 154 -416 Z', GOLD);
    pathR(Hc, 'M148 -424 C166 -436 186 -432 198 -418 C182 -424 168 -420 154 -418 Z', WGOLD, { opacity: 0.85 });

    // blazing sky-gold eye (#4CE8FF / #FFD859)
    const ex = 176, ey = -396;
    rig.eyeGlow = $('circle', { cx: ex, cy: ey, r: 34, fill: gEye, opacity: 0.85 }, Hc);
    const eye = joint(Hc, ex, ey); rig.eye = eye;
    ell(eye.c, ex, ey, 11, 7.5, '#1B2A4A');
    ell(eye.c, ex + 1, ey, 8.5, 5.8, '#4CE8FF');
    ell(eye.c, ex + 2, ey, 4.5, 4.2, '#FFD859');
    ell(eye.c, ex - 2, ey - 2, 2.5, 2.0, '#FFFFFF');

    // ---- NEAR SWEEPING MULTI-LAYERED FEATHERED WING (wF)
    rig.wF = mkFeatheredWing(18, -274, true);

    // ---- STORM-CHARGE ELECTRIC CYAN-GOLD CRACKLE (P.stormCharge 0..1)
    rig.stormG = $('g', { opacity: 0 }, B);
    rig.stormBolts = [
      $('polyline', { fill: 'none', stroke: '#38C6FF', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rig.stormG),
      $('polyline', { fill: 'none', stroke: '#FFD94A', 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rig.stormG),
      $('polyline', { fill: 'none', stroke: '#FFFFFF', 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rig.stormG),
    ];

    const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('eye', Hc, ex, ey); mk('head', Hc, 174, -394); mk('mouth', Hc, 232, -356);
    mk('hoof', rig.aR.sh.c, 84, -2); mk('wing', rig.wF.c, -150, -370); mk('body', B, 0, -225);
    rig.dynHead = true;

    rig.N = {
      bodyY: 0, bodyRot: 0, sx: 1, sy: 1, shakeX: 0, shakeY: 0, lift: 0,
      head: 0, jaw: 0, eyeGlow: 1.15, hoofGlow: 0.75,
      wingAng: 14, tail: 0,
      lB: [-6, 6], lF: [6, -6], aL: [8, -10], aR: [14, -14],
      diveFlame: 0, stormCharge: 0, surge: 0,
    };

    rig.apply = (P, t) => {
      body.set(P.bodyRot, P.sx, P.sy, P.shakeX, P.bodyY + P.shakeY - P.lift);
      for (const [L, a] of [[rig.lB, P.lB], [rig.lF, P.lF], [rig.aL, P.aL], [rig.aR, P.aR]]) {
        L.th.set(-a[0]); L.sh.set(-(a[1] - a[0]));
        const hg = clamp(P.hoofGlow, 0, 2);
        L.hGlow.setAttribute('r', f2(26 * hg * (1 + 0.12 * Math.sin(t * 14))));
        L.hGlow.setAttribute('opacity', f2(clamp(0.45 * hg)));
      }
      const flap = P.wingAng + 5 * Math.sin(t * 3.4);
      rig.wB.set(-flap * 0.78 - 10);
      rig.wF.set(flap);
      tail.set(P.tail + 8 * Math.sin(t * 3.8));
      hd.set(P.head + 2 * Math.sin(t * 2.1));
      ear1.set(3 * Math.sin(t * 2.4)); ear2.set(-2 * Math.sin(t * 2.1 + 1));
      jaw.set(clamp(P.jaw, 0, 1) * 24);

      const eg = clamp(P.eyeGlow, 0.2, 2.6);
      rig.eyeGlow.setAttribute('r', f2(18 * eg * (1 + 0.1 * Math.sin(t * 12))));
      rig.eyeGlow.setAttribute('opacity', f2(clamp(0.45 + 0.3 * eg)));
      eye.set(0, 1, Math.max(0.1, 1 - blink(t, 4.7)));

      // Dive meteor flame
      const df = clamp(P.diveFlame);
      rig.diveG.setAttribute('opacity', f2(df * (0.88 + 0.12 * Math.sin(t * 38))));
      rig.diveG.setAttribute('transform', df > 0.01 ? `scale(${f2(0.85 + 0.2 * df + 0.04 * Math.sin(t * 44))})` : '');

      // Storm lightning crackle
      const sc = clamp(P.stormCharge);
      rig.stormG.setAttribute('opacity', f2(sc));
      if (sc > 0.01) {
        const fr = Math.floor(t * 24);
        const mkCrk = (seed, x0, y0, x1, y1) => {
          const pts = [];
          for (let i = 0; i <= 6; i++) {
            const u = i / 6;
            const jx = i === 0 || i === 6 ? 0 : (hash(fr * 7.3 + i * 3.1 + seed) - 0.5) * 68;
            const jy = i === 0 || i === 6 ? 0 : (hash(fr * 5.1 + i * 4.7 + seed) - 0.5) * 68;
            pts.push(`${f2(lerp(x0, x1, u) + jx)},${f2(lerp(y0, y1, u) + jy)}`);
          }
          return pts.join(' ');
        };
        rig.stormBolts[0].setAttribute('points', mkCrk(1, -210, -420, 180, -340));
        rig.stormBolts[1].setAttribute('points', mkCrk(9, -140, -240, 150, -450));
        rig.stormBolts[2].setAttribute('points', mkCrk(17, -180, -380, 190, -380));
      }

      // Hippocrene sacred surge
      const sg = clamp(P.surge);
      rig.surgeG.setAttribute('opacity', f2(sg));
      if (sg > 0.01) {
        const sSc = 0.65 + 0.55 * sg + 0.06 * Math.sin(t * 16);
        rig.surgeG.setAttribute('transform', `translate(10 -240) scale(${f2(sSc)}) translate(-10 240)`);
        rig.surgeR2.setAttribute('transform', `rotate(${f2(t * 95)} 10 -240)`);
      }
    };
    return rig;
  }

  const PEGASUS = {
    idle: (c) => ({ bodyY: 6 * Math.sin(c.t * 2.3), wingAng: 14 + 10 * Math.sin(c.t * 2.8), head: 2 * Math.sin(c.t * 1.8), aR: [18, -22], aL: [8, -10], eyeGlow: 1.15, hoofGlow: 0.8 }),
    'idle-card': (c) => ({ bodyRot: -18, lift: 24, wingAng: 26 + 8 * Math.sin(c.t * 3), head: 10, aR: [62, -24], aL: [44, -18], lF: [-14, -22], eyeGlow: 1.55, hoofGlow: 1.3 }),
    hover: (c) => { const fl = Math.sin(c.t * 6.2); return { lift: 120 + 22 * Math.sin(c.t * 6.2 - 0.7), bodyRot: -10 + 4 * fl, wingAng: 8 + 42 * fl, head: 6, aR: [44, -16], aL: [28, -22], lF: [-22, -32], lB: [-32, -40], tail: -12 + 12 * fl, eyeGlow: 1.35, hoofGlow: 1.1 }; },
    'dive-kick': (c) => { const e = EASE.outCubic(clamp(c.u * 1.6)); return { lift: lerp(210, 18, e), bodyRot: 32, head: -14, wingAng: -36, aR: [76, 84], aL: [62, 72], lF: [-48, -58], lB: [-54, -64], diveFlame: 0.4 + 0.6 * e, eyeGlow: 2.1, hoofGlow: 2.0, shakeX: 3.5 * Math.sin(c.lt * 55) }; },
    'wing-cyclone': (c) => KO(c.u, [[0, { lift: 110, bodyRot: -22, wingAng: 54, aR: [54, -18], eyeGlow: 1.6, hoofGlow: 1.3 }], [0.46, { lift: 130, bodyRot: 14, wingAng: -44, aR: [36, 20], eyeGlow: 2.0, hoofGlow: 1.6, shakeX: 5 }], [1, { lift: 120, bodyRot: -8, wingAng: 18, aR: [40, -14], eyeGlow: 1.4 }]], 'inOut'),
    'summon-thunder': (c) => { const e = env(c.lt, 0.24), fl = Math.sin(c.t * 7.5); return { lift: 145 + 14 * fl, bodyRot: -26 * e, head: -16 * e, wingAng: 32 + 24 * fl, aR: [68 * e, -24], aL: [52 * e, -18], stormCharge: e, eyeGlow: 1.4 + 1.1 * e, hoofGlow: 1.8, shakeX: 3 * e * Math.sin(c.lt * 52) }; },
    block: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.16)); return { lift: 90, bodyRot: -14 * e, wingAng: -26 * e, aR: [48 * e, -12], aL: [34 * e, -18], eyeGlow: 1.6, hoofGlow: 1.2, shakeX: 3 * e * Math.sin(c.lt * 46) }; },
    recoil: (c) => { const f = Math.sin(c.lt * 32) * Math.exp(-c.lt * 2.1); return { lift: 85, bodyRot: -24 + 8 * f, head: -18 + 6 * f, wingAng: -22 + 16 * f, aR: [24, -36], lF: [-30, -44], eyeGlow: 0.75, shakeX: 7 * f }; },
    'surge-escape': (c) => { const e = env(c.lt, 0.2); return { lift: 140 + 40 * e, bodyRot: -18 * e, wingAng: 48 * e, aR: [66 * e, -10], aL: [52 * e, -16], surge: e, eyeGlow: 2.35, hoofGlow: 2.0, shakeX: 3.5 * e * Math.sin(c.lt * 58) }; },
    'ascend-olympus': (c) => { const e = EASE.inCubic(clamp(c.u)); return { lift: 120 + 680 * e, bodyRot: -48, head: -20, wingAng: 18 + 36 * Math.sin(c.t * 14), aR: [74, 58], aL: [62, 46], lF: [-46, -54], lB: [-52, -60], surge: 0.65 * (1 - e * 0.4), diveFlame: 0.55, eyeGlow: 2.4, hoofGlow: 2.0 }; },
    bow: (c) => { const e = env(c.lt, 0.35); return { bodyY: 18 * e, bodyRot: 14 * e, head: 24 * e, wingAng: 28 * e, aR: [36 * e, -48 * e], aL: [12, -16], eyeGlow: 1.25, hoofGlow: 0.9 }; },
    talk: (c) => { const a = c.amp || 0; return { lift: 65 + 10 * Math.sin(c.t * 3.2), bodyRot: -8, head: 4 - 6 * a, jaw: 0.1 + 0.85 * a, wingAng: 14 + 14 * Math.sin(c.t * 4.5) + 8 * a, aR: [34, -18], eyeGlow: 1.25 + 0.65 * a, hoofGlow: 1.0 + 0.4 * a }; },
  };
  PEGASUS.fade = PEGASUS.idle;

  // ================================================================== ZEUS (Classical Greek God-King: ultra-muscular "lực điền" physique, chiseled bare chest & abs, golden-bronze Greek pauldron & battle belt/pteruges, storm-navy gold-trimmed cloak, thick radiant silver-white beard & windswept hair, golden laurel crown, blazing sky-gold eyes, Master Bolt & Aegis Shield, God-King Overdrive)
  function buildZeus() {
    const uid = ++_rigUid;
    const rig = newRig();
    const root = $('g'); rig.root = root; rig.mk = {};
    const defs = $('defs', {}, root);
    const mkRad = (id, stops) => { const g = $('radialGradient', { id: `${id}_${uid}` }, defs); stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, g)); return `url(#${id}_${uid})`; };
    const mkLin = (id, stops, x1 = 0, y1 = 0, x2 = 1, y2 = 1) => { const g = $('linearGradient', { id: `${id}_${uid}`, x1, y1, x2, y2 }, defs); stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a === undefined ? 1 : a }, g)); return `url(#${id}_${uid})`; };

    const gEye = mkRad('zsEye', [[0, '#FFFFFF', 1], [0.32, '#4CE8FF', 0.95], [0.68, '#FFD859', 0.58], [1, '#FFD859', 0]]);
    const gBolt = mkRad('zsBolt', [[0, '#FFFFFF', 1], [0.28, '#FFF4B8', 0.92], [0.6, '#FFD859', 0.58], [0.85, '#4CE8FF', 0.32], [1, '#B366FF', 0]]);
    const gAegis = mkRad('zsAeg', [[0, '#FFF8D0', 0.95], [0.42, '#FFD859', 0.62], [0.75, '#4CE8FF', 0.38], [1, '#4CE8FF', 0]]);
    const gOverdrive = mkRad('zsOd', [[0, '#FFFCE0', 0.88], [0.35, '#FFD859', 0.52], [0.68, '#4CE8FF', 0.34], [1, '#B366FF', 0]]);
    const gGold = mkLin('zsGold', [[0, '#FFF2B2', 1], [0.4, '#F2C14E', 1], [0.8, '#B8801E', 1], [1, '#7A4F0C', 1]], 0, 0, 1, 1);

    const SKIN = '#DC9E72', SKIN_L = '#F3C096', SKIN_D = '#A86B43', SKIN_DD = '#7A482A';
    const GOLD = '#F2C14E', GOLD_L = '#FFF2B2', GOLD_D = '#B57B1C', BRONZE = '#9E6C32', BRONZE_D = '#5D3B16';
    const CLOAK = '#162447', CLOAK_L = '#263E75', CLOAK_D = '#0C142B';
    const TUNIC = '#EAE4D4', TUNIC_D = '#B6AE9A', LEA = '#6E4022', LEA_D = '#3E2211';
    const HAIR = '#E7EDF7', HAIR_L = '#FFFFFF', HAIR_D = '#9FB0CC', HAIR_DD = '#6D80A0';
    const pathR = (p, d, fill, extra) => G.reg($('path', Object.assign({ d, fill }, extra || {}), p), fill);

    const body = joint(root, 0, -234); rig.body = body; const B = body.c;

    // ---- 1. GOD-KING OVERDRIVE BACK HALO (P.overdrive 0..1)
    rig.odBack = $('g', { opacity: 0 }, B);
    $('ellipse', { cx: 0, cy: -340, rx: 250, ry: 310, fill: gOverdrive }, rig.odBack);
    rig.odRing1 = $('ellipse', { cx: 0, cy: -340, rx: 175, ry: 235, fill: 'none', stroke: '#FFD859', 'stroke-width': 6, 'stroke-dasharray': '44 20', opacity: 0.78 }, rig.odBack);
    rig.odRing2 = $('ellipse', { cx: 0, cy: -340, rx: 215, ry: 275, fill: 'none', stroke: '#4CE8FF', 'stroke-width': 4.5, 'stroke-dasharray': '28 24', opacity: 0.65 }, rig.odBack);

    // ---- 2. FLOWING DYNAMIC STORM-NAVY & GOLD-TRIMMED CLOAK
    rig.cloak = $('path', { fill: CLOAK }, B); G.reg(rig.cloak, CLOAK);
    rig.cloakFold = $('path', { fill: CLOAK_L, opacity: 0.72 }, B); G.reg(rig.cloakFold, CLOAK_L);
    rig.cloakShade = $('path', { fill: CLOAK_D, opacity: 0.55 }, B); G.reg(rig.cloakShade, CLOAK_D);
    rig.cloakTrim = $('path', { fill: 'none', stroke: GOLD, 'stroke-width': 9, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, B);

    // ---- 3. MUSCULAR ARM BUILDER (broad deltoid, bulging bicep/tricep, vascular forearm + Greek bronze-gold bracer)
    const mkArm = (sx, sy, isFront) => {
      const sk = isFront ? SKIN : SKIN_D, skL = isFront ? SKIN_L : SKIN, skD = isFront ? SKIN_D : SKIN_DD;
      const gld = isFront ? GOLD : BRONZE, gldL = isFront ? GOLD_L : GOLD, gldD = isFront ? BRONZE : BRONZE_D;
      const up = joint(B, sx, sy);
      // massive rounded deltoid cap
      ell(up.c, sx, sy + 6, 40, 38, sk);
      pathR(up.c, `M${sx - 34} ${sy - 4} C${sx - 20} ${sy - 32} ${sx + 20} ${sy - 32} ${sx + 34} ${sy - 4} C${sx + 16} ${sy - 16} ${sx - 16} ${sy - 16} ${sx - 34} ${sy - 4} Z`, skL, { opacity: 0.72 });
      // bulging muscular upper arm (bicep + tricep silhouette)
      pathR(up.c, `M${sx - 34} ${sy + 10} C${sx - 42} ${sy + 48} ${sx - 34} ${sy + 86} ${sx - 24} ${sy + 110} L${sx + 24} ${sy + 110} C${sx + 40} ${sy + 78} ${sx + 42} ${sy + 38} ${sx + 34} ${sy + 10} Z`, sk);
      // bicep peak highlight & shadow separation
      pathR(up.c, `M${sx + 8} ${sy + 26} C${sx + 34} ${sy + 44} ${sx + 34} ${sy + 80} ${sx + 14} ${sy + 98} C${sx + 20} ${sy + 74} ${sx + 18} ${sy + 44} ${sx + 8} ${sy + 26} Z`, skL, { opacity: 0.75 });
      pathR(up.c, `M${sx - 32} ${sy + 22} C${sx - 36} ${sy + 54} ${sx - 30} ${sy + 84} ${sx - 22} ${sy + 106} L${sx - 8} ${sy + 106} C${sx - 16} ${sy + 78} ${sx - 18} ${sy + 48} ${sx - 16} ${sy + 22} Z`, skD, { opacity: 0.65 });
      // golden Greek bicep armlet
      poly(up.c, [[sx - 34, sy + 68], [sx + 34, sy + 68], [sx + 32, sy + 82], [sx - 32, sy + 82]], gld);
      poly(up.c, [[sx - 33, sy + 68], [sx + 33, sy + 68], [sx + 33, sy + 73], [sx - 33, sy + 73]], gldL, { opacity: 0.85 });

      const fo = joint(up.c, sx, sy + 106);
      // thick muscular forearm
      pathR(fo.c, `M${sx - 27} ${sy + 102} C${sx - 33} ${sy + 132} ${sx - 24} ${sy + 174} ${sx - 19} ${sy + 198} L${sx + 19} ${sy + 198} C${sx + 28} ${sy + 168} ${sx + 34} ${sy + 132} ${sx + 27} ${sy + 102} Z`, sk);
      pathR(fo.c, `M${sx + 6} ${sy + 108} C${sx + 24} ${sy + 132} ${sx + 24} ${sy + 162} ${sx + 14} ${sy + 186} L${sx + 4} ${sy + 186} C${sx + 12} ${sy + 158} ${sx + 12} ${sy + 130} ${sx + 6} ${sy + 108} Z`, skL, { opacity: 0.65 });
      // ornate bronze-gold Greek vambrace/bracer
      poly(fo.c, [[sx - 25, sy + 136], [sx + 25, sy + 136], [sx + 21, sy + 196], [sx - 21, sy + 196]], gld);
      poly(fo.c, [[sx - 25, sy + 136], [sx - 4, sy + 136], [sx - 6, sy + 196], [sx - 21, sy + 196]], gldD, { opacity: 0.65 });
      poly(fo.c, [[sx + 4, sy + 138], [sx + 22, sy + 138], [sx + 18, sy + 194], [sx + 2, sy + 194]], gldL, { opacity: 0.55 });
      $('path', { d: `M${sx - 22} ${sy + 148} L${sx + 22} ${sy + 148} M${sx - 20} ${sy + 184} L${sx + 20} ${sy + 184}`, stroke: gldD, 'stroke-width': 4 }, fo.c);
      // powerful clenched fist
      ell(fo.c, sx, sy + 208, 24, 24, sk);
      pathR(fo.c, `M${sx - 18} ${sy + 204} L${sx + 20} ${sy + 204} L${sx + 22} ${sy + 224} L${sx - 16} ${sy + 224} Z`, sk);
      for (const dx of [-10, 0, 10]) ell(fo.c, sx + dx, sy + 218, 6, 7, skL, { opacity: 0.72 });
      $('line', { x1: sx - 16, y1: sy + 212, x2: sx + 18, y2: sy + 212, stroke: skD, 'stroke-width': 2.5 }, fo.c);
      return { up, fo, sx, sy };
    };

    // ---- BACK ARM (aL) + AEGIS SHIELD
    rig.aL = mkArm(-82, -406, false);
    const ax = rig.aL.sx, ay = rig.aL.sy + 192;
    const aegisJ = joint(rig.aL.fo.c, ax, ay); rig.aegisJ = aegisJ; const Ag = aegisJ.c;
    // radiant divine sun-rim & electric sky-blue shockwave ring
    rig.aegisHalo = $('circle', { cx: ax, cy: ay, r: 128, fill: gAegis, opacity: 0.55 }, Ag);
    rig.aegisRing = $('circle', { cx: ax, cy: ay, r: 112, fill: 'none', stroke: '#4CE8FF', 'stroke-width': 9, opacity: 0 }, Ag);
    rig.aegisRing2 = $('circle', { cx: ax, cy: ay, r: 136, fill: 'none', stroke: '#FFD859', 'stroke-width': 5, 'stroke-dasharray': '36 16', opacity: 0 }, Ag);
    // ornate round golden-bronze divine hoplon Aegis shield
    ell(Ag, ax, ay, 82, 86, BRONZE_D);
    ell(Ag, ax, ay, 77, 81, gGold);
    ell(Ag, ax, ay, 66, 70, BRONZE);
    ell(Ag, ax, ay, 60, 64, '#24345C'); // deep Olympian storm-navy inlaid face
    // 12 radiant golden sunburst rays across the Aegis face
    for (let i = 0; i < 12; i++) {
      const a0 = (i * 30) * rad, a1 = (i * 30 + 11) * rad;
      poly(Ag, [
        [ax + Math.cos(a0) * 24, ay + Math.sin(a0) * 26],
        [ax + Math.cos(a0 + 0.09) * 58, ay + Math.sin(a0 + 0.09) * 61],
        [ax + Math.cos(a1) * 24, ay + Math.sin(a1) * 26],
      ], GOLD, { opacity: 0.9 });
    }
    // Greek meander/rim ring
    $('ellipse', { cx: ax, cy: ay, rx: 69, ry: 73, fill: 'none', stroke: GOLD_L, 'stroke-width': 4.5, 'stroke-dasharray': '14 8' }, Ag);
    // central sculpted golden sun-boss / Gorgoneion crest
    ell(Ag, ax, ay, 27, 29, GOLD_D);
    ell(Ag, ax, ay, 22, 24, GOLD);
    ell(Ag, ax, ay, 13, 15, GOLD_L);
    rig.aegisCore = ell(Ag, ax, ay, 10, 11, '#4CE8FF', { opacity: 0.75 });
    // specular arc on upper-right rim
    $('path', { d: `M${ax - 36} ${ay - 64} A72 76 0 0 1 ${ax + 64} ${ay - 30}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.65 }, Ag);

    // ---- 4. STRONG MUSCULAR LEGS WITH BRONZE-GOLD GREAVES & SANDALS
    const mkLeg = (hx, isFront) => {
      const sk = isFront ? SKIN : SKIN_D, skL = isFront ? SKIN_L : SKIN, skD = isFront ? SKIN_D : SKIN_DD;
      const gld = isFront ? GOLD : BRONZE, gldL = isFront ? GOLD_L : GOLD, gldD = isFront ? BRONZE : BRONZE_D;
      const th = joint(B, hx, -228);
      // thick muscular quad/thigh
      pathR(th.c, `M${hx - 34} -232 C${hx - 38} -186 ${hx - 30} -144 ${hx - 23} -116 L${hx + 25} -116 C${hx + 36} -148 ${hx + 38} -190 ${hx + 32} -232 Z`, sk);
      pathR(th.c, `M${hx + 4} -224 C${hx + 28} -196 ${hx + 30} -154 ${hx + 16} -122 L${hx + 4} -122 C${hx + 14} -156 ${hx + 14} -194 ${hx + 4} -224 Z`, skL, { opacity: 0.68 });
      pathR(th.c, `M${hx - 32} -224 C${hx - 34} -184 ${hx - 28} -146 ${hx - 22} -118 L${hx - 8} -118 C${hx - 14} -150 ${hx - 16} -186 ${hx - 16} -224 Z`, skD, { opacity: 0.58 });
      // sculpted knee cap
      ell(th.c, hx + 4, -118, 22, 18, sk);

      const sh = joint(th.c, hx, -118);
      // muscular calf
      pathR(sh.c, `M${hx - 24} -118 C${hx - 30} -86 ${hx - 24} -48 ${hx - 17} -20 L${hx + 19} -20 C${hx + 26} -50 ${hx + 28} -86 ${hx + 22} -118 Z`, sk);
      // ornate bronze-gold Greek greave (knemis)
      pathR(sh.c, `M${hx - 21} -114 C${hx - 2} -126 ${hx + 18} -122 ${hx + 24} -106 L${hx + 21} -24 L${hx - 19} -24 L${hx - 23} -92 Z`, gld);
      pathR(sh.c, `M${hx - 21} -114 L${hx - 4} -118 L${hx - 5} -24 L${hx - 19} -24 Z`, gldD, { opacity: 0.65 });
      pathR(sh.c, `M${hx + 6} -116 L${hx + 22} -106 L${hx + 19} -26 L${hx + 5} -26 Z`, gldL, { opacity: 0.58 });
      $('line', { x1: hx + 6, y1: -116, x2: hx + 5, y2: -26, stroke: gldL, 'stroke-width': 3.5, opacity: 0.85 }, sh.c);
      // golden knee lion/sun crest & winged ankle trim
      ell(sh.c, hx + 4, -110, 14, 10, gldL);
      poly(sh.c, [[hx - 22, -46], [hx - 38, -58], [hx - 20, -34]], gldL);
      // strapped Greek sandal grounded at y = 0
      pathR(sh.c, `M${hx - 22} -24 L${hx + 20} -24 L${hx + 52} -10 L${hx + 52} 0 L${hx - 24} 0 Z`, LEA_D);
      poly(sh.c, [[hx - 24, -7], [hx + 52, -7], [hx + 52, 0], [hx - 24, 0]], gldD);
      $('path', { d: `M${hx - 18} -22 L${hx + 18} -12 M${hx - 16} -12 L${hx + 34} -8`, stroke: gld, 'stroke-width': 4, 'stroke-linecap': 'round' }, sh.c);
      return { th, sh };
    };
    rig.lB = mkLeg(-34, false);
    rig.lF = mkLeg(34, true);

    // ---- 5. ULTRA-MUSCULAR BARE TORSO + ANCIENT GREEK BATTLE TUNIC/PTERUGES + GOLDEN BELT + LEFT SHOULDER PAULDRON
    // Pleated ivory-white Greek battle chiton skirt (split so muscular thighs remain visible)
    pathR(B, 'M-70 -254 L70 -254 L88 -154 L40 -164 L12 -148 L-18 -164 L-52 -152 L-84 -162 Z', TUNIC);
    for (const px of [-54, -28, 0, 28, 52]) {
      poly(B, [[px - 6, -252], [px + 4, -252], [px + 10, -158], [px - 10, -158]], TUNIC_D, { opacity: 0.65 });
    }
    // golden Greek meander hem along skirt
    $('path', { d: 'M-82 -166 L-52 -156 L-18 -168 L12 -152 L40 -168 L86 -158', fill: 'none', stroke: GOLD, 'stroke-width': 7, 'stroke-linejoin': 'round' }, B);
    // layered leather & gold pteruges battle strips
    for (let i = 0; i < 6; i++) {
      const lx = -62 + i * 24;
      poly(B, [[lx, -250], [lx + 18, -250], [lx + 16, -182], [lx + 2, -182]], i % 2 === 0 ? LEA : LEA_D);
      poly(B, [[lx + 3, -192], [lx + 15, -192], [lx + 14, -183], [lx + 4, -183]], GOLD);
    }

    // MASSIVE CHISELED BARE MUSCULAR TORSO (broad V-taper shoulders, pecs, abs, lats)
    pathR(B, 'M-96 -430 C-108 -416 -104 -374 -84 -334 L-66 -254 L66 -254 L86 -334 C106 -374 108 -416 94 -430 C64 -444 -64 -444 -96 -430 Z', SKIN);
    // left/back side deep anatomical shadow
    pathR(B, 'M-96 -430 C-108 -416 -104 -374 -84 -334 L-66 -254 L-16 -254 L-26 -344 L-44 -436 Z', SKIN_D, { opacity: 0.62 });
    // heroic right-front sunlit rim highlight
    pathR(B, 'M44 -434 C76 -432 98 -414 102 -384 C98 -354 84 -326 66 -268 L52 -268 C68 -324 78 -356 80 -386 C78 -410 64 -424 44 -434 Z', SKIN_L, { opacity: 0.72 });

    // sculpted trapezius & thick muscular neck
    pathR(B, 'M-58 -432 L-30 -468 L32 -468 L58 -432 Z', SKIN);
    pathR(B, 'M-58 -432 L-30 -468 L-8 -468 L-24 -432 Z', SKIN_D, { opacity: 0.68 });
    $('path', { d: 'M-24 -462 L-8 -432 M24 -462 L10 -432 M-64 -424 Q-18 -416 0 -422 Q24 -416 68 -424', fill: 'none', stroke: SKIN_DD, 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: 0.75 }, B);

    // massive sculpted pectoral muscles (left & right pec slabs + sternum cleft)
    pathR(B, 'M-82 -408 C-56 -420 -14 -418 -4 -404 L-4 -356 C-28 -346 -68 -354 -84 -376 Z', SKIN_D, { opacity: 0.48 });
    pathR(B, 'M4 -404 C18 -418 60 -420 84 -406 L86 -374 C70 -352 28 -346 4 -356 Z', SKIN_L, { opacity: 0.55 });
    $('path', { d: 'M-82 -374 Q-44 -346 -4 -356 M4 -356 Q46 -346 84 -374 M0 -412 L0 -354', fill: 'none', stroke: SKIN_DD, 'stroke-width': 4.5, 'stroke-linecap': 'round', opacity: 0.82 }, B);

    // chiseled 6-pack abs & obliques
    for (let r = 0; r < 3; r++) {
      const ay0 = -346 + r * 28;
      // left ab block
      pathR(B, `M-36 ${ay0} Q-20 ${ay0 - 4} -4 ${ay0 + 2} L-4 ${ay0 + 21} Q-20 ${ay0 + 25} -34 ${ay0 + 19} Z`, SKIN_D, { opacity: 0.35 });
      // right ab block (lit)
      pathR(B, `M4 ${ay0 + 2} Q22 ${ay0 - 4} 38 ${ay0} L36 ${ay0 + 19} Q22 ${ay0 + 25} 4 ${ay0 + 21} Z`, SKIN_L, { opacity: 0.45 });
      $('path', { d: `M-34 ${ay0 + 21} Q-18 ${ay0 + 26} -4 ${ay0 + 22} M4 ${ay0 + 22} Q20 ${ay0 + 26} 36 ${ay0 + 21}`, fill: 'none', stroke: SKIN_DD, 'stroke-width': 3.2, 'stroke-linecap': 'round', opacity: 0.72 }, B);
    }
    $('line', { x1: 0, y1: -348, x2: 0, y2: -268, stroke: SKIN_DD, 'stroke-width': 3.2, opacity: 0.72 }, B);
    // serratus/oblique ribs
    for (const yy of [-338, -318, -298]) {
      $('path', { d: `M-68 ${yy} Q-54 ${yy + 8} -44 ${yy + 4} M68 ${yy} Q54 ${yy + 8} 44 ${yy + 4}`, fill: 'none', stroke: SKIN_DD, 'stroke-width': 2.8, 'stroke-linecap': 'round', opacity: 0.6 }, B);
    }

    // Diagonal leather-and-gold baldric strap from left pauldron across torso
    poly(B, [[-76, -424], [-54, -432], [58, -262], [36, -254]], LEA);
    $('line', { x1: -65, y1: -426, x2: 47, y2: -258, stroke: GOLD, 'stroke-width': 5, 'stroke-dasharray': '14 10' }, B);

    // Ornate Ancient Greek Golden-Bronze Left Shoulder Pauldron + Cloak Clasp
    pathR(B, 'M-118 -384 C-116 -436 -78 -454 -38 -436 C-46 -408 -68 -382 -118 -384 Z', gGold);
    pathR(B, 'M-114 -390 C-108 -426 -78 -442 -48 -432 C-58 -412 -78 -394 -114 -390 Z', GOLD_L, { opacity: 0.65 });
    pathR(B, 'M-124 -362 C-118 -384 -92 -394 -64 -384 L-70 -360 C-94 -366 -112 -364 -124 -362 Z', BRONZE);
    ell(B, -62, -422, 14, 14, GOLD_D); ell(B, -62, -422, 9, 9, GOLD_L);
    // cloak clasp on right collarbone
    ell(B, 56, -422, 12, 12, GOLD_D); ell(B, 56, -422, 7, 7, GOLD_L);

    // Golden-Bronze Ancient Greek Battle Waist-Belt
    poly(B, [[-72, -280], [72, -280], [76, -242], [-76, -242]], BRONZE_D);
    poly(B, [[-70, -276], [70, -276], [73, -246], [-73, -246]], gGold);
    // Greek key / lightning relief across belt
    $('path', { d: 'M-62 -261 L-48 -261 L-48 -254 L-36 -254 L-36 -268 L-24 -268 M24 -268 L36 -268 L36 -254 L48 -254 L48 -261 L62 -261', fill: 'none', stroke: BRONZE_D, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, B);
    // central embossed golden eagle/sun buckle
    poly(B, [[-22, -284], [22, -284], [26, -238], [0, -230], [-26, -238]], GOLD_D);
    poly(B, [[-17, -279], [17, -279], [20, -242], [0, -236], [-20, -242]], GOLD_L);
    ell(B, 0, -258, 9, 9, '#4CE8FF', { opacity: 0.8 });

    // ---- 6. FRONT MUSCULAR ARM (aR) + MASTER BOLT (Cyclopes Divine Thunderbolt Spear)
    rig.aR = mkArm(84, -406, true);
    const bx = rig.aR.sx, by = rig.aR.sy + 208;
    const boltJ = joint(rig.aR.fo.c, bx, by); rig.boltJ = boltJ; const Bt = boltJ.c;
    // multi-layer divine glow envelope around Master Bolt
    rig.boltHalo = $('ellipse', { cx: bx, cy: by + 35, rx: 78, ry: 250, fill: gBolt, opacity: 0.85 }, Bt);
    // outer electric cyan lightning silhouette
    pathR(Bt, `M${bx} ${by - 210} L${bx + 24} ${by - 122} L${bx + 4} ${by - 128} L${bx + 22} ${by - 40} L${bx - 22} ${by - 40} L${bx - 4} ${by - 110} L${bx - 24} ${by - 104} Z`, '#4CE8FF', { opacity: 0.72 });
    pathR(Bt, `M${bx - 22} ${by + 36} L${bx + 22} ${by + 36} L${bx + 32} ${by + 118} L${bx + 8} ${by + 112} L${bx + 36} ${by + 196} L${bx + 6} ${by + 188} L${bx} ${by + 286} L${bx - 32} ${by + 178} L${bx - 8} ${by + 184} L${bx - 28} ${by + 104} L${bx - 6} ${by + 110} Z`, '#4CE8FF', { opacity: 0.72 });
    // main jagged golden divine thunderbolt spear blades
    pathR(Bt, `M${bx} ${by - 196} L${bx + 18} ${by - 118} L${bx + 2} ${by - 124} L${bx + 16} ${by - 36} L${bx - 16} ${by - 36} L${bx - 2} ${by - 106} L${bx - 18} ${by - 100} Z`, GOLD);
    pathR(Bt, `M${bx - 17} ${by + 36} L${bx + 17} ${by + 36} L${bx + 25} ${by + 114} L${bx + 5} ${by + 108} L${bx + 28} ${by + 190} L${bx + 4} ${by + 184} L${bx} ${by + 272} L${bx - 24} ${by + 174} L${bx - 5} ${by + 180} L${bx - 22} ${by + 102} L${bx - 4} ${by + 108} Z`, GOLD);
    // blazing pure white-gold inner core
    pathR(Bt, `M${bx} ${by - 172} L${bx + 8} ${by - 114} L${bx - 2} ${by - 118} L${bx + 7} ${by - 36} L${bx - 7} ${by - 36} L${bx - 10} ${by - 102} Z`, '#FFFFFF', { opacity: 0.94 });
    pathR(Bt, `M${bx - 7} ${by + 36} L${bx + 7} ${by + 36} L${bx + 12} ${by + 110} L${bx} ${by + 106} L${bx + 14} ${by + 186} L${bx} ${by + 252} L${bx - 11} ${by + 174} L${bx - 2} ${by + 178} L${bx - 10} ${by + 104} Z`, '#FFFFFF', { opacity: 0.95 });
    // central celestial gold hilt + twin winged collars
    poly(Bt, [[bx - 12, by - 36], [bx + 12, by - 36], [bx + 12, by + 36], [bx - 12, by + 36]], BRONZE_D);
    poly(Bt, [[bx - 26, by - 42], [bx + 26, by - 42], [bx + 18, by - 26], [bx - 18, by - 26]], GOLD_L);
    poly(Bt, [[bx - 28, by + 26], [bx + 28, by + 26], [bx + 20, by + 44], [bx - 20, by + 44]], GOLD_L);
    // dynamic crackling cyan & gold arcs along Master Bolt
    rig.boltArcs = [
      $('polyline', { fill: 'none', stroke: '#4CE8FF', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, Bt),
      $('polyline', { fill: 'none', stroke: '#FFD859', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, Bt),
      $('polyline', { fill: 'none', stroke: '#FFFFFF', 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, Bt),
    ];

    // ---- 7. NOBLE-FIERCE HEAD, THICK SILVER-WHITE BEARD, WINDSWEPT HAIR, GOLDEN LAUREL CROWN & BLAZING EYES
    const hd = joint(B, 4, -456); rig.head = hd; const Hc = hd.c;
    // back windswept silver-white hair mane (lifts up in Overdrive!)
    const hairB = joint(Hc, 0, -514); rig.hairB = hairB;
    pathR(hairB.c, 'M-48 -534 C-78 -518 -96 -474 -86 -424 C-66 -436 -54 -448 -46 -434 C-64 -412 -74 -394 -58 -378 C-34 -398 -16 -414 20 -424 C48 -428 66 -454 62 -492 C60 -528 32 -554 -8 -556 C-30 -556 -40 -544 -48 -534 Z', HAIR_D);
    pathR(hairB.c, 'M-44 -530 C-68 -510 -80 -472 -70 -436 C-54 -448 -44 -456 -34 -444 C-46 -426 -50 -410 -38 -396 C-18 -414 6 -428 34 -438 C52 -454 54 -486 48 -514 C40 -540 16 -552 -12 -550 Z', HAIR);

    // ear & sculpted classical Greek face
    ell(Hc, -32, -486, 9, 14, SKIN_D);
    pathR(Hc, 'M-30 -524 C-14 -542 26 -542 44 -522 C52 -504 52 -474 42 -454 C30 -436 -8 -434 -24 -452 C-36 -470 -38 -504 -30 -524 Z', SKIN);
    pathR(Hc, 'M-30 -524 C-16 -538 2 -538 10 -534 L2 -444 C-10 -442 -20 -446 -24 -452 C-36 -470 -38 -504 -30 -524 Z', SKIN_D, { opacity: 0.45 });
    // noble straight Greek nose & brow ridge shadow
    poly(Hc, [[10, -502], [20, -502], [25, -478], [9, -476]], SKIN_D);
    poly(Hc, [[13, -500], [18, -500], [22, -480], [14, -480]], SKIN_L, { opacity: 0.72 });

    // THICK RADIANT SILVER-WHITE BEARD (voluminous Olympian curls)
    const beard = joint(Hc, 10, -456); rig.beard = beard;
    pathR(beard.c, 'M-34 -480 C-44 -454 -42 -414 -20 -384 C-4 -364 12 -354 24 -360 C44 -374 56 -406 56 -442 C56 -460 52 -474 46 -482 L26 -468 L-10 -468 Z', HAIR_D);
    pathR(beard.c, 'M-28 -476 C-34 -452 -30 -418 -12 -390 C2 -372 14 -364 24 -370 C40 -384 50 -414 48 -446 C48 -462 44 -472 38 -478 L22 -466 L-6 -466 Z', HAIR);
    // sculpted flowing silver-white beard locks
    pathR(beard.c, 'M-18 -454 C-22 -426 -14 -398 -2 -376 C-2 -400 -4 -426 -4 -450 Z', HAIR_L, { opacity: 0.85 });
    pathR(beard.c, 'M10 -450 C14 -422 14 -394 10 -366 C24 -388 28 -418 24 -448 Z', HAIR_L, { opacity: 0.9 });
    pathR(beard.c, 'M30 -454 C36 -432 38 -408 32 -384 C44 -404 46 -430 42 -454 Z', HAIR_L, { opacity: 0.75 });
    $('path', { d: 'M-12 -442 Q-6 -412 -14 -388 M16 -442 Q22 -408 14 -374 M34 -446 Q38 -420 30 -394', fill: 'none', stroke: HAIR_DD, 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: 0.55 }, beard.c);

    // articulated mouth & teeth (tracks c.amp in talk)
    rig.mouth = ell(Hc, 12, -460, 14, 3.5, '#3E1216');
    rig.teeth = poly(Hc, [[-1, -464], [24, -464], [24, -458], [-1, -458]], '#FFFFFF');
    // thick noble silver-white mustache
    rig.mou = joint(Hc, 12, -468);
    pathR(rig.mou.c, 'M-30 -470 C-14 -480 6 -482 14 -474 C22 -482 40 -480 54 -468 C42 -458 26 -460 14 -468 C2 -460 -16 -458 -30 -470 Z', HAIR_L);
    pathR(rig.mou.c, 'M-26 -468 C-12 -474 4 -475 14 -470 C24 -475 38 -474 50 -467 C38 -463 24 -464 14 -469 C4 -464 -12 -463 -26 -468 Z', HAIR_D, { opacity: 0.35 });

    // BLAZING ELECTRIC SKY-GOLD EYES
    rig.eyes = [];
    const mkEye = (cx, cy) => {
      const gl = $('circle', { cx, cy, r: 26, fill: gEye, opacity: 0.72 }, Hc);
      const e = joint(Hc, cx, cy);
      ell(e.c, cx, cy, 10.5, 7.5, '#122240');
      ell(e.c, cx + 1, cy, 8.5, 5.8, '#4CE8FF');
      ell(e.c, cx + 1.5, cy, 5, 4.2, '#FFFCE0');
      ell(e.c, cx - 1, cy - 2, 2.2, 1.8, '#FFFFFF');
      rig.eyes.push({ gl, e });
    };
    mkEye(-6, -496); mkEye(28, -496);
    // fierce sculpted silver-white brows
    rig.browL = joint(Hc, -8, -505); poly(rig.browL.c, [[-26, -514], [6, -504], [5, -496], [-26, -504]], HAIR_L);
    rig.browR = joint(Hc, 30, -505); poly(rig.browR.c, [[46, -514], [14, -504], [15, -496], [46, -504]], HAIR_L);

    // WINDSWEPT SILVER-WHITE CROWN HAIR (lifts dramatically in Overdrive)
    const hairF = joint(Hc, 6, -526); rig.hairF = hairF;
    pathR(hairF.c, 'M-38 -518 C-46 -548 -24 -570 6 -568 C34 -566 56 -546 50 -518 C36 -534 18 -538 2 -532 C-14 -538 -28 -532 -38 -518 Z', HAIR);
    // windswept flame-like silver locks cresting backward
    pathR(hairF.c, 'M-38 -522 L-58 -552 L-28 -546 L-36 -578 L-4 -556 L10 -582 L26 -552 L48 -568 L44 -534 L54 -518 L28 -530 L4 -524 L-22 -530 Z', HAIR_L);
    pathR(hairF.c, 'M-26 -546 L-12 -568 L2 -546 L16 -570 L28 -544 L10 -540 L-10 -542 Z', HAIR_D, { opacity: 0.42 });

    // ICONIC GOLDEN LAUREL WREATH CROWN (wraps brow & temples)
    $('path', { d: 'M-38 -512 Q6 -530 48 -512', fill: 'none', stroke: GOLD_D, 'stroke-width': 6, 'stroke-linecap': 'round' }, Hc);
    $('path', { d: 'M-36 -513 Q6 -531 46 -513', fill: 'none', stroke: GOLD_L, 'stroke-width': 3, 'stroke-linecap': 'round' }, Hc);
    for (const [lx, ly, ang] of [[-34, -514, -54], [-22, -520, -38], [-8, -524, -22], [8, -525, 0], [22, -523, 24], [35, -518, 42], [45, -512, 58]]) {
      const lf = $('g', { transform: `translate(${lx} ${ly}) rotate(${ang})` }, Hc);
      pathR(lf, 'M0 0 C-7 -8 -6 -20 0 -26 C6 -20 7 -8 0 0 Z', GOLD);
      pathR(lf, 'M0 -2 C-3 -8 -2 -18 0 -24 C2 -18 3 -8 0 -2 Z', GOLD_L, { opacity: 0.85 });
    }

    // ---- 8. GOD-KING OVERDRIVE FRONT LIGHTNING CRACKLE (P.overdrive 0..1)
    rig.odFront = $('g', { opacity: 0 }, B);
    rig.odArcs = [
      $('polyline', { fill: 'none', stroke: '#4CE8FF', 'stroke-width': 6.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rig.odFront),
      $('polyline', { fill: 'none', stroke: '#FFD859', 'stroke-width': 5.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rig.odFront),
      $('polyline', { fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rig.odFront),
      $('polyline', { fill: 'none', stroke: '#4CE8FF', 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rig.odFront),
      $('polyline', { fill: 'none', stroke: '#FFD859', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rig.odFront),
    ];

    // ---- MARKERS
    const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('eye', Hc, 14, -496);
    mk('head', Hc, 8, -485);
    mk('mouth', Hc, 12, -460);
    mk('hand', rig.aR.fo.c, bx, by);
    mk('bolt', Bt, bx, by + 235);
    mk('aegis', Ag, ax, ay);
    mk('body', B, 0, -320);
    rig.dynHead = true;

    rig.N = {
      bodyY: 0, bodyRot: 0, sx: 1, sy: 1, shakeX: 0, shakeY: 0, lift: 0,
      head: 0, brow: 0.25, mouth: 0, eye: 1, eyeGlow: 1.2,
      beard: 0, hair: 0, cloak: 1, trail: 0,
      lF: [8, 4], lB: [-8, -4], aL: [-16, 12], aR: [18, 28],
      bolt: 1, boltGlow: 0.85, boltAng: 72,
      aegis: 0, aegisGlow: 0, aegisAng: 0,
      overdrive: 0,
    };

    const zig = (x0, y0, x1, y1, n, amp, sd) => {
      const pts = [];
      for (let i = 0; i <= n; i++) {
        const s = i / n, nx = -(y1 - y0), ny = (x1 - x0), L = Math.hypot(nx, ny) || 1;
        const o = (i === 0 || i === n) ? 0 : (hash(sd + i * 7.3) - 0.5) * 2 * amp;
        pts.push(`${f2(x0 + (x1 - x0) * s + nx / L * o)},${f2(y0 + (y1 - y0) * s + ny / L * o)}`);
      }
      return pts.join(' ');
    };

    rig.apply = (P, t) => {
      const od = clamp(P.overdrive);
      body.set(P.bodyRot, P.sx, P.sy, P.shakeX, P.bodyY + P.shakeY - P.lift);
      for (const [L, a] of [[rig.lF, P.lF], [rig.lB, P.lB]]) { L.th.set(-a[0]); L.sh.set(-(a[1] - a[0])); }
      for (const [A, a] of [[rig.aL, P.aL], [rig.aR, P.aR]]) { A.up.set(-a[0]); A.fo.set(-(a[1] - a[0])); }

      // Head, hair, beard (hair & beard lift upward & flare in Overdrive!)
      hd.set(P.head + 0.8 * Math.sin(t * 1.4));
      const odHairLift = od * 14, odWave = (1 + 2.2 * od) * Math.sin(t * (3.2 + 9 * od));
      rig.hairB.set(P.hair - od * 14 + 2.2 * Math.sin(t * 2.1), 1 + 0.16 * od, 1 + 0.18 * od, -od * 6, -odHairLift);
      rig.hairF.set(-od * 10 + 1.8 * odWave, 1 + 0.12 * od, 1 + 0.28 * od, 0, -od * 10);
      beard.set(P.beard - od * 12 + 2.5 * Math.sin(t * 1.9 + 0.6), 1 + 0.08 * od, 1 - 0.06 * od + 0.03 * P.mouth, 0, -od * 6);

      // Mouth & eyes
      const mo = clamp(P.mouth, 0, 1.25);
      rig.mouth.setAttribute('ry', f2(3 + mo * 13));
      rig.mouth.setAttribute('cy', f2(-460 + mo * 5));
      rig.teeth.setAttribute('opacity', mo > 0.22 ? 1 : 0);
      rig.mou.set(0, 1, 1, 0, -mo * 1.6);

      const eg = clamp(P.eyeGlow + od * 0.65, 0.2, 2.4);
      const bl = P.eye * (1 - blink(t, 4.1));
      rig.eyes.forEach((E) => {
        E.e.set(0, 1, Math.max(0.1, bl));
        E.gl.setAttribute('r', f2(14 * Math.min(eg, 1.75) * (1 + 0.08 * Math.sin(t * 16))));
        E.gl.setAttribute('opacity', f2(clamp(0.32 + 0.24 * eg, 0, 0.78)));
      });
      rig.browL.set(P.brow * 7, 1, 1, 0, P.brow * 4);
      rig.browR.set(-P.brow * 7, 1, 1, 0, P.brow * 4);

      // Dynamic storm-navy cloak with golden border
      const tr = P.trail + od * 48, cl = P.cloak + od * 1.6;
      const lf = clamp(P.lift / 120, 0, 2.2) + od * 0.8;
      const wf = (i) => cl * 9 * Math.sin(t * (3.4 + od * 4.5) + i * 1.45) - lf * (18 + i * 14);
      const cp = [
        [-42, -424], [-108, -412], [-148 - 0.35 * tr, -276],
        [-192 - tr, -98 + wf(0)], [-142 - 0.85 * tr, -62 + wf(1)],
        [-92 - 0.65 * tr, -88 + wf(2)], [-44 - 0.4 * tr, -56 + wf(3)],
        [10 - 0.15 * tr, -84 + wf(4) * 0.6], [42, -264], [56, -422],
      ];
      rig.cloak.setAttribute('d', 'M' + cp.map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L') + 'Z');
      rig.cloakFold.setAttribute('d', 'M' + [cp[1], cp[2], cp[3], cp[4], [cp[4][0] + 34, cp[4][1] - 42], [cp[2][0] + 36, cp[2][1]]].map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L') + 'Z');
      rig.cloakShade.setAttribute('d', 'M' + [cp[0], cp[5], cp[6], cp[7], cp[8]].map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L') + 'Z');
      rig.cloakTrim.setAttribute('d', 'M' + [cp[2], cp[3], cp[4], cp[5], cp[6], cp[7]].map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L'));

      // Master Bolt visibility, glow & crackling electric arcs
      const bt = clamp(P.bolt);
      boltJ.g.setAttribute('display', bt > 0.02 ? 'inline' : 'none');
      boltJ.g.setAttribute('opacity', f2(bt));
      boltJ.set(P.boltAng);
      const bg = clamp(P.boltGlow + od * 0.7, 0, 2.5);
      rig.boltHalo.setAttribute('rx', f2(32 + 16 * bg + 4 * Math.sin(t * 28)));
      rig.boltHalo.setAttribute('ry', f2(205 + 32 * bg));
      rig.boltHalo.setAttribute('opacity', f2(clamp(0.22 + 0.24 * bg, 0, 0.72)));
      const fr = Math.floor(t * 24);
      if (bt > 0.02 && bg > 0.25) {
        const ba = clamp((bg - 0.2) * 0.85);
        rig.boltArcs[0].setAttribute('points', zig(bx - 18, by - 165, bx + 16, by + 245, 7, 28 + 12 * bg, fr * 5.3 + 1));
        rig.boltArcs[1].setAttribute('points', zig(bx + 20, by - 140, bx - 14, by + 255, 7, 24 + 10 * bg, fr * 7.1 + 9));
        rig.boltArcs[2].setAttribute('points', zig(bx, by - 180, bx, by + 268, 6, 16 + 8 * bg, fr * 11.3 + 17));
        rig.boltArcs.forEach((el) => el.setAttribute('opacity', f2(ba)));
      } else {
        rig.boltArcs.forEach((el) => el.setAttribute('opacity', '0'));
      }

      // Aegis Shield visibility, sun-rim glow & sky-blue shockwave ring
      const ag = clamp(P.aegis);
      aegisJ.g.setAttribute('display', ag > 0.02 ? 'inline' : 'none');
      aegisJ.g.setAttribute('opacity', f2(ag));
      aegisJ.set(P.aegisAng);
      const agg = clamp(P.aegisGlow + od * 0.35, 0, 1.8);
      rig.aegisHalo.setAttribute('r', f2(96 + 44 * agg + 6 * Math.sin(t * 18)));
      rig.aegisHalo.setAttribute('opacity', f2(clamp(0.2 + 0.52 * agg)));
      rig.aegisCore.setAttribute('opacity', f2(clamp(0.45 + 0.45 * agg)));
      const rOp = clamp((agg - 0.45) * 1.2);
      rig.aegisRing.setAttribute('opacity', f2(rOp * (0.78 + 0.22 * Math.sin(t * 24))));
      rig.aegisRing.setAttribute('r', f2(104 + 18 * agg + 8 * Math.sin(t * 16)));
      rig.aegisRing2.setAttribute('opacity', f2(rOp * 0.85));
      rig.aegisRing2.setAttribute('transform', `rotate(${f2(t * 90)} ${ax} ${ay})`);

      // God-King Overdrive storm aura & crackling body arcs
      rig.odBack.setAttribute('opacity', f2(od * (0.85 + 0.15 * Math.sin(t * 16))));
      rig.odFront.setAttribute('opacity', f2(od));
      if (od > 0.02) {
        const osc = 0.88 + 0.18 * od + 0.04 * Math.sin(t * 22);
        rig.odBack.setAttribute('transform', `translate(0 -340) scale(${f2(osc)}) translate(0 340)`);
        rig.odRing1.setAttribute('transform', `rotate(${f2(t * 70)} 0 -340)`);
        rig.odRing2.setAttribute('transform', `rotate(${f2(-t * 55)} 0 -340)`);
        const segs = [
          [-125, -520, 130, -450],
          [118, -460, -110, -290],
          [-95, -540, 88, -210],
          [-145, -360, 145, -340],
          [92, -550, -82, -160],
        ];
        rig.odArcs.forEach((el, i) => {
          const s = segs[i];
          el.setAttribute('points', zig(s[0], s[1], s[2], s[3], 6, 32 * od + 10, fr * 9.7 + i * 13));
          el.setAttribute('opacity', f2(od * (0.65 + 0.35 * hash(fr * 3.1 + i * 5))));
        });
      }
    };
    return rig;
  }

  const ZEUS = {
    idle: (c) => ({
      bodyY: 3 * Math.sin(c.t * 2.0), sy: 1 + 0.008 * Math.sin(c.t * 2.0),
      head: 1.5 * Math.sin(c.t * 1.3), brow: 0.35, eyeGlow: 1.25,
      aL: [-18 + 3 * Math.sin(c.t * 1.4), 14], aR: [20 + 3 * Math.sin(c.t * 1.2), 30 + 3 * Math.sin(c.t * 1.6)],
      lF: [8, 4], lB: [-8, -4],
      bolt: 1, boltGlow: 0.9, boltAng: 72, aegis: 0, aegisGlow: 0, cloak: 1.2, beard: 2 * Math.sin(c.t * 1.5),
    }),
    'idle-card': (c) => ({
      bodyRot: -4, head: 2, brow: 0.65, eyeGlow: 1.75,
      aL: [54, 96], aR: [134, 152], lF: [14, 6], lB: [-14, -8],
      bolt: 1, boltGlow: 1.45, boltAng: 16, aegis: 0, aegisGlow: 0, aegisAng: -12,
      overdrive: 0.45, cloak: 2.0, trail: 36, beard: 4 * Math.sin(c.t * 2.2),
    }),
    descend: (c) => {
      const fl = Math.sin(c.t * 3.8);
      return {
        lift: 140 + 18 * fl, bodyRot: -6 + 2 * fl, head: 10, brow: 0.65, eyeGlow: 1.85,
        aL: [46, 86], aR: [142, 162], lF: [-14, -34], lB: [-26, -52],
        bolt: 1, boltGlow: 1.5, boltAng: 18, aegis: 0, aegisGlow: 0, aegisAng: -8,
        overdrive: 0.55, cloak: 2.8, trail: 48, hair: 10, beard: 8,
      };
    },
    'land-hero': (c) => KO(c.u, [
      [0, { lift: 170, bodyRot: -6, head: 8, aL: [62, 98], aR: [152, 168], lF: [-14, -32], lB: [-28, -54], bolt: 1, boltGlow: 1.4, boltAng: 16, aegis: 0, aegisGlow: 0, cloak: 3.0, trail: 30, overdrive: 0.6, eyeGlow: 1.9 }],
      [0.44, { lift: 0, bodyY: 96, bodyRot: 12, head: 16, aL: [72, 110], aR: [44, 62], lF: [76, 8], lB: [-12, -88], bolt: 1, boltGlow: 1.7, boltAng: 58, aegis: 0, aegisGlow: 0, cloak: 2.4, trail: 64, overdrive: 0.75, shakeY: 7, eyeGlow: 2.1 }],
      [0.72, { lift: 0, bodyY: 84, bodyRot: 8, head: 6, shakeY: 0, overdrive: 0.45 }],
      [1, { lift: 0, bodyY: 0, bodyRot: 0, head: 0, aL: [-16, 12], aR: [20, 30], lF: [8, 4], lB: [-8, -4], bolt: 1, boltGlow: 1.0, boltAng: 72, aegis: 0, aegisGlow: 0, cloak: 1.2, trail: 0, overdrive: 0.15, eyeGlow: 1.35 }],
    ], 'inOut'),
    walk: (c) => {
      const sp = c.p.speed || 1.0, f = 2 * Math.PI * sp * c.lt;
      return {
        bodyY: 4 * Math.abs(Math.sin(f)), bodyRot: 3, head: 2 * Math.sin(f), brow: 0.4, eyeGlow: 1.3,
        lF: legPh(f, 4, 26, 26), lB: legPh(f + Math.PI, 4, 26, 26),
        aL: [-14 - 16 * Math.sin(f), 14 - 12 * Math.sin(f)], aR: [20 + 12 * Math.sin(f), 30 + 12 * Math.sin(f)],
        bolt: 1, boltGlow: 0.9, boltAng: 72, aegis: 0, aegisGlow: 0, cloak: 1.6, trail: 28, beard: 4 * Math.sin(f),
      };
    },
    'aegis-block': (c) => {
      const e = EASE.outCubic(clamp(c.lt / 0.16)), w = Math.sin(c.lt * 38) * (1 - 0.55 * clamp(c.lt / (c.dur || 1)));
      return {
        bodyY: 12 * e, bodyRot: -8 * e, head: 4 * e, brow: 0.95, mouth: 0.4 * e, eyeGlow: 1.85,
        aL: [lerp(-16, 84, e), lerp(12, 104, e)], aR: [lerp(20, -34, e), lerp(30, 8, e)],
        lF: [8 + 22 * e, 4 + 14 * e], lB: [-8 - 22 * e, -4 - 18 * e],
        bolt: 1, boltGlow: 1.15, boltAng: 48, aegis: 0, aegisGlow: 0 * e + 0.2, aegisAng: -12 * e,
        overdrive: 0.35 * e, cloak: 2.2, trail: -24 * e, shakeX: 3.5 * w * e,
      };
    },
    'aegis-bash': (c) => KO(c.u, [
      [0, { bodyRot: -14, head: -6, aL: [54, 108], aR: [-30, 8], lF: [16, 8], lB: [-20, -26], aegis: 0, aegisGlow: 0, aegisAng: -12, bolt: 1, boltGlow: 1.1, boltAng: 54, brow: 0.9, eyeGlow: 1.7 }],
      [0.42, { bodyRot: 16, bodyY: -6, head: 8, mouth: 0.85, aL: [112, 118], aR: [-46, -18], lF: [36, 20], lB: [-32, -40], aegis: 0, aegisGlow: 0, aegisAng: -4, bolt: 1, boltGlow: 1.4, boltAng: 40, overdrive: 0.65, cloak: 2.6, trail: 76, shakeX: 7, eyeGlow: 2.2 }],
      [1, { bodyRot: 4, head: 0, mouth: 0.15, aL: [82, 120], aR: [12, 24], lF: [16, 8], lB: [-14, -10], aegis: 0, aegisGlow: 0, bolt: 1, boltGlow: 1.0, boltAng: 64, overdrive: 0.25, trail: 18, eyeGlow: 1.5 }],
    ], 'inOut'),
    'bolt-throw': (c) => KO(c.u, [
      [0, { bodyRot: -4, aL: [36, 74], aR: [36, 48], bolt: 1, boltGlow: 1.2, boltAng: 62, aegis: 0, aegisGlow: 0, brow: 0.8, eyeGlow: 1.5 }],
      [0.32, { bodyRot: -18, head: -8, mouth: 0.55, aL: [84, 106], aR: [192, 212], lF: [24, 14], lB: [-26, -32], bolt: 1, boltGlow: 1.85, boltAng: -16, aegis: 0, aegisGlow: 0, overdrive: 0.55, cloak: 2.4, trail: -24, eyeGlow: 2.1 }],
      [0.54, { bodyRot: 18, head: 8, mouth: 0.95, aL: [-28, -12], aR: [96, 94], lF: [38, 22], lB: [-30, -38], bolt: 1, boltGlow: 2.0, boltAng: 0, aegis: 0, aegisGlow: 0, overdrive: 0.7, cloak: 2.6, trail: 82, shakeX: 6, eyeGlow: 2.3 }],
      [0.62, { bolt: 0, boltGlow: 0, overdrive: 0.35 }],
      [1, { bodyRot: 6, head: 2, mouth: 0.15, aL: [-12, 14], aR: [76, 72], lF: [18, 10], lB: [-14, -10], bolt: 0, aegis: 0, aegisGlow: 0, overdrive: 0.1, trail: 12, eyeGlow: 1.4 }],
    ], 'inOut'),
    'master-bolt-charge': (c) => {
      const e = env(c.lt, 0.28);
      return {
        lift: 32 * e + 8 * Math.sin(c.t * 6), bodyRot: -10 * e, head: -18 * e, brow: 1.0, mouth: 0.68 * e, eyeGlow: 1.5 + 1.1 * e,
        aL: [lerp(20, 144, e), lerp(40, 166, e)], aR: [lerp(30, 168, e), lerp(40, 178, e)],
        lF: [14 * e + 8, 6 * e + 4], lB: [-16 * e - 8, -14 * e - 4],
        bolt: 1, boltGlow: 1.1 + 0.9 * e, boltAng: lerp(52, 4, e),
        aegis: 0, aegisGlow: 0 + 0.65 * e, aegisAng: -20 * e,
        overdrive: e, cloak: 2.8, trail: 54 * e, hair: 14 * e, beard: 12 * e,
        shakeX: 3.5 * e * Math.sin(c.lt * 52),
      };
    },
    'master-bolt-fire': (c) => {
      const e = EASE.outCubic(clamp(c.lt / 0.14));
      return {
        lift: 20, bodyRot: 14 * e, head: 6 * e, brow: 1.0, mouth: 0.95 * e, eyeGlow: 2.5,
        aL: [lerp(130, -34, e), lerp(150, -10, e)], aR: [lerp(155, 92, e), lerp(168, 92, e)],
        lF: [36 * e + 8, 22 * e + 4], lB: [-34 * e - 8, -38 * e - 4],
        bolt: 1, boltGlow: 2.0, boltAng: 0,
        aegis: 0, aegisGlow: 0, aegisAng: 12,
        overdrive: 1.0, cloak: 3.0, trail: 96 * e, hair: 16, beard: 14,
        shakeX: 5.5 * Math.sin(c.lt * 64), shakeY: 2.5 * Math.cos(c.lt * 58),
      };
    },
    stagger: (c) => {
      const f = Math.sin(c.lt * 32) * Math.exp(-c.lt * 1.8);
      return {
        bodyY: 16, bodyRot: -16 + 7 * f, head: -14 + 8 * f, brow: 0.9, mouth: 0.72, eyeGlow: 0.85,
        aL: [34 + 12 * f, 68], aR: [-24 - 10 * f, 12],
        lF: [18, 12], lB: [-26, -32],
        bolt: 1, boltGlow: 0.55, boltAng: 84, aegis: 0, aegisGlow: 0,
        cloak: 1.8, trail: -36, shakeX: 7 * f, shakeY: 3.5 * Math.cos(c.lt * 42),
      };
    },
    hover: (c) => {
      const fl = Math.sin(c.t * 3.4);
      return {
        lift: 115 + 20 * fl, bodyRot: -4 + 2.5 * fl, head: 4, brow: 0.45, eyeGlow: 1.65,
        aL: [34, 72], aR: [128, 148], lF: [-10, -26], lB: [-22, -44],
        bolt: 1, boltGlow: 1.35, boltAng: 24, aegis: 0, aegisGlow: 0,
        overdrive: 0.35, cloak: 2.4, trail: 36, hair: 6, beard: 5,
      };
    },
    talk: (c) => {
      const a = c.amp || 0;
      return {
        bodyY: 2 * Math.sin(c.t * 2), head: 2 * Math.sin(c.t * 1.4) - 3 * a,
        mouth: 0.08 + 0.82 * a, brow: 0.35 + 0.45 * a, eyeGlow: 1.25 + 0.55 * a,
        aL: [-14, 16 + 8 * a], aR: [22 + 6 * a, 32 + 8 * a],
        lF: [8, 4], lB: [-8, -4],
        bolt: 1, boltGlow: 0.95 + 0.4 * a, boltAng: 70, aegis: 0, aegisGlow: 0 + 0.25 * a,
        cloak: 1.3, beard: 3 * a + 2 * Math.sin(c.t * 1.5), overdrive: c.p.overdrive || 0,
      };
    },
  };
  ZEUS.fade = ZEUS.idle;

  // ==================== SCP-096 ("The Shy Guy") ====================
  // Tall emaciated pale humanoid (~560 px), impossibly long clawed arms, unhinging jaw,
  // dynamic stone-petrification overlay (stone: 0..1) and crimson bone-crack reveal (crack: 0..1).
  const tr = (el, x, y) => { el._bx = x; el._by = y; el.setAttribute('transform', `translate(${f2(x)},${f2(y)})`); };
  const rot = (el, a, cx = 0, cy = 0) => {
    const bx = el._bx || 0, by = el._by || 0;
    el.setAttribute('transform', bx || by ? `translate(${f2(bx)},${f2(by)}) rotate(${f2(a)})` : `rotate(${f2(a)} ${f2(cx)} ${f2(cy)})`);
  };

  function buildScp096() {
    const uid = ++_rigUid;
    const rig = newRig();
    const g = $('g');
    const defs = $('defs', {}, g);
    const mkRad = (id, stops, cx = 0.5, cy = 0.5, r = 0.5) => {
      const gr = $('radialGradient', { id: `${id}_${uid}`, cx, cy, r }, defs);
      stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a === undefined ? 1 : a }, gr));
      return `url(#${id}_${uid})`;
    };
    const mkLin = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => {
      const gr = $('linearGradient', { id: `${id}_${uid}`, x1, y1, x2, y2 }, defs);
      stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a === undefined ? 1 : a }, gr));
      return `url(#${id}_${uid})`;
    };

    const gBodyShade = mkLin('s096Body', [[0, '#FFFFFF', 0.24], [0.42, '#8F887D', 0.14], [1, '#3B3530', 0.44]], 0, 0, 1, 0.3);
    const gSkull = mkRad('s096Skull', [[0, '#FFFFFF', 0.46], [0.55, '#E3DFD6', 0.1], [1, '#59534B', 0.56]], 0.62, 0.3, 0.68);
    const gEyeFlare = mkRad('s096Eye', [[0, '#FFFFFF', 1], [0.38, '#FF3848', 0.86], [0.76, '#8F0510', 0.38], [1, '#000000', 0]]);
    const gBloodDrip = mkLin('s096Blood', [[0, '#59050C', 0.94], [0.55, '#B80D1B', 0.92], [1, '#FF2E40', 0.96]], 0, 0, 0, 1);
    const gStone = mkLin('s096Stone', [[0, '#AEB6BC', 0.36], [0.55, '#6E767C', 0.14], [1, '#252B30', 0.56]], 0, 0, 1, 1);
    const gCrackGlow = mkRad('s096Crack', [[0, '#FFFFFF', 0.96], [0.38, '#FF2438', 0.86], [0.78, '#8F0612', 0.4], [1, '#1A0204', 0]]);

    const SKIN_L = '#F5F2EB', SKIN = '#E3DFD6', SKIN_M = '#BFB9AC', SKIN_D = '#8F887D', SKIN_DD = '#59534B';
    const BONE = '#FAF7EE', BONE_D = '#D8D1BE';
    const GORE_L = '#FF3648', GORE = '#B80D1B', GORE_D = '#59050C';
    const STONE_L = '#9CA4AA', STONE = '#6E767C', STONE_D = '#40474D';
    const pathR = (p, d, fill, extra) => G.reg($('path', Object.assign({ d, fill }, extra || {}), p), fill);

    const sh = $('ellipse', { cx: 0, cy: 4, rx: 118, ry: 22, fill: 'rgba(0,0,0,0.52)' }, g);
    const root = $('g', {}, g);

    // Z-order container: armB (back) -> legB -> legF -> torso + neck/head + armF (front)
    const bodyBack = joint(root, 0, -258);
    const legLayer = $('g', {}, root);
    const body = joint(root, 0, -258);
    const B = body.c;

    // ---- GAUNT KNOBBY LEGS (emaciated bowed femur, protruding patella, skeletal foot at y=0)
    const makeLeg = (parent, sx, sy, dark) => {
      const cBase = dark ? SKIN_M : SKIN;
      const cShd = dark ? SKIN_D : SKIN_M;
      const cHi = dark ? SKIN : SKIN_L;
      const hip = joint(parent, sx, sy);
      const hc = hip.c;
      const ky = sy + 124;
      const footY = 0;

      // Emaciated bowed thigh
      const thD = `M${sx - 12} ${sy - 6} C${sx - 15} ${sy + 32} ${sx - 13} ${sy + 82} ${sx - 9} ${ky - 6} `
        + `C${sx - 11} ${ky + 4} ${sx + 10} ${ky + 6} ${sx + 10} ${ky - 5} `
        + `C${sx + 9} ${sy + 76} ${sx + 13} ${sy + 32} ${sx + 12} ${sy - 6} Z`;
      pathR(hc, thD, cBase);
      // Hollow muscle trough + pale femur rim
      pathR(hc, `M${sx - 5} ${sy + 10} C${sx - 7} ${sy + 48} ${sx - 6} ${sy + 86} ${sx - 3} ${ky - 12} L${sx + 2} ${ky - 12} C${sx} ${sy + 84} ${sx + 1} ${sy + 46} ${sx + 1} ${sy + 10} Z`, SKIN_D, { opacity: dark ? 0.55 : 0.42 });
      pathR(hc, `M${sx + 5} ${sy + 6} C${sx + 8} ${sy + 44} ${sx + 6} ${sy + 84} ${sx + 5} ${ky - 10} L${sx + 9} ${ky - 10} C${sx + 10} ${sy + 84} ${sx + 12} ${sy + 44} ${sx + 10} ${sy + 6} Z`, cHi, { opacity: 0.65 });
      $('path', { d: thD, fill: gBodyShade, opacity: dark ? 0.45 : 0.3 }, hc);
      // Stone thigh shell
      const thSt = $('g', { class: 's096-stone', opacity: 0 }, hc);
      $('path', { d: thD, fill: dark ? STONE_D : STONE }, thSt);
      $('path', { d: thD, fill: gStone, opacity: 0.7 }, thSt);
      $('path', { d: `M${sx - 6} ${sy + 26} L${sx + 4} ${sy + 54} L${sx - 3} ${sy + 88}`, stroke: '#2A3035', 'stroke-width': 2.2, fill: 'none' }, thSt);

      // Knobby protruding knee + bowed tibia shin + elongated skeletal foot
      const knee = joint(hc, sx, ky);
      const kc = knee.c;
      // Protruding twin-lobed patella condyle
      pathR(kc, `M${sx - 11} ${ky - 8} C${sx - 14} ${ky + 2} ${sx - 10} ${ky + 14} ${sx} ${ky + 14} C${sx + 13} ${ky + 13} ${sx + 15} ${ky + 1} ${sx + 11} ${ky - 9} C${sx + 4} ${ky - 14} ${sx - 6} ${ky - 14} ${sx - 11} ${ky - 8} Z`, cBase);
      pathR(kc, `M${sx + 1} ${ky - 6} C${sx + 8} ${ky - 4} ${sx + 10} ${ky + 4} ${sx + 4} ${ky + 9} C${sx + 1} ${ky + 5} ${sx} ${ky - 1} ${sx + 1} ${ky - 6} Z`, cHi, { opacity: 0.85 });
      pathR(kc, `M${sx - 8} ${ky + 2} C${sx - 4} ${ky + 9} ${sx + 4} ${ky + 10} ${sx + 8} ${ky + 6} C${sx + 2} ${ky + 13} ${sx - 6} ${ky + 12} ${sx - 8} ${ky + 2} Z`, SKIN_D, { opacity: 0.6 });

      // Bowed skeletal shin
      const shD = `M${sx - 8} ${ky + 6} C${sx - 11} ${ky + 44} ${sx - 9} ${ky + 86} ${sx - 6} ${footY - 12} `
        + `L${sx + 6} ${footY - 12} C${sx + 7} ${ky + 84} ${sx + 10} ${ky + 44} ${sx + 8} ${ky + 6} Z`;
      pathR(kc, shD, cShd);
      // Sharp pale shin-bone ridge
      pathR(kc, `M${sx + 2} ${ky + 10} C${sx + 5} ${ky + 46} ${sx + 4} ${ky + 84} ${sx + 3} ${footY - 14} L${sx + 6} ${footY - 14} C${sx + 7} ${ky + 84} ${sx + 8} ${ky + 46} ${sx + 6} ${ky + 10} Z`, cHi, { opacity: 0.78 });
      // Knobby ankle malleolus
      ell(kc, sx - 1, footY - 11, 7.5, 6.5, cBase);
      // Long gaunt clawed foot grounded at y = 0
      const ftD = `M${sx - 11} ${footY - 11} C${sx - 14} ${footY - 3} ${sx - 11} ${footY} ${sx - 4} ${footY} `
        + `L${sx + 33} ${footY} C${sx + 35} ${footY - 4} ${sx + 28} ${footY - 9} ${sx + 18} ${footY - 10} `
        + `C${sx + 10} ${footY - 11} ${sx + 6} ${footY - 15} ${sx + 3} ${footY - 15} L${sx - 8} ${footY - 14} Z`;
      pathR(kc, ftD, cBase);
      pathR(kc, `M${sx + 4} ${footY - 8} L${sx + 26} ${footY - 3} L${sx + 24} ${footY - 1} L${sx + 2} ${footY - 5} Z`, SKIN_D, { opacity: 0.55 });
      $('path', { d: shD, fill: gBodyShade, opacity: 0.35 }, kc);

      // Stone shin + foot shell
      const shSt = $('g', { class: 's096-stone', opacity: 0 }, kc);
      $('path', { d: `M${sx - 12} ${ky - 9} C${sx - 15} ${ky + 2} ${sx - 10} ${ky + 15} ${sx} ${ky + 15} C${sx + 14} ${ky + 14} ${sx + 16} ${ky + 1} ${sx + 11} ${ky - 9} Z`, fill: STONE_L }, shSt);
      $('path', { d: shD, fill: dark ? STONE_D : STONE }, shSt);
      $('path', { d: ftD, fill: STONE_D }, shSt);
      $('path', { d: shD, fill: gStone, opacity: 0.7 }, shSt);
      $('path', { d: `M${sx + 4} ${ky + 24} L${sx - 4} ${ky + 64} L${sx + 3} ${ky + 98}`, stroke: '#2A3035', 'stroke-width': 2, fill: 'none' }, shSt);

      return { hip, knee };
    };

    // ---- IMPOSSIBLY LONG ARMS (~430px reach past knees) & OVERSIZED BLOODY HOOKED HANDS
    const makeArm = (parent, sx, sy, dark) => {
      const cBase = dark ? SKIN_M : SKIN;
      const cShd = dark ? SKIN_D : SKIN_M;
      const cHi = dark ? SKIN : SKIN_L;
      const shd = joint(parent, sx, sy);
      const sc = shd.c;
      const ey = sy + 168;
      const wy = ey + 166;

      // Sharp protruding acromion shoulder knob
      pathR(sc, `M${sx - 13} ${sy - 11} C${sx - 15} ${sy + 4} ${sx - 9} ${sy + 14} ${sx + 2} ${sy + 13} C${sx + 14} ${sy + 11} ${sx + 15} ${sy - 4} ${sx + 8} ${sy - 13} C${sx + 1} ${sy - 17} ${sx - 9} ${sy - 16} ${sx - 13} ${sy - 11} Z`, cBase);
      pathR(sc, `M${sx - 6} ${sy - 11} C${sx + 2} ${sy - 13} ${sx + 9} ${sy - 7} ${sx + 8} ${sy + 1} C${sx + 4} ${sy - 5} ${sx - 2} ${sy - 8} ${sx - 6} ${sy - 11} Z`, cHi, { opacity: 0.8 });

      // Hyper-thin emaciated humerus
      const upD = `M${sx - 9} ${sy + 2} C${sx - 11} ${sy + 54} ${sx - 8} ${sy + 112} ${sx - 6.5} ${ey - 4} `
        + `L${sx + 6.5} ${ey - 4} C${sx + 8} ${sy + 112} ${sx + 11} ${sy + 54} ${sx + 9} ${sy + 2} Z`;
      pathR(sc, upD, cBase);
      pathR(sc, `M${sx - 3} ${sy + 14} C${sx - 4} ${sy + 68} ${sx - 3} ${sy + 120} ${sx - 2} ${ey - 10} L${sx + 1} ${ey - 10} C${sx + 1} ${sy + 120} ${sx + 2} ${sy + 68} ${sx + 1} ${sy + 14} Z`, SKIN_D, { opacity: 0.5 });
      pathR(sc, `M${sx + 4} ${sy + 10} C${sx + 6} ${sy + 64} ${sx + 5} ${sy + 116} ${sx + 3.5} ${ey - 10} L${sx + 6.5} ${ey - 10} C${sx + 8} ${sy + 116} ${sx + 9} ${sy + 64} ${sx + 7.5} ${sy + 10} Z`, cHi, { opacity: 0.65 });
      $('path', { d: upD, fill: gBodyShade, opacity: 0.35 }, sc);

      const upSt = $('g', { class: 's096-stone', opacity: 0 }, sc);
      $('path', { d: upD, fill: dark ? STONE_D : STONE }, upSt);
      $('path', { d: upD, fill: gStone, opacity: 0.65 }, upSt);
      $('path', { d: `M${sx - 5} ${sy + 42} L${sx + 3} ${sy + 94} L${sx - 4} ${sy + 136}`, stroke: '#2A3035', 'stroke-width': 2, fill: 'none' }, upSt);

      // Sharp jutting olecranon elbow spike + impossibly long forearm
      const elb = joint(sc, sx, ey);
      const ec = elb.c;
      const elbKnobD = `M${sx - 12} ${ey - 6} C${sx - 15} ${ey + 2} ${sx - 12} ${ey + 11} ${sx - 2} ${ey + 11} C${sx + 8} ${ey + 10} ${sx + 10} ${ey - 1} ${sx + 7} ${ey - 8} C${sx + 2} ${ey - 12} ${sx - 7} ${ey - 11} ${sx - 12} ${ey - 6} Z`;
      pathR(ec, elbKnobD, cBase);
      pathR(ec, `M${sx - 11} ${ey - 4} C${sx - 14} ${ey + 1} ${sx - 11} ${ey + 7} ${sx - 6} ${ey + 6} Z`, cHi, { opacity: 0.85 });

      // Long thin double-boned forearm flaring into knobby wrist
      const foD = `M${sx - 7.5} ${ey + 4} C${sx - 8.5} ${ey + 58} ${sx - 6.5} ${ey + 116} ${sx - 5.5} ${wy - 4} `
        + `C${sx - 8} ${wy + 2} ${sx + 8} ${wy + 2} ${sx + 6} ${wy - 4} `
        + `C${sx + 6.5} ${ey + 116} ${sx + 8.5} ${ey + 58} ${sx + 7.5} ${ey + 4} Z`;
      pathR(ec, foD, cShd);
      pathR(ec, `M${sx + 2} ${ey + 12} C${sx + 3.5} ${ey + 64} ${sx + 3} ${ey + 118} ${sx + 2.5} ${wy - 8} L${sx + 5.5} ${wy - 8} C${sx + 6} ${ey + 118} ${sx + 6.5} ${ey + 64} ${sx + 5} ${ey + 12} Z`, cHi, { opacity: 0.72 });
      pathR(ec, `M${sx - 2} ${ey + 18} L${sx - 1} ${wy - 12} L${sx + 1} ${wy - 12} L${sx} ${ey + 18} Z`, SKIN_D, { opacity: 0.55 });
      $('path', { d: foD, fill: gBodyShade, opacity: 0.35 }, ec);

      // Oversized gaunt skeletal hand + 5 long hooked bloody fingers/claws
      const hand = $('g', {}, ec);
      const palmD = `M${sx - 7} ${wy - 2} C${sx - 13} ${wy + 8} ${sx - 15} ${wy + 24} ${sx - 14} ${wy + 38} `
        + `L${sx + 15} ${wy + 38} C${sx + 17} ${wy + 24} ${sx + 14} ${wy + 8} ${sx + 7} ${wy - 2} Z`;
      pathR(hand, palmD, cBase);
      // Dorsal hand metacarpal bone tendons
      for (const td of [-8, -2, 4, 10]) {
        pathR(hand, `M${sx + td * 0.55} ${wy + 4} L${sx + td} ${wy + 34} L${sx + td + 2.2} ${wy + 34} L${sx + td * 0.55 + 1.8} ${wy + 4} Z`, cHi, { opacity: 0.7 });
      }
      // Bloody knuckles wash
      $('path', { d: `M${sx - 14} ${wy + 26} C${sx - 6} ${wy + 20} ${sx + 6} ${wy + 21} ${sx + 15} ${wy + 27} L${sx + 15} ${wy + 39} L${sx - 14} ${wy + 39} Z`, fill: gBloodDrip, class: 's096-blood', opacity: 0.85 }, hand);

      // 5 long splayed hooked claws (thumb inner-forward + 4 massive talons)
      const fingers = [
        { dx: -13, len: 52, hook: -6, w: 4.2 },
        { dx: -6, len: 68, hook: 4, w: 4.4 },
        { dx: 1, len: 74, hook: 8, w: 4.5 },
        { dx: 8, len: 69, hook: 11, w: 4.3 },
        { dx: 14, len: 56, hook: 13, w: 3.8 },
      ];
      const clawStonePaths = [];
      fingers.forEach(({ dx, len, hook, w }) => {
        const fx = sx + dx, fy = wy + 34;
        const fD = `M${fx - w * 0.5} ${fy} C${fx - w * 0.3 + hook * 0.25} ${fy + len * 0.45} ${fx + hook * 0.65} ${fy + len * 0.78} ${fx + hook} ${fy + len} `
          + `C${fx + hook * 0.92 + w * 0.6} ${fy + len * 0.72} ${fx + w * 0.6 + hook * 0.35} ${fy + len * 0.38} ${fx + w * 0.55} ${fy} Z`;
        pathR(hand, fD, cBase);
        clawStonePaths.push(fD);
        // Wet dripping arterial blood sleeve from mid-finger to razor talon
        const bD = `M${fx - w * 0.45 + hook * 0.16} ${fy + len * 0.28} C${fx + hook * 0.55} ${fy + len * 0.68} ${fx + hook * 0.9} ${fy + len * 0.88} ${fx + hook} ${fy + len} `
          + `C${fx + hook * 0.92 + w * 0.55} ${fy + len * 0.74} ${fx + w * 0.55 + hook * 0.3} ${fy + len * 0.44} ${fx + w * 0.5 + hook * 0.16} ${fy + len * 0.28} Z`;
        $('path', { d: bD, fill: GORE, class: 's096-blood', opacity: 0.92 }, hand);
        $('path', { d: `M${fx + hook * 0.4} ${fy + len * 0.45} Q${fx + hook * 0.8} ${fy + len * 0.75} ${fx + hook} ${fy + len}`, stroke: GORE_L, 'stroke-width': 1.5, fill: 'none', class: 's096-blood', opacity: 0.85 }, hand);
      });
      // Hanging blood droplet beads off middle claws
      $('path', { d: `M${sx + 9} ${wy + 108} C${sx + 6} ${wy + 116} ${sx + 7} ${wy + 122} ${sx + 10} ${wy + 122} C${sx + 13} ${wy + 122} ${sx + 13} ${wy + 116} ${sx + 9} ${wy + 108} Z`, fill: GORE_L, class: 's096-blood', opacity: 0.9 }, hand);
      $('path', { d: `M${sx + 19} ${wy + 102} C${sx + 17} ${wy + 109} ${sx + 18} ${wy + 114} ${sx + 20} ${wy + 114} C${sx + 22} ${wy + 114} ${sx + 22} ${wy + 109} ${sx + 19} ${wy + 102} Z`, fill: GORE, class: 's096-blood', opacity: 0.85 }, hand);

      // Stone forearm + hand + claws shell
      const foSt = $('g', { class: 's096-stone', opacity: 0 }, ec);
      $('path', { d: elbKnobD, fill: STONE_L }, foSt);
      $('path', { d: foD, fill: dark ? STONE_D : STONE }, foSt);
      $('path', { d: palmD, fill: STONE_L }, foSt);
      clawStonePaths.forEach((d) => $('path', { d, fill: dark ? STONE_D : STONE }, foSt));
      $('path', { d: foD, fill: gStone, opacity: 0.7 }, foSt);
      $('path', { d: `M${sx + 3} ${ey + 36} L${sx - 4} ${ey + 88} L${sx + 3} ${ey + 134}`, stroke: '#2A3035', 'stroke-width': 2, fill: 'none' }, foSt);

      const handMk = $('circle', { cx: sx + 2, cy: wy + 22, r: 1, fill: 'none' }, hand);
      const clawMk = $('circle', { cx: sx + 9, cy: wy + 96, r: 1, fill: 'none' }, hand);
      return { shd, elb, hand, handMk, clawMk };
    };

    // Mount limbs in exact depth order
    const armB = makeArm(bodyBack.c, -30, -448, true);
    const legB = makeLeg(legLayer, -10, -252, true);
    const legF = makeLeg(legLayer, 12, -250, false);

    // ---- EMACIATED HUNCHED TORSO (pelvis, concave abdomen, kyphotic spine, 7 protruding ribs, clavicles)
    // Bony pelvis & iliac crest
    const pelvD = 'M-24 -274 C-32 -258 -24 -238 -16 -232 L18 -232 C28 -242 30 -260 22 -274 Z';
    pathR(B, pelvD, SKIN_M);
    pathR(B, 'M-22 -268 C-16 -258 -10 -252 -4 -248 L-16 -246 C-24 -252 -26 -260 -22 -268 Z', SKIN_L, { opacity: 0.72 });
    pathR(B, 'M20 -268 C16 -258 12 -252 6 -248 L16 -246 C24 -252 25 -260 20 -268 Z', SKIN_L, { opacity: 0.78 });

    // Pinched deeply concave waist/abdomen expanding into flared lower ribcage
    const abdD = 'M-22 -268 C-13 -300 -11 -334 -28 -364 L30 -364 C16 -332 14 -300 22 -268 Z';
    pathR(B, abdD, SKIN);
    // Deep hollowed abdominal concavity shadow
    pathR(B, 'M-12 -272 C-5 -304 -7 -336 -20 -358 L16 -358 C5 -336 3 -304 10 -272 Z', SKIN_D, { opacity: 0.68 });
    pathR(B, 'M-4 -278 C-1 -306 -2 -334 -8 -356 L4 -356 C0 -334 0 -306 2 -278 Z', SKIN_DD, { opacity: 0.45 });

    // Asymmetric hunched kyphotic thoracic ribcage
    const chestD = 'M-38 -454 C-49 -424 -43 -382 -28 -356 L30 -356 C44 -384 46 -424 34 -454 C14 -468 -18 -468 -38 -454 Z';
    pathR(B, chestD, SKIN);
    // Dorsal vertebral spine knobs along hunched left back edge
    for (let i = 0; i < 6; i++) {
      const sy = -442 + i * 17;
      const sx = -42 - Math.sin((i / 5) * Math.PI) * 5;
      pathR(B, `M${f2(sx + 4)} ${sy - 6} C${f2(sx - 6)} ${sy - 2} ${f2(sx - 6)} ${sy + 4} ${f2(sx + 5)} ${sy + 6} Z`, SKIN_L, { opacity: 0.72 });
    }
    // Deep thoracic shadow & ribcage hollow recess
    pathR(B, 'M-34 -448 C-40 -422 -36 -386 -24 -360 L12 -360 C4 -388 4 -422 8 -448 Z', SKIN_D, { opacity: 0.48 });

    // Protruding sharp clavicles & dark supraclavicular hollows
    pathR(B, 'M-32 -454 C-18 -444 -4 -446 4 -450 C14 -446 26 -444 34 -454 C24 -462 12 -460 4 -456 C-6 -460 -20 -462 -32 -454 Z', SKIN_DD, { opacity: 0.74 });
    pathR(B, 'M-30 -453 C-16 -444 -4 -445 4 -450 C14 -444 26 -443 34 -452 C26 -448 14 -448 4 -453 C-4 -449 -16 -449 -30 -453 Z', SKIN_L);

    // Central ridged sternum line
    pathR(B, 'M2 -448 C4 -422 5 -394 4 -366 L9 -366 C10 -394 9 -422 7 -448 Z', SKIN_M);
    pathR(B, 'M4 -446 L6 -368 L8 -368 L6 -446 Z', SKIN_L, { opacity: 0.85 });

    // 7 individual curved protruding ribs (deep intercostal shadow groove + raised pale bone arch)
    for (let i = 0; i < 7; i++) {
      const y = -436 + i * 12;
      const spread = 1 - Math.abs(i - 2.6) * 0.08;
      const lx = f2(-28 * spread), rx = f2(30 * spread);
      // Dark intercostal trough underneath
      pathR(B, `M${lx} ${y + 3} C${f2(lx * 0.35)} ${y + 12} ${f2(rx * 0.35)} ${y + 13} ${rx} ${y + 1} C${f2(rx * 0.35)} ${y + 9} ${f2(lx * 0.35)} ${y + 8} ${lx} ${y + 3} Z`, SKIN_D, { opacity: 0.78 });
      // Raised pale bony rib ridge on top
      pathR(B, `M${lx} ${y} C${f2(lx * 0.35)} ${y + 9} ${f2(rx * 0.35)} ${y + 10} ${rx} ${y - 2} C${f2(rx * 0.35)} ${y + 5.5} ${f2(lx * 0.35)} ${y + 4.5} ${lx} ${y} Z`, SKIN_L, { opacity: 0.94 });
    }
    // Cylindrical shading overlay on torso
    $('path', { d: chestD, fill: gBodyShade, opacity: 0.36 }, B);
    $('path', { d: abdD, fill: gBodyShade, opacity: 0.34 }, B);

    // Chest gore trails (viscous crimson runs from chin/neck down sternum & lower ribs)
    const chestBlood = $('g', { opacity: 0.5 }, B);
    $('path', { d: 'M-2 -454 C-4 -424 1 -392 -3 -358 C-1 -348 4 -348 5 -360 C7 -392 14 -422 15 -454 Z', fill: gBloodDrip }, chestBlood);
    $('path', { d: 'M14 -448 C18 -422 22 -394 18 -372 C19 -364 24 -366 24 -375 C26 -400 24 -426 20 -448 Z', fill: GORE }, chestBlood);
    $('path', { d: 'M-16 -444 C-18 -422 -14 -404 -17 -386 C-15 -380 -11 -382 -11 -389 C-10 -408 -12 -426 -10 -444 Z', fill: GORE_D, opacity: 0.85 }, chestBlood);
    $('path', { d: 'M5 -446 C6 -418 5 -390 3 -362', stroke: GORE_L, 'stroke-width': 2.2, fill: 'none', opacity: 0.8 }, chestBlood);
    $('path', { d: 'M0 -346 C-3 -338 -2 -332 1 -332 C4 -332 4 -338 0 -346 Z', fill: GORE_L }, chestBlood);

    // Sculpted stone torso shell (petrified granite statue look)
    const torsoSt = $('g', { class: 's096-stone', opacity: 0 }, B);
    $('path', { d: pelvD, fill: STONE_D }, torsoSt);
    $('path', { d: abdD, fill: STONE }, torsoSt);
    $('path', { d: chestD, fill: STONE }, torsoSt);
    $('path', { d: 'M-36 -450 C-44 -424 -38 -384 -24 -358 L4 -358 C-2 -386 -2 -422 4 -450 Z', fill: STONE_D, opacity: 0.82 }, torsoSt);
    $('path', { d: 'M-28 -452 C-14 -444 -2 -445 6 -450 C16 -444 26 -444 33 -452 C24 -448 14 -448 5 -453 Z', fill: STONE_L }, torsoSt);
    for (let i = 0; i < 6; i++) {
      const y = -432 + i * 13;
      $('path', { d: `M-22 ${y} Q2 ${y + 9} 26 ${y - 2}`, stroke: STONE_L, 'stroke-width': 3, fill: 'none', opacity: 0.65 }, torsoSt);
    }
    $('path', { d: chestD, fill: gStone, opacity: 0.68 }, torsoSt);
    $('path', { d: 'M-18 -446 L-4 -412 L16 -424 L26 -388 M-12 -396 L4 -364 L-6 -324 M14 -376 L8 -334', stroke: '#2A3035', 'stroke-width': 2.4, fill: 'none', 'stroke-linecap': 'round' }, torsoSt);

    const bodyMk = $('circle', { cx: 4, cy: -385, r: 1, fill: 'none' }, B);

    // ---- GAUNT CORDED NECK + HAIRLESS PALE SKULL + DEEP HOLLOW SOCKETS + 4x UNHINGING JAW
    const neckD = 'M-8 -452 C-6 -474 -1 -490 3 -502 L22 -500 C18 -484 14 -468 15 -450 Z';
    pathR(B, neckD, SKIN_D);
    // Straining sternocleidomastoid tendons
    pathR(B, 'M-4 -454 C-1 -472 3 -486 6 -498 L10 -498 C7 -486 4 -472 1 -454 Z', SKIN_L, { opacity: 0.72 });
    pathR(B, 'M8 -452 C11 -470 14 -484 16 -498 L19 -498 C17 -484 15 -470 12 -452 Z', SKIN, { opacity: 0.65 });
    const neckSt = $('g', { class: 's096-stone', opacity: 0 }, B);
    $('path', { d: neckD, fill: STONE_D }, neckSt);

    // Head joint at top of neck (10, -492)
    const headG = joint(B, 10, -492);
    const Hc = headG.c;

    // Dynamic cavernous blood-black inner gullet (stretches massively as jaw drops!)
    const mouthCavOuter = $('path', { d: 'M-10 -494 C-12 -484 -8 -476 10 -476 C28 -476 34 -484 32 -494 Z', fill: '#240206' }, Hc);
    const mouthCavInner = $('path', { d: 'M-4 -492 C-6 -484 -2 -480 10 -480 C22 -480 26 -484 24 -492 Z', fill: GORE_D }, Hc);

    // Stretched ragged crimson cheek tendons (4 cords spanning upper cheek to dropped mandible)
    const tendonL = $('path', { d: 'M-14 -496 L-8 -496 L-10 -484 L-16 -484 Z', fill: GORE }, Hc);
    const tendonR = $('path', { d: 'M26 -496 L33 -496 L30 -484 L23 -484 Z', fill: GORE }, Hc);
    const tendonLHi = $('path', { d: 'M-11 -495 L-12 -485', stroke: GORE_L, 'stroke-width': 2, fill: 'none', opacity: 0.85 }, Hc);
    const tendonRHi = $('path', { d: 'M29 -495 L27 -485', stroke: GORE_L, 'stroke-width': 2, fill: 'none', opacity: 0.85 }, Hc);

    // Viscous crimson saliva/blood strands spanning the open mouth (stretch & snap at jaw > 1.2)
    const saliva1 = $('path', { d: 'M-2 -492 Q0 -486 -1 -480', stroke: GORE_L, 'stroke-width': 2.2, fill: 'none', opacity: 0 }, Hc);
    const saliva2 = $('path', { d: 'M12 -492 Q15 -486 11 -480', stroke: GORE, 'stroke-width': 2.8, fill: 'none', opacity: 0 }, Hc);
    const saliva3 = $('path', { d: 'M22 -492 Q20 -486 23 -480', stroke: GORE_L, 'stroke-width': 1.8, fill: 'none', opacity: 0 }, Hc);

    // Upper hairless pale cranium
    const skullD = 'M-26 -522 C-30 -558 -6 -578 18 -576 C42 -574 52 -548 48 -518 C46 -504 40 -494 34 -488 L-12 -488 C-22 -496 -25 -508 -26 -522 Z';
    pathR(Hc, skullD, SKIN);
    // Temporal hollow shadow + gaunt sunken cheek + protruding zygomatic cheekbone shelf
    pathR(Hc, 'M-22 -522 C-24 -542 -14 -556 -4 -556 C-12 -540 -12 -518 -6 -496 L-16 -498 C-22 -506 -22 -514 -22 -522 Z', SKIN_D, { opacity: 0.65 });
    pathR(Hc, 'M-10 -510 C2 -514 22 -512 38 -510 C34 -504 22 -503 10 -504 C0 -505 -6 -507 -10 -510 Z', SKIN_L, { opacity: 0.78 });
    // Moonlight radial sculpting overlay
    $('path', { d: skullD, fill: gSkull, opacity: 0.68 }, Hc);

    // Heavy gaunt brow ridge casting dark shadow over deep recessed eye sockets
    pathR(Hc, 'M-12 -541 C2 -546 22 -546 42 -539 C34 -534 18 -534 2 -535 C-6 -536 -10 -538 -12 -541 Z', SKIN_D, { opacity: 0.72 });
    // Deep hollow abyssal eye sockets
    $('ellipse', { cx: 24, cy: -528, rx: 10.5, ry: 11.5, fill: '#141012' }, Hc);
    $('ellipse', { cx: 2, cy: -528, rx: 7.8, ry: 10.5, fill: '#141012' }, Hc);
    // Recessed orbital rim shadow
    $('ellipse', { cx: 24, cy: -528, rx: 10.5, ry: 11.5, fill: 'none', stroke: SKIN_DD, 'stroke-width': 2.2, opacity: 0.75 }, Hc);
    $('ellipse', { cx: 2, cy: -528, rx: 7.8, ry: 10.5, fill: 'none', stroke: SKIN_DD, 'stroke-width': 2, opacity: 0.7 }, Hc);
    // Flat nasal bridge & pinched vertical slit nostrils
    pathR(Hc, 'M13 -534 L17 -514 L11 -514 Z', SKIN_D, { opacity: 0.55 });
    $('path', { d: 'M12 -514 C11 -510 11 -507 12.5 -506 C13.8 -507 13.8 -510 12 -514 Z', fill: '#2A2224' }, Hc);
    $('path', { d: 'M18 -514 C17 -510 17 -507 18.5 -506 C19.8 -507 19.8 -510 18 -514 Z', fill: '#2A2224' }, Hc);

    // Bloodstained upper gumline + 8 jagged uneven upper needle-teeth
    $('path', { d: 'M-12 -492 C2 -496 22 -496 34 -492 L32 -487 C20 -490 2 -490 -10 -487 Z', fill: GORE_D }, Hc);
    const uTeeth = [[-9, 10], [-4, 13], [1, 8], [6, 12], [11, 9], [16, 13], [21, 8.5], [26, 11]];
    uTeeth.forEach(([tx, len], i) => {
      pathR(Hc, `M${tx} -490 L${tx + 4.4} -490 L${f2(tx + 2.1)} ${f2(-490 + len)} Z`, i % 2 ? BONE_D : BONE);
    });

    // Sculpted granite upper cranium overlay (petrified state)
    const skullSt = $('g', { class: 's096-stone', opacity: 0 }, Hc);
    $('path', { d: skullD, fill: STONE_L }, skullSt);
    $('path', { d: 'M-24 -522 C-26 -548 -10 -568 10 -572 C-2 -554 -6 -524 2 -492 L-14 -492 C-22 -500 -24 -510 -24 -522 Z', fill: STONE_D, opacity: 0.78 }, skullSt);
    $('path', { d: skullD, fill: gStone, opacity: 0.72 }, skullSt);
    $('ellipse', { cx: 24, cy: -528, rx: 10.5, ry: 11.5, fill: '#23282D' }, skullSt);
    $('ellipse', { cx: 2, cy: -528, rx: 7.8, ry: 10.5, fill: '#23282D' }, skullSt);
    $('path', { d: 'M-10 -560 L4 -542 L-4 -518 M28 -564 L36 -540 L26 -514', stroke: '#2A3035', 'stroke-width': 2.2, fill: 'none' }, skullSt);

    // Cold dead pigmentless white pinprick irises (flare crimson in rage, layered above skullSt so stone-march eyes blaze!)
    const eyeFlareL = $('circle', { cx: 2, cy: -528, r: 13, fill: gEyeFlare, opacity: 0 }, Hc);
    const eyeFlareR = $('circle', { cx: 24, cy: -528, r: 17, fill: gEyeFlare, opacity: 0 }, Hc);
    const eyeGlowL = $('circle', { cx: 2, cy: -528, r: 2.8, fill: '#FFFFFF', opacity: 0.88 }, Hc);
    const eyeGlowR = $('circle', { cx: 24, cy: -528, r: 3.3, fill: '#FFFFFF', opacity: 0.95 }, Hc);

    // ---- ARTICULATED 4x UNHINGING LOWER JAW (jawG drops vertically down to chest depth!)
    const jawG = $('g', {}, Hc);
    const jawD = 'M-13 -490 C-12 -466 -3 -454 11 -452 C26 -452 34 -466 33 -490 L26 -490 C25 -474 20 -466 11 -466 C1 -466 -5 -474 -6 -490 Z';
    pathR(jawG, jawD, SKIN);
    pathR(jawG, 'M-10 -482 C-8 -466 0 -456 11 -454 C4 -458 -2 -468 -4 -482 Z', SKIN_D, { opacity: 0.65 });
    pathR(jawG, 'M6 -460 C14 -457 22 -462 27 -472 C24 -460 16 -454 6 -456 Z', SKIN_L, { opacity: 0.82 });
    // Lower gumline + 7 jagged uneven lower teeth pointing upward
    $('path', { d: 'M-8 -484 C4 -480 18 -480 28 -484 L26 -478 C16 -475 4 -475 -6 -478 Z', fill: GORE_D }, jawG);
    const lTeeth = [[-6, 11], [-1, 8.5], [4, 12.5], [9, 9], [14, 12], [19, 8.5], [23.5, 10.5]];
    lTeeth.forEach(([tx, len], i) => {
      pathR(jawG, `M${tx} -482 L${tx + 4.2} -482 L${f2(tx + 2.1)} ${f2(-482 - len)} Z`, i % 2 ? BONE : BONE_D);
    });
    // 4 thick dripping blood trails off the chin down toward the chest
    const jawBlood = $('g', { class: 's096-blood', opacity: 0.85 }, jawG);
    $('path', { d: 'M-4 -466 C-6 -446 -3 -430 -5 -416 C-3 -410 1 -412 1 -419 C2 -434 4 -448 3 -464 Z', fill: gBloodDrip }, jawBlood);
    $('path', { d: 'M8 -456 C7 -434 10 -414 8 -398 C10 -390 15 -392 15 -401 C16 -418 16 -438 15 -455 Z', fill: gBloodDrip }, jawBlood);
    $('path', { d: 'M20 -462 C21 -444 24 -428 22 -414 C24 -408 28 -410 28 -417 C28 -432 27 -446 26 -462 Z', fill: GORE }, jawBlood);
    $('path', { d: 'M11 -452 L11 -402', stroke: GORE_L, 'stroke-width': 1.8, fill: 'none', opacity: 0.85 }, jawBlood);
    $('path', { d: 'M12 -388 C9 -380 10 -374 12.5 -374 C15 -374 15.5 -380 12 -388 Z', fill: GORE_L }, jawBlood);

    // Sculpted granite lower jaw overlay
    const jawSt = $('g', { class: 's096-stone', opacity: 0 }, jawG);
    $('path', { d: jawD, fill: STONE }, jawSt);
    $('path', { d: jawD, fill: gStone, opacity: 0.72 }, jawSt);
    $('path', { d: 'M-4 -480 L6 -464 L22 -472', stroke: '#2A3035', 'stroke-width': 2.2, fill: 'none' }, jawSt);

    // ---- CLIFFHANGER C2: GLOWING CRIMSON CRACKS + SHATTERING GRANITE + BLINDING WHITE INDESTRUCTIBLE SKULL BONE!
    const crackG = $('g', { opacity: 0 }, Hc);
    // Blinding white intact skull bone exposed beneath shattering stone
    const crackBoneG = $('g', { opacity: 0 }, crackG);
    $('path', { d: 'M-2 -522 C12 -528 30 -524 40 -512 C42 -498 36 -484 26 -474 C14 -468 0 -470 -8 -480 C-10 -494 -8 -510 -2 -522 Z', fill: '#FFFFFF' }, crackBoneG);
    $('path', { d: 'M2 -518 C14 -522 26 -518 34 -508 C36 -498 32 -486 24 -480 C14 -474 2 -476 -4 -484 Z', fill: BONE }, crackBoneG);
    // Exposed intact bone eye-socket rim & white teeth gleam
    $('path', { d: 'M14 -524 C22 -528 32 -524 34 -516 C28 -514 20 -515 14 -518 Z', fill: '#180608' }, crackBoneG);
    for (const tx of [0, 7, 14, 21]) {
      $('polygon', { points: `${tx},-492 ${tx + 5},-492 ${tx + 2.5},-480`, fill: '#FFFFFF' }, crackBoneG);
    }
    // Radial crimson sub-surface bone resonance glow
    const crackGlowEl = $('circle', { cx: 18, cy: -502, r: 36, fill: gCrackGlow, opacity: 0.82 }, crackG);
    // Jagged glowing crimson fracture fault lines (outer crimson + hot white-pink core)
    const faultD = 'M-18 -548 L-4 -526 L12 -538 L30 -516 L44 -522 M-6 -494 L12 -482 L32 -492 M8 -522 L12 -466 M24 -514 L34 -478';
    $('path', { d: faultD, stroke: '#FF2438', 'stroke-width': 6.5, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.92 }, crackG);
    $('path', { d: faultD, stroke: '#FFE6E8', 'stroke-width': 2.4, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, crackG);
    // Falling broken grey granite shell chunks (separate & drop when crack > 0.4)
    const chunk1 = $('polygon', { points: '4,-514 22,-518 26,-498 8,-496', fill: STONE }, crackG);
    const chunk2 = $('polygon', { points: '22,-504 38,-508 36,-486 18,-484', fill: STONE_L }, crackG);
    const chunk3 = $('polygon', { points: '-6,-494 12,-492 10,-474 -4,-476', fill: STONE_D }, crackG);

    // Markers on head & jaw
    const eyeMk = $('circle', { cx: 24, cy: -528, r: 1, fill: 'none' }, Hc);
    const headMk = $('circle', { cx: 12, cy: -524, r: 1, fill: 'none' }, Hc);
    const mouthMk = $('circle', { cx: 14, cy: -484, r: 1, fill: 'none' }, jawG);

    // Front impossibly long arm (mounted last on B so it overlaps torso and legs cleanly)
    const armF = makeArm(B, 30, -448, false);

    const stoneEls = Array.from(g.querySelectorAll('.s096-stone'));
    const bloodEls = Array.from(g.querySelectorAll('.s096-blood'));

    rig.root = g;
    rig.g = g;
    rig.dynHead = true;
    rig.mk = { eye: eyeMk, head: headMk, mouth: mouthMk, hand: armF.handMk, claw: armF.clawMk, body: bodyMk };
    rig.N = {
      bodyY: 0, bodyRot: 12, lift: 0, head: 6, jaw: 0.08,
      aL: [14, 18], aR: [22, 26], lF: [12, 16], lB: [-12, -10],
      stone: 0, crack: 0, blood: 0.5, rage: 0, shakeX: 0, shakeY: 0,
    };
    rig.apply = (p) => {
      const lift = p.lift || 0;
      const sx = p.shakeX || 0, sy = p.shakeY || 0;
      tr(root, sx, (p.bodyY || 0) - lift + sy);
      sh.setAttribute('rx', f2(clamp(118 - lift * 0.25, 36, 134)));
      sh.setAttribute('opacity', f2(clamp(0.54 - lift * 0.002, 0.1, 0.6)));

      const br = p.bodyRot || 0;
      body.set(br);
      bodyBack.set(br);
      headG.set(p.head || 0);

      // 4x Vertical Jaw Unhinge + stretched crimson cheek tendons + blood strands
      const j = clamp(p.jaw || 0, 0, 1.45);
      const drop = j * 54;
      tr(jawG, 0, drop);
      const cavBot = -476 + drop;
      mouthCavOuter.setAttribute('d', `M-12 -494 C-14 ${f2(-484 + drop * 0.5)} -10 ${f2(cavBot)} 10 ${f2(cavBot + 2)} C28 ${f2(cavBot + 2)} 34 ${f2(-484 + drop * 0.5)} 32 -494 Z`);
      mouthCavInner.setAttribute('d', `M-5 -492 C-7 ${f2(-484 + drop * 0.5)} -3 ${f2(cavBot - 4)} 10 ${f2(cavBot - 2)} C22 ${f2(cavBot - 2)} 27 ${f2(-484 + drop * 0.5)} 25 -492 Z`);
      mouthCavOuter.setAttribute('opacity', j > 0.04 ? 1 : 0);
      mouthCavInner.setAttribute('opacity', j > 0.04 ? 1 : 0);

      const tBot = -486 + drop;
      const tOp = f2(clamp(j * 2.2, 0, 1));
      tendonL.setAttribute('d', `M-15 -498 C-11 ${f2(-492 + drop * 0.45)} -10 ${f2(-490 + drop * 0.72)} -12 ${f2(tBot + 10)} L-17 ${f2(tBot + 8)} C-16 ${f2(-490 + drop * 0.6)} -17 ${f2(-494 + drop * 0.35)} -19 -498 Z`);
      tendonR.setAttribute('d', `M28 -498 C25 ${f2(-492 + drop * 0.45)} 25 ${f2(-490 + drop * 0.72)} 27 ${f2(tBot + 10)} L33 ${f2(tBot + 8)} C31 ${f2(-490 + drop * 0.6)} 32 ${f2(-494 + drop * 0.35)} 34 -498 Z`);
      tendonLHi.setAttribute('d', `M-15 -496 Q-12 ${f2(-492 + drop * 0.5)} -14 ${f2(tBot + 8)}`);
      tendonRHi.setAttribute('d', `M31 -496 Q28 ${f2(-492 + drop * 0.5)} 30 ${f2(tBot + 8)}`);
      tendonL.setAttribute('opacity', tOp);
      tendonR.setAttribute('opacity', tOp);
      tendonLHi.setAttribute('opacity', f2(tOp * 0.85));
      tendonRHi.setAttribute('opacity', f2(tOp * 0.85));

      // Viscous crimson saliva/blood strands spanning open mouth (snap past jaw 1.25)
      const salOp = j > 0.22 && j < 1.32 ? f2(clamp((j - 0.22) * 2.5, 0, 0.88) * clamp((1.32 - j) * 4, 0, 1)) : 0;
      saliva1.setAttribute('d', `M-2 -488 Q1 ${f2(-484 + drop * 0.5)} -1 ${f2(-480 + drop)}`);
      saliva2.setAttribute('d', `M12 -488 Q16 ${f2(-484 + drop * 0.5)} 11 ${f2(-480 + drop)}`);
      saliva3.setAttribute('d', `M22 -488 Q19 ${f2(-484 + drop * 0.5)} 23 ${f2(-480 + drop)}`);
      saliva1.setAttribute('opacity', salOp);
      saliva2.setAttribute('opacity', salOp);
      saliva3.setAttribute('opacity', salOp);

      // Eyes & rage flare + stone petrification overlay & blood fade
      const st = clamp(p.stone || 0, 0, 1);
      const rg = clamp(p.rage || 0, 0, 1.5);
      const flareOp = f2(clamp(rg * 0.68, 0, 0.92));
      eyeFlareL.setAttribute('opacity', f2(flareOp * 0.72));
      eyeFlareR.setAttribute('opacity', flareOp);
      const eyeVis = rg > 0.25 ? 1 : (1 - st);
      eyeGlowL.setAttribute('fill', rg > 0.25 ? '#FF3B4D' : '#FFFFFF');
      eyeGlowR.setAttribute('fill', rg > 0.25 ? '#FF3B4D' : '#FFFFFF');
      eyeGlowL.setAttribute('opacity', f2(0.88 * eyeVis));
      eyeGlowR.setAttribute('opacity', f2(0.95 * eyeVis));

      stoneEls.forEach((el) => el.setAttribute('opacity', f2(st)));
      const bl = clamp((p.blood === undefined ? 0.5 : p.blood) * (1 - st * 0.9), 0, 1);
      chestBlood.setAttribute('opacity', f2(bl * 0.75));
      bloodEls.forEach((el) => el.setAttribute('opacity', f2(bl)));

      // Cliffhanger C2: crimson cracks -> shattering granite chunks -> blinding white skull bone
      const cr = clamp(p.crack || 0, 0, 1);
      crackG.setAttribute('opacity', f2(cr > 0.01 ? clamp(cr * 1.4, 0, 1) : 0));
      crackGlowEl.setAttribute('opacity', f2(clamp(cr * 0.95, 0, 0.92)));
      const boneVis = clamp((cr - 0.35) / 0.5, 0, 1);
      crackBoneG.setAttribute('opacity', f2(boneVis));
      const fall = clamp((cr - 0.4) / 0.6, 0, 1);
      const fallSq = fall * fall;
      chunk1.setAttribute('transform', `translate(${f2(-fall * 10)},${f2(fallSq * 36)}) rotate(${f2(-fall * 28)} 14 -506)`);
      chunk2.setAttribute('transform', `translate(${f2(fall * 14)},${f2(fallSq * 42)}) rotate(${f2(fall * 34)} 28 -496)`);
      chunk3.setAttribute('transform', `translate(${f2(-fall * 8)},${f2(fallSq * 32)}) rotate(${f2(-fall * 22)} 4 -484)`);
      const chOp = f2(cr > 0.35 ? clamp(1 - fall * 0.65, 0, 1) : 0);
      chunk1.setAttribute('opacity', chOp);
      chunk2.setAttribute('opacity', chOp);
      chunk3.setAttribute('opacity', chOp);

      // Limb joints
      const setL = (L, a) => { L.hip.set(a[0]); L.knee.set(a[1]); };
      const setA = (A, a) => { A.shd.set(a[0]); A.elb.set(a[1]); };
      setL(legF, p.lF || [12, 16]);
      setL(legB, p.lB || [-12, -10]);
      setA(armB, p.aL || [14, 18]);
      setA(armF, p.aR || [22, 26]);
    };
    return rig;
  }

  const SCP096 = {
    idle: (c) => ({
      bodyY: 4 * Math.sin(c.t * 2.4), bodyRot: 14 + 2 * Math.sin(c.t * 1.8), head: 8 + 3 * Math.sin(c.t * 2.1),
      jaw: 0.1 + 0.06 * Math.sin(c.t * 3), aL: [10, 16], aR: [18, 24], lF: [10, 14], lB: [-10, -8],
      rage: 0.15, blood: 0.5,
    }),
    'idle-card': (c) => ({
      bodyY: 2 * Math.sin(c.t * 3), bodyRot: 14, head: -6, jaw: 0.96, rage: 1.05,
      aL: [-54, -46], aR: [-72, -54], lF: [14, 18], lB: [-16, -12], blood: 0.88,
      shakeX: 2.5 * Math.sin(c.t * 42),
    }),
    cower: (c) => ({
      bodyY: 118, bodyRot: 36 + 3 * Math.sin(c.t * 12), head: 24, jaw: 0.15, rage: 0.1,
      aL: [-112, -96], aR: [-124, -104], lF: [64, 108], lB: [54, 102],
      shakeX: 3.5 * Math.sin(c.t * 36), blood: 0.35,
    }),
    'trigger-unhinge': (c) => KO(c.u, [
      [0, { bodyY: 60, bodyRot: 28, head: 18, jaw: 0.12, aL: [-110, -96], aR: [-122, -102], rage: 0.2, shakeX: 3 }],
      [0.45, { bodyY: 18, bodyRot: -6, head: -22, jaw: 1.18, aL: [-42, -30], aR: [-36, -24], rage: 1.15, shakeX: 7, blood: 0.8 }],
      [1, { bodyY: 0, bodyRot: 16, head: -14, jaw: 1.3, aL: [-68, -42], aR: [-78, -46], rage: 1.38, shakeX: 8, blood: 0.95 }],
    ], 'inOut'),
    charge: (c) => {
      const f = 2 * Math.PI * (c.p.speed || 3.4) * c.lt;
      return {
        bodyY: 18 + 12 * Math.abs(Math.sin(f)), bodyRot: 28, head: -20, jaw: 1.15, rage: 1.32,
        lF: legPh(f, 10, 44, 42), lB: legPh(f + Math.PI, 10, 44, 42),
        aL: [-48 + 18 * Math.sin(f), -18], aR: [-58 - 18 * Math.sin(f), -22],
        blood: 0.92, shakeX: 4 * Math.sin(c.lt * 58),
      };
    },
    'claw-slash': (c) => KO(c.u, [
      [0, { bodyRot: -10, head: -16, jaw: 1.1, aL: [-110, -70], aR: [-140, -60], rage: 1.2, blood: 0.9 }],
      [0.45, { bodyRot: 32, head: -10, jaw: 1.28, aL: [-40, -18], aR: [-22, -8], lF: [36, 26], lB: [-34, -22], rage: 1.4, shakeX: 9, blood: 1.0 }],
      [1, { bodyRot: 18, head: -12, jaw: 1.02, aL: [-54, -30], aR: [-52, -24], rage: 1.1, blood: 0.95 }],
    ], 'inOut'),
    'grab-crush': (c) => ({
      bodyY: 26, bodyRot: 38, head: 14, jaw: 1.25, rage: 1.35,
      aL: [-48, -22], aR: [-56, -26], lF: [34, 42], lB: [-28, -16],
      blood: 1.0, shakeX: 5.5 * Math.sin(c.lt * 52),
    }),
    roar: (c) => ({
      bodyY: 6, bodyRot: -12, head: -28, jaw: 1.36, rage: 1.45,
      aL: [-82, -52], aR: [-94, -56], lF: [18, 22], lB: [-22, -16],
      blood: 1.0, shakeX: 6.5 * Math.sin(c.lt * 60), shakeY: 3 * Math.cos(c.lt * 52),
    }),
    'petrify-resist': (c) => ({
      bodyY: 14, bodyRot: 20, head: -12, jaw: 1.2, rage: 1.3,
      aL: [-70, -40], aR: [-84, -44], lF: [24, 28], lB: [-24, -20],
      stone: lerp(c.p.stone0 || 0.25, c.p.stone1 || 0.6, clamp(c.u)),
      blood: 0.85, shakeX: 7 * Math.sin(c.lt * 64),
    }),
    petrified: (c) => ({
      bodyY: 12, bodyRot: 22, head: -14, jaw: 1.2, rage: 0,
      aL: [-72, -36], aR: [-84, -38], lF: [22, 26], lB: [-22, -18],
      stone: c.p.stone === undefined ? 1.0 : c.p.stone,
      crack: c.p.crack === undefined ? 0 : c.p.crack,
      blood: 0, shakeX: (c.p.crack || 0) > 0.2 ? 3.5 * Math.sin(c.lt * 48) : 0,
    }),
    'duck-dodge': (c) => ({
      bodyY: 110 + 4 * Math.sin(c.lt * 18), bodyRot: 48, head: -22, jaw: 1.08, rage: 1.32,
      aL: [-46, -64], aR: [-62, -74], lF: [58, 98], lB: [44, 86],
      blood: 0.92, shakeX: 3.5 * Math.sin(c.lt * 46),
    }),
    'leap-pounce': (c) => ({
      lift: 190 + 14 * Math.sin(c.lt * 8), bodyRot: 42, head: -24, jaw: 1.32, rage: 1.45,
      aL: [-92, -16], aR: [-108, -14], lF: [-28, 52], lB: [34, 48],
      blood: 0.98, shakeX: 4.5 * Math.sin(c.lt * 56),
    }),
    'stone-march': (c) => {
      const f = 2 * Math.PI * (c.p.speed || 1.15) * c.lt;
      const step = Math.sin(f);
      return {
        bodyY: 8 + 10 * Math.abs(step), bodyRot: 18 + 2.5 * step, head: -10, jaw: 1.28,
        rage: 1.45, stone: 1.0, crack: c.p.crack === undefined ? 0.2 : c.p.crack,
        lF: legPh(f, 8, 30, 26), lB: legPh(f + Math.PI, 8, 30, 26),
        aL: [-68 + 12 * step, -32], aR: [-80 - 12 * step, -36],
        blood: 0, shakeX: 2.8 * Math.sin(c.lt * 46),
      };
    },
    hurt: (c) => {
      const f = Math.sin(c.lt * 34) * Math.exp(-c.lt * 1.6);
      return {
        bodyY: 18, bodyRot: -18 + 8 * f, head: -16, jaw: 1.12, rage: 1.2,
        aL: [24, 48], aR: [34, 52], lF: [14, 22], lB: [-28, -32],
        blood: 1.0, shakeX: 8 * f,
      };
    },
    talk: (c) => {
      const a = c.amp || 0;
      return {
        bodyY: 4 * Math.sin(c.t * 3), bodyRot: 12 - 6 * a, head: -6 - 10 * a,
        jaw: 0.25 + 0.98 * a, rage: 0.6 + 0.8 * a,
        aL: [-34 - 18 * a, -28], aR: [-42 - 22 * a, -32], lF: [12, 16], lB: [-12, -10],
        blood: 0.78, shakeX: 4 * a * Math.sin(c.t * 50),
      };
    },
  };
  SCP096.fade = SCP096.idle;

  // ==================== MEDUSA (Classical Wingless Gorgon · Greek Mythology Original) ====================
  // Hauntingly beautiful classical Greek Gorgon: pale alabaster/moonlight-ivory complexion,
  // sculpted cheekbones & winged dark-lashed almond emerald-gold eyes, dark plum-crimson lips
  // (sleekly parted, fangs only on hiss), delicate hammered-gold diadem, natural cascading &
  // draping 16-viper dark-emerald serpent hair framing cheeks & shoulders, hourglass feminine
  // obsidian-emerald chiton with gold meander trim & sash, graceful ivory arms with ornate
  // gold-bronze wrist bracers & dark claws, and a muscular coiled emerald-obsidian serpent tail
  // with golden belly scutes. Faces +x.
  function buildMedusa() {
    const uid = ++_rigUid;
    const rig = newRig();
    const g = $('g');
    const defs = $('defs', {}, g);
    const mkRad = (id, stops, cx = 0.5, cy = 0.5, r = 0.5) => {
      const gr = $('radialGradient', { id: `${id}_${uid}`, cx, cy, r }, defs);
      stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a === undefined ? 1 : a }, gr));
      return `url(#${id}_${uid})`;
    };
    const mkLin = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => {
      const gr = $('linearGradient', { id: `${id}_${uid}`, x1, y1, x2, y2 }, defs);
      stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a === undefined ? 1 : a }, gr));
      return `url(#${id}_${uid})`;
    };

    // Local unique gradients (never passed to G.reg)
    const gFace = mkRad('medFac', [[0, '#F5F1EB', 0.86], [0.52, '#E2DCD4', 0.42], [0.85, '#B2A89F', 0.55], [1, '#756C66', 0.8]], 0.58, 0.34, 0.7);
    const gSkin = mkLin('medSkn', [[0, '#EEEAE4', 0.72], [0.55, '#D8D1C8', 0.32], [1, '#9E948C', 0.68]], 0, 0, 1, 0.35);
    const gChiton = mkLin('medCht', [[0, '#1C4034', 0.72], [0.52, '#0D211B', 0.72], [1, '#040C09', 0.92]], 0, 0, 0.3, 1);
    const gGold = mkLin('medGld', [[0, '#FFF4C4', 0.92], [0.42, '#DFAF46', 0.78], [0.85, '#8C5C14', 0.9], [1, '#422806', 0.95]], 0, 0, 1, 1);
    const gBracer = mkLin('medBrc', [[0, '#FFE4A3', 0.9], [0.48, '#C88B38', 0.7], [1, '#52310B', 0.92]], 0, 0, 1, 0);
    const gTail = mkLin('medTl', [[0, '#247551', 0.72], [0.48, '#0E3324', 0.75], [1, '#05120D', 0.92]], 0, 0, 1, 0.85);
    const gSnake = mkLin('medSnk', [[0, '#2F8A5C', 0.68], [0.55, '#123B29', 0.65], [1, '#071811', 0.85]], 0, 0, 1, 1);
    const gEyeEm = mkRad('medEye', [[0, '#FFFFFF', 1], [0.22, '#B6FFD0', 0.92], [0.55, '#42F584', 0.58], [0.86, '#0B5E2E', 0.2], [1, '#000000', 0]]);
    const gIchor = mkLin('medIch', [[0, '#781D4E', 0.95], [0.5, '#2B0A1D', 0.95], [1, '#12040C', 0.9]], 0, 0, 0, 1);

    // Strict 6-digit hex palette for G.reg / setSil safety
    const SKIN_HL = '#F3EFE9', SKIN_L = '#E2DCD4', SKIN = '#D5CDC4', SKIN_M = '#B8AEA5', SKIN_D = '#9C928A', SKIN_DD = '#6D645E';
    const LIP_U = '#380E1E', LIP_L = '#58172E', LIP_HI = '#842A4A';
    const GOLD_L = '#FFF1B8', GOLD = '#DEB044', GOLD_D = '#916216', GOLD_DD = '#4E3007';
    const BRONZE_L = '#FFE09B', BRONZE = '#C48436', BRONZE_D = '#683D12';
    const ROBE_DD = '#06100C', ROBE_D = '#0B1D17', ROBE = '#122E24', ROBE_L = '#235241';
    const TAIL_DD = '#05140E', TAIL_D = '#0B281C', TAIL = '#164A35', TAIL_L = '#2A855C', TAIL_HI = '#5ED698';
    const VIPER_DD = '#071B13', VIPER_B = '#0E3424', VIPER = '#1E6B47', VIPER_L = '#3DAE76', VIPER_HI = '#84F2B6';
    const BELLY = '#D4BC72', BELLY_L = '#EFE0A8', EYE_EM = '#44F585', EYE_GOLD = '#E8FA78';
    const CLAW = '#1A1116', ICHOR = '#240B1A', ICHOR_L = '#6E1B47';

    const pathR = (p, d, fill, extra) => G.reg($('path', Object.assign({ d, fill }, extra || {}), p), fill);

    // Ground shadow
    const sh = $('ellipse', { cx: 0, cy: 6, rx: 132, ry: 24, fill: 'rgba(0,0,0,0.52)' }, g);
    const root = $('g', {}, g);

    // Main body pivot at hips/waist (y = -245; ground = 0, face center ~ -464)
    const body = joint(root, 0, -245);
    const B = body.c;

    // ==================== 1. MUSCULAR COILED SERPENTINE LOWER TAIL (NO WINGS!) ====================
    const tailG = $('g', {}, B);
    // Back loop / tail tip curling dynamically behind & around coils
    const tailBackUnder = pathR(tailG, 'M0 -245', TAIL_DD);
    const tailBackBody = pathR(tailG, 'M0 -245', TAIL_D);
    const tailBackBelly = $('path', { d: 'M0 -245', stroke: BELLY, 'stroke-width': 10, 'stroke-dasharray': '7 9', 'stroke-linecap': 'round', fill: 'none', opacity: 0.65 }, tailG);
    const tailBackScale = $('path', { d: 'M0 -245', stroke: TAIL_L, 'stroke-width': 5.5, 'stroke-dasharray': '9 11', 'stroke-linecap': 'round', fill: 'none', opacity: 0.48 }, tailG);

    // Primary foreground S-coiled lower body
    const tailUnderPath = pathR(tailG, 'M0 -245', TAIL_DD);
    const tailBodyPath = pathR(tailG, 'M0 -245', TAIL);
    const tailGradPath = $('path', { d: 'M0 -245', fill: gTail, opacity: 0.85 }, tailG);
    const tailBellyPath = $('path', { d: 'M0 -245', stroke: BELLY, 'stroke-width': 15, 'stroke-dasharray': '8 9', 'stroke-linecap': 'round', fill: 'none', opacity: 0.88 }, tailG);
    const tailBellyHi = $('path', { d: 'M0 -245', stroke: BELLY_L, 'stroke-width': 5.5, 'stroke-dasharray': '7 10', 'stroke-linecap': 'round', fill: 'none', opacity: 0.68 }, tailG);
    const tailScalePath = $('path', { d: 'M0 -245', stroke: TAIL_L, 'stroke-width': 9, 'stroke-dasharray': '10 11', 'stroke-linecap': 'round', fill: 'none', opacity: 0.66 }, tailG);
    const tailHiPath = $('path', { d: 'M0 -245', stroke: TAIL_HI, 'stroke-width': 2.6, 'stroke-dasharray': '14 20', 'stroke-linecap': 'round', fill: 'none', opacity: 0.48 }, tailG);

    // Smooth Catmull-Rom / polyline tapered ribbon builder
    const buildTaperRibbon = (pts) => {
      const L = [], R = [];
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
        const dx = next[0] - prev[0], dy = next[1] - prev[1];
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len, ny = dx / len;
        L.push([p[0] + nx * p[2], p[1] + ny * p[2]]);
        R.push([p[0] - nx * p[2], p[1] - ny * p[2]]);
      }
      let d = `M${f2(L[0][0])} ${f2(L[0][1])}`;
      for (let i = 1; i < L.length; i++) {
        const p0 = L[i - 1], p1 = L[i];
        d += ` Q${f2(p0[0])} ${f2(p0[1])} ${f2((p0[0] + p1[0]) * 0.5)} ${f2((p0[1] + p1[1]) * 0.5)}`;
      }
      d += ` L${f2(L[L.length - 1][0])} ${f2(L[L.length - 1][1])}`;
      d += ` L${f2(R[R.length - 1][0])} ${f2(R[R.length - 1][1])}`;
      for (let i = R.length - 1; i > 0; i--) {
        const p0 = R[i], p1 = R[i - 1];
        d += ` Q${f2(p0[0])} ${f2(p0[1])} ${f2((p0[0] + p1[0]) * 0.5)} ${f2((p0[1] + p1[1]) * 0.5)}`;
      }
      return d + ` L${f2(R[0][0])} ${f2(R[0][1])} Z`;
    };

    const smoothCurveD = (pts, offFn) => {
      const shifted = pts.map((p) => (offFn ? offFn(p) : [p[0], p[1]]));
      let d = `M${f2(shifted[0][0])} ${f2(shifted[0][1])}`;
      for (let i = 1; i < shifted.length - 1; i++) {
        const mx = (shifted[i][0] + shifted[i + 1][0]) * 0.5;
        const my = (shifted[i][1] + shifted[i + 1][1]) * 0.5;
        d += ` Q${f2(shifted[i][0])} ${f2(shifted[i][1])} ${f2(mx)} ${f2(my)}`;
      }
      const last = shifted[shifted.length - 1];
      return d + ` L${f2(last[0])} ${f2(last[1])}`;
    };

    // ==================== 2. SLEEK GREEK CHITON HIP-SKIRT & SLIT OVER COILS ====================
    const skirtG = $('g', {}, B);
    const skirtBaseD = 'M-29 -248 C-40 -220 -55 -172 -64 -118 L-42 -136 L-24 -96 L-4 -128 L18 -88 L41 -122 L60 -102 C50 -158 39 -214 31 -248 Z';
    pathR(skirtG, skirtBaseD, ROBE);
    $('path', { d: skirtBaseD, fill: gChiton, opacity: 0.82 }, skirtG);
    pathR(skirtG, 'M-25 -246 C-34 -208 -44 -166 -48 -128 L-34 -135 C-28 -172 -18 -208 -12 -246 Z', ROBE_D);
    pathR(skirtG, 'M-10 -246 C-14 -202 -18 -154 -22 -102 L-8 -121 C-2 -166 2 -206 4 -246 Z', ROBE_L, { opacity: 0.7 });
    pathR(skirtG, 'M10 -246 C16 -202 22 -150 22 -94 L35 -115 C31 -162 24 -206 20 -246 Z', ROBE_L, { opacity: 0.72 });
    pathR(skirtG, 'M22 -246 C32 -204 41 -158 47 -110 L58 -103 C49 -156 38 -206 30 -246 Z', ROBE_D);
    $('path', { d: 'M-62 -124 L-42 -140 L-24 -102 L-4 -132 L18 -94 L41 -126 L58 -108', stroke: GOLD, 'stroke-width': 3.2, fill: 'none', 'stroke-linejoin': 'miter', opacity: 0.9 }, skirtG);
    $('path', { d: 'M-59 -130 L-42 -146 L-24 -108 L-4 -138 L18 -100 L41 -132 L56 -114', stroke: GOLD_D, 'stroke-width': 1.6, fill: 'none', opacity: 0.75 }, skirtG);

    // ==================== 3. GRACEFUL PALE IVORY ARMS, BRONZE-GOLD BRACERS & CLAWS ====================
    const makeArm = (parent, sx, sy, isBack) => {
      const shd = joint(parent, sx, sy);
      const uCol = isBack ? SKIN_M : SKIN;
      const fCol = isBack ? SKIN_M : SKIN;
      // Seamless rounded shoulder deltoid cap overlapping chest contour smoothly
      const upD = `M${sx - 9} ${sy} C${sx - 8} ${sy - 9} ${sx + 8} ${sy - 9} ${sx + 9} ${sy} C${sx + 11} ${sy + 28} ${sx + 9.5} ${sy + 66} ${sx + 7.5} ${sy + 96} C${sx + 3} ${sy + 102} ${sx - 3} ${sy + 102} ${sx - 7.5} ${sy + 96} C${sx - 9.5} ${sy + 66} ${sx - 11} ${sy + 28} ${sx - 9} ${sy} Z`;
      pathR(shd.c, upD, uCol);
      if (!isBack) {
        pathR(shd.c, `M${sx + 2} ${sy + 4} C${sx + 6} ${sy + 32} ${sx + 6} ${sy + 64} ${sx + 3.6} ${sy + 90} L${sx + 7} ${sy + 90} C${sx + 9} ${sy + 64} ${sx + 9.2} ${sy + 30} ${sx + 7} ${sy + 4} Z`, SKIN_HL, { opacity: 0.45 });
      }
      // Coiled golden serpent bicep armlet
      pathR(shd.c, `M${sx - 10.6} ${sy + 34} Q${sx} ${sy + 41} ${sx + 10.6} ${sy + 32} L${sx + 10.6} ${sy + 38} Q${sx} ${sy + 47} ${sx - 10.6} ${sy + 40} Z`, isBack ? GOLD_D : GOLD);
      pathR(shd.c, `M${sx - 9.8} ${sy + 44} Q${sx} ${sy + 51} ${sx + 9.8} ${sy + 42} L${sx + 9.8} ${sy + 47} Q${sx} ${sy + 56} ${sx - 9.8} ${sy + 49} Z`, isBack ? GOLD_DD : GOLD_L);

      // Seamless forearm (same base SKIN color so elbow joint blends invisibly!)
      const elb = joint(shd.c, sx, sy + 96);
      const ey = sy + 96;
      const foreD = `M${sx - 7.6} ${ey} C${sx - 5.5} ${ey - 7.5} ${sx + 5.5} ${ey - 7.5} ${sx + 7.6} ${ey} C${sx + 9.2} ${ey + 26} ${sx + 8} ${ey + 62} ${sx + 6.2} ${ey + 95} L${sx - 6.2} ${ey + 95} C${sx - 7.8} ${ey + 62} ${sx - 9.2} ${ey + 26} ${sx - 7.6} ${ey} Z`;
      pathR(elb.c, foreD, fCol);
      if (!isBack) {
        pathR(elb.c, `M${sx + 2} ${ey + 4} C${sx + 5} ${ey + 30} ${sx + 4.8} ${ey + 54} ${sx + 2.8} ${ey + 78} L${sx + 5.8} ${ey + 78} C${sx + 7.4} ${ey + 54} ${sx + 8.2} ${ey + 28} ${sx + 5.8} ${ey + 4} Z`, SKIN_HL, { opacity: 0.42 });
      }

      // Ornate gold-bronze Greek wrist bracer
      const bracerD = `M${sx - 8.6} ${ey + 48} C${sx - 8.4} ${ey + 64} ${sx - 7.2} ${ey + 81} ${sx - 6.8} ${ey + 94} L${sx + 6.8} ${ey + 94} C${sx + 7.4} ${ey + 81} ${sx + 8.6} ${ey + 64} ${sx + 8.8} ${ey + 48} Z`;
      pathR(elb.c, bracerD, isBack ? BRONZE_D : BRONZE);
      $('path', { d: bracerD, fill: gBracer, opacity: isBack ? 0.45 : 0.85 }, elb.c);
      pathR(elb.c, `M${sx - 9.2} ${ey + 46} Q${sx} ${ey + 51} ${sx + 9.2} ${ey + 46} L${sx + 8.9} ${ey + 53} Q${sx} ${ey + 58} ${sx - 8.9} ${ey + 53} Z`, isBack ? GOLD_D : GOLD_L);
      pathR(elb.c, `M${sx - 7.2} ${ey + 88} Q${sx} ${ey + 92} ${sx + 7.2} ${ey + 88} L${sx + 6.8} ${ey + 94} Q${sx} ${ey + 98} ${sx - 6.8} ${ey + 94} Z`, isBack ? GOLD_D : GOLD_L);
      if (!isBack) {
        $('path', { d: `M${sx - 3.8} ${ey + 69} L${sx} ${ey + 61} L${sx + 3.8} ${ey + 69} L${sx} ${ey + 77} Z`, fill: GOLD_L, opacity: 0.9 }, elb.c);
      }

      // Slender graceful pale-ivory hand + dark venomous claws
      const hy = ey + 95;
      const hand = joint(elb.c, sx, hy);
      const palmD = `M${sx - 6.6} ${hy} C${sx - 9.2} ${hy + 10} ${sx - 8.2} ${hy + 21} ${sx - 5.0} ${hy + 26} L${sx + 6.6} ${hy + 26} C${sx + 10.2} ${hy + 19} ${sx + 10.8} ${hy + 9} ${sx + 6.6} ${hy} Z`;
      pathR(hand.c, palmD, isBack ? SKIN_D : SKIN);
      const fingers = [
        [sx + 7.5, hy + 12, sx + 14, hy + 19, sx + 16, hy + 28, 3.0],
        [sx - 5.6, hy + 23, sx - 8.5, hy + 36, sx - 5.5, hy + 49, 2.9],
        [sx - 1.4, hy + 24, sx - 2, hy + 41, sx + 1, hy + 55, 3.0],
        [sx + 2.8, hy + 24, sx + 4.2, hy + 40, sx + 7.5, hy + 53, 2.9],
        [sx + 6.5, hy + 22, sx + 9.5, hy + 36, sx + 12, hy + 46, 2.7],
      ];
      fingers.forEach(([x0, y0, cx, cy, tx, ty, w]) => {
        const mx = lerp(x0, tx, 0.62), my = lerp(y0, ty, 0.62);
        pathR(hand.c, `M${f2(x0 - w * 0.5)} ${f2(y0)} Q${f2(cx - w * 0.35)} ${f2((y0 + my) * 0.5)} ${f2(mx - w * 0.25)} ${f2(my)} L${f2(mx + w * 0.25)} ${f2(my)} Q${f2(cx + w * 0.4)} ${f2((y0 + my) * 0.5)} ${f2(x0 + w * 0.5)} ${f2(y0)} Z`, isBack ? SKIN_D : SKIN_L);
        pathR(hand.c, `M${f2(mx - w * 0.28)} ${f2(my - 1)} Q${f2(lerp(mx, tx, 0.6))} ${f2(lerp(my, ty, 0.5))} ${f2(tx)} ${f2(ty)} Q${f2(lerp(mx, tx, 0.4) + w * 0.35)} ${f2(lerp(my, ty, 0.5))} ${f2(mx + w * 0.28)} ${f2(my - 1)} Z`, CLAW);
      });
      const handMk = $('circle', { cx: sx + 4, cy: hy + 30, r: 1, fill: 'none' }, hand.c);
      return { shd, elb, hand, handMk };
    };

    const armB = makeArm(B, -35, -384, true);

    // ==================== 4. FEMININE HOURGLASS TORSO, COLLARBONES & OBSIDIAN-GOLD CHITON ====================
    // Softly contoured classical pale-ivory shoulders, chest, & slender collarbones
    pathR(B, 'M-40 -386 C-28 -401 -12 -405 0 -405 C14 -405 30 -400 40 -386 C42 -364 36 -340 28 -314 L-28 -314 C-36 -340 -42 -364 -40 -386 Z', SKIN);
    $('path', { d: 'M-40 -386 C-28 -401 -12 -405 0 -405 C14 -405 30 -400 40 -386 C42 -364 36 -340 28 -314 L-28 -314 C-36 -340 -42 -364 -40 -386 Z', fill: gSkin, opacity: 0.42 }, B);
    $('path', { d: 'M-29 -384 Q-12 -377 1 -383 Q15 -377 30 -384', stroke: SKIN_HL, 'stroke-width': 2.8, fill: 'none', 'stroke-linecap': 'round', opacity: 0.72 }, B);
    $('path', { d: 'M-24 -378 Q0 -370 24 -378', stroke: SKIN_D, 'stroke-width': 1.8, fill: 'none', opacity: 0.48 }, B);

    // Sculpted hourglass obsidian-emerald Greek chiton bodice
    const bodiceD = 'M-36 -384 C-39 -356 -32 -328 -25 -302 C-20 -282 -21 -264 -27 -248 L27 -248 C21 -264 20 -282 25 -302 C32 -328 39 -356 35 -384 C18 -363 -14 -361 -36 -384 Z';
    pathR(B, bodiceD, ROBE);
    $('path', { d: bodiceD, fill: gChiton, opacity: 0.85 }, B);
    pathR(B, 'M-35 -380 C-16 -362 10 -344 31 -331 L28 -317 C6 -331 -18 -348 -35 -366 Z', ROBE_L, { opacity: 0.72 });
    pathR(B, 'M-29 -346 C-10 -330 10 -318 25 -304 L23 -292 C8 -305 -12 -316 -27 -332 Z', ROBE_D, { opacity: 0.82 });
    pathR(B, 'M-24 -308 C-8 -296 8 -288 22 -275 L21 -265 C6 -277 -8 -283 -22 -294 Z', ROBE_L, { opacity: 0.55 });
    pathR(B, 'M-36 -384 C-18 -356 4 -308 26 -258 L28 -248 C4 -298 -20 -346 -38 -372 Z', GOLD_D, { opacity: 0.92 });
    $('path', { d: 'M-36 -381 C-16 -351 5 -304 26 -254', stroke: GOLD_L, 'stroke-width': 2.2, fill: 'none', opacity: 0.84 }, B);

    $('path', { d: 'M-36 -384 C-14 -361 18 -363 35 -384', stroke: GOLD, 'stroke-width': 4.0, fill: 'none', 'stroke-linecap': 'round' }, B);
    ell(B, -31, -384, 7, 5.5, GOLD); ell(B, -31, -384, 3.6, 2.8, GOLD_L);
    ell(B, 31, -384, 7, 5.5, GOLD); ell(B, 31, -384, 3.6, 2.8, GOLD_L);

    // Slender hourglass golden Greek meander waist corset/belt + central draped tabard
    const beltD = 'M-27 -262 C-9 -256 9 -256 27 -262 L30 -236 C10 -229 -10 -229 -30 -236 Z';
    pathR(B, beltD, GOLD);
    $('path', { d: beltD, fill: gGold, opacity: 0.78 }, B);
    pathR(B, 'M-25 -258 C-8 -253 8 -253 25 -258 L27 -240 C9 -234 -9 -234 -27 -240 Z', GOLD_D);
    pathR(B, 'M-23 -255 C-8 -250 8 -250 23 -255 L24 -243 C8 -238 -8 -238 -24 -243 Z', GOLD);
    $('path', { d: 'M-21 -249 H-14 V-244 H-9 V-253 H-3 V-244 H3 V-253 H9 V-244 H14 V-249 H21', stroke: GOLD_DD, 'stroke-width': 1.9, fill: 'none' }, B);
    pathR(B, 'M-12 -236 L12 -236 L17 -134 L0 -114 L-15 -136 Z', ROBE_D);
    pathR(B, 'M-9 -236 L9 -236 L13 -138 L0 -122 L-11 -140 Z', GOLD_D);
    $('path', { d: 'M-7 -234 L-9 -142 L0 -125 L10 -140 L8 -234', stroke: GOLD_L, 'stroke-width': 2.0, fill: 'none', opacity: 0.88 }, B);
    pathR(B, 'M0 -258 L8 -248 L0 -238 L-8 -248 Z', GOLD_L);
    pathR(B, 'M0 -254 L4.8 -248 L0 -242 L-4.8 -248 Z', EYE_EM);

    // Battle ichor splatters on collarbone & bodice (driven by P.ichor)
    const chestIchorG = $('g', { opacity: 0 }, B);
    $('path', { d: 'M12 -380 C17 -362 14 -340 19 -322 C23 -340 25 -360 19 -378 Z', fill: gIchor }, chestIchorG);
    $('path', { d: 'M-10 -364 C-5 -350 -8 -330 -3 -314 C2 -332 0 -350 -5 -364 Z', fill: gIchor, opacity: 0.85 }, chestIchorG);
    $('circle', { cx: 19, cy: -316, r: 2.8, fill: ICHOR_L }, chestIchorG);

    const bodyMk = $('circle', { cx: 0, cy: -322, r: 1, fill: 'none' }, B);

    // ==================== 5. NATURAL PROPORTIONED NECK, CLASSICAL GREEK FACE & CASCADING SERPENT HAIR ====================
    // Graceful, natural neck length (head chin sits cleanly at -424, ~22px neck span above collarbones!)
    const neck = joint(B, 3, -400);
    pathR(neck.c, 'M-11 -398 C-9 -410 -7 -418 -6 -430 L16 -430 C14 -418 14 -410 17 -398 Z', SKIN_M);
    pathR(neck.c, 'M-4 -398 C-2 -410 0 -418 1 -428 L13 -428 C12 -418 12 -410 14 -398 Z', SKIN);
    $('path', { d: 'M-4 -398 C-2 -410 0 -418 1 -428 L13 -428 C12 -418 12 -410 14 -398 Z', fill: gSkin, opacity: 0.45 }, neck.c);
    pathR(neck.c, 'M-7 -430 C0 -418 10 -418 16 -430 Z', SKIN_D, { opacity: 0.58 });
    pathR(neck.c, 'M-12 -404 Q3 -396 18 -404 L17 -398 Q3 -390 -11 -398 Z', GOLD);
    pathR(neck.c, 'M3 -399 L7 -392 L3 -385 L-1 -392 Z', EYE_EM);

    const headG = joint(neck.c, 5, -424);
    const H = headG.c;

    // Helper: create a living cubic-Bezier tapered serpent that drapes naturally downward OR rears outward on lunge
    const snakes = [];
    const buildViper = (parent, cfg, idx) => {
      const [sx, sy, len, w0, isBack, phase, c1dx, c1dy, c2dx, c2dy, tipdx, tipdy, lungeAng] = cfg;
      const sg = $('g', {}, parent);
      const bodyCol = isBack ? VIPER_B : VIPER;
      const rimCol = isBack ? VIPER_DD : VIPER_B;
      const bodyFill = pathR(sg, 'M0 0', bodyCol);
      const scaleStroke = $('path', { d: 'M0 0', stroke: isBack ? VIPER : VIPER_L, 'stroke-width': isBack ? 3.2 : 4.2, 'stroke-dasharray': isBack ? '6 8' : '7 7', 'stroke-linecap': 'round', fill: 'none', opacity: isBack ? 0.52 : 0.8 }, sg);
      const bellyStroke = !isBack ? $('path', { d: 'M0 0', stroke: BELLY, 'stroke-width': 2.5, 'stroke-dasharray': '5 7', 'stroke-linecap': 'round', fill: 'none', opacity: 0.56 }, sg) : null;
      const hiStroke = !isBack ? $('path', { d: 'M0 0', stroke: VIPER_HI, 'stroke-width': 1.4, 'stroke-dasharray': '10 14', 'stroke-linecap': 'round', fill: 'none', opacity: 0.45 }, sg) : null;

      const h = $('g', {}, sg);
      const jaw = $('g', {}, h);
      pathR(jaw, 'M-3 1.5 Q7 6 16 3.5 Q7 8.5 -4 6.5 Z', rimCol);
      $('polygon', { points: '10.5,2.5 13,2.5 12,-0.8', fill: '#F8F6EE' }, jaw);
      const tongue = $('path', { d: 'M16 1 Q24 0 30 -3.5 M25 0 L31 3.5', stroke: '#FF2A42', 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round' }, h);
      pathR(h, 'M-6 -5.5 C2 -9 12 -6.5 19 -0.8 C14 3.5 5 4.5 -6 4.5 C-8 1 -8 -3 -6 -5.5 Z', bodyCol);
      if (!isBack) {
        pathR(h, 'M-3 -4.5 C4 -7.2 11 -5.2 16.5 -0.8 C10 -1.5 3 -1.5 -3 -2.5 Z', VIPER_L);
      }
      const fangs = $('g', { opacity: 0.25 }, h);
      $('polygon', { points: '12.5,0.8 14.8,0.8 13.6,6.2', fill: '#FFFFFF' }, fangs);
      $('polygon', { points: '9,0.8 11,0.8 10,5.2', fill: '#FFFFFF' }, fangs);
      $('ellipse', { cx: 9, cy: -2.2, rx: 2.8, ry: 1.9, fill: isBack ? '#8CFF7A' : '#DCFF6E' }, h);
      $('ellipse', { cx: 9.3, cy: -2.2, rx: 0.85, ry: 1.8, fill: '#041009' }, h);

      snakes.push({
        sg, bodyFill, scaleStroke, bellyStroke, hiStroke, h, jaw, fangs, tongue,
        sx, sy, len, w0, isBack, phase, c1dx, c1dy, c2dx, c2dy, tipdx, tipdy, lungeAng, idx,
      });
    };

    // LAYER A: 14 Dark Shadow-Emerald Back Serpents — lush thick cascading serpent mane behind neck, temples & shoulders
    const backViperG = $('g', {}, H);
    const backCfgs = [
      [-22, -474, 152, 8.2, true, 0.1, -38, 18, -54, 78, -36, 146, -168],
      [-18, -478, 134, 8.0, true, 0.4, -32, 16, -42, 68, -28, 126, -162],
      [-15, -488, 156, 8.4, true, 0.8, -36, 8, -56, 66, -44, 142, -154],
      [-12, -494, 144, 8.2, true, 1.1, -30, 2, -44, 56, -34, 130, -148],
      [-7, -502, 154, 8.4, true, 1.5, -28, -8, -52, 42, -46, 124, -136],
      [-2, -506, 150, 8.4, true, 1.9, -22, -14, -44, 34, -40, 114, -126],
      [2, -514, 152, 8.4, true, 2.3, -18, -24, -42, 16, -48, 98, -112],
      [5, -512, 146, 8.4, true, 2.7, -14, -22, -36, 12, -44, 92, -100],
      [10, -516, 148, 8.4, true, 3.1, 14, -26, 36, 6, 46, 82, -74],
      [12, -512, 142, 8.2, true, 3.5, 18, -24, 38, 10, 48, 76, -60],
      [18, -506, 146, 8.2, true, 3.9, 26, -16, 46, 22, 46, 94, -46],
      [21, -500, 138, 8.0, true, 4.3, 28, -8, 42, 34, 38, 102, -36],
      [24, -484, 134, 7.8, true, 5.1, 32, 10, 42, 60, 32, 126, -16],
      [-10, -460, 128, 7.6, true, 5.8, -24, 26, -30, 78, -16, 132, 152],
    ];
    backCfgs.forEach((cfg, i) => buildViper(backViperG, cfg, i));

    // Rich dark-emerald serpent crown base wrapping temples & forehead (zero exposed scalp!)
    pathR(H, 'M-24 -482 C-24 -512 -9 -524 7 -524 C24 -524 34 -508 33 -480 C22 -488 -10 -488 -24 -482 Z', VIPER_B);
    pathR(H, 'M-19 -488 C-16 -512 -3 -520 8 -520 C20 -520 29 -508 29 -486 C16 -493 -7 -493 -19 -488 Z', VIPER);

    // LAYER B: Hauntingly Beautiful Sculpted Classical Greek Face (pale moonlight ivory / alabaster)
    const faceG = $('g', {}, H);
    ell(faceG, -19, -460, 4.2, 8.0, SKIN_M);

    const faceD = 'M-21 -482 C-20 -494 -6 -498 8 -498 C23 -498 31 -492 31 -478 C31 -460 27 -446 20 -435 C15 -426 10 -422 5 -422 C-1 -422 -10 -430 -15 -444 C-20 -458 -21 -468 -21 -482 Z';
    pathR(faceG, faceD, SKIN);
    $('path', { d: faceD, fill: gFace, opacity: 0.78 }, faceG);

    pathR(faceG, 'M-20 -474 C-15 -460 -12 -446 -7 -434 C-14 -441 -19 -456 -20 -474 Z', SKIN_D, { opacity: 0.36 });
    pathR(faceG, 'M-16 -446 C-9 -436 -2 -427 5 -424 C-4 -424 -12 -432 -16 -446 Z', SKIN_M, { opacity: 0.38 });
    ell(faceG, 23, -455, 5.2, 2.2, SKIN_HL, { opacity: 0.34 });
    ell(faceG, -8, -455, 4.2, 2.0, SKIN_HL, { opacity: 0.24 });
    ell(faceG, 6, -427, 4.2, 2.4, SKIN_HL, { opacity: 0.58 });

    pathR(faceG, 'M7 -470 L11.5 -448 L7 -446 L5.2 -468 Z', SKIN_HL, { opacity: 0.85 });
    pathR(faceG, 'M4.5 -468 L7 -446 L2.5 -448 L2 -465 Z', SKIN_M, { opacity: 0.42 });
    $('path', { d: 'M4.5 -446.5 Q7.5 -445 10.5 -446.5', stroke: SKIN_DD, 'stroke-width': 1.2, fill: 'none', 'stroke-linecap': 'round', opacity: 0.65 }, faceG);

    pathR(faceG, 'M11 -467 C17 -472 26 -471 30 -464 C26 -459 16 -459 11 -463 Z', SKIN_M, { opacity: 0.32 });
    pathR(faceG, 'M-13 -466 C-8 -471 0 -471 3 -464 C0 -459 -8 -459 -13 -463 Z', SKIN_M, { opacity: 0.32 });

    // Fierce, hauntingly beautiful winged almond eyes + piercing emerald-gold slit pupils
    const eyeGlowBgR = $('circle', { cx: 20, cy: -464, r: 14, fill: gEyeEm, opacity: 0.08 }, faceG);
    const eyeGlowBgL = $('circle', { cx: -4, cy: -464, r: 11, fill: gEyeEm, opacity: 0.06 }, faceG);

    $('path', { d: 'M11.5 -464 Q19.5 -470.5 28.5 -464.5 Q19.5 -458.8 11.5 -464 Z', fill: '#0A1C13' }, faceG);
    $('path', { d: 'M-12 -464 Q-4.5 -470 2.2 -464 Q-4.5 -458.8 -12 -464 Z', fill: '#0A1C13' }, faceG);

    const eyeIrisR = $('ellipse', { cx: 20.2, cy: -464, rx: 4.8, ry: 3.9, fill: EYE_EM }, faceG);
    const eyeIrisL = $('ellipse', { cx: -4.4, cy: -464, rx: 4.1, ry: 3.6, fill: EYE_EM }, faceG);
    const eyeGoldR = $('ellipse', { cx: 20.2, cy: -464, rx: 2.9, ry: 2.6, fill: EYE_GOLD, opacity: 0.72 }, faceG);
    const eyeGoldL = $('ellipse', { cx: -4.4, cy: -464, rx: 2.5, ry: 2.4, fill: EYE_GOLD, opacity: 0.72 }, faceG);
    $('ellipse', { cx: 20.5, cy: -464, rx: 1.05, ry: 3.6, fill: '#030B06' }, faceG);
    $('ellipse', { cx: -4.2, cy: -464, rx: 0.95, ry: 3.3, fill: '#030B06' }, faceG);
    $('circle', { cx: 18.6, cy: -465.4, r: 1.25, fill: '#FFFFFF' }, faceG);
    $('circle', { cx: -5.8, cy: -465.4, r: 1.1, fill: '#FFFFFF' }, faceG);

    $('path', { d: 'M10.5 -464 Q19.5 -471.8 29 -465 L33 -468.5 L28.2 -463.6', stroke: '#0B0B10', 'stroke-width': 2.2, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, faceG);
    $('path', { d: 'M12.5 -462.5 Q19.5 -458.8 27.5 -463.2', stroke: '#1A161C', 'stroke-width': 1.1, fill: 'none', opacity: 0.75 }, faceG);
    $('path', { d: 'M-14.8 -467.2 L-11.5 -464.6 Q-4.5 -471 2.8 -464', stroke: '#0B0B10', 'stroke-width': 2.0, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, faceG);
    $('path', { d: 'M-11 -462.5 Q-4.5 -458.8 1.6 -463.2', stroke: '#1A161C', 'stroke-width': 1.0, fill: 'none', opacity: 0.75 }, faceG);

    $('path', { d: 'M10.5 -471.5 Q20 -477.5 31 -472.8', stroke: '#1A191E', 'stroke-width': 2.2, fill: 'none', 'stroke-linecap': 'round' }, faceG);
    $('path', { d: 'M-14 -472 Q-5 -476.8 3.2 -471', stroke: '#1A191E', 'stroke-width': 2.0, fill: 'none', 'stroke-linecap': 'round' }, faceG);

    // Sculpted dark plum-crimson lips (sleek, seductive, parted only slightly in idle; fangs only on hiss!)
    const mouthCav = $('path', { d: 'M1.5 -436.5 Q8.5 -438 16 -436.5 Q8.5 -435 1.5 -436.5 Z', fill: '#19040A', opacity: 0 }, faceG);
    const upperFangs = $('g', { opacity: 0 }, faceG);
    $('polygon', { points: '4.4,-437.5 6.4,-437.5 5.3,-432.2', fill: '#F9F6EE' }, upperFangs);
    $('polygon', { points: '11.4,-437.5 13.4,-437.5 12.5,-432.2', fill: '#F9F6EE' }, upperFangs);
    const lowerFangs = $('g', { opacity: 0 }, faceG);
    $('polygon', { points: '5.6,-434.5 7.2,-434.5 6.4,-437.8', fill: '#EAE5D8' }, lowerFangs);
    $('polygon', { points: '10.6,-434.5 12.2,-434.5 11.4,-437.8', fill: '#EAE5D8' }, lowerFangs);

    $('path', { d: 'M0.2 -437.2 Q4.8 -441.2 8.8 -439.2 Q12.8 -441.2 17.2 -437.2 Q12.8 -435.8 8.8 -436.4 Q4.8 -435.8 0.2 -437.2 Z', fill: LIP_U }, faceG);
    const mouthLower = $('g', {}, faceG);
    $('path', { d: 'M1.2 -436.5 Q8.8 -430.4 16.4 -436.5 Q8.8 -434.6 1.2 -436.5 Z', fill: LIP_L }, mouthLower);
    $('path', { d: 'M5.2 -434.2 Q8.8 -432.6 12.4 -434.2', stroke: LIP_HI, 'stroke-width': 1.1, fill: 'none', 'stroke-linecap': 'round', opacity: 0.78 }, mouthLower);

    // Delicate ornate hammered-gold Greek Gorgon diadem / circlet nestled directly along hairline
    const diademD = 'M-23 -486 C-10 -495 15 -495 33 -485 L31.5 -479 C15 -488 -10 -488 -21.5 -479 Z';
    pathR(faceG, diademD, GOLD);
    $('path', { d: diademD, fill: gGold, opacity: 0.75 }, faceG);
    $('path', { d: 'M-20 -483 C-8 -490 14 -490 30 -482', stroke: GOLD_L, 'stroke-width': 1.4, fill: 'none', opacity: 0.85 }, faceG);
    pathR(faceG, 'M-2 -491 L8.5 -504 L19 -491 L12.5 -485 L8.5 -481 L4.5 -485 Z', GOLD_L);
    pathR(faceG, 'M8.5 -499 L12.5 -490.5 L8.5 -484 L4.5 -490.5 Z', EYE_EM);
    $('polygon', { points: '8.5,-497 10.5,-491 8.5,-487 6.8,-491', fill: '#DBFFE8', opacity: 0.85 }, faceG);

    // Mortal Gorgon ichor streak on cheek & lip corner (driven by P.ichor)
    const ichorG = $('g', { opacity: 0 }, faceG);
    $('path', { d: 'M17 -452 C21 -444 19 -435 22 -426 C24 -433 25 -444 21 -452 Z', fill: gIchor }, ichorG);
    $('path', { d: 'M16 -437 C19 -431 17 -424 19 -417 C21 -424 22 -431 19 -437 Z', fill: gIchor, opacity: 0.9 }, ichorG);
    $('circle', { cx: 22, cy: -421, r: 2.0, fill: ICHOR_L }, ichorG);

    // LAYER C: 14 Rich Jade-Emerald Framing Serpents — lush draping curls over temples, cheeks, crown & collarbones
    const frontViperG = $('g', {}, H);
    const frontCfgs = [
      [-22, -476, 136, 6.8, false, 0.2, -28, 16, -34, 68, -20, 126, -160],
      [-18, -482, 124, 6.8, false, 0.5, -22, 12, -26, 56, -12, 110, -154],
      [-16, -490, 130, 7.0, false, 0.9, -28, 4, -38, 46, -30, 104, -142],
      [-12, -496, 116, 7.0, false, 1.3, -22, -2, -32, 34, -24, 88, -134],
      [-8, -504, 122, 7.2, false, 1.7, -20, -10, -36, 22, -36, 78, -120],
      [-3, -506, 112, 7.2, false, 2.2, -16, -14, -32, 14, -34, 64, -108],
      [4, -510, 114, 7.2, false, 2.6, -4, -20, -14, 6, -18, 52, -92],
      [11, -506, 110, 7.2, false, 3.0, 16, -14, 34, 12, 42, 54, -74],
      [16, -502, 118, 7.0, false, 3.4, 22, -10, 38, 20, 38, 72, -58],
      [21, -496, 114, 6.8, false, 3.8, 22, -4, 34, 30, 30, 84, -46],
      [24, -488, 124, 6.8, false, 4.2, 24, 8, 32, 46, 22, 102, -32],
      [25, -482, 120, 6.6, false, 4.6, 18, 14, 22, 58, 12, 110, -22],
      [25, -470, 102, 6.2, false, 5.4, 22, 6, 38, 26, 50, 50, 2],
      [-18, -468, 104, 6.2, false, 1.9, -20, 18, -28, 52, -16, 94, 162],
    ];
    frontCfgs.forEach((cfg, i) => buildViper(frontViperG, cfg, i + backCfgs.length));

    // Markers (preserving exact API & HEADOFF alignment)
    const eyeMk = $('circle', { cx: 20, cy: -464, r: 1, fill: 'none' }, H);
    const headMk = $('circle', { cx: 6, cy: -458, r: 1, fill: 'none' }, H);
    const mouthMk = $('circle', { cx: 9, cy: -437, r: 1, fill: 'none' }, H);
    const snakeMk = $('circle', { cx: 52, cy: -470, r: 1, fill: 'none' }, H);

    // Front graceful pale-ivory arm with gold-bronze wrist bracer
    const armF = makeArm(B, 34, -384, false);

    // ==================== 6. RIG CONTRACT & DYNAMIC ANIMATION ====================
    rig.root = g;
    rig.g = g;
    rig.dynHead = true;
    rig.mk = { eye: eyeMk, head: headMk, mouth: mouthMk, hand: armF.handMk, snake: snakeMk, body: bodyMk };
    rig.N = {
      bodyY: 0, bodyRot: 0, lift: 0, head: 0, mouth: 0.06,
      eyeGlow: 1.0, wingFlap: 0, wingDmg: 0, snakeLunge: 0,
      aL: [-14, 20], aR: [18, 30], ichor: 0, shakeX: 0, shakeY: 0, t: 0,
    };

    rig.apply = (p, tArg) => {
      const lift = p.lift || 0;
      const sx = p.shakeX || 0, sy = p.shakeY || 0;
      const tt = p.t !== undefined ? p.t : (tArg || 0);
      const wf = p.wingFlap || 0;
      const wd = clamp(p.wingDmg || 0, 0, 1);

      tr(root, sx, (p.bodyY || 0) - lift + sy);
      sh.setAttribute('rx', f2(clamp(138 - lift * 0.28, 42, 152)));
      sh.setAttribute('opacity', f2(clamp(0.52 - lift * 0.002, 0.08, 0.58)));

      body.set(p.bodyRot || 0);
      headG.set(p.head || 0);

      // Dynamic coiled muscular emerald-obsidian serpent tail (grounded S-coils + tail-spring aerial whip!)
      const air = clamp(lift / 120, 0, 1);
      const coilSpring = clamp(wf * -0.014, -0.3, 0.55);
      const sw1 = Math.sin(tt * 2.5) * (6 + air * 14);
      const sw2 = Math.sin(tt * 2.5 + 1.4) * (9 + air * 18);
      const sw3 = Math.sin(tt * 2.5 + 2.9) * (11 + air * 22);
      const sw4 = Math.sin(tt * 2.5 + 4.3) * (13 + air * 24);

      const tailBackPts = [
        [lerp(18, -14, air), lerp(-72, -18, air), 22],
        [lerp(-58, -44, air) + sw2 * 0.45, lerp(-44, 22, air) - coilSpring * 18, 20],
        [lerp(-112, -22, air) + sw3 * 0.65, lerp(-14, 66, air) - coilSpring * 26, 17],
        [lerp(-142, 20, air) + sw3 * 0.85, lerp(-36, 94, air) - coilSpring * 20, 13],
        [lerp(-124, 48, air) + sw4, lerp(-68, 114, air) - coilSpring * 12, 8],
        [lerp(-94, 62, air) + sw4 * 1.15, lerp(-56, 128, air), 3],
      ];
      const backRibD = buildTaperRibbon(tailBackPts);
      const backUnderPts = tailBackPts.map(([x, y, w]) => [x - 3, y + 5, w + 2.5]);
      tailBackUnder.setAttribute('d', buildTaperRibbon(backUnderPts));
      tailBackBody.setAttribute('d', backRibD);
      tailBackBelly.setAttribute('d', smoothCurveD(tailBackPts, ([x, y, w]) => [x, y + w * 0.38]));
      tailBackScale.setAttribute('d', smoothCurveD(tailBackPts));

      const tailPts = [
        [0, -242, 27],
        [lerp(20, 14, air) + sw1 * 0.25, lerp(-186, -172, air), 30],
        [lerp(66, 36, air) + sw1 * 0.55, lerp(-128, -104, air) - coilSpring * 10, 31],
        [lerp(96, 12, air) + sw2 * 0.65, lerp(-72, -34, air) - coilSpring * 16, 29],
        [lerp(68, -36, air) + sw2 * 0.55, lerp(-22, 22, air) - coilSpring * 14, 27],
        [lerp(-18, -42, air) + sw3 * 0.55, lerp(-14, 66, air) - coilSpring * 10, 24],
        [lerp(-98, 6, air) + sw3 * 0.7, lerp(-22, 98, air), 20],
        [lerp(-144, 34, air) + sw4 * 0.85, lerp(-44, 118, air), 14],
      ];
      const tailRibbonD = buildTaperRibbon(tailPts);
      const tailUnderPts = tailPts.map(([x, y, w]) => [x - 3, y + 6, w + 3]);
      tailUnderPath.setAttribute('d', buildTaperRibbon(tailUnderPts));
      tailBodyPath.setAttribute('d', tailRibbonD);
      tailGradPath.setAttribute('d', tailRibbonD);
      tailScalePath.setAttribute('d', smoothCurveD(tailPts));
      tailBellyPath.setAttribute('d', smoothCurveD(tailPts, ([x, y, w]) => [x, y + w * 0.42]));
      tailBellyHi.setAttribute('d', smoothCurveD(tailPts, ([x, y, w]) => [x, y + w * 0.42]));
      tailHiPath.setAttribute('d', smoothCurveD(tailPts, ([x, y, w]) => [x, y - w * 0.34]));

      // Piercing emerald-gold eye glow: subtle & defined in idle, blooms bright emerald when eyeGlow > 1.3!
      const eg = clamp(p.eyeGlow === undefined ? 1 : p.eyeGlow, 0, 2.8);
      const bloom = clamp((eg - 1.3) / 1.4, 0, 1);
      eyeGlowBgR.setAttribute('opacity', f2(0.08 + bloom * 0.82));
      eyeGlowBgR.setAttribute('r', f2(11 + bloom * 22));
      eyeGlowBgL.setAttribute('opacity', f2(0.06 + bloom * 0.74));
      eyeGlowBgL.setAttribute('r', f2(9 + bloom * 18));
      const irisCol = eg > 1.3 ? mixc(EYE_EM, '#C9FFE0', bloom * 0.75) : EYE_EM;
      eyeIrisR.setAttribute('fill', irisCol);
      eyeIrisL.setAttribute('fill', irisCol);
      eyeGoldR.setAttribute('opacity', f2(0.76 - bloom * 0.35));
      eyeGoldL.setAttribute('opacity', f2(0.76 - bloom * 0.35));

      // Sleek sculpted plum-crimson lips: parted only slightly in idle; venomous hiss & sharp fangs when mouth > 0.35!
      const mo = clamp(p.mouth || 0, 0, 1.2);
      const hissOpen = clamp((mo - 0.35) / 0.65, 0, 1);
      const partAmt = mo * 1.4 + hissOpen * 6.8;
      mouthCav.setAttribute('d', `M1.8 -436.5 Q8.8 ${f2(-437.5)} 15.8 -436.5 Q8.8 ${f2(-435.2 + partAmt)} 1.8 -436.5 Z`);
      mouthCav.setAttribute('opacity', f2(clamp(mo * 0.65 + hissOpen * 0.85, 0, 1)));
      mouthLower.setAttribute('transform', `translate(0,${f2(partAmt * 0.82)})`);
      upperFangs.setAttribute('opacity', f2(hissOpen));
      lowerFangs.setAttribute('transform', `translate(0,${f2(partAmt * 0.72)})`);
      lowerFangs.setAttribute('opacity', f2(clamp((mo - 0.5) * 2.0, 0, 1)));

      // Mortal Gorgon ichor on cheek & bodice
      const ic = clamp(p.ichor || 0, 0, 1);
      ichorG.setAttribute('opacity', f2(ic));
      chestIchorG.setAttribute('opacity', f2(ic * 0.9));

      // 16 Living Cascading & Draping Serpents:
      const sl = clamp(p.snakeLunge || 0, 0, 1);
      for (let i = 0; i < snakes.length; i++) {
        const s = snakes[i];
        const sway1 = Math.sin(tt * 3.4 + s.phase) * (5.5 + sl * 12);
        const sway2 = Math.cos(tt * 4.5 + s.phase * 1.25) * (7.5 + sl * 15);

        const c1Drape = [s.c1dx + sway1 * 0.5, s.c1dy + sway2 * 0.3];
        const c2Drape = [s.c2dx - sway2 * 0.7, s.c2dy + sway1 * 0.5];
        const tipDrape = [s.tipdx + sway1 * 0.9, s.tipdy + sway2 * 0.45];

        const la = s.lungeAng * rad;
        const L = s.len * (0.9 + sl * 0.34);
        const lx = Math.cos(la), ly = Math.sin(la);
        const nx = -ly, ny = lx;
        const c1Strike = [lx * L * 0.35 + nx * sway1 * 1.1, ly * L * 0.35 + ny * sway1 * 1.1];
        const c2Strike = [lx * L * 0.7 - nx * sway2 * 1.0, ly * L * 0.7 - ny * sway2 * 1.0];
        const tipStrike = [lx * L + nx * sway2 * 0.5, ly * L + ny * sway2 * 0.5];

        const rearWeight = (i >= 11 || i === 3 || i === 4) ? sl : sl * 0.62;
        const p0 = [s.sx, s.sy];
        const p1 = [s.sx + lerp(c1Drape[0], c1Strike[0], rearWeight), s.sy + lerp(c1Drape[1], c1Strike[1], rearWeight)];
        const p2 = [s.sx + lerp(c2Drape[0], c2Strike[0], rearWeight), s.sy + lerp(c2Drape[1], c2Strike[1], rearWeight)];
        const p3 = [s.sx + lerp(tipDrape[0], tipStrike[0], rearWeight), s.sy + lerp(tipDrape[1], tipStrike[1], rearWeight)];

        const bz = (u) => {
          const v = 1 - u;
          return [
            v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0],
            v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1],
          ];
        };
        const N = 8, Lpts = [], Rpts = [], mids = [];
        for (let k = 0; k <= N; k++) mids.push(bz(k / N));
        for (let k = 0; k <= N; k++) {
          const a = mids[Math.max(0, k - 1)], b = mids[Math.min(N, k + 1)];
          const dx = b[0] - a[0], dy = b[1] - a[1], ln = Math.hypot(dx, dy) || 1;
          const nux = -dy / ln, nuy = dx / ln;
          const u = k / N;
          const hw = s.w0 * (1 - u * 0.62);
          Lpts.push([mids[k][0] + nux * hw, mids[k][1] + nuy * hw]);
          Rpts.push([mids[k][0] - nux * hw, mids[k][1] - nuy * hw]);
        }
        let ribD = `M${f2(Lpts[0][0])} ${f2(Lpts[0][1])}`;
        for (let k = 1; k < Lpts.length; k++) ribD += ` L${f2(Lpts[k][0])} ${f2(Lpts[k][1])}`;
        for (let k = Rpts.length - 1; k >= 0; k--) ribD += ` L${f2(Rpts[k][0])} ${f2(Rpts[k][1])}`;
        ribD += ' Z';

        s.bodyFill.setAttribute('d', ribD);
        const midD = `M${f2(p0[0])} ${f2(p0[1])} C${f2(p1[0])} ${f2(p1[1])} ${f2(p2[0])} ${f2(p2[1])} ${f2(p3[0])} ${f2(p3[1])}`;
        s.scaleStroke.setAttribute('d', midD);
        if (s.bellyStroke) {
          s.bellyStroke.setAttribute('d', `M${f2(p0[0] + 2)} ${f2(p0[1] + 2)} C${f2(p1[0] + 2)} ${f2(p1[1] + 2)} ${f2(p2[0] + 2)} ${f2(p2[1] + 2)} ${f2(p3[0] + 1)} ${f2(p3[1] + 1)}`);
        }
        if (s.hiStroke) {
          s.hiStroke.setAttribute('d', `M${f2(p0[0] - 1.5)} ${f2(p0[1] - 1.5)} C${f2(p1[0] - 1.5)} ${f2(p1[1] - 1.5)} ${f2(p2[0] - 1.5)} ${f2(p2[1] - 1.5)} ${f2(p3[0] - 1)} ${f2(p3[1] - 1)}`);
        }

        const qPrev = mids[N - 1], qTip = mids[N];
        const headDeg = Math.atan2(qTip[1] - qPrev[1], qTip[0] - qPrev[0]) / rad;
        s.h.setAttribute('transform', `translate(${f2(qTip[0])},${f2(qTip[1])}) rotate(${f2(headDeg)})`);

        const hiss = clamp(sl * 0.92 + Math.max(0, Math.sin(tt * 3.4 + s.phase * 2.1)) * (0.12 + 0.16 * wd), 0, 1);
        s.jaw.setAttribute('transform', `rotate(${f2(hiss * 26)} 0 1.5)`);
        s.fangs.setAttribute('opacity', f2(clamp((hiss - 0.18) * 1.4, 0, 1)));
        const flick = Math.sin(tt * 18 + s.phase * 3.7) > (0.45 - sl * 0.65) ? 1 : 0;
        s.tongue.setAttribute('opacity', flick ? 1 : 0);
      }

      const setA = (A, a) => {
        A.shd.set(-a[0]);
        A.elb.set(-(a[1] - a[0]));
      };
      setA(armB, p.aL || [-14, 20]);
      setA(armF, p.aR || [18, 30]);
    };

    return rig;
  }

  const MEDUSA = {
    idle: (c) => ({
      t: c.t, bodyY: 3 * Math.sin(c.t * 2.1), head: 1.5 * Math.sin(c.t * 1.4), mouth: 0.06, eyeGlow: 1.0,
      wingFlap: 4 * Math.sin(c.t * 1.8), aL: [-14, 20], aR: [18, 30],
    }),
    'idle-card': (c) => ({
      t: c.t, bodyRot: -4, head: 2, mouth: 0.1, eyeGlow: 1.8, wingFlap: -14 + 5 * Math.sin(c.t * 2.5),
      snakeLunge: 0.48, aL: [32, 58], aR: [72, 86],
    }),
    'glide-watch': (c) => ({
      t: c.t, lift: 16 + 7 * Math.sin(c.t * 2.6), bodyRot: 5, head: 3, mouth: 0.08, eyeGlow: 1.1,
      wingFlap: -8 + 8 * Math.sin(c.t * 2.6), aL: [-22, 16], aR: [14, 26],
    }),
    'gaze-charge': (c) => {
      const e = env(c.lt, 0.26);
      return {
        t: c.t, bodyRot: -6 * e, head: 4 * e, mouth: 0.32 * e, eyeGlow: 1.2 + 1.35 * e,
        wingFlap: -22 * e, snakeLunge: 0.58 * e, aL: [36 * e, 52 * e], aR: [66 * e, 78 * e],
        shakeX: 2.5 * e * Math.sin(c.lt * 44),
      };
    },
    'gaze-blast': (c) => ({
      t: c.t, bodyRot: 8, head: 5, mouth: 0.68, eyeGlow: 2.4,
      wingFlap: -24, snakeLunge: 0.85, aL: [48, 70], aR: [88, 96],
      shakeX: 3.5 * Math.sin(c.lt * 52),
    }),
    'wing-dodge': (c) => {
      // Serpentine tail-spring vault & coiled whip dodge (wingless!)
      const fl = Math.sin(c.lt * 13);
      return {
        t: c.t, lift: 188 + 26 * fl, bodyRot: -14, head: 12, mouth: 0.28, eyeGlow: 1.65,
        wingFlap: -32 + 24 * fl, snakeLunge: 0.42, aL: [42, 66], aR: [108, 126],
      };
    },
    'backflip-evade': (c) => {
      // Sinuous serpent-spring backflip leap
      const arc = Math.sin(clamp(c.u) * Math.PI);
      return {
        t: c.t, lift: 204 + 26 * arc, bodyRot: -30 - 8 * arc, head: 14, mouth: 0.52,
        eyeGlow: 1.85, wingFlap: -36 + 14 * Math.sin(c.lt * 16), snakeLunge: 0.72,
        aL: [50, 78], aR: [112, 130],
      };
    },
    'aerial-weave': (c) => {
      // Coiling serpentine spring weave
      const w = c.lt * 6.5;
      return {
        t: c.t, lift: 170 + 28 * Math.sin(w), bodyRot: -10 + 13 * Math.cos(w),
        head: 7 - 5 * Math.cos(w), mouth: 0.38, eyeGlow: 1.9,
        wingFlap: -18 + 28 * Math.sin(w * 1.4), snakeLunge: 0.78 + 0.18 * Math.sin(w),
        aL: [34 + 14 * Math.sin(w), 60], aR: [84 - 16 * Math.cos(w), 102],
      };
    },
    'bronze-slash': (c) => KO(c.u, [
      [0, { t: c.t, lift: 126, bodyRot: -14, head: 10, mouth: 0.2, eyeGlow: 1.7, wingFlap: -30, aL: [-38, -8], aR: [-116, -46] }],
      [0.45, { t: c.t, lift: 62, bodyRot: 20, head: 10, mouth: 0.72, eyeGlow: 2.1, wingFlap: 14, snakeLunge: 0.8, aL: [36, 52], aR: [88, 96], shakeX: 6 }],
      [1, { t: c.t, lift: 38, bodyRot: 8, head: 4, mouth: 0.16, eyeGlow: 1.4, wingFlap: -10, aL: [14, 28], aR: [42, 54] }],
    ], 'inOut'),
    'snake-strike': (c) => ({
      t: c.t, lift: 42, bodyRot: 14, head: 9, mouth: 0.58, eyeGlow: 1.9,
      wingFlap: -18, snakeLunge: 1.0, aL: [26, 42], aR: [62, 70],
      shakeX: 3 * Math.sin(c.lt * 46),
    }),
    pinned: (c) => ({
      t: c.t, bodyY: 96, bodyRot: -26, head: 14, mouth: 0.62, eyeGlow: 1.4,
      wingFlap: 14, wingDmg: 0.75, snakeLunge: 0.72, ichor: 0.9,
      aL: [66, 94], aR: [80, 108], shakeX: 5 * Math.sin(c.lt * 42),
    }),
    'gaze-overdrive': (c) => ({
      t: c.t, bodyY: 64, bodyRot: -12, head: 6, mouth: 0.88, eyeGlow: 2.8,
      wingFlap: -12, wingDmg: 0.75, snakeLunge: 1.0, ichor: 0.9,
      aL: [60, 86], aR: [94, 106], shakeX: 4.5 * Math.sin(c.lt * 58),
    }),
    'breathe-after': (c) => ({
      t: c.t, bodyY: 8 + 4.5 * Math.sin(c.t * 3.2), bodyRot: 5, head: 3, mouth: 0.14, eyeGlow: 1.05,
      wingFlap: 6, wingDmg: 0.75, ichor: 0.85, aL: [-10, 18], aR: [16, 26],
    }),
    'walk-away': (c) => ({
      t: c.t, bodyY: 3.5 * Math.abs(Math.sin(c.lt * 5)), bodyRot: 7, head: 2, mouth: 0.06, eyeGlow: 0.9,
      wingFlap: 8, wingDmg: 0.75, ichor: 0.7, aL: [-18, 14], aR: [12, 22],
    }),
    talk: (c) => {
      const a = c.amp || 0;
      return {
        t: c.t, bodyY: 2 * Math.sin(c.t * 2), head: 1.5 * Math.sin(c.t * 1.4) - 2 * a,
        mouth: 0.08 + 0.45 * a, eyeGlow: 1.15 + 0.65 * a, wingFlap: -6 - 5 * a,
        snakeLunge: 0.15 + 0.4 * a, wingDmg: c.p.wingDmg || 0, ichor: c.p.ichor || 0,
        aL: [-14, 20 + 8 * a], aR: [22 + 8 * a, 34 + 10 * a],
      };
    },
  };
  MEDUSA.fade = MEDUSA.idle;

  // ==================== FOUNDATION MTF SOLDIER (Articulated Tactical Rig) ====================
  // Dark olive-charcoal combat fatigues, ballistic plate carrier vest, knee pads, combat boots,
  // matte tactical helmet + raised NVG mount, panicked face, right hand gripping the crumpled
  // 4-pixel mountain photograph, and dynamic granite petrification overlay (stone: 0..1) while
  // the photograph stays vivid and clutched in his hand. Feet at y = 0, faces +x.
  function buildSoldier() {
    const uid = ++_rigUid;
    const rig = newRig();
    const g = $('g');
    const defs = $('defs', {}, g);
    const mkRad = (id, stops, cx = 0.5, cy = 0.5, r = 0.5) => {
      const gr = $('radialGradient', { id: `${id}_${uid}`, cx, cy, r }, defs);
      stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a === undefined ? 1 : a }, gr));
      return `url(#${id}_${uid})`;
    };
    const mkLin = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => {
      const gr = $('linearGradient', { id: `${id}_${uid}`, x1, y1, x2, y2 }, defs);
      stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a === undefined ? 1 : a }, gr));
      return `url(#${id}_${uid})`;
    };

    // Local unique gradients (never passed to G.reg)
    const gCloth = mkLin('solCl', [[0, '#6B7864', 0.34], [0.5, '#363F33', 0.14], [1, '#121611', 0.52]], 0, 0, 1, 0.25);
    const gVest = mkLin('solVs', [[0, '#5A6357', 0.42], [0.48, '#2B312A', 0.2], [1, '#111510', 0.62]], 0, 0, 1, 0.8);
    const gHelm = mkRad('solHm', [[0, '#788572', 0.55], [0.52, '#31392E', 0.18], [1, '#121611', 0.68]], 0.62, 0.26, 0.72);
    const gFace = mkRad('solFc', [[0, '#F5DAC4', 0.55], [0.58, '#CFA284', 0.18], [1, '#6E4B38', 0.58]], 0.64, 0.34, 0.68);
    const gStone = mkLin('solSt', [[0, '#BCC4CA', 0.42], [0.55, '#727A80', 0.16], [1, '#262C31', 0.58]], 0, 0, 1, 1);
    const gGlint = mkRad('solGl', [[0, '#FFFFFF', 1], [0.35, '#FF3B4D', 0.85], [0.75, '#FF1E32', 0.28], [1, '#FF1E32', 0]]);

    // Hex-only palette for G.reg / setSil compatibility
    const FAT_L = '#4B5546', FAT = '#363F33', FAT_D = '#242B22', FAT_DD = '#161B15';
    const VEST_L = '#424940', VEST = '#2B312A', VEST_D = '#1B201A';
    const GEAR = '#1F2428', GEAR_L = '#394147';
    const BOOT = '#191D20', BOOT_L = '#32383D';
    const HELM_L = '#4A5446', HELM = '#31392E', HELM_D = '#1E241C';
    const SKIN_L = '#E8C5AA', SKIN = '#CFA284', SKIN_D = '#9E7358', SKIN_DD = '#644433';
    const STONE_L = '#A2AAB0', STONE = '#727A80', STONE_D = '#434A50';
    const pathR = (p, d, fill, extra) => G.reg($('path', Object.assign({ d, fill }, extra || {}), p), fill);

    const sh = $('ellipse', { cx: 0, cy: 4, rx: 78, ry: 16, fill: 'rgba(0,0,0,0.5)' }, g);
    const root = $('g', {}, g);

    // Z-order: armB (back) -> legB -> legF -> torso + head + armF (front holding photo)
    const bodyBack = joint(root, 0, -184);
    const legLayer = $('g', {}, root);
    const body = joint(root, 0, -184);
    const B = body.c;

    // ---- ARTICULATED COMBAT LEGS (fatigues, cargo pockets, molded knee pads, lug-sole combat boots)
    const makeLeg = (parent, sx, sy, dark) => {
      const cFat = dark ? FAT_D : FAT;
      const cHi = dark ? FAT : FAT_L;
      const hip = joint(parent, sx, sy);
      const hc = hip.c;
      const ky = sy + 88;
      const footY = 0;

      // Thigh combat trousers
      const thD = `M${sx - 18} ${sy - 6} C${sx - 21} ${sy + 26} ${sx - 19} ${sy + 60} ${sx - 15} ${ky + 2} `
        + `L${sx + 15} ${ky + 2} C${sx + 19} ${sy + 58} ${sx + 21} ${sy + 24} ${sx + 17} ${sy - 6} Z`;
      pathR(hc, thD, cFat);
      // Cargo pocket + cloth highlight fold
      pathR(hc, `M${sx + 4} ${sy + 8} C${sx + 12} ${sy + 30} ${sx + 12} ${sy + 56} ${sx + 9} ${ky - 6} L${sx + 15} ${ky - 6} C${sx + 18} ${sy + 54} ${sx + 18} ${sy + 28} ${sx + 14} ${sy + 6} Z`, cHi, { opacity: 0.72 });
      pathR(hc, `M${sx - 10} ${sy + 26} L${sx + 8} ${sy + 26} L${sx + 9} ${sy + 56} L${sx - 9} ${sy + 56} Z`, dark ? FAT_DD : FAT_D, { opacity: 0.78 });
      $('path', { d: `M${sx - 10} ${sy + 34} L${sx + 8} ${sy + 34}`, stroke: FAT_DD, 'stroke-width': 2, fill: 'none' }, hc);
      $('path', { d: thD, fill: gCloth, opacity: dark ? 0.55 : 0.36 }, hc);

      // Stone thigh shell
      const thSt = $('g', { class: 'sol-stone', opacity: 0 }, hc);
      $('path', { d: thD, fill: dark ? STONE_D : STONE }, thSt);
      $('path', { d: thD, fill: gStone, opacity: 0.72 }, thSt);
      $('path', { d: `M${sx - 6} ${sy + 22} L${sx + 5} ${sy + 52} L${sx - 2} ${sy + 76}`, stroke: '#2A3035', 'stroke-width': 1.8, fill: 'none' }, thSt);

      // Knee joint: molded tactical knee pad + shin trousers + combat boot grounded at y = 0
      const knee = joint(hc, sx, ky);
      const kc = knee.c;

      const shD = `M${sx - 15} ${ky - 4} C${sx - 17} ${ky + 26} ${sx - 15} ${ky + 52} ${sx - 12} ${footY - 26} `
        + `L${sx + 13} ${footY - 26} C${sx + 16} ${ky + 50} ${sx + 17} ${ky + 24} ${sx + 15} ${ky - 4} Z`;
      pathR(kc, shD, cFat);
      pathR(kc, `M${sx + 4} ${ky + 8} C${sx + 9} ${ky + 32} ${sx + 9} ${ky + 50} ${sx + 7} ${footY - 28} L${sx + 12} ${footY - 28} C${sx + 14} ${ky + 50} ${sx + 15} ${ky + 30} ${sx + 12} ${ky + 8} Z`, cHi, { opacity: 0.65 });
      $('path', { d: shD, fill: gCloth, opacity: dark ? 0.55 : 0.35 }, kc);

      // Molded hard-shell tactical knee pad + elastic straps
      const padD = `M${sx - 10} ${ky - 11} C${sx - 14} ${ky - 2} ${sx - 12} ${ky + 12} ${sx - 3} ${ky + 15} `
        + `C${sx + 10} ${ky + 16} ${sx + 18} ${ky + 9} ${sx + 18} ${ky - 1} C${sx + 17} ${ky - 11} ${sx + 6} ${ky - 14} ${sx - 10} ${ky - 11} Z`;
      pathR(kc, `M${sx - 16} ${ky - 5} L${sx + 12} ${ky - 5} L${sx + 12} ${ky + 8} L${sx - 16} ${ky + 8} Z`, FAT_DD);
      pathR(kc, padD, GEAR);
      pathR(kc, `M${sx + 1} ${ky - 8} C${sx + 10} ${ky - 8} ${sx + 14} ${ky - 3} ${sx + 14} ${ky + 4} C${sx + 10} ${ky + 1} ${sx + 5} ${ky - 2} ${sx + 1} ${ky - 8} Z`, GEAR_L, { opacity: 0.85 });

      // Heavy laced combat boot with lug sole grounded at y = 0
      const bootD = `M${sx - 14} ${footY - 30} L${sx + 13} ${footY - 30} C${sx + 15} ${footY - 20} ${sx + 18} ${footY - 14} ${sx + 29} ${footY - 10} `
        + `C${sx + 35} ${footY - 8} ${sx + 36} ${footY - 2} ${sx + 34} ${footY} L${sx - 16} ${footY} `
        + `C${sx - 18} ${footY - 8} ${sx - 16} ${footY - 20} ${sx - 14} ${footY - 30} Z`;
      pathR(kc, bootD, BOOT);
      pathR(kc, `M${sx + 6} ${footY - 26} C${sx + 12} ${footY - 16} ${sx + 22} ${footY - 11} ${sx + 31} ${footY - 7} L${sx + 27} ${footY - 4} C${sx + 16} ${footY - 8} ${sx + 8} ${footY - 14} ${sx + 3} ${footY - 24} Z`, BOOT_L, { opacity: 0.72 });
      // Boot lug sole line
      $('path', { d: `M${sx - 15} ${footY - 4} L${sx + 33} ${footY - 4}`, stroke: '#0C0E10', 'stroke-width': 3.5, fill: 'none' }, kc);

      // Stone shin + knee pad + boot shell
      const shSt = $('g', { class: 'sol-stone', opacity: 0 }, kc);
      $('path', { d: shD, fill: dark ? STONE_D : STONE }, shSt);
      $('path', { d: padD, fill: STONE_L }, shSt);
      $('path', { d: bootD, fill: STONE_D }, shSt);
      $('path', { d: shD, fill: gStone, opacity: 0.72 }, shSt);
      $('path', { d: `M${sx + 5} ${ky + 18} L${sx - 4} ${ky + 48} L${sx + 3} ${ky + 68}`, stroke: '#2A3035', 'stroke-width': 1.8, fill: 'none' }, shSt);

      return { hip, knee };
    };

    // ---- ARTICULATED TACTICAL ARMS (combat sleeves, elbow guards, tactical gloves; front hand grips 4-pixel photo!)
    const makeArm = (parent, sx, sy, dark, hasPhoto) => {
      const cFat = dark ? FAT_D : FAT;
      const cHi = dark ? FAT : FAT_L;
      const shd = joint(parent, sx, sy);
      const sc = shd.c;
      const ey = sy + 68;
      const wy = ey + 64;

      // Upper combat sleeve + shoulder pad + MTF patch on front arm
      const upD = `M${sx - 15} ${sy - 10} C${sx - 18} ${sy + 18} ${sx - 15} ${sy + 48} ${sx - 12} ${ey + 2} `
        + `L${sx + 12} ${ey + 2} C${sx + 16} ${sy + 48} ${sx + 18} ${sy + 18} ${sx + 14} ${sy - 10} C${sx + 6} ${sy - 18} ${sx - 8} ${sy - 18} ${sx - 15} ${sy - 10} Z`;
      pathR(sc, upD, cFat);
      pathR(sc, `M${sx + 3} ${sy - 8} C${sx + 10} ${sy + 16} ${sx + 11} ${sy + 44} ${sx + 7} ${ey - 4} L${sx + 12} ${ey - 4} C${sx + 16} ${sy + 44} ${sx + 17} ${sy + 14} ${sx + 12} ${sy - 8} Z`, cHi, { opacity: 0.68 });
      if (!dark) {
        // Foundation MTF shoulder Velcro patch
        pathR(sc, `M${sx - 9} ${sy + 6} L${sx + 7} ${sy + 6} L${sx + 7} ${sy + 24} L${sx - 9} ${sy + 24} Z`, GEAR);
        $('circle', { cx: sx - 1, cy: sy + 15, r: 5.2, fill: 'none', stroke: '#C8CFC4', 'stroke-width': 1.5, opacity: 0.85 }, sc);
        $('path', { d: `M${sx - 4} ${sy + 17} L${sx - 1} ${sy + 12} L${sx + 2} ${sy + 17}`, stroke: '#C8CFC4', 'stroke-width': 1.4, fill: 'none', opacity: 0.85 }, sc);
      }
      $('path', { d: upD, fill: gCloth, opacity: dark ? 0.55 : 0.35 }, sc);

      const upSt = $('g', { class: 'sol-stone', opacity: 0 }, sc);
      $('path', { d: upD, fill: dark ? STONE_D : STONE }, upSt);
      $('path', { d: upD, fill: gStone, opacity: 0.7 }, upSt);

      // Elbow joint: forearm sleeve + tactical glove
      const elb = joint(sc, sx, ey);
      const ec = elb.c;
      const foD = `M${sx - 12} ${ey - 2} C${sx - 14} ${ey + 22} ${sx - 11} ${ey + 44} ${sx - 9} ${wy} `
        + `L${sx + 9} ${wy} C${sx + 12} ${ey + 44} ${sx + 14} ${ey + 22} ${sx + 12} ${ey - 2} Z`;
      pathR(ec, foD, cFat);
      pathR(ec, `M${sx + 2} ${ey + 4} C${sx + 6} ${ey + 24} ${sx + 6} ${ey + 44} ${sx + 5} ${wy - 4} L${sx + 9} ${wy - 4} C${sx + 11} ${ey + 44} ${sx + 12} ${ey + 22} ${sx + 9} ${ey + 4} Z`, cHi, { opacity: 0.65 });
      // Molded elbow guard
      pathR(ec, `M${sx - 14} ${ey - 6} C${sx - 16} ${ey + 4} ${sx - 13} ${ey + 12} ${sx - 5} ${ey + 11} C${sx - 6} ${ey + 3} ${sx - 7} ${ey - 4} ${sx - 14} ${ey - 6} Z`, GEAR);
      $('path', { d: foD, fill: gCloth, opacity: dark ? 0.52 : 0.34 }, ec);

      // Tactical gloved hand
      const hand = $('g', {}, ec);
      const gloveD = `M${sx - 9} ${wy - 2} C${sx - 13} ${wy + 8} ${sx - 12} ${wy + 22} ${sx - 6} ${wy + 26} `
        + `L${sx + 10} ${wy + 26} C${sx + 15} ${wy + 20} ${sx + 15} ${wy + 8} ${sx + 9} ${wy - 2} Z`;
      pathR(hand, gloveD, GEAR);
      pathR(hand, `M${sx - 5} ${wy + 8} L${sx + 9} ${wy + 8} L${sx + 8} ${wy + 13} L${sx - 5} ${wy + 13} Z`, GEAR_L, { opacity: 0.85 });

      // Stone forearm + glove shell (applied BEFORE the photo so the photo stays vivid & unpetrified!)
      const foSt = $('g', { class: 'sol-stone', opacity: 0 }, ec);
      $('path', { d: foD, fill: dark ? STONE_D : STONE }, foSt);
      $('path', { d: gloveD, fill: STONE_L }, foSt);
      $('path', { d: foD, fill: gStone, opacity: 0.7 }, foSt);
      $('path', { d: `M${sx - 4} ${ey + 18} L${sx + 4} ${ey + 42}`, stroke: '#2A3035', 'stroke-width': 1.8, fill: 'none' }, foSt);

      let photoMk = null;
      if (hasPhoto) {
        // ---- CRUMPLED 4-PIXEL MOUNTAIN PHOTOGRAPH (NEVER turns to stone!)
        const phG = $('g', { transform: `translate(${sx + 8},${wy + 14}) rotate(-18)` }, hand);
        // Crumpled glossy white photo border
        $('path', { d: 'M-22 -28 L24 -30 L26 16 L2 19 L-20 15 Z', fill: '#EAE6DC', stroke: '#B8B2A6', 'stroke-width': 1.5 }, phG);
        // Alpine mountain scene inside photo
        $('path', { d: 'M-18 -24 L20 -25 L21 6 L-17 5 Z', fill: '#9AB8D1' }, phG);
        // Distant snow peaks & dark foreground ridge
        $('path', { d: 'M-18 -4 L-6 -18 L4 -8 L13 -20 L21 -6 L21 6 L-17 5 Z', fill: '#D9E6F0' }, phG);
        $('path', { d: 'M-18 -2 L-8 -11 L0 -3 L10 -12 L21 -1 L21 6 L-17 5 Z', fill: '#455C70' }, phG);
        $('path', { d: 'M-17 1 L-4 -4 L8 0 L21 -2 L21 6 L-17 5 Z', fill: '#222F3A' }, phG);
        // Crumpled diagonal paper crease shadows
        $('path', { d: 'M-14 -27 L10 17 M-20 -4 L24 -12', stroke: '#283038', 'stroke-width': 1.1, opacity: 0.28, fill: 'none' }, phG);
        // Subtle red-white 4-PIXEL GLINT in the snowy mountain background!
        $('circle', { cx: 6, cy: -11, r: 7.5, fill: gGlint, opacity: 0.78 }, phG);
        $('rect', { x: 4.8, y: -12.2, width: 1.5, height: 1.5, fill: '#FFFFFF' }, phG);
        $('rect', { x: 6.3, y: -12.2, width: 1.5, height: 1.5, fill: '#FF3B4D' }, phG);
        $('rect', { x: 4.8, y: -10.7, width: 1.5, height: 1.5, fill: '#FF3B4D' }, phG);
        $('rect', { x: 6.3, y: -10.7, width: 1.5, height: 1.5, fill: '#FFFFFF' }, phG);
        // Gloved thumb & forefinger pinching the bottom edge of the photo
        pathR(phG, 'M-16 8 C-10 2 -2 4 2 10 C0 16 -8 18 -16 14 Z', GEAR);
        const thSt = $('g', { class: 'sol-stone', opacity: 0 }, phG);
        $('path', { d: 'M-16 8 C-10 2 -2 4 2 10 C0 16 -8 18 -16 14 Z', fill: STONE_L }, thSt);

        photoMk = $('circle', { cx: 4, cy: -8, r: 1, fill: 'none' }, phG);
      }
      return { shd, elb, hand, photoMk };
    };

    // Mount limbs in exact depth order
    const armB = makeArm(bodyBack.c, -22, -296, true, false);
    const legB = makeLeg(legLayer, -10, -180, true);
    const legF = makeLeg(legLayer, 12, -178, false);

    // ---- TORSO: COMBAT FATIGUES + BALLISTIC PLATE CARRIER VEST + UTILITY BELT
    // Combat shirt torso base
    const torsoD = 'M-30 -302 C-36 -272 -32 -224 -26 -178 L28 -178 C34 -224 38 -272 32 -302 C14 -314 -14 -314 -30 -302 Z';
    pathR(B, torsoD, FAT);
    $('path', { d: torsoD, fill: gCloth, opacity: 0.4 }, B);

    // Ballistic plate carrier vest (layered bevelled armor plate + shoulder straps + MOLLE pouches)
    const vestD = 'M-27 -300 C-33 -272 -31 -234 -26 -204 L28 -204 C33 -234 35 -272 29 -300 L18 -304 L14 -286 L-10 -286 L-14 -304 Z';
    pathR(B, vestD, VEST);
    // Front ballistic trauma plate bevel + highlight
    pathR(B, 'M-18 -282 L20 -282 L24 -250 L20 -212 L-18 -212 L-22 -250 Z', VEST_L, { opacity: 0.78 });
    pathR(B, 'M-14 -276 L16 -276 L18 -218 L-14 -218 Z', VEST);
    // MOLLE webbing rows & twin rifle magazine pouches + tactical radio on chest
    for (const my of [-266, -254, -242]) {
      $('path', { d: `M-16 ${my} L20 ${my}`, stroke: VEST_D, 'stroke-width': 3.2, fill: 'none' }, B);
    }
    pathR(B, 'M-14 -240 L-1 -240 L-1 -210 L-14 -210 Z', VEST_D);
    pathR(B, 'M2 -240 L16 -240 L16 -210 L2 -210 Z', VEST_D);
    pathR(B, 'M-13 -238 L-2 -238 L-2 -228 L-13 -228 Z', VEST_L, { opacity: 0.75 });
    pathR(B, 'M3 -238 L15 -238 L15 -228 L3 -228 Z', VEST_L, { opacity: 0.75 });
    // Radio antenna peeking from left shoulder
    $('path', { d: 'M-20 -298 L-25 -334', stroke: GEAR, 'stroke-width': 2.4, fill: 'none', 'stroke-linecap': 'round' }, B);
    $('path', { d: vestD, fill: gVest, opacity: 0.55 }, B);

    // Tactical duty belt + buckle + side pouches
    pathR(B, 'M-29 -196 L31 -196 L30 -180 L-28 -180 Z', GEAR);
    pathR(B, 'M4 -195 L16 -195 L16 -181 L4 -181 Z', GEAR_L);

    // Stone torso + plate carrier shell
    const torsoSt = $('g', { class: 'sol-stone', opacity: 0 }, B);
    $('path', { d: torsoD, fill: STONE }, torsoSt);
    $('path', { d: vestD, fill: STONE_L }, torsoSt);
    $('path', { d: 'M-14 -240 L-1 -240 L-1 -210 L-14 -210 Z M2 -240 L16 -240 L16 -210 L2 -210 Z', fill: STONE_D }, torsoSt);
    $('path', { d: vestD, fill: gStone, opacity: 0.74 }, torsoSt);
    $('path', { d: 'M-16 -288 L2 -254 L18 -266 M-10 -238 L6 -212 L-4 -186', stroke: '#2A3035', 'stroke-width': 2.1, fill: 'none' }, torsoSt);

    const bodyMk = $('circle', { cx: 2, cy: -245, r: 1, fill: 'none' }, B);

    // ---- NECK + SCULPTED HEAD (MATTE TACTICAL HELMET, RAISED NVG MOUNT, PANICKED FACE)
    const neckD = 'M-10 -300 C-9 -312 -8 -320 -7 -328 L15 -328 C14 -320 14 -310 16 -300 Z';
    pathR(B, neckD, SKIN_D);
    // High collar / balaclava neck gaiter
    pathR(B, 'M-14 -304 C-6 -298 10 -298 19 -304 L17 -314 C8 -309 -5 -309 -12 -314 Z', GEAR);
    const neckSt = $('g', { class: 'sol-stone', opacity: 0 }, B);
    $('path', { d: neckD, fill: STONE_D }, neckSt);

    const headG = joint(B, 4, -324);
    const Hc = headG.c;

    // Sculpted jaw & face silhouette (centered around x=4, y=-348)
    const faceD = 'M-20 -354 C-22 -376 -8 -388 8 -386 C26 -384 32 -368 30 -348 C29 -334 24 -322 14 -318 C2 -316 -12 -322 -18 -334 C-20 -342 -20 -348 -20 -354 Z';
    pathR(Hc, faceD, SKIN);
    pathR(Hc, 'M-18 -352 C-14 -340 -10 -328 -4 -320 C-12 -324 -18 -336 -18 -352 Z', SKIN_D, { opacity: 0.72 });
    // Nose bridge + nostril shadow
    pathR(Hc, 'M14 -352 L19 -339 L12 -338 Z', SKIN_D, { opacity: 0.65 });
    $('path', { d: faceD, fill: gFace, opacity: 0.45 }, Hc);

    // Shadowed brow recess + panicked high-arched brows
    pathR(Hc, 'M-8 -359 C4 -363 18 -363 29 -358 C22 -352 4 -352 -8 -355 Z', SKIN_D, { opacity: 0.55 });
    $('path', { d: 'M8 -359 Q17 -365 26 -359', stroke: '#2A1E18', 'stroke-width': 2.6, fill: 'none', 'stroke-linecap': 'round' }, Hc);
    $('path', { d: 'M-9 -358 Q-1 -364 5 -359', stroke: '#2A1E18', 'stroke-width': 2.3, fill: 'none', 'stroke-linecap': 'round' }, Hc);

    // Panicked wide expressive eyes (sclera + tiny contracted terrified pupils)
    $('ellipse', { cx: 18, cy: -350, rx: 6.2, ry: 5.4, fill: '#F5F4EE', stroke: SKIN_DD, 'stroke-width': 1.2 }, Hc);
    $('ellipse', { cx: -1, cy: -350, rx: 5.0, ry: 5.0, fill: '#F5F4EE', stroke: SKIN_DD, 'stroke-width': 1.1 }, Hc);
    const pupilsG = $('g', {}, Hc);
    $('circle', { cx: 19, cy: -350, r: 2.3, fill: '#485E6B' }, pupilsG);
    $('circle', { cx: 19.2, cy: -350, r: 1.3, fill: '#101418' }, pupilsG);
    $('circle', { cx: 17.5, cy: -351.4, r: 0.9, fill: '#FFFFFF' }, pupilsG);
    $('circle', { cx: -0.2, cy: -350, r: 2.0, fill: '#485E6B' }, pupilsG);
    $('circle', { cx: 0, cy: -350, r: 1.1, fill: '#101418' }, pupilsG);
    $('circle', { cx: -1.3, cy: -351.4, r: 0.8, fill: '#FFFFFF' }, pupilsG);

    // Terrified dynamic screaming mouth
    const mouthCav = $('ellipse', { cx: 12, cy: -331, rx: 7.8, ry: 5.2, fill: '#280C10', stroke: SKIN_DD, 'stroke-width': 1.3 }, Hc);
    const mouthTeethU = $('path', { d: 'M6 -334 Q12 -332 18 -334 L17 -331 Q12 -330 7 -331 Z', fill: '#F2EFE6' }, Hc);
    const mouthTeethL = $('path', { d: 'M7 -328 Q12 -327 17 -328 L16 -326 Q12 -325 8 -326 Z', fill: '#E2DDD0' }, Hc);

    // Matte tactical FAST combat helmet + ARC side rail + chinstrap
    const helmD = 'M-26 -354 C-28 -384 -10 -398 10 -396 C28 -394 38 -378 36 -362 C26 -366 12 -368 -2 -364 C-8 -358 -12 -348 -14 -340 C-22 -342 -26 -346 -26 -354 Z';
    pathR(Hc, helmD, HELM);
    pathR(Hc, 'M-24 -356 C-24 -380 -8 -394 10 -392 C-2 -384 -12 -370 -14 -346 C-20 -348 -24 -350 -24 -356 Z', HELM_D, { opacity: 0.72 });
    pathR(Hc, 'M-6 -392 C8 -394 22 -388 30 -374 C22 -380 8 -384 -6 -386 Z', HELM_L, { opacity: 0.8 });
    $('path', { d: helmD, fill: gHelm, opacity: 0.58 }, Hc);
    // Helmet ARC side rail + comms headset cup + chinstrap
    pathR(Hc, 'M-18 -364 L6 -366 L6 -360 L-18 -358 Z', GEAR);
    ell(Hc, -12, -348, 7, 9, GEAR);
    ell(Hc, -11, -348, 4, 6, GEAR_L);
    $('path', { d: 'M-10 -340 Q-4 -324 8 -320', stroke: GEAR, 'stroke-width': 2.6, fill: 'none' }, Hc);

    // Raised NVG shroud + flipped-up dual-tube night vision goggles on helmet brow
    const nvgMountD = 'M24 -378 L36 -384 L38 -374 L26 -368 Z';
    pathR(Hc, nvgMountD, GEAR);
    const nvgTubeD = 'M22 -386 L42 -398 L48 -388 L28 -376 Z';
    pathR(Hc, nvgTubeD, GEAR_L);
    pathR(Hc, 'M28 -382 L44 -392 L47 -386 L31 -376 Z', GEAR);
    const nvgLens = $('ellipse', { cx: 45, cy: -392, rx: 3.2, ry: 4.8, transform: 'rotate(-28 45 -392)', fill: '#3CE87A', opacity: 0.82 }, Hc);

    // Sculpted granite head + helmet + frozen mid-scream face overlay
    const headSt = $('g', { class: 'sol-stone', opacity: 0 }, Hc);
    $('path', { d: faceD, fill: STONE }, headSt);
    $('ellipse', { cx: 18, cy: -350, rx: 6.2, ry: 5.4, fill: STONE_D }, headSt);
    $('ellipse', { cx: -1, cy: -350, rx: 5.0, ry: 5.0, fill: STONE_D }, headSt);
    const mouthSt = $('ellipse', { cx: 12, cy: -331, rx: 7.8, ry: 5.2, fill: '#2B3136' }, headSt);
    $('path', { d: helmD, fill: STONE_L }, headSt);
    $('path', { d: nvgMountD, fill: STONE_D }, headSt);
    $('path', { d: nvgTubeD, fill: STONE }, headSt);
    $('path', { d: helmD, fill: gStone, opacity: 0.74 }, headSt);
    $('path', { d: 'M-10 -386 L4 -370 L-2 -348 M20 -360 L26 -338', stroke: '#2A3035', 'stroke-width': 2, fill: 'none' }, headSt);

    // Markers on head
    const eyeMk = $('circle', { cx: 18, cy: -350, r: 1, fill: 'none' }, Hc);
    const headMk = $('circle', { cx: 4, cy: -348, r: 1, fill: 'none' }, Hc);
    const mouthMk = $('circle', { cx: 12, cy: -331, r: 1, fill: 'none' }, Hc);

    // Front arm holding the crumpled 4-pixel photograph (mounted last so it overlaps torso)
    const armF = makeArm(B, 22, -296, false, true);

    const stoneEls = Array.from(g.querySelectorAll('.sol-stone'));

    rig.root = g;
    rig.g = g;
    rig.dynHead = true;
    rig.mk = { eye: eyeMk, head: headMk, mouth: mouthMk, photo: armF.photoMk, body: bodyMk };
    rig.N = {
      bodyY: 0, bodyRot: 4, lift: 0, head: 0, mouth: 0.2, eyeLook: 0,
      aL: [-14, 18], aR: [42, 82], lF: [10, 6], lB: [-10, -8],
      stone: 0, shakeX: 0, shakeY: 0,
    };

    rig.apply = (p) => {
      const lift = p.lift || 0;
      const sx = p.shakeX || 0, sy = p.shakeY || 0;
      tr(root, sx, (p.bodyY || 0) - lift + sy);
      sh.setAttribute('rx', f2(clamp(78 - lift * 0.2, 28, 92)));
      sh.setAttribute('opacity', f2(clamp(0.5 - lift * 0.002, 0.08, 0.56)));

      const br = p.bodyRot || 0;
      body.set(br);
      bodyBack.set(br);
      headG.set(p.head || 0);

      // Eye glance shift & terrified screaming mouth
      const el = clamp(p.eyeLook || 0, -1, 1);
      tr(pupilsG, el * 2.2, 0);
      const mo = clamp(p.mouth === undefined ? 0.2 : p.mouth, 0, 1.1);
      const mRy = 1.8 + mo * 7.6;
      mouthCav.setAttribute('ry', f2(mRy));
      mouthSt.setAttribute('ry', f2(mRy));
      mouthTeethU.setAttribute('opacity', mo > 0.22 ? 1 : 0);
      mouthTeethL.setAttribute('transform', `translate(0,${f2(mo * 4.5)})`);
      mouthTeethL.setAttribute('opacity', mo > 0.35 ? 1 : 0);

      // Dynamic granite petrification overlay (photo stays vivid!)
      const st = clamp(p.stone || 0, 0, 1);
      stoneEls.forEach((elS) => elS.setAttribute('opacity', f2(st)));
      nvgLens.setAttribute('opacity', f2(0.82 * (1 - st)));

      // Articulated limbs (standard rigs.js convention: + = forward toward +x)
      const setL = (L, a) => { L.hip.set(-a[0]); L.knee.set(-(a[1] - a[0])); };
      const setA = (A, a) => { A.shd.set(-a[0]); A.elb.set(-(a[1] - a[0])); };
      setL(legF, p.lF || [10, 6]);
      setL(legB, p.lB || [-10, -8]);
      setA(armB, p.aL || [-14, 18]);
      setA(armF, p.aR || [42, 82]);
    };

    return rig;
  }

  const SOLDIER = {
    idle: (c) => ({
      bodyY: 2.5 * Math.sin(c.t * 2.8), bodyRot: 4 + 1.5 * Math.sin(c.t * 1.9),
      head: 2 * Math.sin(c.t * 1.6), mouth: 0.16, eyeLook: 0.2,
      aL: [-14, 18], aR: [44, 86], lF: [10, 6], lB: [-10, -8], stone: 0,
    }),
    run: (c) => {
      const f = 2 * Math.PI * (c.p.speed || 2.8) * c.lt;
      const s = Math.sin(f);
      return {
        bodyY: 8 + 10 * Math.abs(s), bodyRot: 22 + 3 * s, head: -10,
        mouth: 0.65, eyeLook: 0.4,
        lF: legPh(f, 8, 42, 46), lB: legPh(f + Math.PI, 8, 42, 46),
        aL: [-28 + 34 * s, 26 + 24 * s], aR: [54 - 14 * s, 96 - 10 * s],
        stone: 0, shakeX: 1.8 * Math.sin(c.lt * 34),
      };
    },
    'look-back': (c) => {
      const f = 2 * Math.PI * (c.p.speed || 2.1) * c.lt;
      const s = Math.sin(f);
      return {
        bodyY: 12 + 7 * Math.abs(s), bodyRot: 14 + 4 * s, head: -26 + 3 * Math.sin(c.lt * 14),
        mouth: 0.78, eyeLook: -1,
        lF: legPh(f, 12, 34, 38), lB: legPh(f + Math.PI, 12, 34, 38),
        aL: [-34 + 20 * s, 14], aR: [62, 108],
        stone: 0, shakeX: 3.2 * Math.sin(c.lt * 46),
      };
    },
    petrify: (c) => {
      const st = lerp(c.p.stone0 || 0, c.p.stone1 === undefined ? 1 : c.p.stone1, clamp(c.u));
      const rem = 1 - st;
      return {
        bodyY: 14, bodyRot: 18, head: -22, mouth: 0.92, eyeLook: -0.9,
        lF: [36, 12], lB: [-34, -52], aL: [-42, 8], aR: [74, 114],
        stone: st, shakeX: 4.5 * rem * Math.sin(c.lt * 52),
      };
    },
    statue: () => ({
      bodyY: 14, bodyRot: 18, head: -22, mouth: 0.92, eyeLook: -0.9,
      lF: [36, 12], lB: [-34, -52], aL: [-42, 8], aR: [74, 114],
      stone: 1.0, shakeX: 0, shakeY: 0,
    }),
  };
  SOLDIER.fade = SOLDIER.idle;

  // ---- KOSCHEI THE DEATHLESS (Slavic skeletal sorcerer king, jagged bone crown, tattered cloak, necrotic green aura, bone cleaver) ----
  const T = (el, x, y, r) => el.setAttribute('transform', `translate(${x} ${y}) rotate(${r || 0})`);
  function buildKoschei() {
    const root = $('g'), body = $('g', {}, root);
    // Layered tattered Slavic royal mantle (Vasnetsov/Bilibin inspired: obsidian + dark crimson + tarnished gold trim)
    $('path', { d: 'M-58,-132 Q-128,-10 -116,196 L-64,174 L-26,204 L0,182 L28,204 L68,174 L116,196 Q128,-10 58,-132 Z', fill: '#0d1114' }, body);
    $('path', { d: 'M-50,-128 Q-96,10 -86,184 L86,184 Q96,10 50,-128 Z', fill: '#2a0e16' }, body);
    $('path', { d: 'M-48,-126 Q-88,8 -78,178', stroke: '#8a6d3b', 'stroke-width': 4, fill: 'none', opacity: 0.75 }, body);
    $('path', { d: 'M48,-126 Q88,8 78,178', stroke: '#8a6d3b', 'stroke-width': 4, fill: 'none', opacity: 0.75 }, body);
    // Gaunt legs with iron greaves
    const legL = $('g', { transform: 'translate(-22 4)' }, body);
    $('polygon', { points: '-10,0 10,0 7,104 -8,104', fill: '#1a2024' }, legL);
    const shinL = $('g', { transform: 'translate(0 100)' }, legL);
    $('polygon', { points: '-8,0 8,0 11,96 -11,96', fill: '#2c3538' }, shinL);
    $('polygon', { points: '-9,18 9,18 8,26 -8,26', fill: '#8a6d3b' }, shinL);
    const legR = $('g', { transform: 'translate(22 4)' }, body);
    $('polygon', { points: '-10,0 10,0 8,104 -7,104', fill: '#1a2024' }, legR);
    const shinR = $('g', { transform: 'translate(0 100)' }, legR);
    $('polygon', { points: '-8,0 8,0 11,96 -11,96', fill: '#2c3538' }, shinR);
    $('polygon', { points: '-9,18 9,18 8,26 -8,26', fill: '#8a6d3b' }, shinR);
    // Emaciated skeletal torso + torn royal kaftan + glowing necrotic core + detailed ribcage
    const torso = $('g', {}, body);
    $('polygon', { points: '-54,-134 54,-134 34,14 -34,14', fill: '#1b1418' }, torso);
    $('path', { d: 'M-58,-134 Q-32,-150 0,-138 Q32,-150 58,-134 L48,-108 L-48,-108 Z', fill: '#2b2420' }, torso); // tattered fur collar
    $('ellipse', { cx: 0, cy: -72, rx: 18, ry: 28, fill: '#2aff7a', opacity: 0.28 }, torso);
    $('rect', { x: -3, y: -116, width: 6, height: 112, rx: 2, fill: '#9fb0a4' }, torso); // sternum/spine
    for (const [ry, w] of [[-106, 36], [-88, 34], [-70, 30], [-52, 24], [-34, 18]]) {
      $('path', { d: `M-${w},${ry} Q0,${ry + 11} ${w},${ry}`, stroke: '#b8c9bc', 'stroke-width': 5.5, fill: 'none', 'stroke-linecap': 'round' }, torso);
      $('path', { d: `M-${w},${ry - 1.5} Q0,${ry + 8} ${w},${ry - 1.5}`, stroke: '#e2efe5', 'stroke-width': 1.8, fill: 'none', opacity: 0.7 }, torso);
    }
    // Ornate Slavic belt with emerald clasp
    $('rect', { x: -36, y: -6, width: 72, height: 14, rx: 3, fill: '#3a2a18', stroke: '#b89448', 'stroke-width': 2.5 }, torso);
    $('polygon', { points: '0,-10 10,1 0,12 -10,1', fill: '#38ff88', stroke: '#d4b460', 'stroke-width': 2 }, torso);
    // Bony arms with tattered sleeves & clawed hands
    const armL = $('g', { transform: 'translate(-48 -122)' }, torso);
    $('polygon', { points: '-12,0 12,0 8,86 -10,86', fill: '#24141a' }, armL);
    $('polygon', { points: '-14,-4 14,-4 10,22 -12,22', fill: '#3c302a' }, armL); // shoulder pauldron
    const foreL = $('g', { transform: 'translate(0 82)' }, armL);
    $('polygon', { points: '-6,0 6,0 4,84 -5,84', fill: '#aebfb2' }, foreL);
    for (const cx of [-8, -2, 4, 9]) $('path', { d: `M${cx},82 L${cx * 1.4},104`, stroke: '#d8e6dc', 'stroke-width': 3, 'stroke-linecap': 'round' }, foreL);
    const armR = $('g', { transform: 'translate(48 -122)' }, torso);
    $('polygon', { points: '-12,0 12,0 10,86 -8,86', fill: '#24141a' }, armR);
    $('polygon', { points: '-14,-4 14,-4 12,22 -10,22', fill: '#3c302a' }, armR);
    const foreR = $('g', { transform: 'translate(0 82)' }, armR);
    $('polygon', { points: '-6,0 6,0 5,84 -4,84', fill: '#aebfb2' }, foreR);
    // Ornate curved Slavic Bone-Cleaver / Sorcerer Sabre
    const weapon = $('g', { transform: 'translate(6 78)' }, foreR);
    $('rect', { x: -5, y: -220, width: 10, height: 290, rx: 3, fill: '#2c3834', stroke: '#8a6d3b', 'stroke-width': 2 }, weapon);
    $('path', { d: 'M5,-222 Q56,-178 38,-102 L6,-116 Z', fill: '#c6f7d6', stroke: '#38ff88', 'stroke-width': 3 }, weapon);
    $('path', { d: 'M12,-206 Q36,-170 26,-122', stroke: '#ffffff', 'stroke-width': 2.5, fill: 'none', opacity: 0.8 }, weapon);
    $('polygon', { points: '-24,-80 28,-80 18,-66 -18,-66', fill: '#b89448' }, weapon); // gold crossguard
    const hand = $('circle', { cx: 18, cy: -160, r: 2, fill: 'none' }, weapon);
    // Detailed Gaunt Skull/Face (Vasnetsov style: gaunt cheekbones, sunken sockets, scraggly white hair, tall Byzantine tsar crown)
    const head = $('g', { transform: 'translate(0 -142)' }, torso);
    $('path', { d: 'M-38,-56 Q-56,-14 -44,24 L-26,6 Q-32,-20 -28,-48 Z', fill: '#aeb8b2', opacity: 0.7 }, head); // wispy hair L
    $('path', { d: 'M38,-56 Q56,-14 44,24 L26,6 Q32,-20 28,-48 Z', fill: '#aeb8b2', opacity: 0.7 }, head);  // wispy hair R
    $('path', { d: 'M-30,-68 Q0,-82 30,-68 Q38,-36 28,-12 Q16,10 0,14 Q-16,10 -28,-12 Q-38,-36 -30,-68 Z', fill: '#cad6cb', stroke: '#6c7c70', 'stroke-width': 2 }, head);
    // Sunken dark eye sockets + brow ridge
    $('ellipse', { cx: -13, cy: -38, rx: 11, ry: 9, fill: '#121816' }, head);
    $('ellipse', { cx: 13, cy: -38, rx: 11, ry: 9, fill: '#121816' }, head);
    $('path', { d: 'M-26,-50 Q-12,-44 0,-48 Q12,-44 26,-50', stroke: '#58685c', 'stroke-width': 3.5, fill: 'none' }, head);
    // Nasal cavity + gaunt cheek lines
    $('polygon', { points: '0,-32 5,-18 -5,-18', fill: '#222b26' }, head);
    $('path', { d: 'M-26,-24 Q-18,-10 -14,2 M26,-24 Q18,-10 14,2', stroke: '#7b8c7f', 'stroke-width': 2, fill: 'none' }, head);
    // Hinged jaw with teeth
    const jaw = $('g', { transform: 'translate(0 2)' }, head);
    $('polygon', { points: '-17,-8 17,-8 13,18 -13,18', fill: '#101614' }, jaw);
    for (const tx of [-12, -6, 0, 6, 12]) $('rect', { x: tx - 2, y: -7, width: 4, height: 7, rx: 1, fill: '#e6eadc' }, jaw);
    for (const tx of [-9, -3, 3, 9]) $('rect', { x: tx - 2, y: 6, width: 4, height: 7, rx: 1, fill: '#d4d8c8' }, jaw);
    // Tall ornate Slavic Gold & Iron Tsar Crown with emeralds
    $('polygon', { points: '-36,-62 -44,-118 -24,-84 -10,-128 0,-94 10,-128 24,-84 44,-118 36,-62', fill: '#b89448', stroke: '#5c461e', 'stroke-width': 2.5 }, head);
    $('rect', { x: -36, y: -70, width: 72, height: 12, rx: 2, fill: '#8a6d3b' }, head);
    for (const gx of [-22, 0, 22]) $('circle', { cx: gx, cy: -64, r: 4, fill: '#38ff88' }, head);
    const eyeL = $('circle', { cx: -13, cy: -38, r: 5.5, fill: '#38ff88' }, head);
    const eyeR = $('circle', { cx: 13, cy: -38, r: 5.5, fill: '#38ff88' }, head);
    const eye = $('circle', { cx: 13, cy: -38, r: 2, fill: 'none' }, head);
    const mouth = $('circle', { cx: 0, cy: 2, r: 2, fill: 'none' }, jaw);
    return {
      root, fills: [], markers: { eye, mouth, hand }, N: { bodyY: 0, bodyRot: 0, head: 0, mouth: 0.1, aL: [16, -24], aR: [-22, -38], lL: [-6, 8], lR: [8, -6], eyeGlow: 1 },
      apply(p) {
        T(body, 0, p.bodyY || 0, p.bodyRot || 0);
        T(head, 0, -142, p.head || 0);
        T(jaw, 0, 2 + (p.mouth || 0) * 14, 0);
        const aL = p.aL || [16, -24], aR = p.aR || [-22, -38], lL = p.lL || [-8, 12], lR = p.lR || [10, -8];
        T(armL, -48, -122, aL[0]); T(foreL, 0, 82, aL[1]);
        T(armR, 48, -122, aR[0]); T(foreR, 0, 82, aR[1]);
        T(legL, -22, 4, lL[0]); T(shinL, 0, 100, lL[1]);
        T(legR, 22, 4, lR[0]); T(shinR, 0, 100, lR[1]);
        const eg = p.eyeGlow === undefined ? 1 : p.eyeGlow;
        eyeL.setAttribute('r', 4.5 + 3.2 * eg); eyeR.setAttribute('r', 4.5 + 3.2 * eg);
      },
    };
  }
  const KOSCHEI = {
    idle: (c) => ({ bodyY: Math.sin(c.lt * 2.6) * 5, bodyRot: Math.sin(c.lt * 1.4) * 2, head: Math.sin(c.lt * 2.1) * 3, mouth: 0.12 + 0.08 * Math.sin(c.lt * 3), aL: [18 + Math.sin(c.lt * 2) * 6, -28], aR: [-24 - Math.sin(c.lt * 2) * 6, -42], lL: [-6, 8], lR: [8, -6], eyeGlow: 1 }),
    talk: (c) => ({ bodyY: Math.sin(c.lt * 3) * 4, bodyRot: 3, head: Math.sin(c.lt * 5) * 4, mouth: 0.2 + 0.75 * (c.amp || Math.abs(Math.sin(c.lt * 11))), aL: [24, -46], aR: [-34, -54], lL: [-6, 8], lR: [8, -6], eyeGlow: 1.3 }),
    strike: (c) => { const s = Math.sin(clamp(c.u) * Math.PI); return { bodyY: -12 * s, bodyRot: 18 * s, head: -8 * s, mouth: 0.85 * s, aL: [40 * s, -40], aR: [-115 * s, -20], lL: [-20 * s, 22 * s], lR: [24 * s, -12 * s], eyeGlow: 1.6 }; },
    special: (c) => ({ bodyY: -18 + Math.sin(c.lt * 6) * 6, bodyRot: -6, head: -12, mouth: 0.75 + 0.2 * Math.sin(c.lt * 14), aL: [-96, -24], aR: [-112, -18], lL: [-10, 14], lR: [12, -10], eyeGlow: 2.0 }),
    roar: (c) => ({ bodyY: -10, bodyRot: -10, head: -18, mouth: 1.0, aL: [-78, -32], aR: [-88, -28], lL: [-14, 16], lR: [14, -14], eyeGlow: 2.0 }),
    hurt: (c) => ({ bodyY: 16, bodyRot: -18, head: 14, mouth: 0.9, aL: [44, 16], aR: [28, 22], lL: [-22, 32], lR: [18, 20], eyeGlow: 0.6 }),
    defeat: (c) => { const k = clamp(c.u); return { bodyY: 80 * k, bodyRot: -42 * k, head: 28 * k, mouth: 1.0, aL: [60 * k, 40 * k], aR: [70 * k, 30 * k], lL: [-30 * k, 50 * k], lR: [20 * k, 40 * k], eyeGlow: Math.max(0, 1 - k * 1.4) }; },
  };
  KOSCHEI.rise = KOSCHEI.special; KOSCHEI.appear = KOSCHEI.idle; KOSCHEI.recoil = KOSCHEI.hurt;

  // ---- VALKYRIE (Peter Nicolai Arbo 1869 & Poetic Edda inspired: layered feathered wings, gilded winged helm, flowing golden hair, lamellar silver-gold armor, Runic shield, Spear of Valhalla) ----
  function buildValkyrie() {
    const root = $('g'), body = $('g', {}, root);
    // Flowing crimson-navy Norse war cloak behind body
    $('path', { d: 'M-44,-126 Q-92,16 -78,186 L78,186 Q92,16 44,-126 Z', fill: '#5a1624' }, body);
    $('path', { d: 'M-38,-122 Q-78,12 -66,180', stroke: '#d8b460', 'stroke-width': 3.5, fill: 'none', opacity: 0.8 }, body);
    // Multi-layered feathered swan/angel wings (7 sculpted primary feathers each side!)
    const wingL = $('g', { transform: 'translate(-24 -120)' }, body);
    for (let i = 0; i < 7; i++) {
      const ang = -36 + i * 11, len = 210 - i * 16;
      $('path', { d: `M0,0 Q${-len * 0.55},${-24 + i * 8} ${-len},${-10 + i * 14} Q${-len * 0.6},${18 + i * 10} 0,20 Z`, fill: i % 2 === 0 ? '#eef9ff' : '#bceaff', stroke: '#6bcce8', 'stroke-width': 1.5, transform: `rotate(${ang * 0.25})` }, wingL);
    }
    const wingR = $('g', { transform: 'translate(24 -120)' }, body);
    for (let i = 0; i < 7; i++) {
      const ang = 36 - i * 11, len = 210 - i * 16;
      $('path', { d: `M0,0 Q${len * 0.55},${-24 + i * 8} ${len},${-10 + i * 14} Q${len * 0.6},${18 + i * 10} 0,20 Z`, fill: i % 2 === 0 ? '#eef9ff' : '#bceaff', stroke: '#6bcce8', 'stroke-width': 1.5, transform: `rotate(${ang * 0.25})` }, wingR);
    }
    // Armored legs + gold-trimmed greaves
    const legL = $('g', { transform: 'translate(-18 18)' }, body);
    $('polygon', { points: '-11,0 11,0 9,94 -11,94', fill: '#223446' }, legL);
    const shinL = $('g', { transform: 'translate(0 90)' }, legL);
    $('polygon', { points: '-9,0 9,0 12,92 -12,92', fill: '#b8d0e2', stroke: '#d8b460', 'stroke-width': 2 }, shinL);
    const legR = $('g', { transform: 'translate(18 18)' }, body);
    $('polygon', { points: '-11,0 11,0 11,94 -9,94', fill: '#223446' }, legR);
    const shinR = $('g', { transform: 'translate(0 90)' }, legR);
    $('polygon', { points: '-9,0 9,0 12,92 -12,92', fill: '#b8d0e2', stroke: '#d8b460', 'stroke-width': 2 }, shinR);
    // Silver-and-gold Viking lamellar breastplate + battle skirt
    const torso = $('g', {}, body);
    $('polygon', { points: '-42,-128 42,-128 32,22 -32,22', fill: '#c8dce8', stroke: '#d8b460', 'stroke-width': 2.5 }, torso);
    $('polygon', { points: '-28,-112 28,-112 18,-18 -18,-18', fill: '#2c4a66', stroke: '#7cf4ff', 'stroke-width': 2 }, torso);
    $('polygon', { points: '0,-104 14,-72 0,-38 -14,-72', fill: '#e8fbff', opacity: 0.85 }, torso); // Valknut/aurora emblem
    $('rect', { x: -34, y: 10, width: 68, height: 14, rx: 3, fill: '#4a2c1c', stroke: '#e2c068', 'stroke-width': 2.5 }, torso);
    $('polygon', { points: '-36,24 36,24 52,96 -52,96', fill: '#1f364d', stroke: '#d8b460', 'stroke-width': 2 }, torso);
    // Pauldrons + arms + ornate Round Runic Shield
    const armL = $('g', { transform: 'translate(-42 -118)' }, torso);
    $('ellipse', { cx: -4, cy: 6, rx: 18, ry: 14, fill: '#d6e8f2', stroke: '#d8b460', 'stroke-width': 2.5 }, armL);
    $('polygon', { points: '-9,10 9,10 7,78 -7,78', fill: '#9ebad0' }, armL);
    const foreL = $('g', { transform: 'translate(0 74)' }, armL);
    $('polygon', { points: '-7,0 7,0 6,72 -6,72', fill: '#d8ebf5', stroke: '#d8b460', 'stroke-width': 1.5 }, foreL);
    const shield = $('g', { transform: 'translate(-12 56)' }, foreL);
    $('circle', { cx: 0, cy: 0, r: 48, fill: '#1e3a56', stroke: '#e2c068', 'stroke-width': 6 }, shield);
    $('circle', { cx: 0, cy: 0, r: 36, fill: 'none', stroke: '#7cf4ff', 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }, shield);
    $('circle', { cx: 0, cy: 0, r: 15, fill: '#e2c068', stroke: '#ffffff', 'stroke-width': 2 }, shield);
    // Right arm + Gilded Spear of Valhalla
    const armR = $('g', { transform: 'translate(42 -118)' }, torso);
    $('ellipse', { cx: 4, cy: 6, rx: 18, ry: 14, fill: '#d6e8f2', stroke: '#d8b460', 'stroke-width': 2.5 }, armR);
    $('polygon', { points: '-9,10 9,10 7,78 -7,78', fill: '#9ebad0' }, armR);
    const foreR = $('g', { transform: 'translate(0 74)' }, armR);
    $('polygon', { points: '-7,0 7,0 6,72 -6,72', fill: '#d8ebf5', stroke: '#d8b460', 'stroke-width': 1.5 }, foreR);
    const spear = $('g', { transform: 'translate(6 64)' }, foreR);
    $('rect', { x: -4.5, y: -230, width: 9, height: 344, rx: 3, fill: '#c8a654', stroke: '#fff2cc', 'stroke-width': 1.2 }, spear);
    $('polygon', { points: '-18,-216 18,-216 10,-204 -10,-204', fill: '#e2c068' }, spear);
    $('polygon', { points: '0,-292 18,-218 0,-206 -18,-218', fill: '#e8fbff', stroke: '#7cf4ff', 'stroke-width': 2.5 }, spear);
    const hand = $('circle', { cx: 0, cy: -260, r: 2, fill: 'none' }, spear);
    // Classical Norse Head: flowing golden hair, gilded winged helm with nasal guard, bright aurora eyes
    const head = $('g', { transform: 'translate(0 -140)' }, torso);
    $('path', { d: 'M-30,-42 Q-56,4 -42,68 L-18,44 Q-26,0 -20,-34 Z', fill: '#e8be58', stroke: '#b88a28', 'stroke-width': 1.5 }, head);
    $('path', { d: 'M30,-42 Q56,4 42,68 L18,44 Q26,0 20,-34 Z', fill: '#e8be58', stroke: '#b88a28', 'stroke-width': 1.5 }, head);
    $('ellipse', { cx: 0, cy: -30, rx: 25, ry: 31, fill: '#f5dcc8' }, head);
    $('path', { d: 'M-29,-36 Q0,-76 29,-36 L26,-20 L4,-20 L0,-8 L-4,-20 L-26,-20 Z', fill: '#c8dce8', stroke: '#e2c068', 'stroke-width': 2.5 }, head); // nasal guard helm
    // Sculpted winged helm plumes
    $('path', { d: 'M-26,-44 Q-64,-78 -68,-104 Q-40,-84 -16,-56 Z', fill: '#f0fbff', stroke: '#d8b460', 'stroke-width': 2 }, head);
    $('path', { d: 'M26,-44 Q64,-78 68,-104 Q40,-84 16,-56 Z', fill: '#f0fbff', stroke: '#d8b460', 'stroke-width': 2 }, head);
    const eyeL = $('circle', { cx: -10, cy: -28, r: 4.5, fill: '#7cf4ff' }, head);
    const eyeR = $('circle', { cx: 10, cy: -28, r: 4.5, fill: '#7cf4ff' }, head);
    const eye = $('circle', { cx: -10, cy: -28, r: 2, fill: 'none' }, head);
    const mouth = $('ellipse', { cx: 0, cy: -9, rx: 7, ry: 2, fill: '#a65858' }, head);
    return {
      root, fills: [], markers: { eye, mouth, hand }, N: { bodyY: 0, bodyRot: 0, head: 0, wing: 0, mouth: 0.05, aL: [18, -32], aR: [-22, -36], lL: [-6, 8], lR: [8, -6], eyeGlow: 1 },
      apply(p) {
        T(body, 0, p.bodyY || 0, p.bodyRot || 0);
        T(head, 0, -140, p.head || 0);
        const w = p.wing || 0;
        T(wingL, -24, -120, w); T(wingR, 24, -120, -w);
        const aL = p.aL || [12, -28], aR = p.aR || [-18, -32], lL = p.lL || [-6, 8], lR = p.lR || [8, -6];
        T(armL, -42, -118, aL[0]); T(foreL, 0, 74, aL[1]);
        T(armR, 42, -118, aR[0]); T(foreR, 0, 74, aR[1]);
        T(legL, -18, 18, lL[0]); T(shinL, 0, 90, lL[1]);
        T(legR, 18, 18, lR[0]); T(shinR, 0, 90, lR[1]);
        mouth.setAttribute('ry', 2 + (p.mouth || 0) * 6);
        const eg = p.eyeGlow === undefined ? 1 : p.eyeGlow;
        eyeL.setAttribute('r', 4 + 2.5 * eg); eyeR.setAttribute('r', 4 + 2.5 * eg);
      },
    };
  }
  const VALKYRIE = {
    idle: (c) => ({ bodyY: Math.sin(c.lt * 2.8) * 6, bodyRot: Math.sin(c.lt * 1.6) * 2, head: 0, wing: Math.sin(c.lt * 3.2) * 12, mouth: 0.05, aL: [18, -32], aR: [-22, -36], lL: [-6, 8], lR: [8, -6], eyeGlow: 1 }),
    'land-hero': (c) => ({ bodyY: 16, bodyRot: -8, head: 6, wing: -18, mouth: 0.1, aL: [34, -44], aR: [-42, -26], lL: [-22, 34], lR: [24, 18], eyeGlow: 1.5 }),
    talk: (c) => ({ bodyY: Math.sin(c.lt * 2.8) * 4, bodyRot: -2, head: Math.sin(c.lt * 4) * 3, wing: Math.sin(c.lt * 3) * 8, mouth: 0.15 + 0.75 * (c.amp || Math.abs(Math.sin(c.lt * 10))), aL: [18, -32], aR: [-26, -38], lL: [-6, 8], lR: [8, -6], eyeGlow: 1.2 }),
    attack: (c) => { const s = Math.sin(clamp(c.u) * Math.PI); return { bodyY: -18 * s, bodyRot: -18 * s, head: 8 * s, wing: -28 * s, mouth: 0.7 * s, aL: [32 * s, -48], aR: [-118 * s, -12], lL: [-18 * s, 20 * s], lR: [22 * s, -14 * s], eyeGlow: 1.8 }; },
    'power-up': (c) => ({ bodyY: -26 + Math.sin(c.lt * 8) * 5, bodyRot: 6, head: -10, wing: -24 + Math.sin(c.lt * 10) * 14, mouth: 0.6, aL: [46, -54], aR: [-126, -10], lL: [-10, 14], lR: [10, -10], eyeGlow: 2.0 }),
    block: (c) => ({ bodyY: 8, bodyRot: 10, head: -6, wing: 14, mouth: 0.2, aL: [-54, -22], aR: [26, -42], lL: [-16, 22], lR: [20, 14], eyeGlow: 1.4 }),
    hurt: (c) => ({ bodyY: 22, bodyRot: 22, head: -14, wing: 28, mouth: 0.85, aL: [-20, 18], aR: [44, 24], lL: [-24, 36], lR: [18, 22], eyeGlow: 0.5 }),
    kneel: (c) => ({ bodyY: 54, bodyRot: -6, head: 10, wing: 22, mouth: 0.15, aL: [24, -18], aR: [-18, -14], lL: [-34, 62], lR: [32, 48], eyeGlow: 0.8 }),
  };
  VALKYRIE.stagger = VALKYRIE.hurt; VALKYRIE.run = VALKYRIE.attack; VALKYRIE.walk = VALKYRIE.idle;

  // --- KRAMPUS (Alpine Christmas Devil: curved goat horns, cloven hoof, rusty chains & bells, birch rods Ruten, wicker basket) ---
  function buildKrampus() {
    const root = $('g'), body = $('g', {}, root);
    // Wicker basket (Butte) strapped behind shoulders
    const basket = $('g', { transform: 'translate(-22 -70)' }, body);
    $('polygon', { points: '-52,-88 26,-98 18,32 -44,24', fill: '#5c3c20', stroke: '#2c180a', 'stroke-width': 3 }, basket);
    for (let y = -70; y <= 10; y += 20) $('line', { x1: -48, y1: y, x2: 20, y2: y - 4, stroke: '#3a2210', 'stroke-width': 2.5 }, basket);
    // Asymmetric legs: left human clawed leg, right goat cloven hoof
    const legL = $('g', { transform: 'translate(-20 18)' }, body);
    $('polygon', { points: '-14,0 14,0 10,96 -12,96', fill: '#2a1d1a' }, legL);
    const shinL = $('g', { transform: 'translate(0 92)' }, legL);
    $('polygon', { points: '-11,0 11,0 14,96 -14,96', fill: '#1e1412' }, shinL);
    $('polygon', { points: '-14,92 18,92 26,108 -16,108', fill: '#3d2a24' }, shinL);
    const legR = $('g', { transform: 'translate(22 18)' }, body);
    $('polygon', { points: '-14,0 14,0 18,86 -10,86', fill: '#2a1d1a' }, legR);
    const shinR = $('g', { transform: 'translate(4 84)' }, legR);
    $('polygon', { points: '-9,0 9,0 4,94 -12,94', fill: '#1c1210' }, shinR);
    $('polygon', { points: '-12,90 10,90 18,110 -14,110', fill: '#111116', stroke: '#4a3a3a', 'stroke-width': 2 }, shinR); // goat hoof
    // Furred torso + jagged dark pelt + rusty chest chains & brass bells
    const torso = $('g', {}, body);
    $('polygon', { points: '-48,-138 52,-130 34,26 -34,26', fill: '#2d1c18', stroke: '#140c0a', 'stroke-width': 2.5 }, torso);
    $('polygon', { points: '-56,-132 -18,-146 0,-118 22,-144 58,-126 40,-76 -40,-76', fill: '#1a1214' }, torso);
    // Rusty iron chain sash + Krampusglocken bells
    $('path', { d: 'M-44,-118 Q0,-34 38,14', stroke: '#6c5246', 'stroke-width': 7, fill: 'none', 'stroke-dasharray': '10 6' }, torso);
    $('path', { d: 'M44,-112 Q-4,-38 -34,18', stroke: '#5a4238', 'stroke-width': 6, fill: 'none', 'stroke-dasharray': '10 6' }, torso);
    for (const [bx, by] of [[-16, -32], [18, -10], [-28, 12]]) {
      $('polygon', { points: `${bx - 8},${by} ${bx + 8},${by} ${bx + 12},${by + 16} ${bx - 12},${by + 16}`, fill: '#b88a32', stroke: '#5a3e10', 'stroke-width': 1.5 }, torso);
    }
    // Left arm + bundle of birch rods (Ruten)
    const armL = $('g', { transform: 'translate(-48 -122)' }, torso);
    $('polygon', { points: '-13,0 13,0 9,86 -9,86', fill: '#2d1c18' }, armL);
    const foreL = $('g', { transform: 'translate(0 82)' }, armL);
    $('polygon', { points: '-10,0 10,0 8,78 -8,78', fill: '#221512' }, foreL);
    const ruten = $('g', { transform: 'translate(-4 68)' }, foreL);
    for (const ang of [-16, -8, 0, 8, 16]) {
      $('line', { x1: 0, y1: 18, x2: Math.sin(ang * Math.PI / 180) * 140, y2: -135, stroke: '#7a5234', 'stroke-width': 4, 'stroke-linecap': 'round' }, ruten);
    }
    $('rect', { x: -10, y: -6, width: 20, height: 14, rx: 3, fill: '#9e2a2b' }, ruten);
    // Right arm + heavy rusty chain whip
    const armR = $('g', { transform: 'translate(50 -116)' }, torso);
    $('polygon', { points: '-14,0 14,0 10,88 -10,88', fill: '#2d1c18' }, armR);
    const foreR = $('g', { transform: 'translate(0 84)' }, armR);
    $('polygon', { points: '-11,0 11,0 9,82 -9,82', fill: '#221512' }, foreR);
    const chain = $('g', { transform: 'translate(4 72)' }, foreR);
    $('path', { d: 'M0,0 Q40,56 18,128 Q-10,176 28,210', stroke: '#7d6256', 'stroke-width': 7, fill: 'none', 'stroke-dasharray': '12 6' }, chain);
    const hand = $('circle', { cx: 18, cy: 128, r: 2, fill: 'none' }, chain);
    // Horned demon-goat head, glowing blood-red eyes, fangs, long pointed tongue
    const head = $('g', { transform: 'translate(4 -144)' }, torso);
    $('path', { d: 'M-20,-54 Q-68,-132 -98,-110 Q-72,-160 -10,-68 Z', fill: '#1a1416', stroke: '#4e3c3c', 'stroke-width': 2 }, head);
    $('path', { d: 'M20,-54 Q68,-132 98,-110 Q72,-160 10,-68 Z', fill: '#1a1416', stroke: '#4e3c3c', 'stroke-width': 2 }, head);
    $('ellipse', { cx: 0, cy: -32, rx: 32, ry: 38, fill: '#261715' }, head);
    $('polygon', { points: '-22,-6 22,-6 14,32 -14,32', fill: '#1c1010' }, head); // goat muzzle/chin beard
    const eyeL = $('circle', { cx: -13, cy: -36, r: 5.5, fill: '#ff2838' }, head);
    const eyeR = $('circle', { cx: 13, cy: -36, r: 5.5, fill: '#ff2838' }, head);
    const eye = $('circle', { cx: 13, cy: -36, r: 2, fill: 'none' }, head);
    const mouth = $('ellipse', { cx: 0, cy: -8, rx: 14, ry: 5, fill: '#580810' }, head);
    $('polygon', { points: '-11,-10 -7,-1 -3,-10', fill: '#f2ece4' }, head);
    $('polygon', { points: '3,-10 7,-1 11,-10', fill: '#f2ece4' }, head);
    const tongue = $('path', { d: 'M-4,-6 Q12,24 22,42 Q6,30 -4,6 Z', fill: '#c81e32' }, head);
    return {
      root, fills: [], markers: { eye, mouth, hand }, N: { bodyY: 0, bodyRot: 0, head: 0, mouth: 0.25, aL: [14, -22], aR: [-24, -28], lL: [-6, 8], lR: [10, -8], eyeGlow: 1 },
      apply(p) {
        T(body, 0, p.bodyY || 0, p.bodyRot || 0);
        T(head, 4, -144, p.head || 0);
        const aL = p.aL || [14, -22], aR = p.aR || [-24, -28], lL = p.lL || [-6, 8], lR = p.lR || [10, -8];
        T(armL, -48, -122, aL[0]); T(foreL, 0, 82, aL[1]);
        T(armR, 50, -116, aR[0]); T(foreR, 0, 84, aR[1]);
        T(legL, -20, 18, lL[0]); T(shinL, 0, 92, lL[1]);
        T(legR, 22, 18, lR[0]); T(shinR, 4, 84, lR[1]);
        const m = p.mouth || 0.25;
        mouth.setAttribute('ry', 3 + m * 9);
        tongue.setAttribute('opacity', m > 0.15 ? 1 : 0.3);
        const eg = p.eyeGlow === undefined ? 1 : p.eyeGlow;
        eyeL.setAttribute('r', 4.5 + 2.5 * eg); eyeR.setAttribute('r', 4.5 + 2.5 * eg);
      },
    };
  }
  const KRAMPUS = {
    idle: (c) => ({ bodyY: Math.sin(c.lt * 2.4) * 5, bodyRot: -3 + Math.sin(c.lt * 1.4) * 2, head: Math.sin(c.lt * 2) * 3, mouth: 0.25 + 0.1 * Math.sin(c.lt * 3), aL: [18, -28], aR: [-26, -32], lL: [-8, 10], lR: [10, -10], eyeGlow: 1.1 }),
    talk: (c) => ({ bodyY: Math.sin(c.lt * 2.8) * 4, bodyRot: -4, head: Math.sin(c.lt * 5) * 4, mouth: 0.2 + 0.8 * (c.amp || Math.abs(Math.sin(c.lt * 11))), aL: [22, -34], aR: [-32, -24], lL: [-8, 10], lR: [10, -10], eyeGlow: 1.4 }),
    attack: (c) => { const s = Math.sin(clamp(c.u) * Math.PI); return { bodyY: -14 * s, bodyRot: 18 * s, head: -10 * s, mouth: 0.85 * s, aL: [-96 * s, -16], aR: [112 * s, -10], lL: [-20 * s, 18 * s], lR: [24 * s, -14 * s], eyeGlow: 1.8 }; },
    strike: (c) => KRAMPUS.attack(c),
    special: (c) => ({ bodyY: -12 + Math.sin(c.lt * 7) * 5, bodyRot: -6, head: -12, mouth: 0.9, aL: [-76, -38], aR: [88, -32], lL: [-14, 18], lR: [16, -12], eyeGlow: 2.0 }),
    roar: (c) => ({ bodyY: -18, bodyRot: -10, head: -18, mouth: 1.0, aL: [-84, -22], aR: [96, -18], lL: [-16, 20], lR: [18, -14], eyeGlow: 2.2 }),
    hurt: (c) => ({ bodyY: 22, bodyRot: -22, head: 14, mouth: 0.8, aL: [36, 18], aR: [-36, 22], lL: [-22, 32], lR: [18, 22], eyeGlow: 0.5 }),
    defeat: (c) => ({ bodyY: 46, bodyRot: -38, head: 22, mouth: 0.9, aL: [54, 28], aR: [-50, 32], lL: [-28, 42], lR: [22, 34], eyeGlow: 0.2 }),
  };
  KRAMPUS.stagger = KRAMPUS.hurt; KRAMPUS.run = KRAMPUS.attack; KRAMPUS.walk = KRAMPUS.idle;

  // --- TOMTE / JULENISSE (Scandinavian Yule Farm Guardian: red pointed cap, white beard, grey vadmal tunic, rune hearth-staff) ---
  function buildTomte() {
    const root = $('g'), body = $('g', {}, root);
    const legL = $('g', { transform: 'translate(-18 22)' }, body);
    $('polygon', { points: '-12,0 12,0 10,64 -10,64', fill: '#a62626' }, legL);
    const shinL = $('g', { transform: 'translate(0 60)' }, legL);
    $('polygon', { points: '-12,0 12,0 14,22 -16,22', fill: '#3d2818' }, shinL);
    const legR = $('g', { transform: 'translate(18 22)' }, body);
    $('polygon', { points: '-12,0 12,0 10,64 -10,64', fill: '#a62626' }, legR);
    const shinR = $('g', { transform: 'translate(0 60)' }, legR);
    $('polygon', { points: '-14,0 12,0 16,22 -14,22', fill: '#3d2818' }, shinR);
    // Grey coarse wool tunic (vadmal) + leather belt
    const torso = $('g', {}, body);
    $('polygon', { points: '-48,-96 48,-96 56,34 -56,34', fill: '#6c727f', stroke: '#444a56', 'stroke-width': 2.5 }, torso);
    $('rect', { x: -52, y: -4, width: 104, height: 14, rx: 3, fill: '#3b2416', stroke: '#d8a648', 'stroke-width': 2 }, torso);
    $('rect', { x: -10, y: -6, width: 20, height: 18, rx: 2, fill: '#e6b84c' }, torso);
    // Arms + Rune Hearth-Staff
    const armL = $('g', { transform: 'translate(-46 -84)' }, torso);
    $('polygon', { points: '-12,0 12,0 10,56 -10,56', fill: '#6c727f' }, armL);
    const foreL = $('g', { transform: 'translate(0 52)' }, armL);
    $('polygon', { points: '-10,0 10,0 8,48 -8,48', fill: '#585e6a' }, foreL);
    $('circle', { cx: 0, cy: 50, r: 11, fill: '#e2b89b' }, foreL);
    const armR = $('g', { transform: 'translate(46 -84)' }, torso);
    $('polygon', { points: '-12,0 12,0 10,56 -10,56', fill: '#6c727f' }, armR);
    const foreR = $('g', { transform: 'translate(0 52)' }, armR);
    $('polygon', { points: '-10,0 10,0 8,48 -8,48', fill: '#585e6a' }, foreR);
    const staff = $('g', { transform: 'translate(4 44)' }, foreR);
    $('rect', { x: -5, y: -190, width: 10, height: 270, rx: 4, fill: '#5c381e', stroke: '#ffd98a', 'stroke-width': 1.5 }, staff);
    $('circle', { cx: 0, cy: -198, r: 18, fill: '#ffbe44', opacity: 0.35 }, staff);
    $('circle', { cx: 0, cy: -198, r: 10, fill: '#fff0b8', stroke: '#ff9e2c', 'stroke-width': 2.5 }, staff);
    const hand = $('circle', { cx: 0, cy: -198, r: 2, fill: 'none' }, staff);
    // Head: long flowing white beard, rosy nose, tall pointed red cap (pikhue), golden hearth-eyes (turn red in C7!)
    const head = $('g', { transform: 'translate(0 -106)' }, torso);
    $('ellipse', { cx: 0, cy: -18, rx: 32, ry: 30, fill: '#ebd0b8' }, head);
    $('polygon', { points: '-42,-12 42,-12 34,76 0,118 -34,76', fill: '#f4f6fa', stroke: '#cfd6e2', 'stroke-width': 2 }, head); // white beard
    $('polygon', { points: '-44,-34 44,-34 10,-156 32,-164 24,-128', fill: '#c8242b', stroke: '#8c141a', 'stroke-width': 2.5 }, head); // red pointed cap
    $('ellipse', { cx: 0, cy: -12, rx: 10, ry: 8, fill: '#d87a6a' }, head); // nose
    const eyeL = $('circle', { cx: -13, cy: -24, r: 4.5, fill: '#ffd866' }, head);
    const eyeR = $('circle', { cx: 13, cy: -24, r: 4.5, fill: '#ffd866' }, head);
    const eye = $('circle', { cx: -13, cy: -24, r: 2, fill: 'none' }, head);
    const mouth = $('ellipse', { cx: 0, cy: 2, rx: 7, ry: 2, fill: '#8a4a44' }, head);
    return {
      root, fills: [], markers: { eye, mouth, hand }, N: { bodyY: 0, bodyRot: 0, head: 0, mouth: 0.05, aL: [18, -28], aR: [-22, -30], lL: [-6, 8], lR: [6, -6], eyeGlow: 1, redEyes: 0 },
      apply(p) {
        T(body, 0, p.bodyY || 0, p.bodyRot || 0);
        T(head, 0, -106, p.head || 0);
        const aL = p.aL || [18, -28], aR = p.aR || [-22, -30], lL = p.lL || [-6, 8], lR = p.lR || [6, -6];
        T(armL, -46, -84, aL[0]); T(foreL, 0, 52, aL[1]);
        T(armR, 46, -84, aR[0]); T(foreR, 0, 52, aR[1]);
        T(legL, -18, 22, lL[0]); T(shinL, 0, 60, lL[1]);
        T(legR, 18, 22, lR[0]); T(shinR, 0, 60, lR[1]);
        mouth.setAttribute('ry', 2 + (p.mouth || 0) * 6);
        const eg = p.eyeGlow === undefined ? 1 : p.eyeGlow;
        const ec = (p.redEyes || 0) > 0.5 ? '#ff2438' : '#ffd866';
        eyeL.setAttribute('fill', ec); eyeR.setAttribute('fill', ec);
        eyeL.setAttribute('r', 4 + 2.5 * eg); eyeR.setAttribute('r', 4 + 2.5 * eg);
      },
    };
  }
  const TOMTE = {
    idle: (c) => ({ bodyY: Math.sin(c.lt * 2.8) * 4, bodyRot: Math.sin(c.lt * 1.5) * 2, head: 0, mouth: 0.05, aL: [18, -28], aR: [-22, -30], lL: [-6, 8], lR: [6, -6], eyeGlow: 1, redEyes: 0 }),
    'land-hero': (c) => ({ bodyY: 14, bodyRot: -8, head: 6, mouth: 0.1, aL: [34, -42], aR: [-42, -24], lL: [-20, 30], lR: [22, 16], eyeGlow: 1.6, redEyes: 0 }),
    talk: (c) => ({ bodyY: Math.sin(c.lt * 2.6) * 3, bodyRot: -2, head: Math.sin(c.lt * 4) * 3, mouth: 0.15 + 0.7 * (c.amp || Math.abs(Math.sin(c.lt * 10))), aL: [18, -28], aR: [-26, -34], lL: [-6, 8], lR: [6, -6], eyeGlow: 1.2, redEyes: 0 }),
    attack: (c) => { const s = Math.sin(clamp(c.u) * Math.PI); return { bodyY: -16 * s, bodyRot: -16 * s, head: 6 * s, mouth: 0.65 * s, aL: [36 * s, -44], aR: [-112 * s, -12], lL: [-16 * s, 18 * s], lR: [20 * s, -12 * s], eyeGlow: 1.8, redEyes: 0 }; },
    'power-up': (c) => ({ bodyY: -22 + Math.sin(c.lt * 8) * 4, bodyRot: 5, head: -8, mouth: 0.55, aL: [44, -50], aR: [-122, -10], lL: [-10, 14], lR: [10, -10], eyeGlow: 2.1, redEyes: 0 }),
    block: (c) => ({ bodyY: 8, bodyRot: 10, head: -5, mouth: 0.15, aL: [-50, -24], aR: [24, -40], lL: [-14, 20], lR: [18, 12], eyeGlow: 1.4, redEyes: 0 }),
    hurt: (c) => ({ bodyY: 18, bodyRot: 18, head: -12, mouth: 0.75, aL: [-18, 16], aR: [40, 22], lL: [-20, 30], lR: [16, 18], eyeGlow: 0.5, redEyes: 0 }),
    kneel: (c) => ({ bodyY: 36, bodyRot: -4, head: 8, mouth: 0.1, aL: [22, -18], aR: [-18, -14], lL: [-26, 48], lR: [26, 40], eyeGlow: 0.9, redEyes: 0 }),
    menace: (c) => ({ bodyY: -8, bodyRot: -2, head: Math.sin(c.lt * 1.5) * 2, mouth: 0.15 + 0.4 * (c.amp || 0), aL: [14, -20], aR: [-18, -22], lL: [-6, 8], lR: [6, -6], eyeGlow: 2.4, redEyes: 1 }),
  };
  TOMTE.stagger = TOMTE.hurt; TOMTE.run = TOMTE.attack; TOMTE.walk = TOMTE.idle;

  // --- DULLAHAN (Headless Horseman on muscular black warhorse: empty black cowl void, severed olive-grey head held by hair, serrated human-spine whip) ---
  function buildDullahan() {
    const uid = ++_rigUid;
    const rig = newRig();
    const root = $('g'); rig.root = root; rig.mk = {};
    const defs = $('defs', {}, root);
    const mkRad = (id, stops) => { const g = $('radialGradient', { id: `${id}_${uid}` }, defs); stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, g)); return `url(#${id}_${uid})`; };
    const mkLin = (id, stops, x1 = 0, y1 = 0, x2 = 1, y2 = 1) => { const g = $('linearGradient', { id: `${id}_${uid}`, x1, y1, x2, y2 }, defs); stops.forEach(([o, c, a]) => $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a === undefined ? 1 : a }, g)); return `url(#${id}_${uid})`; };

    const gAmber = mkRad('dlAmb', [[0, '#ffffff', 1], [0.28, '#ffe066', 0.95], [0.65, '#d98218', 0.45], [1, '#d98218', 0]]);
    const gCrim = mkRad('dlCrm', [[0, '#ff3848', 0.9], [0.55, '#a81220', 0.45], [1, '#ff3848', 0]]);
    const gWhip = mkLin('dlWhp', [[0, '#ff3848', 0.9], [0.5, '#ff5c6a', 0.7], [1, '#ff3848', 0.25]], 1, 1, 0, 0);

    const H_BASE = '#121418', H_RIM = '#1e222a', H_DEEP = '#08090c', H_MID = '#171a20';
    const C_BASE = '#0c0e13', C_RIM = '#151820', C_VOID = '#040507', C_DEEP = '#07080b';
    const LEA = '#241c19', LEA_L = '#382c28', IRON = '#2a303a', IRON_L = '#464f5e';
    const SEV_BASE = '#7e8c68', SEV_DARK = '#4a543c', SEV_HI = '#96a67e', HAIR = '#0b0d10';
    const BONE = '#d8ceb8', BONE_HI = '#ece4d2', BONE_D = '#6e6252', CRIM = '#ff3848', AMBER = '#ffe066';
    const pathR = (p, d, fill, extra) => G.reg($('path', Object.assign({ d, fill }, extra || {}), p), fill);

    const body = joint(root, 0, -210); rig.body = body; const B = body.c;

    // ---- 1. WIND-TOSSED MULTI-STRAND BLACK HORSE TAIL
    const tail = joint(B, -118, -238); rig.tail = tail;
    rig.tailStrands = [
      pathR(tail.c, 'M-114 -244 C-170 -272 -232 -252 -276 -196 C-230 -204 -188 -216 -150 -190 C-188 -166 -226 -136 -246 -102 C-188 -124 -144 -166 -110 -216 Z', H_DEEP),
      pathR(tail.c, 'M-114 -240 C-162 -258 -216 -236 -252 -186 C-212 -192 -174 -204 -144 -182 C-172 -162 -198 -138 -214 -112 C-168 -130 -136 -168 -112 -220 Z', H_BASE),
      pathR(tail.c, 'M-116 -242 C-156 -260 -208 -244 -244 -204 C-204 -216 -164 -226 -126 -222 Z', H_RIM, { opacity: 0.72 }),
    ];

    // ---- 2. ARTICULATED MUSCULAR WARHORSE LEGS (mkHorseLeg)
    const mkHorseLeg = (sx, sy, dark, isFront) => {
      const c1 = dark ? H_DEEP : H_BASE, c2 = dark ? '#050608' : H_DEEP;
      const th = joint(B, sx, sy);
      pathR(th.c, `M${sx - 25} ${sy - 14} C${sx - 31} ${sy + 26} ${sx - 21} ${sy + 68} ${sx - 14} ${sy + 96} L${sx + 16} ${sy + 96} C${sx + 27} ${sy + 60} ${sx + 29} ${sy + 20} ${sx + 23} ${sy - 14} Z`, c1);
      pathR(th.c, `M${sx - 25} ${sy - 12} C${sx - 29} ${sy + 26} ${sx - 19} ${sy + 68} ${sx - 13} ${sy + 96} L${sx - 3} ${sy + 96} C${sx - 9} ${sy + 62} ${sx - 11} ${sy + 24} ${sx - 9} ${sy - 12} Z`, c2, { opacity: 0.75 });
      if (!dark) {
        pathR(th.c, `M${sx + 10} ${sy - 8} C${sx + 24} ${sy + 20} ${sx + 22} ${sy + 58} ${sx + 13} ${sy + 92} L${sx + 18} ${sy + 92} C${sx + 28} ${sy + 58} ${sx + 30} ${sy + 20} ${sx + 22} ${sy - 12} Z`, H_RIM, { opacity: 0.85 });
      }
      const sh = joint(th.c, sx + 2, sy + 92);
      pathR(sh.c, `M${sx - 12} ${sy + 86} L${sx + 14} ${sy + 86} L${sx + 10} ${sy + 174} L${sx - 10} ${sy + 174} Z`, c1);
      if (!dark) pathR(sh.c, `M${sx + 6} ${sy + 86} L${sx + 14} ${sy + 86} L${sx + 10} ${sy + 174} L${sx + 4} ${sy + 174} Z`, H_RIM, { opacity: 0.7 });
      // Dark fetlock tuft
      pathR(sh.c, `M${sx - 10} ${sy + 154} L${sx - 28} ${sy + 174} L${sx - 12} ${sy + 172} L${sx - 22} ${sy + 188} L${sx - 4} ${sy + 176} Z`, H_DEEP);
      // Heavy warhorse hoof
      pathR(sh.c, `M${sx - 10} ${sy + 172} L${sx + 12} ${sy + 172} L${sx + 19} ${sy + 194} L${sx - 11} ${sy + 194} Z`, H_DEEP);
      pathR(sh.c, `M${sx - 6} ${sy + 174} L${sx + 12} ${sy + 174} L${sx + 18} ${sy + 184} L${sx - 6} ${sy + 184} Z`, H_RIM, { opacity: 0.75 });
      return { th, sh };
    };
    rig.lB = mkHorseLeg(-86, -192, true, false);
    rig.aL = mkHorseLeg(64, -196, true, true);

    // ---- 3. MUSCULAR BLACK WARHORSE TORSO & SADDLE
    pathR(B, 'M-128 -236 C-114 -286 -48 -298 18 -294 C78 -290 120 -266 124 -224 C126 -184 98 -154 54 -152 C-4 -150 -64 -152 -108 -170 C-130 -180 -138 -208 -128 -236 Z', H_BASE);
    // Deep belly & underside shadow (#08090c)
    pathR(B, 'M-118 -202 C-82 -182 -16 -176 54 -178 C92 -180 116 -196 122 -224 C124 -184 96 -154 54 -152 C-4 -150 -64 -152 -108 -170 C-122 -176 -126 -190 -118 -202 Z', H_DEEP, { opacity: 0.95 });
    // Rim highlights along muscular chest, shoulder & back (#1e222a)
    pathR(B, 'M-98 -266 C-48 -290 26 -290 86 -268 C106 -260 116 -242 112 -228 C86 -254 28 -270 -44 -268 C-74 -266 -90 -262 -98 -266 Z', H_RIM, { opacity: 0.9 });
    pathR(B, 'M58 -262 C92 -256 116 -234 114 -204 C106 -222 86 -240 58 -248 Z', H_RIM, { opacity: 0.65 });
    // Saddle blanket & leather warhorse saddle
    pathR(B, 'M-56 -292 L36 -290 L44 -244 L-58 -248 Z', '#171316');
    pathR(B, 'M-56 -292 L36 -290 L38 -282 L-56 -284 Z', IRON, { opacity: 0.85 });
    pathR(B, 'M-48 -304 C-32 -290 8 -288 30 -302 L38 -284 C12 -274 -28 -276 -48 -286 Z', LEA, { stroke: LEA_L, 'stroke-width': 2 });
    pathR(B, 'M-14 -282 L-4 -282 L-6 -184 L-16 -184 Z', LEA); // girth & stirrup strap

    // ---- 4. NEAR HORSE LEGS
    rig.lF = mkHorseLeg(-74, -188, false, false);
    rig.aR = mkHorseLeg(78, -192, false, true);

    // ---- 5. ARCHED WARHORSE NECK, WIND-TOSSED MANE, BRIDLE & HEAD
    const horseHead = joint(B, 78, -274); rig.horseHead = horseHead; const HH = horseHead.c;
    // Wind-tossed black mane streaming -x behind neck
    rig.maneStrands = [
      pathR(HH, 'M74 -304 C50 -350 62 -406 114 -444 C80 -438 38 -420 12 -380 C40 -390 56 -380 30 -346 C8 -314 -2 -292 18 -264 C42 -284 56 -286 74 -304 Z', H_DEEP),
      pathR(HH, 'M84 -308 C64 -350 76 -402 124 -438 C94 -432 58 -414 38 -380 C60 -386 72 -376 50 -346 C34 -320 26 -300 42 -276 C60 -290 70 -292 84 -308 Z', H_BASE),
      pathR(HH, 'M94 -312 C80 -348 90 -392 130 -426 C106 -420 82 -406 66 -378 C84 -382 90 -372 74 -348 Z', H_RIM, { opacity: 0.72 }),
    ];
    // Sculpted arched black neck
    pathR(HH, 'M52 -264 C66 -324 88 -384 128 -426 L176 -394 C150 -354 134 -304 122 -248 Z', H_BASE);
    pathR(HH, 'M52 -264 C66 -324 88 -384 128 -426 L144 -414 C108 -370 88 -316 78 -254 Z', H_RIM, { opacity: 0.65 });
    pathR(HH, 'M110 -254 C122 -306 138 -354 166 -396 L176 -394 C150 -354 134 -304 122 -248 Z', H_DEEP, { opacity: 0.85 });
    // Pointed equine ears
    const ear1 = joint(HH, 134, -424); rig.ear1 = ear1;
    poly(ear1.c, [[124, -420], [142, -424], [128, -464]], H_DEEP);
    const ear2 = joint(HH, 152, -422); rig.ear2 = ear2;
    poly(ear2.c, [[142, -418], [160, -420], [154, -462]], H_BASE);
    poly(ear2.c, [[148, -422], [158, -422], [154, -456]], H_RIM, { opacity: 0.6 });
    // Articulated horse lower jaw
    const hJaw = joint(HH, 178, -372); rig.hJaw = hJaw;
    pathR(hJaw.c, 'M174 -376 L232 -356 L224 -344 L170 -358 Z', H_DEEP);
    // Equine head & muzzle
    pathR(HH, 'M122 -426 C146 -438 176 -430 198 -406 L242 -368 C246 -358 238 -348 226 -350 L176 -362 C152 -366 132 -382 124 -404 Z', H_BASE);
    pathR(HH, 'M128 -424 C150 -434 176 -426 196 -404 L238 -368 L228 -364 L190 -398 C172 -418 148 -424 128 -424 Z', H_RIM, { opacity: 0.85 });
    ell(HH, 226, -366, 5.5, 3.2, H_DEEP); // nostril
    // Horse eye (pale amber glint in dark socket)
    ell(HH, 176, -396, 10, 6.5, H_DEEP);
    ell(HH, 177, -396, 5.5, 3.8, '#d9a441', { opacity: 0.85 });
    ell(HH, 175, -397, 2.2, 1.8, '#fff4b8');
    // Bridle & reins
    $('path', { d: 'M144 -420 L166 -372 M152 -410 L214 -372 M206 -386 L222 -352', stroke: LEA_L, 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, HH);
    $('circle', { cx: 212, cy: -358, r: 5, fill: 'none', stroke: IRON_L, 'stroke-width': 2.5 }, HH);
    $('path', { d: 'M210 -356 Q128 -296 28 -298', stroke: LEA, 'stroke-width': 3.5, fill: 'none' }, HH);

    // ---- 6. RIDER ATTACHED TO HORSE BODY (B)
    const rider = joint(B, -10, -292); rig.rider = rider; const R = rider.c;

    // Tattered dark cloak trailing -x behind rider
    rig.cloakBack = pathR(R, 'M-36 -404 C-96 -394 -158 -362 -218 -314 L-178 -304 L-224 -270 L-162 -268 L-198 -226 L-126 -246 L-134 -206 L-56 -262 L-24 -292 Z', C_DEEP);
    rig.cloakMain = pathR(R, 'M-32 -404 C-88 -396 -144 -368 -196 -324 L-158 -314 L-204 -282 L-144 -280 L-174 -244 L-110 -258 L-44 -292 Z', C_BASE, { stroke: C_RIM, 'stroke-width': 2 });

    // Rear arm (armL -> foreL -> sevHead) holding severed head aloft behind/above shoulder
    const armL = joint(R, -40, -396); rig.armL = armL;
    pathR(armL.c, 'M-52 -402 L-28 -402 L-30 -324 L-50 -324 Z', C_BASE, { stroke: C_RIM, 'stroke-width': 2 });
    const foreL = joint(armL.c, -40, -326); rig.foreL = foreL;
    pathR(foreL.c, 'M-49 -330 L-31 -330 L-32 -264 L-48 -264 Z', H_MID, { stroke: IRON_L, 'stroke-width': 1.8 });
    // Armored gauntlet gripping hair
    pathR(foreL.c, 'M-52 -270 L-28 -270 L-29 -252 L-51 -252 Z', IRON, { stroke: IRON_L, 'stroke-width': 1.8 });

    // Severed decaying olive-grey head (sevHead) hanging from gauntlet by dark hair strands
    const sevHead = joint(foreL.c, -40, -262); rig.sevHead = sevHead; const SH = sevHead.c;
    // Gripped dark hair strands above & trailing down sides of severed head
    pathR(SH, 'M-48 -272 C-52 -288 -42 -294 -34 -282 C-28 -292 -20 -282 -28 -266 L-48 -266 Z', HAIR);
    pathR(SH, 'M-64 -248 C-74 -226 -72 -192 -82 -166 C-68 -178 -62 -198 -58 -220 Z', HAIR);
    pathR(SH, 'M-18 -246 C-10 -224 -12 -196 -4 -174 C-16 -188 -20 -206 -22 -224 Z', HAIR);
    // Ragged severed neck stump
    pathR(SH, 'M-52 -184 L-28 -184 L-32 -168 L-48 -170 Z', '#46181e', { stroke: '#2a1014', 'stroke-width': 1.8 });
    // Decaying olive-grey cranium & cheekbones (#7e8c68 / #4a543c)
    pathR(SH, 'M-64 -226 C-64 -256 -20 -258 -16 -226 C-14 -204 -20 -184 -40 -180 C-60 -184 -66 -204 -64 -226 Z', SEV_BASE, { stroke: SEV_DARK, 'stroke-width': 2.2 });
    pathR(SH, 'M-62 -222 C-62 -202 -54 -188 -40 -184 C-46 -196 -52 -208 -52 -224 Z', SEV_DARK, { opacity: 0.78 });
    pathR(SH, 'M-50 -244 C-38 -250 -26 -246 -22 -232 C-30 -238 -42 -240 -52 -236 Z', SEV_HI, { opacity: 0.75 });
    // Sunken eye sockets & glowing yellow-amber eyes (#ffe066)
    ell(SH, -48, -222, 8.5, 7, '#161a12'); ell(SH, -30, -222, 8.5, 7, '#161a12');
    rig.sevEyeGlowL = $('circle', { cx: -48, cy: -222, r: 18, fill: gAmber, opacity: 0.85 }, SH);
    rig.sevEyeGlowR = $('circle', { cx: -30, cy: -222, r: 18, fill: gAmber, opacity: 0.85 }, SH);
    rig.sevEyeL = ell(SH, -48, -222, 4.2, 4.2, AMBER);
    rig.sevEyeR = ell(SH, -30, -222, 4.2, 4.2, AMBER);
    ell(SH, -48, -222, 1.8, 1.8, '#ffffff'); ell(SH, -30, -222, 1.8, 1.8, '#ffffff');
    // Gaunt nasal cavity
    poly(SH, [[-42, -214], [-36, -214], [-39, -203]], '#1e2418');
    // Mouth cavity + articulated lower jaw for talk/roar
    rig.sevCav = $('ellipse', { cx: -39, cy: -195, rx: 11, ry: 4, fill: '#1a0a0e' }, SH);
    const jaw = joint(SH, -39, -196); rig.jaw = jaw;
    pathR(jaw.c, 'M-52 -196 L-26 -196 L-30 -178 L-48 -178 Z', SEV_DARK, { stroke: '#2c3424', 'stroke-width': 1.5 });
    $('path', { d: 'M-48 -195 L-30 -195', stroke: '#cfc8a8', 'stroke-width': 2.5, 'stroke-dasharray': '3 2.5' }, jaw.c);

    // Armored rider torso (#121418 / #1e222a rim)
    pathR(R, 'M-42 -404 L34 -404 L26 -292 L-32 -292 Z', H_BASE, { stroke: C_RIM, 'stroke-width': 2.2 });
    pathR(R, 'M-28 -398 L20 -398 L14 -322 L-22 -322 Z', H_MID, { stroke: IRON_L, 'stroke-width': 1.5, opacity: 0.85 });
    // Belt & iron buckle
    pathR(R, 'M-30 -312 L24 -310 L23 -298 L-31 -300 Z', LEA, { stroke: LEA_L, 'stroke-width': 1.5 });
    $('rect', { x: -6, y: -313, width: 14, height: 14, rx: 2, fill: IRON, stroke: IRON_L, 'stroke-width': 1.8 }, R);
    // Shoulder pauldrons
    pathR(R, 'M-52 -406 C-48 -422 -24 -420 -18 -400 L-44 -388 Z', IRON, { stroke: IRON_L, 'stroke-width': 2 });
    pathR(R, 'M10 -400 C18 -420 42 -420 44 -402 L34 -388 Z', IRON, { stroke: IRON_L, 'stroke-width': 2 });

    // Pointed dark cowl / hood (#151820 rim, #040507 empty black void — NO head inside!)
    pathR(R, 'M-46 -398 C-48 -432 -44 -474 -30 -498 C-4 -488 26 -472 34 -436 C36 -418 28 -402 18 -394 L-38 -392 Z', C_BASE, { stroke: C_RIM, 'stroke-width': 2.5 });
    // Empty black void inside hood opening
    pathR(R, 'M-16 -466 C8 -466 28 -446 28 -422 C28 -406 16 -398 -12 -398 C-24 -416 -24 -448 -16 -466 Z', C_VOID, { stroke: C_RIM, 'stroke-width': 2.2 });

    // Rider leg & dark riding boot straddling saddle
    pathR(R, 'M-18 -298 C6 -296 28 -272 24 -238 L4 -236 C0 -260 -12 -272 -24 -278 Z', C_BASE, { stroke: C_RIM, 'stroke-width': 2 });
    pathR(R, 'M4 -244 L24 -240 L14 -176 L-6 -180 Z', H_DEEP, { stroke: H_RIM, 'stroke-width': 2 });
    // Boot foot & iron stirrup
    pathR(R, 'M-8 -182 L16 -178 L32 -168 L28 -160 L-10 -164 Z', H_DEEP, { stroke: H_RIM, 'stroke-width': 1.8 });
    $('path', { d: 'M-2 -180 L14 -176 L12 -160 L-4 -162 Z', fill: 'none', stroke: IRON_L, 'stroke-width': 2.5 }, R);

    // Lead arm (armR -> foreR -> whip) raised holding curved serrated human-spine whip
    const armR = joint(R, 24, -396); rig.armR = armR;
    pathR(armR.c, 'M12 -402 L36 -402 L34 -324 L14 -324 Z', C_BASE, { stroke: C_RIM, 'stroke-width': 2 });
    const foreR = joint(armR.c, 24, -326); rig.foreR = foreR;
    pathR(foreR.c, 'M15 -330 L33 -330 L32 -264 L16 -264 Z', H_MID, { stroke: IRON_L, 'stroke-width': 1.8 });
    pathR(foreR.c, 'M12 -270 L36 -270 L35 -252 L13 -252 Z', IRON, { stroke: IRON_L, 'stroke-width': 1.8 });

    // Curved serrated human-spine whip arching over the hood
    const whip = joint(foreR.c, 24, -264); rig.whip = whip; const W = whip.c;
    const wD = 'M24 -264 C-10 -358 -140 -380 -256 -306';
    rig.whipGlowOuter = $('path', { d: wD, stroke: CRIM, 'stroke-width': 15, fill: 'none', 'stroke-linecap': 'round', opacity: 0.45 }, W);
    rig.whipGlowEdge = $('path', { d: wD, stroke: gWhip, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round', opacity: 0.9 }, W);
    $('path', { d: wD, stroke: BONE_D, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, W);
    // Vertebrae segments & bone-notch teeth along the curve
    const cPt = (t) => {
      const mt = 1 - t;
      return [
        mt * mt * mt * 24 + 3 * mt * mt * t * -10 + 3 * mt * t * t * -140 + t * t * t * -256,
        mt * mt * mt * -264 + 3 * mt * mt * t * -358 + 3 * mt * t * t * -380 + t * t * t * -306,
      ];
    };
    for (let i = 0; i < 15; i++) {
      const t = i / 14;
      const [vx, vy] = cPt(t);
      const [vx2, vy2] = cPt(Math.min(1, t + 0.04));
      const ang = Math.atan2(vy2 - vy, vx2 - vx);
      const nx = -Math.sin(ang), ny = Math.cos(ang);
      const sz = 6.5 - t * 3.2;
      // Vertebra body
      ell(W, vx, vy, sz * 1.1, sz * 0.72, BONE);
      // Bone-notch spinous tooth pointing outward
      poly(W, [[vx - nx * sz * 0.3, vy - ny * sz * 0.3], [vx + Math.cos(ang) * sz * 0.6, vy + Math.sin(ang) * sz * 0.6], [vx + nx * sz * 1.9, vy + ny * sz * 1.9]], BONE_HI);
    }
    // Whip hilt
    pathR(W, 'M18 -254 L30 -254 L28 -274 L20 -274 Z', LEA_L, { stroke: IRON_L, 'stroke-width': 1.5 });

    // ---- 7. SHOT SYSTEM MARKERS & DYNHEAD
    const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('eye', SH, -39, -222);
    mk('mouth', SH, -39, -195);
    mk('head', SH, -40, -214);
    mk('hand', foreR.c, 24, -264);
    mk('body', B, 0, -225);
    mk('hoof', rig.aR.sh.c, 82, -4);
    rig.dynHead = true;

    rig.N = {
      bodyY: 0, bodyRot: 0, sx: 1, sy: 1, shakeX: 0, shakeY: 0, lift: 0,
      horseHead: 0, hJaw: 0, tail: 0,
      lB: [-6, 6], lF: [6, -6], aL: [8, -10], aR: [12, -12],
      riderRot: 0, cloakTrail: 18,
      armL: [-106, -162], armR: [112, 162], whip: 0, whipGlow: 0.5,
      head: 0, jaw: 0.15, eyeGlow: 1.1,
    };

    rig.apply = (P, t) => {
      body.set(P.bodyRot, P.sx, P.sy, P.shakeX, P.bodyY + P.shakeY - P.lift);
      for (const [L, a] of [[rig.lB, P.lB], [rig.lF, P.lF], [rig.aL, P.aL], [rig.aR, P.aR]]) {
        L.th.set(-a[0]); L.sh.set(-(a[1] - a[0]));
      }
      tail.set(P.tail + 7 * Math.sin(t * 3.6));
      horseHead.set(P.horseHead + 2 * Math.sin(t * 2.1));
      ear1.set(3 * Math.sin(t * 2.5)); ear2.set(-2 * Math.sin(t * 2.1 + 1));
      hJaw.set(clamp(P.hJaw, 0, 1) * 18);

      rider.set(P.riderRot);
      const ct = P.cloakTrail + 10 * Math.sin(t * 4.4);
      rig.cloakMain.setAttribute('d', `M-32 -404 C-88 -396 ${f2(-144 - ct * 0.5)} -368 ${f2(-196 - ct)} ${f2(-324 + ct * 0.2)} L${f2(-158 - ct * 0.7)} -314 L${f2(-204 - ct)} ${f2(-282 + ct * 0.15)} L${f2(-144 - ct * 0.6)} -280 L${f2(-174 - ct * 0.8)} -244 L-110 -258 L-44 -292 Z`);
      rig.cloakBack.setAttribute('d', `M-36 -404 C-96 -394 ${f2(-158 - ct * 0.6)} -362 ${f2(-218 - ct * 1.1)} ${f2(-314 + ct * 0.2)} L${f2(-178 - ct * 0.8)} -304 L${f2(-224 - ct * 1.1)} -270 L${f2(-162 - ct * 0.7)} -268 L${f2(-198 - ct * 0.9)} -226 L-126 -246 L-134 -206 L-56 -262 L-24 -292 Z`);

      const aL = P.armL, aR = P.armR;
      armL.set(-aL[0]); foreL.set(-(aL[1] - aL[0]));
      sevHead.set(aL[1] + P.head + 2.5 * Math.sin(t * 2.7));
      armR.set(-aR[0]); foreR.set(-(aR[1] - aR[0]));
      whip.set(aR[1] + P.whip);

      const wg = clamp(P.whipGlow, 0, 2);
      rig.whipGlowOuter.setAttribute('opacity', f2(clamp(0.32 * wg * (0.88 + 0.12 * Math.sin(t * 14)))));
      rig.whipGlowEdge.setAttribute('opacity', f2(clamp(0.65 * wg)));

      const jw = clamp(P.jaw, 0, 1.2);
      jaw.set(-jw * 24);
      rig.sevCav.setAttribute('ry', f2(2.5 + jw * 7.5));

      const eg = clamp(P.eyeGlow, 0.1, 2.5);
      const er = f2(14 * eg * (1 + 0.08 * Math.sin(t * 10)));
      const eo = f2(clamp(0.45 + 0.35 * eg));
      rig.sevEyeGlowL.setAttribute('r', er); rig.sevEyeGlowL.setAttribute('opacity', eo);
      rig.sevEyeGlowR.setAttribute('r', er); rig.sevEyeGlowR.setAttribute('opacity', eo);
      const eyR = f2(3.4 + 1.2 * eg);
      rig.sevEyeL.setAttribute('r', eyR); rig.sevEyeR.setAttribute('r', eyR);
    };
    return rig;
  }

  const DULLAHAN = {
    idle: (c) => ({
      bodyY: 4 * Math.sin(c.t * 2.2), horseHead: 2.5 * Math.sin(c.t * 1.8),
      armL: [-106, -162], armR: [112, 162], whip: 3 * Math.sin(c.t * 2.1),
      head: 4 * Math.sin(c.t * 2.0), jaw: 0.15, eyeGlow: 1.1, whipGlow: 0.55, cloakTrail: 18,
    }),
    walk: (c) => {
      const sp = c.p.speed || 0.85, f = 2 * Math.PI * sp * c.lt;
      return {
        bodyY: 3 * Math.sin(2 * f), bodyRot: 1.5 * Math.sin(f), horseHead: 4 + 3 * Math.sin(f),
        lB: legPh(f, 4, 16, 14), aL: legPh(f + Math.PI * 0.5, 4, 16, 14),
        lF: legPh(f + Math.PI, 4, 16, 14), aR: legPh(f + Math.PI * 1.5, 4, 16, 14),
        armL: [-104, -158], armR: [110, 158], whip: 3 * Math.sin(f), head: 3 * Math.sin(f),
        cloakTrail: 24, eyeGlow: 1.15, whipGlow: 0.6,
      };
    },
    run: (c) => {
      // Smooth, heavy 4-beat warhorse gallop (1.55 Hz, grounded stride, front tuck + hind drive)
      const sp = c.p.speed || 1.55, f = 2 * Math.PI * sp * c.lt;
      const front = (ph) => {
        const s = Math.sin(ph), fold = Math.max(0, Math.cos(ph));
        return [8 + 32 * s, 8 + 32 * s - 46 * fold];
      };
      const hind = (ph) => {
        const s = Math.sin(ph), fold = Math.max(0, -Math.cos(ph));
        return [-8 + 30 * s, -8 + 30 * s + 34 * fold];
      };
      return {
        bodyY: -10 + 11 * Math.sin(f - 0.4), bodyRot: -3 + 6 * Math.sin(f),
        horseHead: 6 + 4 * Math.sin(f + 0.5), hJaw: 0.18, tail: -18 + 6 * Math.sin(f),
        aR: front(f), aL: front(f + 0.65),
        lF: hind(f + Math.PI), lB: hind(f + Math.PI + 0.65),
        riderRot: 4 - 2 * Math.sin(f), cloakTrail: 64 + 12 * Math.sin(f),
        armL: [-110, -164], armR: [114, 162], whip: -6 + 5 * Math.sin(f),
        head: -4 + 4 * Math.sin(f), jaw: 0.3, eyeGlow: 1.4, whipGlow: 0.9,
      };
    },
    talk: (c) => {
      const a = c.amp || Math.abs(Math.sin(c.lt * 11));
      return {
        bodyY: 3 * Math.sin(c.lt * 2.2), horseHead: 2 * Math.sin(c.lt * 1.7),
        armL: [-96, -152], armR: [110, 160],
        head: 4 * Math.sin(c.lt * 3.8) - 4 * a, jaw: 0.12 + 0.88 * a,
        eyeGlow: 1.3 + 0.65 * a, whipGlow: 0.6, cloakTrail: 20,
      };
    },
    attack: (c) => KO(c.u, [
      [0, { bodyRot: -16, lift: 24, horseHead: -12, aR: [42, -28], aL: [30, -24], lF: [-14, -18], lB: [-18, -22], armL: [-114, -168], armR: [134, 182], whip: -36, whipGlow: 1.4, jaw: 0.4, eyeGlow: 1.6, cloakTrail: 44 }],
      [0.42, { bodyRot: 10, lift: 6, horseHead: 12, aR: [36, 12], aL: [24, 4], lF: [-28, -32], lB: [-34, -36], riderRot: 16, armL: [-102, -156], armR: [32, 54], whip: 96, whipGlow: 2.0, jaw: 0.95, eyeGlow: 2.1, shakeX: 3, cloakTrail: 82 }],
      [1, { bodyRot: 0, lift: 0, horseHead: 3, armL: [-106, -162], armR: [108, 158], whip: 8, whipGlow: 0.9, jaw: 0.25, eyeGlow: 1.3, cloakTrail: 28 }],
    ], 'inOut'),
    strike: (c) => DULLAHAN.attack(c),
    special: (c) => {
      const e = env(c.lt, 0.25);
      return {
        bodyRot: -24 * e, lift: 46 * e, horseHead: -18 * e, hJaw: 0.7 * e,
        aR: [68 * e, -24], aL: [54 * e, -20], lF: [-22 * e, -28 * e], lB: [-28 * e, -34 * e],
        riderRot: -8 * e, cloakTrail: 58 * e,
        armL: [-118, -174], armR: [124, 172], whip: 12 * Math.sin(c.lt * 10), whipGlow: 1.95,
        head: -10 * e, jaw: 0.95 * e, eyeGlow: 2.25, shakeX: 3 * e * Math.sin(c.lt * 48),
      };
    },
    roar: (c) => {
      const e = env(c.lt, 0.2), tr = Math.sin(c.lt * 52) * e;
      return {
        bodyRot: -16 * e, lift: 24 * e, horseHead: -14 * e, hJaw: 0.85 * e,
        aR: [54 * e, -22], aL: [40 * e, -16],
        armL: [-116, -172], armR: [120, 168], whip: -6, whipGlow: 1.85,
        head: -14 * e + 2 * tr, jaw: 1.0, eyeGlow: 2.35, shakeX: 3.5 * tr, cloakTrail: 46,
      };
    },
    hurt: (c) => {
      const f = Math.sin(c.lt * 30) * Math.exp(-c.lt * 2.2);
      return {
        bodyY: 16, bodyRot: -18 + 6 * f, horseHead: -16 + 5 * f,
        aR: [28, -34], lF: [-26, -38], riderRot: -14,
        armL: [-82, -138], armR: [84, 134], whip: -24, whipGlow: 0.3,
        head: 18, jaw: 0.75, eyeGlow: 0.5, shakeX: 6 * f, cloakTrail: 12,
      };
    },
    stagger: (c) => DULLAHAN.hurt(c),
    defeat: (c) => ({
      bodyY: 88, bodyRot: 18, horseHead: 26,
      aR: [-42, 78], aL: [-48, 82], lF: [-54, 86], lB: [-58, 90],
      riderRot: 22, armL: [-60, -108], armR: [54, 96], whip: -40, whipGlow: 0.15,
      head: 32, jaw: 0.85, eyeGlow: 0.2, cloakTrail: 6,
    }),
  };

  // =============================================================== HYDRA (ep #010 monster, Apollodorus Bibl. 2.5.2: nine heads, middle one immortal; marsh of Lerna)
  // Local origin = water line under the torso, +x = facing. 9 asymmetric necks (idx 0..8) + 3 hidden twin necks (9..11, grow on the stumps of necks 1,5,8 in `regrow`).
  // Classes: TALL 1,5,8 | MID 0,4,7 | LOW 2,3,6 (slime). Neck 4 = middle immortal head (largest, black eye). Scars on 1 and 7. Per-neck array params (length 12): rise reach drop hrot jaw hsc cut.
  const HY_SP = [
    { bx: -250, H: 560, fw: -230, bow: -150, wb: 84, wh: 44, hs: 0.95, ey: 'lit' },
    { bx: -190, H: 980, fw: -90, bow: -170, wb: 90, wh: 42, hs: 1.05, ey: 'lit', sc: 1 },
    { bx: -120, H: 250, fw: 250, bow: 60, wb: 76, wh: 50, hs: 0.9, ey: 'lit', sl: 1 },
    { bx: -50, H: 290, fw: 380, bow: 120, wb: 78, wh: 52, hs: 0.95, ey: 'dim', sl: 1 },
    { bx: 14, H: 700, fw: 260, bow: 40, wb: 140, wh: 82, hs: 1.5, ey: 'black' },
    { bx: 80, H: 1060, fw: 40, bow: 20, wb: 84, wh: 40, hs: 1.0, ey: 'lit' },
    { bx: 140, H: 230, fw: 330, bow: 150, wb: 72, wh: 48, hs: 0.9, ey: 'lit', sl: 1 },
    { bx: 200, H: 600, fw: 300, bow: 200, wb: 82, wh: 46, hs: 1.0, ey: 'dim', sc: 1 },
    { bx: 262, H: 900, fw: 190, bow: 230, wb: 80, wh: 40, hs: 1.0, ey: 'lit' },
    { bx: -150, H: 700, fw: -20, bow: -80, wb: 58, wh: 38, hs: 0.9, ey: 'lit', tw: 1 },
    { bx: 100, H: 740, fw: 120, bow: 90, wb: 58, wh: 38, hs: 0.9, ey: 'lit', tw: 1 },
    { bx: 280, H: 640, fw: 260, bow: 160, wb: 56, wh: 36, hs: 0.88, ey: 'dim', tw: 1 },
  ];
  const HY_ORDER = [0, 7, 9, 1, 5, 10, 8, 11, 2, 3, 6, 4];
  const A12 = (f) => Array.from({ length: 12 }, (_, i) => f(i));
  function buildHydra() {
    const rig = newRig(); const root = $('g'); const lift = $('g', { transform: 'scale(1.4)' }, root);
    const GRD = rgb(20, 46, 32), GR = rgb(42, 98, 56), GR2 = rgb(78, 140, 72), BEL = rgb(158, 160, 92), VIO = rgb(122, 62, 154), VIOD = rgb(62, 28, 92), MUD = rgb(70, 56, 38), MUD2 = rgb(104, 82, 52), MUD3 = rgb(130, 104, 66), SLIME = '#a6ff4a', TOOTH = rgb(236, 230, 200), MAW = rgb(96, 14, 62);
    const body = joint(lift, 0, 0); rig.body = body; const B = body.c;
    // back haze (poison, behind everything) + big coil humps + torso with scale rows
    rig.haze = [['url(#gViolet)', -140, -120, 380, 0.5], ['url(#gAcid)', 160, -160, 340, 0.45], ['url(#gViolet)', 360, -60, 260, 0.4], ['url(#gAcid)', -380, -40, 260, 0.4]].map(([f, x, y, r, o]) => ({ x, y, r, o, e: $('circle', { cx: x, cy: y, r, fill: f, opacity: o }, B) }));
    const hump = (cx, cy, rx, ry, flip) => { ell(B, cx, cy, rx, ry, GRD); ell(B, cx, cy - ry * 0.12, rx * 0.94, ry * 0.86, GR); ell(B, cx - flip * rx * 0.1, cy - ry * 0.45, rx * 0.7, ry * 0.3, GR2, { opacity: 0.4 });
      for (let i = 0; i < 6; i++) { const a = (200 + i * 28) * rad, px = cx + rx * 0.96 * Math.cos(a), py = cy + ry * 0.96 * Math.sin(a), hh = 30 + 16 * hash(i * 3 + cx); poly(B, [[px - 14, py + 6], [px + 14, py + 6], [px + Math.cos(a) * 12, py - hh]], VIOD); }
      let d1 = '', d2 = ''; for (let r = 0; r < 4; r++) for (let c = -3; c <= 3; c++) { const x = cx + c * rx * 0.28 + (r % 2) * rx * 0.14, y = cy - ry * 0.55 + r * ry * 0.3; if (Math.abs((x - cx) / rx) < 0.88) { d1 += `M${f2(x - 18)} ${f2(y)}Q${f2(x)} ${f2(y + 18)} ${f2(x + 18)} ${f2(y)}`; d2 += `M${f2(x - 16)} ${f2(y - 5)}Q${f2(x)} ${f2(y + 10)} ${f2(x + 16)} ${f2(y - 5)}`; } }
      $('path', { d: d1, stroke: GRD, 'stroke-width': 4, fill: 'none', opacity: 0.7, 'stroke-linecap': 'round' }, B); $('path', { d: d2, stroke: '#9cff6a', 'stroke-width': 2, fill: 'none', opacity: 0.35, 'stroke-linecap': 'round' }, B); };
    hump(-330, 14, 170, 70, 1); hump(360, 22, 190, 80, -1); hump(-120, -10, 140, 60, 1);
    poly(B, [[-320, 60], [-300, -60], [-236, -150], [-130, -210], [40, -222], [176, -196], [276, -124], [322, -30], [340, 60]], GRD);
    poly(B, [[-290, -30], [-226, -128], [-124, -184], [36, -196], [170, -172], [262, -104], [296, -26], [-250, 20]], GR);
    poly(B, [[-170, -176], [36, -190], [150, -166], [60, -150], [-60, -156]], GR2, { opacity: 0.45 });
    poly(B, [[-250, -60], [-130, -150], [40, -170], [150, -140], [60, -120], [-80, -120]], '#9cff6a', { opacity: 0.12 });
    for (const [x, y, rx, ry] of [[-200, -70, 40, 24], [-30, -110, 52, 30], [150, -80, 46, 26], [250, -40, 30, 18], [-250, -20, 28, 16]]) ell(B, x, y, rx, ry, VIO, { opacity: 0.55 });
    for (const [x, y, rx, ry] of [[-120, 10, 70, 30], [80, 20, 90, 36], [230, 0, 50, 26], [-270, 30, 40, 20]]) ell(B, x, y, rx, ry, MUD, { opacity: 0.9 });
    { let d1 = '', d2 = ''; for (let r = 0; r < 8; r++) for (let c = 0; c < 20; c++) { const y = -196 + r * 26, hw = 300 - Math.abs(y + 100) * 0.55 - 30, x = -320 + c * 34 + (r % 2) * 17; if (x > -hw && x < hw) { d1 += `M${x - 15} ${y}Q${x} ${y + 17} ${x + 15} ${y}`; if (r < 4) d2 += `M${x - 13} ${y - 5}Q${x} ${y + 9} ${x + 13} ${y - 5}`; } }
      $('path', { d: d1, stroke: GRD, 'stroke-width': 4, fill: 'none', opacity: 0.75, 'stroke-linecap': 'round' }, B); $('path', { d: d2, stroke: '#b6ff7a', 'stroke-width': 2.2, fill: 'none', opacity: 0.4, 'stroke-linecap': 'round' }, B); }
    for (let i = 0; i < 13; i++) { const x = -290 + i * 46 + 10 * hash(i * 2.3), yb = -150 - 40 * Math.sin((i + 1) / 14 * Math.PI); poly(B, [[x - 20, yb + 14], [x + 20, yb + 10], [x + 4, yb - 52 - 34 * hash(i * 3.7)]], i % 2 ? VIOD : VIO); poly(B, [[x - 8, yb + 10], [x + 6, yb + 8], [x + 3, yb - 40 - 28 * hash(i * 3.7)]], '#b070ff', { opacity: 0.35 }); }
    // neck groups in z order
    rig.necks = []; const nG = {}; HY_ORDER.forEach((i) => { nG[i] = $('g', {}, B); });
    HY_SP.forEach((sp, i) => {
      const g = nG[i], tw = sp.tw, col = tw ? MUD2 : GR, hi = tw ? MUD3 : GR2, dk0 = tw ? MUD : GRD;
      const n = { sp, g, col, strip: poly(g, [[0, 0], [1, 0], [1, 1]], col), bel: poly(g, [[0, 0], [1, 0], [1, 1]], BEL, { opacity: 0.85 }), hl: poly(g, [[0, 0], [1, 0], [1, 1]], hi, { opacity: 0.5 }), cap: ell(g, 0, 0, 20, 14, MUD), spn: $('path', { fill: tw ? MUD : VIOD }, g), spl: $('path', { fill: '#b070ff', opacity: 0.45 }, g), scl: $('path', { stroke: dk0, 'stroke-width': 3.2, fill: 'none', opacity: 0.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g), scs: $('path', { stroke: BEL, 'stroke-width': 3, fill: 'none', opacity: 0.55 }, g), rim: $('path', { stroke: '#c8ff7a', 'stroke-width': 2.6, fill: 'none', opacity: 0.55, 'stroke-linecap': 'round' }, g), spots: [0.22, 0.48, 0.74].map((s) => ({ s, e: ell(g, 0, 0, 8, 6, VIO, { opacity: 0.7 }) })) };
      // head
      const hd = joint(g, 0, 0), H = hd.c, dk = tw ? MUD : GRD;
      n.hd = hd;
      { const hn = (d, c, o) => $('path', { d, fill: c, opacity: o || 1 }, H);
        hn('M24,-56 Q-50,-120 -150,-96 Q-176,-90 -190,-120 Q-110,-60 -4,-30Z', tw ? MUD : '#1c1030'); hn('M22,-58 Q-40,-108 -120,-94 Q-60,-70 6,-40Z', '#8a5ac0', 0.5);
        hn('M60,-52 Q30,-130 -40,-150 Q-70,-152 -80,-176 Q-10,-120 40,-46Z', tw ? MUD2 : VIOD); hn('M56,-54 Q34,-110 -10,-136 Q20,-94 42,-48Z', '#b9ff7a', 0.28);
        hn('M-30,-30 L-110,-24 L-60,-6 L-120,14 L-40,12 Z', VIOD, 0.9); hn('M-30,-24 L-90,-22 L-56,-8 L-96,6 L-36,6 Z', '#6a2aa0', 0.7);
        let hs = ''; for (let k = 0; k < 5; k++) hs += `M${12 + k * 22} ${-52 + k * 3}Q${20 + k * 22} ${-36 + k * 4} ${30 + k * 22} ${-48 + k * 5}`; $('path', { d: hs, stroke: dk0, 'stroke-width': 3, fill: 'none', opacity: 0.6, 'stroke-linecap': 'round' }, H); }
      n.whisk = [[132, 4, 1], [110, 14, -1]].map(([wx, wy, sg], q) => { const j = joint(H, wx, wy); $('path', { d: `M${wx} ${wy}Q${wx + 60} ${wy + 50 * sg + 40} ${wx + 20} ${wy + 130 + 20 * q}Q${wx + 40} ${wy + 70} ${wx - 6} ${wy + 14}Z`, fill: '#b9ff7a', opacity: 0.85 }, j.c); ell(j.c, wx + 20, wy + 130 + 20 * q, 6, 8, '#d8ff9a'); return j; });
      poly(H, [[-34, -36], [-66, -96], [-8, -54]], VIOD); poly(H, [[6, -48], [2, -118], [34, -52]], VIOD); poly(H, [[44, -44], [62, -90], [70, -38]], VIOD);
      n.cav = poly(H, [[0, 6], [126, 6], [112, 40], [10, 36]], MAW, { opacity: 0 });
      const jaw = joint(H, -4, 12); n.jaw = jaw;
      poly(jaw.c, [[-10, 4], [96, 8], [130, 2], [138, 12], [102, 36], [42, 46], [-18, 34]], dk); poly(jaw.c, [[-14, 30], [42, 46], [102, 36], [138, 12], [132, 22], [100, 46], [40, 58], [-16, 44]], BEL);
      for (const [x, h] of [[24, 18], [40, 36], [58, 14], [66, 26], [84, 40], [98, 12], [112, 30], [122, 16], [134, 22]]) poly(jaw.c, [[x - 4, 10], [x + 5 + (x % 3), 10], [x + 4 + (x % 5) - 2, 10 - h]], x % 2 ? TOOTH : rgb(200, 190, 150)); poly(jaw.c, [[88, 8], [102, 8], [110, -50]], '#f2ecd0'); poly(jaw.c, [[20, 10], [34, 10], [20, -26]], '#f2ecd0');
      poly(H, [[-46, -36], [18, -62], [82, -48], [126, -20], [150, 4], [136, 14], [60, 10], [-10, 20], [-50, 32]], col);
      poly(H, [[18, -56], [82, -42], [126, -18], [142, 2], [112, -20], [72, -32], [24, -44]], hi, { opacity: 0.8 });
      ell(H, 126, -8, 4.5, 3, dk);
      for (const [x, h] of [[50, 20], [62, 34], [76, 12], [90, 52], [100, 16], [114, 28], [126, 38], [138, 12]]) poly(H, [[x - 5, 8], [x + 6 + (x % 4), 8], [x + 1 + (x % 3), 8 + h]], x % 2 ? TOOTH : rgb(200, 190, 150));
      poly(H, [[96, 6], [112, 6], [106, 78]], '#f6f0d6'); poly(H, [[30, 6], [44, 6], [40, 46]], '#f6f0d6'); ell(H, 132, -10, 3.2, 5, '#c8ff7a', { opacity: 0.8 });
      if (sp.sc) { $('line', { x1: 52, y1: -50, x2: 112, y2: 4, stroke: '#ffd0dc', 'stroke-width': 11, 'stroke-linecap': 'round' }, H); for (const k of [0.25, 0.5, 0.75]) { const x = 52 + 60 * k, y = -50 + 54 * k; $('line', { x1: x - 8, y1: y - 9, x2: x + 8, y2: y + 9, stroke: '#2a0a18', 'stroke-width': 5 }, H); } }
      const ex = 50, ey = -24, ec = sp.ey === 'black' ? '#07070d' : sp.ey === 'dim' ? '#6a8c28' : '#d8ff3c';
      n.glow = $('circle', { cx: ex, cy: ey, r: sp.ey === 'black' ? 52 : 44, fill: sp.ey === 'black' ? 'url(#gViolet)' : 'url(#gAcid)' }, H);
      ell(H, ex, ey, 24, 17, dk);
      const ej = joint(H, ex, ey); n.eye = ej;
      n.eyeEll = poly(ej.c, [[ex - 22, ey + 5], [ex - 6, ey - 14], [ex + 16, ey - 14], [ex + 28, ey - 2], [ex + 8, ey + 12], [ex - 8, ey + 14]], ec); G.reg(n.eyeEll, ec);
      if (sp.ey === 'black') { ell(ej.c, ex + 4, ey - 2, 5, 3, '#b070ff', { opacity: 0.9 }); $('path', { d: `M${ex - 24} ${ey + 4} L${ex - 6} ${ey - 16} L${ex + 18} ${ey - 16} L${ex + 30} ${ey - 2}`, stroke: '#9a5cff', 'stroke-width': 3.5, fill: 'none', 'stroke-linejoin': 'round' }, H); } else ell(ej.c, ex + 5, ey, 4, 12, rgb(14, 22, 8));
      poly(H, [[ex - 28, ey - 6], [ex + 34, ey - 28], [ex + 36, ey - 16], [ex - 22, ey + 2]], dk);
      const e2c = (sp.ey === 'black' || i % 3 === 0) ? '#b46cff' : ec; n.eye2 = ell(H, 96, -34, 9, 6, e2c, { opacity: 0.95 }); G.reg(n.eye2, e2c); ell(H, 96, -34, 3, 5, '#10001c'); n.eye3 = ell(H, 76, -52, 5, 3.4, '#b46cff', { opacity: i % 2 ? 0.9 : 0 });
      n.drips = []; if (sp.sl) for (const x of [34, 74, 112]) n.drips.push({ x, l: $('line', { x1: x, y1: 30, x2: x, y2: 60, stroke: SLIME, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.85 }, H), d: ell(H, x, 60, 6, 8, SLIME, { opacity: 0.9 }) });
      rig.necks.push(n);
    });
    // coils (3 strands, hidden unless P.coil > 0)
    rig.coils = [0, 1, 2].map(() => ({ s: poly(B, [[0, 0], [1, 0], [1, 1]], GRD), bl: poly(B, [[0, 0], [1, 0], [1, 1]], VIO, { opacity: 0.75 }), bands: [2, 4, 6].map(() => poly(B, [[0, 0], [1, 0], [1, 1]], VIOD)) }));
    // foam rim at the waterline (stays when the body sinks) + toxic mist/particles in front
    rig.foam = $('g', {}, lift); rig.foamEls = [];
    for (let i = 0; i < 26; i++) { const x = -470 + i * 37 + 14 * hash(i * 5.1), rr = 22 + 26 * hash(i * 2.7); rig.foamEls.push({ x, rr, i, e: ell(rig.foam, x, 14, rr * 1.5, rr * 0.55, i % 3 ? '#e4fff0' : '#bfffd0', { opacity: 0.8 }) }); }
    rig.foamBack = $('path', { fill: '#d8ffe8', opacity: 0.55 }, rig.foam);
    rig.wisps = []; for (let i = 0; i < 7; i++) rig.wisps.push({ i, e: $('ellipse', { rx: 120, ry: 26, fill: i % 2 ? '#7a2cc8' : '#6ad04a', opacity: 0.2 }, lift) });
    rig.parts = []; for (let i = 0; i < 22; i++) rig.parts.push({ i, e: $('circle', { r: 3 + 5 * hash(i * 1.3), fill: i % 4 ? '#c8ff6a' : '#c48cff', opacity: 0.7 }, lift) });
    // markers on the middle head
    rig.mk = {}; const mk = (nm, p, x, y) => { rig.mk[nm] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    const mn = rig.necks[4]; mk('head', mn.hd.c, 70, -12); mk('eye', mn.hd.c, 54, -24); mk('mouth', mn.hd.c, 120, 12); mk('fang', mn.hd.c, 110, 30); mk('body', B, 0, -140); mk('core', B, 0, -100);
    rig.root = root;
    const N0 = A12((i) => (i < 9 ? 1 : 0)), Z = A12(() => 0);
    rig.N = { bodyY: 0, shakeX: 0, shakeY: 0, sink: 0, sy: 1, sway: 0, rise: N0, reach: Z.slice(), drop: Z.slice(), hrot: A12((i) => -4 - 8 * hash(i * 1.7)), jaw: A12(() => 0.28), hsc: A12(() => 1), cut: Z.slice(), eyeGlow: 1, slime: 0.6, hurt: 0, coil: 0, coilReach: 400, coilLift: 0, coilSq: 0 };
    const setP = (e, pts) => e.setAttribute('points', pts.map((q) => f2(q[0]) + ',' + f2(q[1])).join(' '));
    rig.apply = (P, t) => {
      body.set(0, 1, P.sy * (1 + 0.006 * Math.sin(t * 1.7)), P.shakeX, P.bodyY + P.sink * 900 + P.shakeY);
      rig.necks.forEach((n, i) => {
        const sp = n.sp, cutK = P.cut[i], r0 = P.rise[i], r = lerp(r0, Math.min(r0, 0.14), cutK), vis = r > 0.04;
        n.g.setAttribute('display', vis ? 'inline' : 'none'); if (!vis) return;
        const swx = P.sway * (14 + 0.04 * sp.H) * Math.sin(t * (0.8 + 0.13 * i) + i * 1.9) * r, swy = P.sway * 10 * Math.sin(t * 1.15 + i * 2.2) * r;
        const tip = [sp.bx + sp.fw * r + P.reach[i] * (r > 0.3 ? 1 : r / 0.3) + swx, 24 - (sp.H + 24) * r + P.drop[i] + swy];
        const ang = (P.hrot[i] + 5 * Math.sin(t * 1.05 + i * 1.4) * P.sway) * rad, D = Math.hypot(tip[0] - sp.bx, tip[1] - 30), L2 = 0.34 * D + 24;
        const p0 = [sp.bx, 30], p1 = [sp.bx + (sp.bow || 0) * r + (tip[0] - sp.bx) * 0.04, 30 + (tip[1] - 30) * 0.6], p2 = [tip[0] - Math.cos(ang) * L2, tip[1] - Math.sin(ang) * L2];
        const pts = []; for (let k = 0; k <= 9; k++) { const u = k / 9, v = 1 - u; pts.push([v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * tip[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * tip[1]]); }
        const nr = [], wd = [];
        for (let k = 0; k <= 9; k++) { const a = pts[Math.max(0, k - 1)], b = pts[Math.min(9, k + 1)], dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.hypot(dx, dy) || 1; nr.push([-dy / Ln, dx / Ln]); const s = k / 9; wd.push(lerp(sp.wb, sp.wh, Math.pow(s, 0.8)) * 1.42 * (1 + 0.08 * Math.sin(s * 9 + t * 2 + i))); }
        const at = (k, o) => [pts[k][0] + nr[k][0] * wd[k] * 0.5 * o, pts[k][1] + nr[k][1] * wd[k] * 0.5 * o];
        const side = (o0, o1) => { const A = [], Bq = []; for (let k = 0; k <= 9; k++) { A.push(at(k, o0)); Bq.push(at(k, o1)); } return A.concat(Bq.reverse()); };
        setP(n.strip, side(1, -1)); setP(n.bel, side(0.2, 0.92)); setP(n.hl, side(-0.55, -0.92));
        { let ds = '', dl = '', dc = '', dr = '', db = '', dq = ''; const nx = (k) => nr[k];
          for (let k = 1; k <= 8; k++) { const a = at(k, -1), b = at(k + 1, -1), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], hh = (22 + 20 * (k % 2)) * (1 - 0.3 * k / 9) * (0.6 + wd[k] / 120), tp = [m[0] - nr[k][0] * hh, m[1] - nr[k][1] * hh];
            ds += `M${f2(a[0])} ${f2(a[1])}L${f2(tp[0])} ${f2(tp[1])}L${f2(b[0])} ${f2(b[1])}Z`; dl += `M${f2(a[0])} ${f2(a[1])}L${f2(tp[0])} ${f2(tp[1])}L${f2((a[0] + b[0]) / 2)} ${f2((a[1] + b[1]) / 2)}Z`; }
          for (let k = 1; k <= 9; k++) for (const h of [0, 0.5]) { if (k + h > 9) continue; const kk = Math.floor(k + h - (h ? 0 : 0)), f = h, A = (o) => { const p0 = at(kk, o), p1 = at(Math.min(9, kk + 1), o); return [p0[0] + (p1[0] - p0[0]) * f, p0[1] + (p1[1] - p0[1]) * f]; }, w = wd[kk] * 0.5, tg = [pts[Math.min(9, kk + 1)][0] - pts[kk][0], pts[Math.min(9, kk + 1)][1] - pts[kk][1]], tl = Math.hypot(tg[0], tg[1]) || 1, adv = [tg[0] / tl * w * 0.34, tg[1] / tl * w * 0.34], l = A(-0.8), c = A(0), r = A(0.8);
            dc += `M${f2(l[0])} ${f2(l[1])}L${f2(c[0] + adv[0])} ${f2(c[1] + adv[1])}L${f2(r[0])} ${f2(r[1])}`; }
          for (let k = 1; k <= 9; k++) { const a = at(k, 0.3), b = at(k, 0.92); db += `M${f2(a[0])} ${f2(a[1])}L${f2(b[0])} ${f2(b[1])}`; }
          for (let k = 0; k <= 9; k++) { const q = at(k, -0.78); dr += (k ? 'L' : 'M') + f2(q[0]) + ' ' + f2(q[1]); }
          n.spn.setAttribute('d', ds); n.spl.setAttribute('d', dl); n.scl.setAttribute('d', dc); n.scs.setAttribute('d', db); n.rim.setAttribute('d', dr); }
        n.spots.forEach((sd) => { const k = Math.round(sd.s * 9), q = at(k, -0.55); n.spots[0] && sd.e.setAttribute('cx', f2(q[0])), sd.e.setAttribute('cy', f2(q[1])), sd.e.setAttribute('rx', f2(wd[k] * 0.13)), sd.e.setAttribute('ry', f2(wd[k] * 0.1)); });
        n.cap.setAttribute('cx', f2(tip[0])); n.cap.setAttribute('cy', f2(tip[1])); n.cap.setAttribute('rx', f2(wd[9] * 0.5)); n.cap.setAttribute('ry', f2(wd[9] * 0.34)); n.cap.setAttribute('opacity', cutK > 0.4 ? 1 : 0);
        const hs = sp.hs * P.hsc[i] * (cutK > 0.5 ? 0 : 1); n.hd.g.setAttribute('display', hs > 0.04 ? 'inline' : 'none');
        n.hd.set(P.hrot[i] + 6 * Math.sin(t * 1.05 + i * 1.4) * P.sway, hs * 1.4, hs * 1.4, tip[0], tip[1]);
        const ja = clamp(P.jaw[i], 0, 1.2) * 40; n.jaw.set(ja); n.cav.setAttribute('opacity', ja > 4 ? 1 : 0);
        const bl = (1 - blink(t + i * 1.3, 4.4 + 0.3 * i)) * (1 - 0.5 * P.hurt); n.eye.set(0, 1, Math.max(0.08, bl));
        n.glow.setAttribute('r', f2((sp.ey === 'black' ? 52 : 44) * P.eyeGlow * (1 + 0.07 * Math.sin(t * 5 + i)))); n.glow.setAttribute('opacity', f2(clamp(0.4 + 0.5 * P.eyeGlow)));
        n.whisk.forEach((w, q) => w.set(10 * Math.sin(t * 2.1 + i + q * 1.7) + 8 * P.hurt * Math.sin(t * 30)));
        n.drips.forEach((d, k) => { const ln = 24 + P.slime * (22 + 26 * (0.5 + 0.5 * Math.sin(t * 1.7 + k * 2.1 + i))); d.l.setAttribute('y2', f2(28 + ln)); d.d.setAttribute('cy', f2(34 + ln)); d.l.setAttribute('opacity', f2(clamp(P.slime * 1.4))); d.d.setAttribute('opacity', f2(clamp(P.slime * 1.4))); });
      });
      rig.haze.forEach((h, k) => { h.e.setAttribute('r', f2(h.r * (1 + 0.08 * Math.sin(t * 1.3 + k * 1.9)) * (0.8 + 0.25 * P.eyeGlow))); h.e.setAttribute('cx', f2(h.x + 24 * Math.sin(t * 0.7 + k))); });
      rig.foamEls.forEach((o) => { const bob = Math.sin(t * 2.2 + o.i * 1.3); o.e.setAttribute('cy', f2(14 + 5 * bob - 4 * P.sink)); o.e.setAttribute('rx', f2(o.rr * 1.5 * (1 + 0.12 * Math.sin(t * 1.7 + o.i)))); o.e.setAttribute('opacity', f2(0.55 + 0.3 * Math.sin(t * 1.4 + o.i * 2.1))); });
      { let d = 'M-480 30'; for (let i = 0; i <= 24; i++) d += `L${-480 + i * 40} ${f2(4 + 8 * Math.sin(t * 2.5 + i * 0.9))}`; rig.foamBack.setAttribute('d', d + 'L480 40Z'); }
      rig.wisps.forEach((w) => { const u = ((t * 0.12 + w.i / 7) % 1); w.e.setAttribute('cx', f2(-420 + 840 * ((w.i * 0.37 + t * 0.03) % 1))); w.e.setAttribute('cy', f2(0 - 160 * u - 40)); w.e.setAttribute('opacity', f2(0.22 * Math.sin(u * Math.PI))); w.e.setAttribute('rx', f2(90 + 90 * u)); });
      rig.parts.forEach((o) => { const u = (t * (0.16 + 0.1 * hash(o.i * 3.3)) + hash(o.i * 7.7)) % 1; o.e.setAttribute('cx', f2(-460 + 920 * hash(o.i * 1.9) + 30 * Math.sin(t + o.i))); o.e.setAttribute('cy', f2(40 - 560 * u)); o.e.setAttribute('opacity', f2(0.75 * Math.sin(u * Math.PI))); });
      rig.coils.forEach((c, k) => {
        const cv = P.coil > 0.02; [c.s, c.bl].concat(c.bands).forEach((e) => e.setAttribute('display', cv ? 'inline' : 'none')); if (!cv) return;
        const sx = 160 + k * 46, sy = 30 - k * 8, len = P.coilReach * P.coil * (0.72 + 0.14 * k), pts = [], nr = [], wd = [];
        for (let j = 0; j <= 10; j++) { const s = j / 10, arc = Math.sin(Math.PI * Math.min(1, s * 1.1)) * (60 + 40 * k) * (1 - 0.4 * P.coilSq); pts.push([sx + len * s, sy - arc - P.coilLift * s * s * 120 + 14 * Math.sin(t * 5 + s * 7 + k * 2) * (0.4 + P.coilSq) * Math.sin(Math.PI * s)]); }
        for (let j = 0; j <= 10; j++) { const a = pts[Math.max(0, j - 1)], b = pts[Math.min(10, j + 1)], dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.hypot(dx, dy) || 1; nr.push([-dy / Ln, dx / Ln]); wd.push(lerp(58, 24, j / 10) * (1 + 0.1 * P.coilSq * Math.sin(t * 12 + j))); }
        const at = (j, o) => [pts[j][0] + nr[j][0] * wd[j] * 0.5 * o, pts[j][1] + nr[j][1] * wd[j] * 0.5 * o];
        const side = (o0, o1) => { const A = [], Bq = []; for (let j = 0; j <= 10; j++) { A.push(at(j, o0)); Bq.push(at(j, o1)); } return A.concat(Bq.reverse()); };
        setP(c.s, side(1, -1)); setP(c.bl, side(0.3, 0.9));
        [2, 4, 6].forEach((j, bi) => setP(c.bands[bi], [at(j, 1), at(j + 1, 1), at(j + 1, -1), at(j, -1)]));
      });
    };
    return rig;
  }
  const HYS = (c) => c.p.heads || [1, 3, 4, 5];
  const HYDRA = {
    idle: (c) => ({ sway: 1, slime: 0.55, eyeGlow: 1, bodyY: 3 * Math.sin(c.t * 1.3), jaw: A12((i) => 0.26 + 0.2 * Math.max(0, Math.sin(c.t * 0.9 + i * 1.7))) }),
    'sway-necks': (c) => ({ sway: 2.2, slime: 0.9, eyeGlow: 1.15, bodyY: 5 * Math.sin(c.t * 1.1), reach: A12((i) => 40 * Math.sin(c.t * 1.2 + i * 1.3)), drop: A12((i) => 24 * Math.sin(c.t * 1.7 + i * 2.1)), jaw: A12((i) => 0.1 + 0.35 * Math.max(0, Math.sin(c.t * 1.4 + i * 2.3))) }),
    'rise-from-water': (c) => { const u = c.u, T = EASE.outCubic(clamp(u / 0.35)); return { sink: 1 - T, bodyY: 0, sway: clamp((u - 0.5) * 2), shakeX: 5 * Math.sin(c.lt * 43) * clamp(1 - u * 1.4), slime: clamp(u * 1.5), eyeGlow: 0.3 + 1.0 * clamp(u * 1.4), hrot: A12((i) => -8 - 6 * hash(i * 1.7) - 22 * (1 - clamp((u - 0.12 - HY_ORDER.indexOf(i) * 0.05) / 0.3))), rise: A12((i) => i < 9 ? EASE.outBack(clamp((u - 0.1 - i * 0.065) / 0.34)) : 0), jaw: A12((i) => 0.05 + 0.7 * Math.exp(-Math.pow((u - 0.2 - i * 0.065) / 0.1, 2))) }; },
    strike: (c) => { const u = c.u, hs = HYS(c), R = c.p.reach || 540; const w = (i) => (hs.includes(i) ? 1 : 0); const pull = EASE.outCubic(clamp(u / 0.26)), thr = EASE.outCubic(clamp((u - 0.28) / 0.1)), back = EASE.smooth(clamp((u - 0.55) / 0.4));
      return { sway: 1, eyeGlow: 1.7, shakeX: 5 * Math.sin(c.lt * 60) * (u > 0.36 && u < 0.5 ? 1 : 0), bodyY: -10 * thr * (1 - back), reach: A12((i) => w(i) * (-90 * pull * (1 - thr) + (R * (0.8 + 0.2 * hash(i * 2.1)) + 90) * thr * (1 - back))), drop: A12((i) => w(i) * (-80 * pull * (1 - thr) + 150 * thr * (1 - back))), hrot: A12((i) => -6 + w(i) * (-24 * pull * (1 - thr) + 38 * thr * (1 - back))), jaw: A12((i) => (w(i) ? 0.3 * pull + 0.8 * thr * (1 - 0.6 * back) : 0.1)), hsc: A12((i) => 1 + w(i) * 0.12 * thr) }; },
    recoil: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.14)), d = 1 - 0.4 * EASE.smooth(clamp((c.lt - 0.2) / 0.7)); const cut = c.p.cut || [1, 5, 8]; return { hurt: e, eyeGlow: 1.3 - 0.7 * e, shakeX: 8 * Math.sin(c.lt * 55) * (1 - EASE.smooth(clamp(c.lt / 0.6))), bodyY: 14 * e, sway: 1.6, slime: 1, reach: A12((i) => -120 * e * d), drop: A12((i) => 70 * e * d), hrot: A12((i) => -4 - 30 * e), jaw: A12(() => 0.7 * e), cut: A12((i) => (cut.includes(i) ? EASE.outCubic(clamp(c.lt / 0.1)) : 0)) }; },
    regrow: (c) => { const u = c.u, st = c.p.stumps || [1, 5, 8], tw = { 1: 9, 5: 10, 8: 11 }; const g = (d) => EASE.outBack(clamp((u - d) / 0.4)); return { sway: clamp(u * 2), slime: 1, eyeGlow: 0.8 + 0.8 * clamp((u - 0.5) * 2), shakeX: 3 * Math.sin(c.lt * 40) * (u > 0.1 && u < 0.5 ? 1 : 0), cut: A12((i) => (st.includes(i) ? 1 - EASE.smooth(clamp((u - 0.2) / 0.2)) : 0)), rise: A12((i) => { if (i < 9) return st.includes(i) ? 0.14 + 0.86 * g(0.25 + 0.04 * st.indexOf(i)) : 1; const base = st.find((s) => tw[s] === i); return base === undefined ? 0 : g(0.4 + 0.05 * st.indexOf(base)); }), hsc: A12((i) => (i >= 9 || st.includes(i) ? 0.55 + 0.45 * clamp((u - 0.3) * 1.6) : 1)), jaw: A12(() => 0.1 + 0.4 * clamp((u - 0.55) * 2)) }; },
    slam: (c) => { const u = c.u, up = EASE.outCubic(clamp(u / 0.34)), dn = EASE.inCubic(clamp((u - 0.38) / 0.1)), back = EASE.smooth(clamp((u - 0.62) / 0.35)), R = c.p.reach || 380; const m = (1 - dn) * up; return { sway: 0.8, eyeGlow: 1.6, shakeY: 8 * Math.sin(c.lt * 70) * (u > 0.46 && u < 0.58 ? 1 : 0), bodyY: -16 * m + 10 * dn * (1 - back), rise: A12((i) => (i === 4 ? 1 + 0.35 * m + 0 : 1)), drop: A12((i) => (i === 4 ? -190 * up * (1 - dn) + (330 + 190) * dn * (1 - back) - 0 : 0)), reach: A12((i) => (i === 4 ? -60 * up * (1 - dn) + R * dn * (1 - back) : -30 * up * (1 - back))), hrot: A12((i) => (i === 4 ? -34 * up * (1 - dn) + 70 * dn * (1 - back) : -8)), jaw: A12((i) => (i === 4 ? 0.9 * up * (1 - dn) + 0.4 * dn : 0.15)), hsc: A12((i) => (i === 4 ? 1 + 0.15 * up : 1)) }; },
    submerge: (c) => { const u = c.u, T = EASE.inOut(clamp((u - 0.25) / 0.7)); return { sink: T, sway: 1 - T, eyeGlow: 1.2 - 0.9 * T, slime: 0.5, rise: A12((i) => (i < 9 ? 1 - EASE.inCubic(clamp((u - 0.05 - (8 - i) * 0.04) / 0.45)) * 0.95 : 0)), jaw: A12(() => 0.3 * (1 - T)), hrot: A12((i) => -8 + 20 * T) }; },
    'coil-rise': (c) => { const u = c.u, e = EASE.outBack(clamp(u / 0.55)); return { coil: e, coilReach: c.p.reach || 420, coilLift: 0.6 * e, bodyY: -12 * EASE.smooth(clamp(u / 0.4)), sway: 1.6, eyeGlow: 1.5, shakeX: 5 * Math.sin(c.lt * 45) * clamp(1 - u * 1.6), slime: 1, rise: A12((i) => (i < 9 ? 0.88 + 0.12 * hash(i) : 0)), jaw: A12((i) => 0.25 + 0.3 * Math.sin(c.t * 2 + i)) }; },
    'coil-grab': (c) => { const u = c.u, e = EASE.outCubic(clamp(u / 0.3)), sq = EASE.smooth(clamp((u - 0.4) / 0.3)); return { coil: e, coilReach: c.p.reach || 400, coilLift: 0.2, coilSq: sq, bodyY: -6 * e, sway: 1.2, eyeGlow: 1.7, slime: 1, shakeX: 3 * Math.sin(c.lt * 50) * sq, reach: A12((i) => 50 * e), drop: A12((i) => 20 * e), hrot: A12((i) => -6 + 14 * e), rise: A12((i) => (i < 9 ? 0.92 : 0)), jaw: A12((i) => 0.2 + 0.3 * sq * Math.max(0, Math.sin(c.t * 4 + i))) }; },
    grip: (c) => { const p = 0.5 + 0.5 * Math.sin(c.t * 9); return { coil: 1, coilReach: c.p.reach || 400, coilLift: 0.2, coilSq: 0.7 + 0.3 * p, sway: 1, eyeGlow: 1.7, slime: 1, bodyY: -4, shakeX: 1.6 * Math.sin(c.t * 33), reach: A12((i) => 70 + 24 * Math.sin(c.t * 1.7 + i)), drop: A12((i) => 30), hrot: A12((i) => 4), rise: A12((i) => (i < 9 ? 0.92 : 0)), jaw: A12((i) => 0.18 + 0.25 * Math.max(0, Math.sin(c.t * 2.2 + i * 1.7))) }; },
    'fw-lunge': (c) => { const u = c.u, e = EASE.outCubic(clamp(u / 0.22)), hold = 1 - 0.1 * EASE.smooth(clamp((u - 0.5) / 0.4)); return { sway: 0.6, eyeGlow: 1.8, bodyY: -12 * e, shakeX: 10 * Math.sin(c.lt * 70) * clamp((u - 0.18) * 6) * (u < 0.4 ? 1 : 0.3), rise: A12((i) => (i < 9 ? 1 : 0)), reach: A12((i) => (i === 4 ? 360 * e * hold : 140 * e)), drop: A12((i) => (i === 4 ? 0 : 30 * e)), hrot: A12((i) => (i === 4 ? 0 : -14 * e)), hsc: A12((i) => (i === 4 ? 1 + 2.1 * e * hold : 1 + 0.25 * e)), jaw: A12((i) => (i === 4 ? 1.1 * e : 0.4 * e)), slime: 1 }; },
    stay: (c) => ({ sway: 0.6, eyeGlow: 1.35, bodyY: 2 * Math.sin(c.t * 1.2), hrot: A12((i) => (i === 4 ? 0 : -8)), reach: A12((i) => (i === 4 ? 24 + 6 * Math.sin(c.t * 1.5) : 0)), jaw: A12((i) => (i === 4 ? 0.12 + 0.08 * Math.sin(c.t * 2) : 0.1)), hsc: A12((i) => (i === 4 ? 1.06 : 1)) }),
    hurt: (c) => HYDRA.recoil({ lt: c.lt, p: { cut: [] } }),
    talk: (c) => { const a = c.amp || 0; return { sway: 1.2, eyeGlow: 1.2, slime: 0.8, bodyY: 3 * Math.sin(c.t * 1.2), jaw: A12((i) => (i === 4 ? 0.08 + 0.8 * a : 0.06 + 0.45 * a * (0.5 + 0.5 * Math.sin(c.t * 7 + i * 2.4)))), reach: A12((i) => (i === 4 ? 30 : 0)), hsc: A12((i) => (i === 4 ? 1.05 : 1)) }; },
  };
  HYDRA.sink = HYDRA.submerge; HYDRA.fade = HYDRA.idle;

  // =============================================================== KARASU-TENGU (ep #010 guardian; crow beak, yamabushi robe, black wings, hauchiwa fan, long sword)
  // Local origin = feet (tall geta), +x = facing (flip -1 on the right). Arm/leg angles like Thor (deg from straight down, + = forward).
  // Wing angles: wA = clockwise degrees from "up" (bone), wB = feather fan rotation relative to bone; fold ~ (-28,215), open ~ (-68,-12).
  // dx/dy are LOCAL body offsets: dash actions start at -dist and END at 0 -> place the actor x at the END position.
  function buildTengu() {
    const rig = newRig(); const root = $('g'); const lift = $('g', {}, root);
    const INK = rgb(20, 22, 38), INK2 = rgb(34, 38, 62), SHEEN = rgb(66, 96, 150), WG = rgb(24, 26, 44), WG2 = rgb(14, 16, 30), ROBE = rgb(34, 40, 78), ROBED = rgb(20, 24, 50), ROBEL = rgb(60, 72, 120), HAK = rgb(40, 46, 82), HAKD = rgb(26, 30, 56), OBI = rgb(150, 40, 42), WHITE = rgb(228, 236, 252), BEAK = rgb(40, 36, 50), BEAKL = rgb(100, 98, 130), HAND = rgb(66, 54, 66), WOOD = rgb(110, 76, 48), STEEL = rgb(216, 226, 242), STEELD = rgb(130, 142, 168), GOLD = rgb(255, 196, 80), LAC = rgb(214, 38, 36), LACD = rgb(130, 18, 26);
    rig.wingEls = [];
    const body = joint(lift, 0, -190); rig.body = body; const B = body.c;
    const leg = (hx, col, dk) => { const th = joint(B, hx, -190); limb(th.c, [hx, -190], [hx, -104], 86, 70, col); const sh = joint(th.c, hx, -104); limb(sh.c, [hx, -104], [hx, -30], 74, 52, col); poly(sh.c, [[hx - 40, -104], [hx + 40, -104], [hx + 34, -40], [hx - 34, -40]], dk, { opacity: 0.5 });
      poly(sh.c, [[hx - 32, -34], [hx + 44, -34], [hx + 48, -22], [hx - 32, -22]], WOOD); poly(sh.c, [[hx - 22, -22], [hx - 8, -22], [hx - 10, 0], [hx - 24, 0]], rgb(80, 54, 34)); poly(sh.c, [[hx + 22, -22], [hx + 38, -22], [hx + 38, 0], [hx + 24, 0]], rgb(80, 54, 34)); poly(sh.c, [[hx - 14, -38], [hx + 30, -38], [hx + 40, -34], [hx - 14, -34]], dk);
      return { th, sh }; };
    // wings (behind torso)
    const mkWing = (far) => { const sx = -30, sy = -388, col = far ? WG2 : WG, col2 = far ? rgb(10, 12, 24) : INK2;
      const sh = joint(B, sx, sy); limb(sh.c, [sx, sy], [sx, sy - 170], 40, 26, col);
      const wr = joint(sh.c, sx, sy - 170); const fj = [];
      for (let k = 0; k < 9; k++) { const L = 340 + 100 * Math.sin(k / 8 * Math.PI) + (far ? 0 : 14), j = joint(wr.c, sx, sy - 170), y = sy - 170; fj.push(j);
        const e1 = poly(j.c, [[sx - 16, y], [sx - 26, y - L * 0.45], [sx - 4, y - L], [sx + 20, y - L * 0.5], [sx + 14, y]], k % 2 ? col : col2); rig.wingEls.push([e1, k % 2 ? col : col2]);
        { const L2 = L * 0.62, c3 = far ? rgb(18, 22, 40) : rgb(38, 46, 82); const e3 = poly(j.c, [[sx - 22, y], [sx - 34, y - L2 * 0.5], [sx - 6, y - L2], [sx + 26, y - L2 * 0.5], [sx + 20, y]], c3); rig.wingEls.push([e3, c3]); }
        { const L3 = L * 0.34, c4 = far ? rgb(10, 12, 24) : rgb(20, 24, 46); const e4 = poly(j.c, [[sx - 24, y], [sx - 30, y - L3 * 0.5], [sx - 2, y - L3], [sx + 26, y - L3 * 0.5], [sx + 24, y]], c4); rig.wingEls.push([e4, c4]); }
        if (!far) { const e2 = poly(j.c, [[sx + 2, y - L * 0.12], [sx + 9, y - L * 0.5], [sx - 1, y - L * 0.92], [sx - 3, y - L * 0.5]], SHEEN, { opacity: 0.55 }); rig.wingEls.push([e2, SHEEN]);
          poly(j.c, [[sx - 3, y - L], [sx - 12, y - L * 0.8], [sx + 12, y - L * 0.8]], '#8fe4ff', { opacity: 0.95 }); poly(j.c, [[sx - 1, y - L * 0.7], [sx - 7, y - L * 0.5], [sx + 7, y - L * 0.5]], '#4aa8ff', { opacity: 0.55 }); }
        else poly(j.c, [[sx - 3, y - L], [sx - 10, y - L * 0.82], [sx + 10, y - L * 0.82]], '#3a78c8', { opacity: 0.7 }); }
      const cv = ell(wr.c, sx, sy - 178, 50, 58, col); rig.wingEls.push([cv, col]); const cv2 = ell(sh.c, sx, sy - 100, 38, 90, col2); rig.wingEls.push([cv2, col2]);
      return { sh, wr, fj }; };
    rig.wF = mkWing(true); rig.wN = mkWing(false);
    rig.gdefs = $('defs', {}, root); { const rg = $('radialGradient', { id: 'tgRed' }, rig.gdefs); for (const [o, c, a] of [[0, '#ff3a2a', 0.32], [0.6, '#c81830', 0.14], [1, '#c81830', 0]]) $('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, rg); }
    rig.windG = $('g', {}, lift); lift.insertBefore(rig.windG, body.g);
    rig.redAura = $('circle', { cx: 0, cy: -300, r: 300, fill: 'url(#tgRed)' }, rig.windG);
    rig.swirls = [0, 1, 2, 3, 4, 5].map((i) => $('path', { fill: 'none', stroke: i % 3 === 2 ? '#ff6a4a' : '#8fe4ff', 'stroke-width': 3 + (i % 3) * 2, 'stroke-linecap': 'round', opacity: 0.4 }, rig.windG));
    rig.drift = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => ({ i, e: poly(rig.windG, [[0, 0], [7, 22], [0, 70], [-7, 22]], INK2, { stroke: '#7ad8ff', 'stroke-width': 2 }) }));
    rig.lB = leg(-30, HAKD, HAKD); rig.lF = leg(28, HAK, HAKD);
    // robe skirt (animated hem) + far arm (holds the fan)
    rig.skirt = $('path', { fill: ROBED }, B); G.reg(rig.skirt, ROBED); rig.skirt2 = $('path', { fill: ROBE }, B); G.reg(rig.skirt2, ROBE);
    const hand = (par, hx, hy, col) => { ell(par, hx, hy, 17, 19, col); for (const dx of [-9, 0, 9]) poly(par, [[hx + dx - 4, hy + 12], [hx + dx + 4, hy + 12], [hx + dx + 1, hy + 32]], rgb(190, 180, 170)); };
    const arm = (sx, sy, front) => { const up = joint(B, sx, sy); limb(up.c, [sx, sy], [sx, sy + 100], 46, 38, front ? ROBE : ROBED);
      for (let q = 0; q < 4; q++) { const yy = sy - 14 + q * 24, w = 52 - q * 3; poly(up.c, [[sx - w, yy], [sx + w, yy], [sx + w - 4, yy + 30], [sx - w + 4, yy + 30]], q % 2 ? rgb(24, 26, 44) : rgb(34, 38, 66)); poly(up.c, [[sx - w + 4, yy + 24], [sx + w - 4, yy + 24], [sx + w - 4, yy + 30], [sx - w + 4, yy + 30]], LAC); poly(up.c, [[sx - w, yy], [sx + w, yy], [sx + w, yy + 4], [sx - w, yy + 4]], rgb(86, 100, 150), { opacity: 0.55 }); }
      poly(up.c, [[sx - 20, sy - 36], [sx + 20, sy - 36], [sx + 18, sy + 70], [sx - 18, sy + 70]], rgb(20, 22, 38), { opacity: 0.0 });
      const fo = joint(up.c, sx, sy + 100); limb(fo.c, [sx, sy + 100], [sx, sy + 190], 34, 26, front ? ROBEL : ROBE);
      poly(fo.c, [[sx - 26, sy + 118], [sx + 26, sy + 118], [sx + 20, sy + 184], [sx - 20, sy + 184]], rgb(22, 24, 40)); for (let q = 0; q < 3; q++) poly(fo.c, [[sx - 26, sy + 126 + q * 20], [sx + 26, sy + 126 + q * 20], [sx + 26, sy + 130 + q * 20], [sx - 26, sy + 130 + q * 20]], LAC); poly(fo.c, [[sx - 26, sy + 184], [sx + 26, sy + 184], [sx + 22, sy + 192], [sx - 22, sy + 192]], '#c8a050'); poly(fo.c, [[sx - 40, sy + 96], [sx + 36, sy + 96], [sx + 52, sy + 160], [sx + 30, sy + 176], [sx - 30, sy + 150]], front ? ROBE : ROBED); hand(fo.c, sx, sy + 204, HAND);
      return { up, fo, sx, sy }; };
    rig.aL = arm(-56, -380, false);
    // fan on far hand (hauchiwa: 7 black feathers + scorch)
    const fx = rig.aL.sx, fy = rig.aL.sy + 204; rig.fanJ = joint(rig.aL.fo.c, fx, fy); rig.fanEls = []; rig.fanF = [];
    for (let k = 0; k < 7; k++) { const j = joint(rig.fanJ.c, fx, fy), L = 170 + 40 * Math.sin(k / 6 * Math.PI), e = poly(j.c, [[fx - 11, fy + 6], [fx - 22, fy + L * 0.5], [fx - 2, fy + L], [fx + 20, fy + L * 0.5], [fx + 11, fy + 6]], k % 2 ? INK : INK2); rig.fanEls.push([e, k % 2 ? INK : INK2]); rig.fanF.push(j); }
    ell(rig.fanJ.c, fx, fy + 8, 20, 16, rgb(120, 90, 60)); rig.fanEm = [0, 1, 2].map((k) => ell(rig.fanJ.c, fx + (k - 1) * 22, fy + 90 + k * 26, 9, 14, '#ff8a2a', { opacity: 0 }));
    // torso
    poly(B, [[-62, -392], [62, -392], [74, -300], [90, -168], [-90, -168], [-74, -300]], ROBE);
    poly(B, [[-62, -392], [-10, -392], [-22, -300], [-40, -168], [-90, -168], [-74, -300]], ROBED, { opacity: 0.55 });
    poly(B, [[40, -392], [62, -392], [-30, -230], [-50, -240]], rgb(60, 66, 110));
    poly(B, [[-82, -240], [82, -240], [86, -218], [-86, -218]], rgb(70, 52, 40)); poly(B, [[-30, -236], [-10, -236], [-8, -170], [-26, -170]], OBI);
    poly(B, [[-66, -392], [66, -392], [76, -310], [-74, -310]], rgb(98, 88, 84)); poly(B, [[-66, -392], [-20, -392], [-30, -310], [-74, -310]], rgb(72, 64, 66), { opacity: 0.7 });
    poly(B, [[-40, -396], [-14, -396], [46, -300], [18, -300]], rgb(200, 196, 186)); poly(B, [[40, -396], [14, -396], [-46, -300], [-18, -300]], rgb(150, 144, 140));
    for (const [x, y] of [[-26, -340], [-8, -318], [14, -336], [34, -312]]) { $('line', { x1: x, y1: y - 22, x2: x, y2: y - 8, stroke: rgb(30, 30, 40), 'stroke-width': 3 }, B); ell(B, x, y, 11, 12, rgb(214, 210, 198)); }
    // lacquer chest plate (do) with lacing, kusazuri skirt plates, shimenawa rope with shide, red sash
    poly(B, [[-70, -318], [70, -318], [84, -236], [-84, -236]], rgb(22, 24, 42)); poly(B, [[-70, -318], [-20, -318], [-34, -236], [-84, -236]], rgb(12, 14, 28), { opacity: 0.6 });
    for (let q = 0; q < 5; q++) { const y = -312 + q * 15; poly(B, [[-76 - q, y], [76 + q, y], [77 + q, y + 3], [-77 - q, y + 3]], LAC); for (let x = -56; x <= 56; x += 28) poly(B, [[x - 3, y], [x + 3, y], [x + 3, y + 14], [x - 3, y + 14]], q % 2 ? '#f0e6d0' : LACD); }
    poly(B, [[-70, -318], [70, -318], [70, -313], [-70, -313]], rgb(120, 140, 200), { opacity: 0.55 });
    for (let q = 0; q < 6; q++) { const x = -90 + q * 31; poly(B, [[x, -240], [x + 32, -240], [x + 30, -166], [x + 2, -166]], q % 2 ? rgb(24, 26, 46) : rgb(34, 38, 64)); poly(B, [[x + 2, -176], [x + 30, -176], [x + 30, -166], [x + 2, -166]], LAC); poly(B, [[x + 2, -240], [x + 4, -240], [x + 4, -170], [x + 2, -170]], rgb(120, 140, 200), { opacity: 0.4 }); }
    { let d = 'M-74 -388Q-20 -330 70 -236'; $('path', { d, stroke: rgb(214, 190, 140), 'stroke-width': 17, fill: 'none', 'stroke-linecap': 'round' }, B); $('path', { d, stroke: rgb(110, 84, 50), 'stroke-width': 17, fill: 'none', 'stroke-dasharray': '4 9', 'stroke-linecap': 'butt' }, B);
      for (const [x, y, r0] of [[-30, -350, 8], [8, -312, -6], [44, -270, 6]]) $('path', { d: `M${x} ${y}L${x - 10} ${y + 14}L${x + 4} ${y + 20}L${x - 8} ${y + 36}L${x + 6} ${y + 44}`, stroke: '#f6f2ea', 'stroke-width': 8, fill: 'none', 'stroke-linejoin': 'miter', transform: `rotate(${r0} ${x} ${y})` }, B);
      $('path', { d: 'M-72 -246Q0 -222 84 -246', stroke: rgb(214, 190, 140), 'stroke-width': 11, fill: 'none' }, B); ell(B, 0, -232, 16, 13, rgb(200, 170, 110)); }
    rig.sash = G.reg($('path', { fill: LAC }, B), LAC); rig.sash2 = G.reg($('path', { fill: LACD }, B), LACD);
    // sheathed sword at hip (scabbard + hilt)
    poly(B, [[34, -250], [28, -240], [-170, -118], [-160, -106]], rgb(14, 12, 20)); rig.hiltS = poly(B, [[26, -258], [52, -246], [46, -238], [22, -250]], WHITE); ell(B, 36, -246, 9, 5, GOLD);
    rig.aR = arm(62, -380, true);
    // sword (in near hand; blade along the forearm direction) + optional scabbard overlay
    const hx = rig.aR.sx, hy = rig.aR.sy + 204; rig.swJ = joint(rig.aR.fo.c, hx, hy); const S = rig.swJ.c; rig.hx = hx; rig.hy = hy;
    rig.swG = $('g', {}, S);
    poly(rig.swG, [[hx - 8, hy - 40], [hx + 8, hy - 40], [hx + 8, hy + 32], [hx - 8, hy + 32]], rgb(24, 22, 34)); for (let k = 0; k < 5; k++) poly(rig.swG, [[hx - 9, hy - 34 + k * 14], [hx + 9, hy - 22 + k * 14], [hx + 9, hy - 18 + k * 14], [hx - 9, hy - 30 + k * 14]], WHITE, { opacity: 0.8 });
    ell(rig.swG, hx, hy + 36, 26, 8, GOLD); ell(rig.swG, hx, hy - 42, 11, 8, GOLD);
    rig.blade = poly(rig.swG, [[0, 0], [1, 0], [1, 1]], STEEL); rig.bladeE = poly(rig.swG, [[0, 0], [1, 0], [1, 1]], '#ffffff', { opacity: 0.9 }); rig.bladeH = poly(rig.swG, [[0, 0], [1, 0], [1, 1]], STEELD, { opacity: 0.5 });
    rig.scab = poly(rig.swG, [[hx - 12, hy + 44], [hx + 12, hy + 44], [hx + 10, hy + 372], [hx - 10, hy + 372]], rgb(14, 12, 20), { opacity: 0 });
    rig.shard = poly(B, [[0, 0], [24, 0], [6, 60]], STEEL, { opacity: 0 });
    hand(rig.aR.fo.c, hx, hy, HAND); rig.swG.parentNode.appendChild(rig.swG);   // hand over hilt? keep hilt above hand
    // neck + head
    poly(B, [[-30, -396], [34, -400], [20, -430], [-18, -430]], INK);
    const hd = joint(B, 0, -394); rig.head = hd; const Hc = hd.c;
    for (const [a, b, c2] of [[[-30, -462], [-84, -490], [-34, -436]], [[-24, -440], [-90, -440], [-30, -420]], [[-14, -482], [-52, -520], [-4, -468]]]) poly(Hc, [a, b, c2], INK2);
    for (let q = 0; q < 9; q++) { const a = (150 + q * 24) * rad, bx = -4 + 46 * Math.cos(a), by = -410 + 30 * Math.sin(a); poly(Hc, [[bx - 12, by - 10], [bx + 12, by + 10], [bx + 54 * Math.cos(a) * 0.9 - 8, by + 40 * Math.sin(a) + 34]], q % 2 ? INK2 : INK); }
    ell(Hc, 6, -450, 42, 38, INK); ell(Hc, -6, -466, 22, 12, SHEEN, { opacity: 0.4 });
    poly(Hc, [[-4, -486], [30, -500], [38, -514], [10, -520], [-8, -506]], rgb(10, 10, 18)); $('path', { d: 'M-2 -490 Q-34 -430 -4 -398 M32 -496 Q54 -450 30 -412', stroke: rgb(200, 190, 170), 'stroke-width': 3, fill: 'none' }, Hc); $('path', { d: 'M-4 -398 Q14 -388 30 -412', stroke: rgb(200, 190, 170), 'stroke-width': 3, fill: 'none' }, Hc); ell(Hc, 12, -392, 5, 5, WHITE);
    rig.beak = joint(Hc, 30, -434); poly(rig.beak.c, [[28, -434], [124, -430], [162, -418], [112, -413], [28, -420]], BEAK);
    poly(Hc, [[28, -472], [100, -468], [148, -448], [176, -416], [120, -432], [28, -434]], BEAK); poly(Hc, [[40, -470], [100, -466], [146, -447], [100, -458]], BEAKL, { opacity: 0.8 }); ell(Hc, 86, -456, 5, 3, rgb(10, 10, 18));
    rig.glow = $('circle', { cx: 38, cy: -458, r: 52, fill: 'url(#gGold)', opacity: 0.7 }, Hc); $('circle', { cx: 38, cy: -458, r: 34, fill: '#ff3a2a', opacity: 0.22 }, Hc);
    ell(Hc, 38, -458, 17, 14, rgb(10, 10, 20)); rig.eye = joint(Hc, 38, -458); const ee = ell(rig.eye.c, 38, -458, 13, 10.5, '#ffbe46'); G.reg(ee, '#ffbe46'); ell(rig.eye.c, 41, -458, 6, 8, rgb(210, 36, 36)); ell(rig.eye.c, 42, -458, 2.4, 7, rgb(10, 4, 8)); ell(rig.eye.c, 35, -462, 2.5, 2.5, '#fff');
    rig.brow = joint(Hc, 38, -474); poly(rig.brow.c, [[8, -482], [62, -490], [62, -476], [10, -468]], INK2);
    rig.mk = {}; const mk = (n, p, x, y) => { rig.mk[n] = $('circle', { cx: x, cy: y, r: 1, fill: 'none' }, p); };
    mk('head', Hc, 20, -450); mk('eye', Hc, 40, -458); mk('mouth', Hc, 150, -428); mk('hand', rig.aR.fo.c, hx, hy); mk('handL', rig.aL.fo.c, fx, fy); mk('body', B, 0, -290); mk('blade', rig.swJ.c, hx, hy + 200); mk('wing', rig.wN.wr.c, -30, -558);
    rig.root = root;
    rig.N = { bodyY: 0, dx: 0, dy: 0, bodyRot: 0, shakeX: 0, shakeY: 0, sx: 1, sy: 1, head: 0, beak: 0, brow: 0, aL: [-10, -6], aR: [8, -34], lF: [4, 2], lB: [-4, -2], wA: -28, wB: 215, spread: 0.12, wLag: 0, numb: 0, fan: 1, fanOpen: 0.7, fanAng: 0, fanScorch: 0, fanDrop: 0, draw: 0, blade: 1, swAng: 0, sheathHand: 0, shard: 0, shardX: 0, shardY: 0, shardR: 0, eye: 1, eyeGlow: 1, robe: 0.4, lift: 0 };
    rig.apply = (P, t) => {
      body.set(P.bodyRot, P.sx, P.sy, P.shakeX + P.dx, P.bodyY + P.shakeY + P.dy);
      for (const [L, a] of [[rig.lF, P.lF], [rig.lB, P.lB]]) { L.th.set(-a[0]); L.sh.set(-(a[1] - a[0])); }
      for (const [A, a] of [[rig.aL, P.aL], [rig.aR, P.aR]]) { A.up.set(-a[0]); A.fo.set(-(a[1] - a[0])); }
      const nb = clamp(P.numb), flap = (W, lag, far) => { W.sh.set(P.wA + lag + (far ? -7 : 0) + nb * 8 * Math.sin(t * 2)); W.wr.set(P.wB - lag * 0.4 + (far ? 6 : 0)); const sp = P.spread * (1 - 0.55 * nb); W.fj.forEach((j, k) => j.set((k - 4) * sp * 12 + nb * (k - 4) * 3)); };
      flap(rig.wN, 0, false); flap(rig.wF, P.wLag, true);
      if (rig._numb !== nb) { rig._numb = nb; const dull = rgb(78, 84, 78); rig.wingEls.forEach(([e, c]) => e.setAttribute('fill', G.mixc(c, dull, nb * 0.7))); }
      // fan
      const fo = clamp(P.fan), fd = clamp(P.fanDrop); rig.fanJ.g.setAttribute('display', fo > 0.02 ? 'inline' : 'none'); rig.fanJ.set(P.fanAng + fd * 70, 1 - 0.15 * fd, 1 - 0.15 * fd, 80 * fd, 150 * fd * fd + 20 * fd); rig.fanJ.g.setAttribute('opacity', f2(1 - clamp((fd - 0.7) * 3)));
      rig.fanF.forEach((j, k) => j.set((k - 3) * clamp(P.fanOpen) * 16)); const sc = clamp(P.fanScorch); if (rig._sc !== sc) { rig._sc = sc; rig.fanEls.forEach(([e, c]) => e.setAttribute('fill', G.mixc(c, rgb(60, 40, 30), sc * 0.7))); } rig.fanEm.forEach((e, k) => e.setAttribute('opacity', f2(sc * (0.5 + 0.5 * Math.sin(t * 9 + k * 2)) * 0.9)));
      // sword
      const dr = clamp(P.draw), bl = clamp(P.blade, 0, 1.1) * clamp(dr * 2.2) ; rig.swG.setAttribute('display', dr > 0.04 ? 'inline' : 'none'); rig.swJ.set(P.swAng); rig.hiltS.setAttribute('display', dr > 0.2 ? 'none' : 'inline');
      const L = 340 * bl, y0 = rig.hy + 44, sx0 = rig.hx, broke = P.blade < 0.95;
      const tipj = broke ? [[sx0 - 6, y0 + L], [sx0 + 1, y0 + L - 10], [sx0 + 4, y0 + L + 6], [sx0 + 7, y0 + L - 8]] : [[sx0 + 1, y0 + L + 10]];
      setPts(rig.blade, [[sx0 - 8, y0], [sx0 + 8, y0], [sx0 + 7, y0 + L * 0.94]].concat(tipj.slice().reverse()).concat([[sx0 - 6, y0 + L * 0.94]]));
      setPts(rig.bladeE, [[sx0 + 6, y0], [sx0 + 9, y0], [sx0 + 8, y0 + L * 0.94], [sx0 + 3, y0 + L * 0.94]]); setPts(rig.bladeH, [[sx0 - 6, y0 + 6], [sx0 - 1, y0 + 6], [sx0 - 2, y0 + L * 0.9], [sx0 - 6, y0 + L * 0.9]]);
      rig.blade.setAttribute('display', L > 6 ? 'inline' : 'none'); rig.scab.setAttribute('opacity', P.sheathHand > 0.5 ? 1 : 0); rig.mk.blade.setAttribute('cy', f2(y0 + L));
      rig.shard.setAttribute('opacity', P.shard > 0 ? 1 : 0); rig.shard.setAttribute('transform', `translate(${f2(P.shardX)} ${f2(P.shardY)}) rotate(${f2(P.shardR)})`);
      // head / beak / eye
      hd.set(P.head + 1.2 * Math.sin(t * 1.3), 1, 1); rig.beak.set(clamp(P.beak, 0, 1.2) * 26); rig.brow.set(P.brow * 6, 1, 1, 0, P.brow * 4);
      rig.eye.set(0, 1, Math.max(0.08, P.eye * (1 - blink(t, 4.3)))); rig.glow.setAttribute('r', f2(52 * P.eyeGlow)); rig.glow.setAttribute('opacity', f2(clamp(0.25 + 0.4 * P.eyeGlow)));
      // aura: red-vermilion halo, wind swirls, drifting feathers; sash streamer
      rig.redAura.setAttribute('r', f2((280 + 30 * Math.sin(t * 1.6)) * (0.8 + 0.25 * P.eyeGlow)));
      rig.swirls.forEach((e, i) => { const ph = t * (1.1 + 0.2 * i) + i * 1.9, R = 190 + 36 * i, cx0 = -20, cy0 = -290 + 20 * Math.sin(ph); let d = ''; for (let k = 0; k <= 12; k++) { const a = ph + k * 0.2 + i * 1.1, rr = R * (0.8 + 0.2 * Math.sin(k * 0.5 + ph)); d += (k ? 'L' : 'M') + f2(cx0 + rr * Math.cos(a)) + ' ' + f2(cy0 + rr * 0.9 * Math.sin(a)); } e.setAttribute('d', d); e.setAttribute('opacity', f2(0.14 + 0.2 * Math.abs(Math.sin(ph * 0.7)))); });
      rig.drift.forEach((o) => { const u = (t * (0.12 + 0.07 * hash(o.i * 2.1)) + hash(o.i * 4.3)) % 1; o.e.setAttribute('transform', `translate(${f2(-300 + 600 * hash(o.i * 1.7) + 40 * Math.sin(t * 1.3 + o.i))} ${f2(-620 + 700 * u)}) rotate(${f2(40 * Math.sin(t * 1.7 + o.i * 2) + o.i * 36)}) scale(${f2(0.7 + 0.5 * hash(o.i))})`); o.e.setAttribute('opacity', f2(0.9 * Math.sin(u * Math.PI))); });
      { const pl = [], pr = []; for (let k = 0; k <= 10; k++) { const u = k / 10, x = -30 - 190 * u * (1 + 0.3 * P.robe) - P.lift * 20, y = -230 + 60 * u * u + 26 * Math.sin(t * 5 - u * 5) * u, w = 17 - 7 * u; pl.push([x, y - w]); pr.push([x, y + w]); } rig.sash.setAttribute('d', 'M' + pl.concat(pr.reverse()).map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L') + 'Z');
        const p2 = [], p3 = []; for (let k = 0; k <= 8; k++) { const u = k / 8, x = -10 - 130 * u, y = -226 + 100 * u + 18 * Math.sin(t * 4.2 - u * 4) * u, w = 12 - 5 * u; p2.push([x, y - w]); p3.push([x, y + w]); } rig.sash2.setAttribute('d', 'M' + p2.concat(p3.reverse()).map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L') + 'Z'); }
      // robe hem
      const fl = P.robe * 9, f = (i) => fl * Math.sin(t * 3 + i * 1.6) - P.lift * 20 * (1 + i * 0.4);
      const sp2 = [[-74, -300], [-90, -168], [-104 - P.lift * 14, -120 + f(0)], [-66, -92 + f(1)], [-20, -118 + f(2)], [30, -90 + f(3)], [76, -118 + f(4)], [92, -168], [74, -300]];
      rig.skirt.setAttribute('d', 'M' + sp2.map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L') + 'Z'); rig.skirt2.setAttribute('d', 'M' + [sp2[1], sp2[2], sp2[3], sp2[4], [sp2[4][0] + 28, sp2[4][1] - 24], [sp2[1][0] + 30, sp2[1][1]]].map((q) => f2(q[0]) + ' ' + f2(q[1])).join('L') + 'Z');
    };
    return rig;
  }
  function setPts(e, pts) { e.setAttribute('points', pts.map((q) => f2(q[0]) + ',' + f2(q[1])).join(' ')); }
  const TW = { fold: { wA: -28, wB: 215, spread: 0.12 }, open: { wA: -68, wB: -12, spread: 1 }, up: { wA: -8, wB: -30, spread: 1.05 }, down: { wA: -125, wB: -40, spread: 0.9 }, tuck: { wA: -22, wB: 205, spread: 0.0 } };
  const KNEEL = { bodyY: 112, bodyRot: 8, head: 22, aR: [30, 10], aL: [52, 22], lF: [90, 0], lB: [6, -88], numb: 0.6, fanDrop: 0 };
  const TENGU = {
    idle: (c) => Object.assign({ bodyY: 2 * Math.sin(c.t * 2.1), head: 2 * Math.sin(c.t * 1.2), aR: [8 + 2 * Math.sin(c.t * 1.4), -34], aL: [-10 + 3 * Math.sin(c.t * 1.5), -6], lF: [5, 2], lB: [-5, -2], robe: 0.5, eyeGlow: 1 }, TW.fold, { spread: 0.12 + 0.03 * Math.sin(c.t * 2.1) }),
    'perch-idle': (c) => Object.assign({ bodyY: 78 + 2 * Math.sin(c.t * 2), bodyRot: 10, head: 14 * Math.sin(c.t * 0.7) - 4, lF: [74, -18], lB: [-18, -78], aR: [20, -40], aL: [30, 20], beak: 0.05 + 0.04 * Math.max(0, Math.sin(c.t * 0.6)), eyeGlow: 1.15, brow: 0.5, robe: 0.7 }, TW.fold, { spread: 0.1 }),
    'land-hero': (c) => KO(c.u, [[0, Object.assign({ dx: -120, dy: -300, bodyRot: -8, aL: [150, 168], aR: [70, 70], lF: [-10, -34], lB: [-26, -60], fan: 1, fanOpen: 1, fanAng: 170, draw: 1, blade: 1, head: -6, eyeGlow: 1.8, robe: 2, lift: 1.4, beak: 0.6 }, TW.open)],
      [0.36, { dx: -30, dy: -70, bodyRot: 4, lift: 1.4, wA: -86, wB: -6 }], [0.5, { dx: 0, dy: 0, bodyY: 104, bodyRot: 12, head: 16, aL: [40, 70], aR: [50, 40], lF: [74, 6], lB: [-8, -88], wA: -10, wB: -30, spread: 1.15, lift: 0.1, shakeY: 8, beak: 0.3, fanAng: 20, fanOpen: 1 }],
      [0.72, { bodyY: 96, bodyRot: 8, shakeY: 0, wA: -30, wB: -20 }], [1, Object.assign({ dx: 0, dy: 0, bodyY: 2, bodyRot: 0, head: 0, aL: [-10, -6], aR: [8, -34], lF: [5, 2], lB: [-5, -2], lift: 0, robe: 0.5, draw: 0, beak: 0, eyeGlow: 1.1, fanAng: 0, fanOpen: 0.7 }, TW.fold)]], 'inOut'),
    'hover-brace': (c) => { const f = Math.sin(c.t * 12); return Object.assign({ dy: -90 + 8 * Math.sin(c.t * 3), dx: 0, bodyRot: -6, head: -4, aR: [20, -44], aL: [70, 100], lF: [12, 4], lB: [-14, -22], fanAng: 150, fanOpen: 1, wA: -62 + 22 * f, wB: -12 - 22 * f, spread: 1 - 0.1 * f, robe: 1.2, lift: 0.9, brow: 1, eyeGlow: 1.4, beak: 0.12 }); },
    'draw-sword': (c) => KO(c.u, [[0, Object.assign({ aR: [8, -40], aL: [-10, -6], bodyRot: 0, bodyY: 0, draw: 0, blade: 1, brow: 0.3, dx: 0 }, TW.fold)],
      [0.18, { bodyRot: -5, bodyY: 14, aR: [-6, -60], head: -4, brow: 1, eyeGlow: 1.5, draw: 0.5, wA: -50, wB: 60, spread: 0.5, dx: -14 }],
      [0.55, { aR: [-34, -96], bodyRot: -2, draw: 1, blade: 1, swAng: -8, wA: -60, wB: 0, spread: 0.9, dx: -8 }],
      [0.64, { aR: [86, 104], bodyRot: 9, bodyY: 6, swAng: 0, eyeGlow: 2, beak: 0.4, dx: 20, shakeX: 3, wA: -70, wB: -12, spread: 1 }],
      [0.82, { shakeX: 0, aR: [70, 90], bodyRot: 5, dx: 6, eyeGlow: 1.3, beak: 0.1 }], [1, { aR: [62, 84], bodyRot: 2, bodyY: 0, dx: 0, beak: 0, wA: -34, wB: 160, spread: 0.3 }]], 'inOut'),
    'melee-combo': (c) => KO(c.u, [[0, Object.assign({ draw: 1, aR: [62, 84], aL: [-14, -8], bodyRot: 2, lF: [14, 6], lB: [-14, -10], dx: -30 }, TW.open, { wA: -60 })],
      [0.1, { aR: [150, 172], bodyRot: -14, head: -6, dx: -50, dy: -10, brow: 1, eyeGlow: 1.8, wA: -40, wB: -30 }],
      [0.2, { aR: [78, 66], bodyRot: 15, head: 8, dx: 40, dy: 0, lF: [34, 20], lB: [-24, -34], beak: 0.6, shakeX: 4, swAng: 4 }],
      [0.3, { aR: [74, 62], dx: 46, shakeX: 0 }], [0.36, { aR: [-20, -10], bodyRot: -10, dx: 0, dy: -14, swAng: 0, wA: -80, wB: 0, spread: 1.1 }],
      [0.48, { aR: [96, 104], bodyRot: 14, dx: 70, dy: 0, lF: [40, 24], lB: [-30, -38], beak: 0.7, shakeX: -4 }],
      [0.58, { aR: [100, 108], dx: 74, shakeX: 0 }], [0.64, { aR: [-40, -20], bodyRot: -16, dx: 10, dy: -20, wA: -50, wB: -20 }],
      [0.76, { aR: [54, 66], bodyRot: 20, dx: 124, dy: -6, lF: [50, 30], lB: [-34, -44], beak: 0.9, shakeX: 5, wA: -86, wB: 0, spread: 1.2, eyeGlow: 2 }],
      [0.88, { aR: [58, 70], dx: 130, shakeX: 0, bodyRot: 16 }], [1, { aR: [62, 84], bodyRot: 2, dx: 0, dy: 0, lF: [14, 6], lB: [-14, -10], beak: 0, eyeGlow: 1.2, wA: -60, wB: -12, spread: 1 }]], 'inOut'),
    'fan-sweep': (c) => KO(c.u, [[0, Object.assign({ draw: 0, aL: [-10, -6], aR: [8, -34], fanOpen: 0.4, fanAng: 0, bodyRot: 0 }, TW.fold)],
      [0.28, { aL: [-70, -110], bodyRot: -12, head: -8, fanOpen: 1, fanAng: -60, eyeGlow: 1.6, brow: 1, wA: -40, wB: 20, spread: 0.7, dx: -16, robe: 1.5 }],
      [0.48, { aL: [112, 96], bodyRot: 12, head: 6, fanOpen: 1, fanAng: 90, eyeGlow: 2, beak: 0.7, wA: -88, wB: -6, spread: 1.2, dx: 14, shakeX: 3, lift: 1, robe: 2.2 }],
      [0.7, { aL: [96, 90], shakeX: 0, bodyRot: 8 }], [1, { aL: [-10, -6], bodyRot: 0, head: 0, fanOpen: 0.7, fanAng: 0, beak: 0, wA: -30, wB: 200, spread: 0.15, dx: 0, lift: 0, robe: 0.5, eyeGlow: 1.1 }]], 'inOut'),
    afterimage: (c) => KO(c.u, [[0, Object.assign({ aR: [8, -34], aL: [-10, -6], dx: 0 }, TW.fold)],
      [0.12, { bodyRot: -6, dx: 30, eyeGlow: 1.8, wA: -60, wB: 0, spread: 0.8 }], [0.3, { dx: -70, bodyRot: 12, head: 20, beak: 0.7, brow: 0, lF: [20, 8], lB: [-30, -20], robe: 2 }],
      [0.5, { dx: -96, bodyRot: 22, head: 26, beak: 0.2, aL: [30, 50], eyeGlow: 1.4 }], [0.64, { dx: -94, bodyRot: 22, beak: 0.8, shakeX: 2 }], [0.78, { dx: -90, bodyRot: 6, head: 0, beak: 0.3, shakeX: 0, brow: 1 }],
      [1, { dx: 0, bodyRot: 0, head: 0, beak: 0, aL: [-10, -6], lF: [5, 2], lB: [-5, -2], robe: 0.5, wA: -28, wB: 215, spread: 0.12, eyeGlow: 1.1 }]], 'inOut'),
    'dive-block': (c) => KO(c.u, [[0, Object.assign({ dx: -240, dy: -430, bodyRot: 84, aR: [150, 150], aL: [150, 150], lF: [-20, -40], lB: [-30, -60], draw: 1, blade: 1, sheathHand: c.p.sheathed ? 1 : 0, swAng: 0, eyeGlow: 1.8, brow: 1, robe: 2, lift: 1.6 }, TW.tuck)],
      [0.55, { dx: -60, dy: -120, bodyRot: 72 }], [0.74, { dx: 0, dy: -6, bodyRot: 24, wA: -90, wB: -4, spread: 1.2, aR: [100, 108], aL: [60, 80], lF: [30, 14], lB: [-16, -30], beak: 0.7 }],
      [0.82, { dy: 0, bodyY: 36, bodyRot: -6, aR: [100, 104], shakeX: -5, lF: [44, 18] }], [0.9, { shakeX: 0 }], [1, { dx: 0, dy: 0, bodyY: 16, bodyRot: -2, aR: [96, 100], wA: -50, wB: 0, spread: 0.9 }]], 'inOut'),
    'dive-low': (c) => { const D = c.p.dist || 330, e = EASE.outCubic(clamp(c.u / 0.9)), f = Math.sin(c.t * 10); return Object.assign({ dx: -D * (1 - e), dy: -50 + 6 * f, bodyRot: 82, aR: [150, 156], aL: [150, 156], lF: [-24, -50], lB: [-30, -66], draw: 1, blade: 1, brow: 1, eyeGlow: 1.6, robe: 2, lift: 1.5, beak: 0.15, wA: -112 + 22 * f, wB: -40 - 16 * f, spread: 0.95 }); },
    'dodge-air': (c) => { const f = Math.sin(c.t * 5); return Object.assign({ dy: -170 + 14 * Math.sin(c.t * 2.4), dx: 30 * Math.sin(c.t * 1.7), bodyRot: -22 + 26 * f, head: 8 * f, aR: [60, 70], aL: [110, 100], lF: [16, -10], lB: [-26, -50], draw: 1, fanOpen: 1, fanAng: 120, robe: 1.6, lift: 1.2, brow: 1, eyeGlow: 1.5, wA: -66 + 16 * Math.sin(c.t * 4), wB: -12 - 12 * Math.sin(c.t * 4), spread: 1.1 }); },
    block: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.12)), w = Math.sin(c.lt * 42) * (1 - 0.6 * clamp(c.lt / c.dur)); return Object.assign({ bodyRot: -9 * e, bodyY: 14 * e, dx: -16 * Math.sin(Math.PI * clamp(c.lt / 0.3)), head: 6 * e, aR: [96 * e + 8 * (1 - e), 100 * e - 34 * (1 - e)], aL: [60 * e - 10 * (1 - e), 96 * e - 6 * (1 - e)], draw: c.p.sheathed ? 1 : (c.p.draw === undefined ? 1 : c.p.draw), sheathHand: c.p.sheathed ? 1 : 0, swAng: 0, lF: [24 * e + 5, 12 * e + 2], lB: [-22 * e - 5, -18 * e - 2], brow: e, beak: 0.5 * e, eyeGlow: 1.7, shakeX: 3 * w * e, wA: -90 * e - 28 * (1 - e), wB: -4 * e + 215 * (1 - e), spread: 1.1 * e + 0.12 * (1 - e), robe: 1.5 }); },
    strike: (c) => KO(c.u, [[0, Object.assign({ draw: 1, aR: [62, 84], aL: [-14, -8], bodyRot: 2, dx: 0 }, TW.open, { wA: -60 })],
      [0.3, { aR: [150, 170], bodyRot: -14, head: -6, dx: -26, dy: -8, brow: 1, eyeGlow: 1.8, wA: -40, wB: -30 }], [0.5, { aR: [80, 70], bodyRot: 16, head: 8, dx: 50, dy: 0, lF: [32, 18], lB: [-22, -30], beak: 0.7, shakeX: 4, wA: -84, wB: 0, spread: 1.2 }],
      [0.62, { shakeX: 0, dx: 54 }], [1, { aR: [62, 84], bodyRot: 2, dx: 0, lF: [10, 4], lB: [-10, -6], beak: 0, eyeGlow: 1.2, wA: -60, wB: -12, spread: 1 }]], 'inOut'),
    'hurt-wing': (c) => { const f = Math.sin(c.lt * 28) * Math.exp(-c.lt * 3), e = EASE.outCubic(clamp(c.lt / 0.12)); return { dy: -120 * (1 - EASE.smooth(clamp(c.lt / 0.5))) * 0, bodyRot: -16 * e + 5 * f, bodyY: 18 * e, head: 18 * e, beak: 0.9 * e, brow: e, eye: 1 - 0.4 * e, aR: [30, 20], aL: [40, 30], draw: 1, wA: -150 * e - 28 * (1 - e), wB: 80 * e, spread: 0.3 + 0.7 * (1 - e), numb: 0.6 * e, shakeX: 6 * f, eyeGlow: 0.9, lF: [14, 8], lB: [-18, -16], robe: 1.8 }; },
    'wing-numb': (c) => { const u = c.u, e = EASE.smooth(clamp(u / 0.55)); return Object.assign({ draw: 1, dy: -30 * (1 - e), bodyRot: 70 * (1 - e) + 6 * e, aR: [150, 156], aL: [lerp(100, 20, e), lerp(110, 30, e)], wA: lerp(-110, -138, e) + 8 * Math.sin(c.lt * 25) * (1 - e), wB: lerp(-40, 70, e), spread: lerp(0.9, 0.25, e), numb: e, fanDrop: clamp((u - 0.45) / 0.5), fanOpen: 1, beak: 0.5 * Math.sin(Math.PI * clamp(u * 1.5)), eyeGlow: 1.2 - 0.5 * e, head: 14 * e, shakeX: 3 * Math.sin(c.lt * 31) * (1 - e), robe: 1.2, lift: 0.4, lF: [-10, -30], lB: [-20, -44] }); },
    kneel: (c) => { const e = EASE.outCubic(clamp(c.lt / 0.45)); const o = { draw: 1, fanDrop: 1, wA: lerp(-60, -128, e), wB: lerp(-12, 60, e), spread: lerp(1, 0.28, e), beak: 0.3 * e, eyeGlow: 1 - 0.4 * e, eye: 1 - 0.3 * e, shakeX: 1.4 * Math.sin(c.lt * 15) * e, robe: 0.8 }; for (const k of ['bodyY', 'bodyRot', 'head', 'numb']) o[k] = KNEEL[k] * e; for (const k of ['aR', 'aL', 'lF', 'lB']) o[k] = KNEEL[k].map((v, i) => lerp([[8, -34], [-10, -6], [5, 2], [-5, -2]][['aR', 'aL', 'lF', 'lB'].indexOf(k)][i], v, e)); return o; },
    'rise-from-kneel': (c) => { const u = c.u, tr = Math.sin(c.lt * 34) * (1 - EASE.smooth(clamp((u - 0.5) / 0.3))), up = EASE.outCubic(clamp((u - 0.4) / 0.5)); return { draw: 1, fanDrop: 1, bodyY: 112 * (1 - up), bodyRot: 8 * (1 - up), head: 22 * (1 - up) - 6 * up, aR: [lerp(30, 20, up) + 4 * tr, lerp(10, 4, up) + 4 * tr], aL: [lerp(52, -10, up), lerp(22, -6, up)], swAng: 0, lF: [lerp(90, 6, up), lerp(0, 3, up)], lB: [lerp(6, -6, up), lerp(-88, -3, up)], numb: 0.6 - 0.1 * up, wA: lerp(-128, -62, up), wB: lerp(60, -10, up), spread: lerp(0.28, 0.9, up), eyeGlow: 0.7 + 0.8 * up, eye: 0.7 + 0.3 * up, brow: up, beak: 0.2 * Math.sin(Math.PI * clamp(u * 1.2)), shakeX: 1.8 * tr, robe: 0.8 }; },
    'snap-sword': (c) => KO(c.u, [[0, Object.assign({ draw: 1, aR: [50, 40], aL: [50, 30], bodyY: 112, bodyRot: 8, head: 20, lF: [90, 0], lB: [6, -88], swAng: 70, numb: 0.6, blade: 1, fanDrop: 1, beak: 0.1, wA: -128, wB: 60, spread: 0.28 }, {})],
      [0.3, { aR: [70, 60], aL: [20, 20], head: 12, swAng: 78, eyeGlow: 1.6, brow: 1, bodyRot: 12 }], [0.5, { aR: [46, 50], aL: [58, 56], bodyRot: -2, swAng: 90, shakeX: 4, eyeGlow: 2, beak: 0.7, head: 18 }],
      [0.52, { blade: 0.34, shard: 1, shardX: 160, shardY: -90, shardR: 0, shakeX: -4 }], [0.74, { shardX: 190, shardY: 60, shardR: 140, shakeX: 0, aR: [40, 40], aL: [40, 40], swAng: 60 }], [0.94, { shardX: 210, shardY: 330, shardR: 260 }], [1, { shard: 0, shardX: 210, shardY: 360, aR: [38, 30], swAng: 40 }]], 'inOut'),
    'last-gust': (c) => KO(c.u, [[0, { draw: 1, blade: 0.34, fanDrop: 1, bodyY: 40, bodyRot: -2, head: 14, aR: [-10, -20], aL: [-10, -10], lF: [12, 4], lB: [-8, -20], numb: 0.7, wA: -140, wB: 80, spread: 0.3, eyeGlow: 0.9, beak: 0.2, lift: 0 }],
      [0.22, { bodyY: 60, bodyRot: -6, head: 20, wA: -150, wB: 130, spread: 0.2, eyeGlow: 1.6, brow: 1, robe: 1 }], [0.4, { bodyY: 20, bodyRot: -10, head: -14, wA: -12, wB: -26, spread: 1.35, eyeGlow: 2.4, beak: 1, shakeX: 5, lift: 2, robe: 3, aR: [30, 20], aL: [30, 20], dy: -40 }],
      [0.58, { shakeX: 0, wA: -40, wB: -10, spread: 1.15, bodyY: 36, dy: -10, bodyRot: -4 }], [1, { bodyY: 40, dy: 0, bodyRot: -2, head: 8, wA: -70, wB: 20, spread: 0.8, beak: 0.3, eyeGlow: 1.2, robe: 1.4, lift: 0.6 }]], 'inOut'),
    talk: (c) => { const a = c.amp || 0; return Object.assign({ bodyY: 2 * Math.sin(c.t * 2), head: 3 * Math.sin(c.t * 1.4) - 3 * a, beak: 0.06 + 0.8 * a, brow: 0.4 * a, aR: [8, -34], aL: [-10 + 3 * Math.sin(c.t * 1.5), -6], robe: 0.6, eyeGlow: 1.15, draw: c.p.draw || 0, numb: c.p.numb || 0 }, TW.fold, { spread: 0.12 + 0.04 * a }); },
    'talk-fw': (c) => { const a = c.amp || 0; return Object.assign({ bodyRot: 6, bodyY: 4, head: 10 - 3 * a, beak: 0.05 + 0.5 * a, brow: 0.6, eyeGlow: 1.45, eye: 1, aR: [8, -34], aL: [-10, -6], robe: 0.5, draw: c.p.draw || 0, numb: c.p.numb || 0, dx: 6 }, TW.fold, { spread: 0.1 }); },
    'idle-scared-held': (c) => { const tr = Math.sin(c.t * 38); return Object.assign({ bodyY: 6, bodyRot: -4, head: 6, shakeX: 1.6 * tr, beak: 0.1 + 0.1 * Math.max(0, tr), aL: [60, 100], aR: [40, 70], fanOpen: 0.9, fanAng: 150, fanScorch: c.p.scorch === undefined ? 0.7 : c.p.scorch, eye: 1, eyeGlow: 0.8, brow: 1, lF: [8, 4], lB: [-8, -6], draw: 1, numb: 0.5, robe: 0.3 }, TW.fold, { spread: 0.05 }); },
  };
  TENGU.recoil = (c) => TENGU['hurt-wing'](c); TENGU.hurt = TENGU['hurt-wing']; TENGU.fade = TENGU.idle;

  const ACTIONS = { grim: GRIM, vry: VRY, kid: KID, villager: VILL, fisherman: FISHERMAN, cerberus: CERB, bec: BEC, apep: APEP, thor: THOR, typhon: TYPHON, cthulhu: CTHULHU, scp682: SCP682, pegasus: PEGASUS, zeus: ZEUS, scp096: SCP096, medusa: MEDUSA, soldier: SOLDIER, koschei: KOSCHEI, valkyrie: VALKYRIE, krampus: KRAMPUS, tomte: TOMTE, dullahan: DULLAHAN, hydra: HYDRA, 'karasu-tengu': TENGU };
  const RIGS = { grim: buildGrim, vry: buildVry, kid: buildKid, villager: buildVillager, fisherman: buildFisherman, cerberus: buildCerberus, bec: buildBec, apep: APEP ? buildApep : buildApep, thor: buildThor, typhon: buildTyphon, cthulhu: buildCthulhu, scp682: buildScp682, pegasus: buildPegasus, zeus: buildZeus, scp096: buildScp096, medusa: buildMedusa, soldier: buildSoldier, koschei: buildKoschei, valkyrie: buildValkyrie, krampus: buildKrampus, tomte: buildTomte, dullahan: buildDullahan, hydra: buildHydra, 'karasu-tengu': buildTengu };
  Object.assign(G, { ACTIONS, RIGS });
})(window);
