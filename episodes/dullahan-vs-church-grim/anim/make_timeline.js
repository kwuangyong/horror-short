#!/usr/bin/env node
// make_timeline.js — Episode #009: Dullahan (Celtic) vs Church Grim (English/Nordic) — Christmas Midnight Mass
// Format: Sakuga v3 (>2m, 134.695s, ~76 shots, 5+5 sourced powers, Hydrogen dynamic motion, C3 extended cliffhanger)
const fs = require('fs');
const path = require('path');
const kit = require('../../../tools/anim/episode_kit.js');

const HERE = __dirname;
const AUDIO = path.join(HERE, '..', 'audio-anim');
const secData = JSON.parse(fs.readFileSync(path.join(AUDIO, 'sections.json'), 'utf8'));
const D = secData.duration;
const allU = Object.values(secData.sections).flat();
const U = Object.fromEntries(allU.map((u) => [u.id, u]));

const M_ID = 'dullahan', G_ID = 'grim', K_ID = 'kid';

const tStory = 23.5;                 // After Grim's intro line U[5].t1 (23.127)
const tGrim = U[9].t0;               // Church Grim silver pillar arrival (44.626)
const tFlee = U[10].t0;              // Kid bolts behind Christmas tree (50.491)
const tFight0 = U[11].t0;            // 1v1 starts (56.543)
const b6T0 = U[17].t0 + 0.8;         // Kid B6 gold coin toss insert (88.066)
const tClimax = U[19].t0 - 0.6;      // Impact Frame + Bass drop (100.145)
const tAfter = U[20].t0;             // Aftermath (106.182)
const tCliff = U[24].t0;             // Extended C3 cliffhanger starts (118.564)

const tl = {
  fps: 30,
  width: 1080,
  height: 1920,
  duration: +D.toFixed(3),
  sides: { left: M_ID, right: G_ID },
  domains: {
    otherworld: { sky: ['#0c0306', '#280810'], glow: '#ff2c3c', floor: ['#1c090e', '#080305'], motif: 'spires', rock: '#18080c', motes: '#ff4a58', mist: '#8a1420', horizon: 1080 },
    churchyard: { sky: ['#060d18', '#15253d'], glow: '#b8dcff', floor: ['#122034', '#080e18'], motif: 'columns', rock: '#1e2c44', motes: '#d8ecff', mist: '#5a7ea8', horizon: 1080 },
    'christmas-church': { sky: ['#0c1524', '#1b2b42'], glow: '#ffd866', floor: ['#141f30', '#0a101a'], motif: 'monoliths', horizon: 1080 },
  },
  // buildDullahan() has origin at hooves (y=0); x: 270, y: 1410, scale: 0.92. flip is numeric (1 or -1).
  actors: {
    [M_ID]: {
      kind: 'dullahan', x: 270, y: 1410, scale: 0.92, flip: 1, z: 30,
      aura: { color: '#ff2c3c', intensity: 0.85 }, rim: '#ff6e7a',
      vis: [[0, tClimax + 3.2], [tCliff + 6.5, D]],
    },
    [G_ID]: {
      kind: 'grim', x: 800, y: 1350, scale: 1.02, flip: -1, z: 32,
      aura: { color: '#b8dcff', intensity: 0.9 }, rim: '#e8f4ff',
      vis: [[0, 3.0], [13.8, tStory], [tGrim, tCliff]],
    },
    [K_ID]: {
      kind: 'kid', x: 640, y: 1360, scale: 0.82, flip: -1, z: 28,
      vis: [[tStory, tFlee + 2.2], [b6T0, b6T0 + 2.2], [tAfter, tCliff + 2.5]],
    },
  },
  props: [
    { type: 'spire', x: 140, y: 1390, scale: 0.95, h: 520, w: 150, tilt: -10, color: '#ff2c3c', rock: '#241016', track: 'rise', scene: 'domain-christmas-church', z: 14, seed: 3 },
    { type: 'spire', x: 540, y: 1380, scale: 0.88, h: 460, w: 130, tilt: 12, color: '#ff2c3c', rock: '#241016', track: 'rise', scene: 'domain-christmas-church', z: 12, seed: 7 },
    { type: 'spire', x: 940, y: 1390, scale: 0.85, h: 410, w: 120, tilt: -6, color: '#ffd866', rock: '#1e1620', track: 'rise', scene: 'domain-christmas-church', z: 12, seed: 11 },
  ],
  tracks: {
    rise: [
      { t0: 0, t1: U[14].t0, v: 0 },
      { t0: U[14].t0, t1: U[14].t0 + 1.2, v: 1, ease: 'outCubic' },
      { t0: U[14].t0 + 1.2, t1: D, v: 1 },
    ],
  },
  cues: [
    // Hook (0..3.0s)
    { actor: M_ID, t0: 0, t1: 1.0, action: 'special', params: { x: [240, 270], y: [1410, 1410], scale: 0.92, flip: 1 } },
    { actor: M_ID, t0: 1.0, t1: 2.0, action: 'run', params: { x: [200, 320], y: [1410, 1410], scale: 0.92, flip: 1, speed: 2.8 } },
    { actor: M_ID, t0: 2.0, t1: 3.0, action: 'strike', params: { x: [320, 340], y: [1410, 1410], scale: 0.92, flip: 1 } },
    { actor: G_ID, t0: 0, t1: 2.0, action: 'crouch', params: { x: [800, 800], y: [1350, 1350], scale: 1.02, flip: -1 } },
    { actor: G_ID, t0: 2.0, t1: 3.0, action: 'lunge', params: { x: [820, 740], y: [1350, 1350], scale: 1.02, flip: -1 } },

    // Intros
    { actor: M_ID, t0: 5.0, t1: 11.8, action: 'talk', params: { x: [290, 310], y: [1410, 1410], scale: 0.96, flip: 1 } },
    { actor: G_ID, t0: 14.0, t1: 21.2, action: 'growl', params: { x: [780, 760], y: [1350, 1350], scale: 1.05, flip: -1 } },

    // Story + 1v1
    { actor: M_ID, t0: tStory, t1: tGrim, action: 'run', params: { x: [180, 290], y: [1410, 1410], scale: 0.92, flip: 1 } },
    { actor: M_ID, t0: tGrim, t1: tFight0, action: 'special' },
    { actor: M_ID, t0: tFight0, t1: U[12].t0, action: 'strike' },
    { actor: M_ID, t0: U[12].t0, t1: U[13].t0, action: 'talk' },
    { actor: M_ID, t0: U[13].t0, t1: U[15].t0, action: 'special' },
    { actor: M_ID, t0: U[15].t0 + 2.0, t1: U[16].t0, action: 'hurt' },
    { actor: M_ID, t0: U[16].t0, t1: U[18].t0, action: 'hurt' },
    { actor: M_ID, t0: U[18].t0, t1: tClimax, action: 'roar' },
    { actor: M_ID, t0: tClimax, t1: tClimax + 3.2, action: 'defeat' },
    { actor: M_ID, t0: tCliff + 6.5, t1: D, action: 'talk' },

    { actor: G_ID, t0: tGrim, t1: tGrim + 1.5, action: 'lunge' },
    { actor: G_ID, t0: tGrim + 1.5, t1: tFight0, action: 'crouch' },
    { actor: G_ID, t0: tFight0, t1: U[13].t0, action: 'crouch' },
    { actor: G_ID, t0: U[13].t0, t1: U[15].t0, action: 'growl' },
    { actor: G_ID, t0: U[15].t0, t1: U[16].t0, action: 'lunge' },
    { actor: G_ID, t0: U[16].t0, t1: U[18].t0, action: 'run' },
    { actor: G_ID, t0: U[18].t0, t1: tAfter, action: 'lunge' },
    { actor: G_ID, t0: tAfter, t1: U[21].t0, action: 'walk' },
    { actor: G_ID, t0: U[21].t0, t1: tCliff, action: 'growl' },

    { actor: K_ID, t0: tStory, t1: tStory + 5.5, action: 'walk' },
    { actor: K_ID, t0: tStory + 5.5, t1: tFlee, action: 'cower' },
    { actor: K_ID, t0: tFlee, t1: tFlee + 2.2, action: 'run', params: { x: [640, 1280], y: [1360, 1360], scale: 0.82, flip: 1, speed: 2.6 } },
    { actor: K_ID, t0: b6T0, t1: b6T0 + 2.2, action: 'peek', params: { x: [640, 640], y: [1360, 1360], scale: 0.82, flip: -1 } },
    { actor: K_ID, t0: tAfter, t1: U[23].t0, action: 'look-up' },
    { actor: K_ID, t0: U[23].t0, t1: tCliff + 2.5, action: 'talk' },
  ],
  shots: [],
  fx: [],
  text: [],
  glitch: [],
  flash: [],
  shake: [],
  cinema: [],
  embers: [],
  slow: [],
  freeze: [],
};

// 1. Standard Battle Spin opening via episode_kit.opening()
const T = kit.opening(tl, {
  hookEnd: 3.0, hookText: 2.25,
  lockL: 4.3, monsterIntro: [5.0, 11.8],
  lockR: 13.3, guardianIntro: [14.0, 21.2],
  story: tStory,
  monster: {
    kind: 'dullahan', label: 'THE DULLAHAN', sub: 'IRISH HEADLESS RIDER', title: 'CELTIC HARBINGER OF DEATH',
    domain: 'otherworld', color: '#ff2c3c', glow: '#4d1018',
    card: { fy: 280, fscale: 0.40 }, pillar: { x: 860, y: 1400 },
  },
  guardian: {
    kind: 'grim', label: 'CHURCH GRIM', sub: 'SPECTRAL BLACK HOUND', title: 'GUARDIAN OF HALLOWED GROUND',
    domain: 'churchyard', color: '#b8dcff', glow: '#1a2e4a',
    card: { fy: 260, fscale: 0.48 }, pillar: { x: 220, y: 1350 },
  },
});

const addShot = (t, type, opts = {}) => {
  const pushVal = Array.isArray(opts.push) ? opts.push[1] : (opts.push || 1.10);
  const tr = opts.tr ? { ...opts.tr } : undefined;
  if (tr && tr.dir === 'L') tr.dir = -1;
  if (tr && tr.dir === 'R') tr.dir = 1;
  const s = {
    t: +t.toFixed(3),
    type,
    ...opts,
    push: pushVal,
    pushEase: opts.pushEase || 'outCubic',
    pan: opts.pan || [0, -14],
  };
  if (tr) s.tr = tr;
  if (type === 'versus') { s.a = s.a || M_ID; s.b = s.b || G_ID; }
  tl.shots.push(s);
};

function spanShots(t0, t1, defs) {
  const n = defs.length, step = (t1 - t0) / n;
  defs.forEach((d, i) => addShot(t0 + i * step, d.type, d));
}

// ---- TRIPLE HOOK (0..3.0s) ----
// Beat 1 Context (0.0-1.0s): "CHRISTMAS MIDNIGHT MASS" at 0.2s
addShot(0.0, 'ecu', {
  scene: 'domain-christmas-church', actor: M_ID,
  anchor: { actor: M_ID, at: 'head', sx: 540, sy: 960 },
  push: 1.22, pushEase: 'inCubic', pan: [18, -8], hand: 4,
});
tl.text.push({ text: 'CHRISTMAS MIDNIGHT MASS', t0: 0.2, t1: 1.0, x: 540, y: 310, size: 52, color: '#ffd866', anim: 'slam', shadow: '#0a0614' });

// Beat 2 Lean (1.0-2.0s): Warhorse charge + crash zoom
addShot(1.0, 'low', {
  actor: M_ID,
  push: 1.20, pushEase: 'outQuart', pan: [40, -18], hand: 6,
  whip: 0.18, whipDir: 1,
  crash: { at: 1.45, dur: 0.08, k: 1.5 },
});

// Beat 3 Snapback (2.0-3.0s): Grim blocks at threshold + "WHO OWNS THE THRESHOLD?" at 2.0s + flash
addShot(2.0, 'cu', {
  actor: G_ID,
  anchor: { actor: G_ID, at: 'head', sx: 540, sy: 960 },
  push: 1.18, pushEase: 'outBack', pan: [-16, 0], hand: 5,
  tr: { type: 'whip', dir: 'L', dur: 0.16 }, whip: 0.18, whipDir: -1,
});
tl.text.push({ text: 'WHO OWNS THE THRESHOLD?', t0: 2.0, t1: 2.95, x: 540, y: 560, size: 54, color: '#b8dcff', anim: 'slam', shadow: '#0a0614' });
tl.flash.push({ t0: 2.0, dur: 0.12, amp: 0.9, color: '#ffffff' });
tl.fx.push({ type: 'slash', t0: 0.35, x: 260, y: 980, x2: 780, y2: 880, fly: 0.35, color: '#ff2c3c' });
tl.fx.push({ type: 'slash', t0: 2.0, x: 800, y: 900, x2: 340, y2: 960, fly: 0.32, color: '#b8dcff', flipV: true });
tl.fx.push({ type: 'impact', t0: 2.05, dur: 0.45, x: 540, y: 920, color: '#ffffff' });

// Split-roll placeholder 1 (3.0s)
addShot(3.0, 'wide', { scene: 'domain-otherworld', cx: 540, cy: 960, zoom: 0.85, push: 1.05, pan: [10, 0] });

// ---- INTRO MONSTER (5.0..11.8s: low -> cu -> ecu -> wide) ----
spanShots(5.0, 11.8, [
  { type: 'low', scene: 'domain-otherworld', actor: M_ID, push: 1.14, pushEase: 'outCubic', pan: [0, -24], hand: 4 },
  { type: 'cu', actor: M_ID, anchor: { actor: M_ID, at: 'head', sx: 540, sy: 960 }, push: 1.12, pushEase: 'inOut', pan: [12, -8] },
  { type: 'ecu', actor: M_ID, anchor: { actor: M_ID, at: 'eye', sx: 540, sy: 960 }, push: 1.18, pushEase: 'inCubic', pan: [0, -10] },
  { type: 'wide', cx: 540, cy: 960, zoom: 0.88, push: 1.08, pushEase: 'outQuart', pan: [-20, -10] },
]);
addShot(T.emerge.L[0], 'wide', { scene: 'domain-churchyard', cx: 540, cy: 960, zoom: 0.85, push: 1.05, pan: [-10, 0] });

// ---- INTRO GUARDIAN (14.0..21.2s: low -> cu -> ecu -> wide) ----
spanShots(14.0, 21.2, [
  { type: 'low', scene: 'domain-churchyard', actor: G_ID, push: 1.14, pushEase: 'outCubic', pan: [0, -24], hand: 4 },
  { type: 'cu', actor: G_ID, anchor: { actor: G_ID, at: 'head', sx: 540, sy: 960 }, push: 1.12, pushEase: 'inOut', pan: [-12, -8] },
  { type: 'ecu', actor: G_ID, anchor: { actor: G_ID, at: 'eye', sx: 540, sy: 960 }, push: 1.18, pushEase: 'inCubic', pan: [0, -10] },
  { type: 'wide', cx: 540, cy: 960, zoom: 0.88, push: 1.08, pushEase: 'outQuart', pan: [20, -10] },
]);
addShot(T.emerge.R[0], 'wide', { scene: 'domain-christmas-church', cx: 540, cy: 960, zoom: 0.85, push: 1.05, pan: [0, -10] });

// ---- STORY OPENING & CHRISTMAS MIDNIGHT MASS CONTEXT (23.5..tGrim) ----
spanShots(tStory, tGrim, [
  { type: 'wide', scene: 'domain-christmas-church', cx: 540, cy: 960, zoom: 0.82, push: 1.08, pushEase: 'inOut', pan: [-30, 10] },
  { type: 'low', actor: M_ID, push: 1.16, pushEase: 'outCubic', pan: [0, -24], dutch: -5, hand: 5 },
  { type: 'wide', cx: 540, cy: 960, zoom: 0.85, push: 1.06, pushEase: 'outQuart', pan: [26, -10] },
  { type: 'follow', actor: K_ID, push: 1.12, pushEase: 'lin', pan: [40, 0], hand: 4 },
  { type: 'cu', actor: K_ID, anchor: { actor: K_ID, at: 'head', sx: 540, sy: 960 }, push: 1.14, pushEase: 'inCubic', pan: [0, -12] },
  { type: 'ots', actor: K_ID, target: M_ID, cx: 460, cy: 960, zoom: 1.15, push: 1.16, pushEase: 'outCubic', pan: [12, -8] },
  { type: 'low', actor: M_ID, push: 1.18, pushEase: 'inCubic', pan: [0, -32], tr: { type: 'whip', dir: 'L', dur: 0.18 }, whip: 0.18, whipDir: -1 },
  { type: 'ecu', actor: M_ID, anchor: { actor: M_ID, at: 'eye', sx: 540, sy: 960 }, push: 1.22, pushEase: 'outBack', pan: [0, -10] },
]);

// ---- GUARDIAN ARRIVES + KID FLEES BEHIND CHRISTMAS TREE (tGrim..tFight0) ----
spanShots(tGrim, tFight0, [
  { type: 'wide', cx: 540, cy: 960, zoom: 0.84, push: 1.08, pushEase: 'outQuart', pan: [0, -24] },
  { type: 'low', actor: G_ID, push: 1.16, pushEase: 'outCubic', pan: [0, -28], hand: 5 },
  { type: 'cu', actor: G_ID, anchor: { actor: G_ID, at: 'head', sx: 540, sy: 960 }, push: 1.14, pushEase: 'outBack', pan: [-20, 0], tr: { type: 'whip', dir: 'R', dur: 0.16 }, whip: 0.18, whipDir: 1 },
  { type: 'follow', actor: K_ID, anchor: { actor: K_ID, at: 'body', sx: 540, sy: 960 }, push: 1.12, pushEase: 'lin', pan: [50, 0], hand: 6 },
  { type: 'wide', cx: 540, cy: 960, zoom: 0.84, push: 1.08, pushEase: 'inOut', pan: [0, -12] },
]);
tl.fx.push({ type: 'pillar', t0: tGrim, dur: 0.75, x: 800, y: 1350, color: '#b8dcff' });
tl.fx.push({ type: 'impact', t0: tGrim + 1.8, dur: 0.4, x: 540, y: 980, color: '#b8dcff' });
tl.shake.push({ t0: tGrim, dur: 0.5, amp: 18 });

// ---- BEAT 1: UNBROKEN GATE PASSAGE + SPINE WHIP -> SACRIFICIAL SOUL RESILIENCE ----
spanShots(tFight0, U[14].t0, [
  { type: 'ecu', actor: M_ID, anchor: { actor: M_ID, at: 'eye', sx: 540, sy: 960 }, push: 1.20, pushEase: 'inCubic', pan: [0, -8] },
  { type: 'follow', actor: M_ID, anchor: { actor: M_ID, at: 'body', sx: 540, sy: 960 }, push: 1.16, pushEase: 'outQuart', pan: [60, 0], whip: 0.20, whipDir: 1 },
  { type: 'versus', push: 1.14, pushEase: 'outBack', pan: [30, 0], tr: { type: 'whip', dir: 'R', dur: 0.16 }, crash: { at: tFight0 + 2.2, dur: 0.08, k: 1.5 } },
  { type: 'cu', actor: G_ID, anchor: { actor: G_ID, at: 'body', sx: 540, sy: 960 }, push: 1.14, pushEase: 'outQuart', pan: [18, 8], hand: 6 },
  { type: 'wide', cx: 540, cy: 960, zoom: 0.85, push: 1.08, pushEase: 'inOut', pan: [-16, -10] },
  { type: 'ecu', actor: M_ID, anchor: { actor: M_ID, at: 'head', sx: 540, sy: 960 }, push: 1.20, pushEase: 'inCubic', pan: [0, -10] },
  { type: 'low', actor: M_ID, push: 1.14, pushEase: 'outCubic', pan: [0, -24] },
  { type: 'ecu', actor: G_ID, anchor: { actor: G_ID, at: 'eye', sx: 540, sy: 960 }, push: 1.22, pushEase: 'outBack', pan: [0, -8] },
  { type: 'versus', push: 1.12, pushEase: 'outCubic', pan: [-24, 0], tr: { type: 'whip', dir: 'L', dur: 0.16 } },
  { type: 'low', actor: G_ID, push: 1.14, pushEase: 'outQuart', pan: [-20, -12] },
]);
tl.fx.push({ type: 'slash', t0: tFight0 + 1.8, x: 320, y: 980, x2: 780, y2: 900, fly: 0.35, color: '#ff2c3c' });
tl.fx.push({ type: 'impact', t0: tFight0 + 2.2, dur: 0.4, x: 760, y: 940, color: '#ff2c3c' });
tl.fx.push({ type: 'glint', t0: U[13].t0 + 0.5, dur: 0.5, actor: G_ID, at: 'eye', color: '#b8dcff' });
tl.freeze.push({ t0: tFight0 + 2.2, dur: 0.08 });
tl.shake.push({ t0: tFight0 + 2.2, dur: 0.4, amp: 16 });

// ---- BEAT 2: CÓISTE BODHAR COFFIN SPIRES + ALL-SEEING ORBS -> MIDNIGHT BELL TOLL ----
spanShots(U[14].t0, U[16].t0, [
  { type: 'low', actor: M_ID, push: 1.15, pushEase: 'inCubic', pan: [0, -24], dutch: -6, hand: 5 },
  { type: 'high', cx: 540, cy: 960, zoom: 1.0, push: 1.14, pushEase: 'outBack', pan: [0, 20] },
  { type: 'cu', actor: M_ID, anchor: { actor: M_ID, at: 'head', sx: 540, sy: 960 }, push: 1.16, pushEase: 'outCubic', pan: [18, 10], tr: { type: 'whip', dir: 'R', dur: 0.16 }, whip: 0.18, whipDir: 1 },
  { type: 'ots', actor: M_ID, target: G_ID, cx: 600, cy: 960, zoom: 1.15, push: 1.14, pushEase: 'outQuart', pan: [18, -8] },
  { type: 'wide', cx: 540, cy: 960, zoom: 0.85, push: 1.10, pushEase: 'inOut', pan: [0, -14] },
  { type: 'ecu', actor: G_ID, anchor: { actor: G_ID, at: 'head', sx: 540, sy: 960 }, push: 1.22, pushEase: 'outBack', pan: [0, -14] },
  { type: 'versus', push: 1.14, pushEase: 'outQuart', pan: [-32, 0], tr: { type: 'whip', dir: 'L', dur: 0.18 }, whip: 0.20, whipDir: -1 },
  { type: 'cu', actor: M_ID, anchor: { actor: M_ID, at: 'body', sx: 540, sy: 960 }, push: 1.12, pushEase: 'outCubic', pan: [-16, 8] },
  { type: 'wide', cx: 540, cy: 960, zoom: 0.86, push: 1.10, pushEase: 'inOut', pan: [12, -12] },
  { type: 'cu', actor: G_ID, push: 1.10, pushEase: 'outCubic', pan: [-10, -8] },
]);
tl.fx.push({ type: 'orbs', t0: U[14].t0 + 1.4, x: 320, y: 920, x2: 780, y2: 960, n: 6, color: '#ff4a58' });
tl.fx.push({ type: 'glint', t0: U[15].t0 + 0.4, dur: 0.5, actor: G_ID, at: 'eye', color: '#ffd866' });
tl.fx.push({ type: 'orbs', t0: U[15].t0 + 0.6, x: 780, y: 940, x2: 300, y2: 960, n: 8, color: '#ffd866' });
tl.fx.push({ type: 'impact', t0: U[15].t0 + 2.8, dur: 0.45, x: 380, y: 940, color: '#b8dcff' });
tl.shake.push({ t0: U[15].t0 + 2.8, dur: 0.5, amp: 20 });

// ---- BEAT 3: SPECTRAL HOUND CLAWS (A2) -> KID GOLD COIN SACRIFICE (B6) ----
spanShots(U[16].t0, U[18].t0, [
  { type: 'low', actor: G_ID, push: 1.18, pushEase: 'inCubic', pan: [0, -28], hand: 5 },
  { type: 'follow', actor: G_ID, anchor: { actor: G_ID, at: 'body', sx: 540, sy: 960 }, push: 1.20, pushEase: 'outQuart', pan: [-48, 0], whip: 0.22, whipDir: -1 },
  { type: 'versus', push: 1.16, pushEase: 'outBack', pan: [-36, 0], tr: { type: 'whip', dir: 'L', dur: 0.16 }, crash: { at: U[16].t0 + 2.2, dur: 0.08, k: 1.5 } },
  { type: 'cu', actor: M_ID, anchor: { actor: M_ID, at: 'body', sx: 540, sy: 960 }, push: 1.16, pushEase: 'outCubic', pan: [-16, 6] },
  { type: 'ecu', actor: M_ID, anchor: { actor: M_ID, at: 'head', sx: 540, sy: 960 }, push: 1.22, pushEase: 'inCubic', pan: [0, 8] },
  { type: 'wide', cx: 540, cy: 960, zoom: 0.85, push: 1.12, pushEase: 'outQuart', pan: [-24, -10] },
  { type: 'insert', actor: K_ID, anchor: { actor: K_ID, at: 'head', sx: 540, sy: 960 }, zoom: 1.8, push: 1.18, pushEase: 'inCubic', pan: [0, 16] },
  { type: 'cu', actor: K_ID, push: 1.14, pushEase: 'outBack', pan: [12, 0] },
  { type: 'ecu', actor: G_ID, anchor: { actor: G_ID, at: 'eye', sx: 540, sy: 960 }, push: 1.18, pushEase: 'outBack', pan: [0, -8], whip: 0.18, whipDir: -1 },
  { type: 'wide', cx: 540, cy: 960, zoom: 0.86, push: 1.08, pushEase: 'inOut', pan: [-14, -8] },
]);
tl.fx.push({ type: 'pillar', t0: U[16].t0 + 0.4, dur: 0.75, x: 800, y: 1350, color: '#b8dcff' });
tl.fx.push({ type: 'slash', t0: U[16].t0 + 1.8, x: 780, y: 920, x2: 280, y2: 980, fly: 0.32, color: '#b8dcff', flipV: true });
tl.fx.push({ type: 'impact', t0: U[16].t0 + 2.2, dur: 0.5, x: 320, y: 960, color: '#ffd866' });
tl.shake.push({ t0: U[16].t0 + 2.2, dur: 0.6, amp: 22 });

// ---- BEAT 4: CLIMAX — FATAL NAME CALL BEAM VS MOONLIGHT JUDGMENT BEAM ----
spanShots(U[18].t0, tAfter, [
  { type: 'ecu', actor: M_ID, anchor: { actor: M_ID, at: 'head', sx: 540, sy: 960 }, push: 1.22, pushEase: 'inCubic', pan: [0, -10] },
  { type: 'low', actor: G_ID, push: 1.18, pushEase: 'outCubic', pan: [0, -24] },
  { type: 'versus', push: 1.14, pushEase: 'inOut', pan: [0, -14] },
  { type: 'wide', cx: 540, cy: 960, zoom: 0.86, push: 1.10, pushEase: 'outQuart', pan: [0, -18], dutch: 5 },
  { type: 'follow', actor: G_ID, anchor: { actor: G_ID, at: 'body', sx: 540, sy: 960 }, push: 1.18, pushEase: 'inCubic', pan: [-56, 0], tr: { type: 'whip', dir: 'L', dur: 0.16 }, whip: 0.20, whipDir: -1 },
  { type: 'ecu', actor: G_ID, anchor: { actor: G_ID, at: 'eye', sx: 540, sy: 960 }, push: 1.24, pushEase: 'inCubic', pan: [-12, 0], slow: 0.32 },
  { type: 'versus', push: 1.26, pushEase: 'outBack', pan: [0, -16], crash: { at: tClimax, dur: 0.08, k: 1.5 } },
  { type: 'cu', actor: M_ID, push: 1.14, pushEase: 'outQuart', pan: [-18, 18] },
  { type: 'wide', cx: 540, cy: 960, zoom: 0.84, push: 1.06, pushEase: 'outCubic', pan: [0, -10] },
  { type: 'cu', actor: G_ID, push: 1.08, pushEase: 'inOut', pan: [0, 10] },
]);
// D5 Fatal Name Call beam fires first, then explodes into full beam-clash
tl.fx.push({ type: 'beam', t0: U[18].t0 + 0.4, dur: 1.4, x: 310, y: 940, x2: 780, y2: 960, w: 68, color: '#ff2c3c' });
tl.fx.push({ type: 'beam-clash', t0: U[18].t0 + 1.8, dur: 3.8, x: 310, y: 940, x2: 780, y2: 960, colorL: '#ff2c3c', colorR: '#ffd866', w: 74, win: 'R', winAt: 3.1 });
tl.slow.push({ t0: tClimax - 1.2, t1: tClimax, rate: 0.35 });
tl.freeze.push({ t0: tClimax, dur: 0.12 });
tl.fx.push({ type: 'impact', t0: tClimax, dur: 0.7, x: 540, y: 920, color: '#ffffff' });
tl.flash.push({ t0: tClimax, dur: 0.16, amp: 1.0, color: '#ffffff' });
tl.shake.push({ t0: tClimax, dur: 0.9, amp: 28 });

// ---- AFTERMATH + FINAL DIALOGUE (6 shots) ----
spanShots(tAfter, tCliff, [
  { type: 'wide', cx: 540, cy: 960, zoom: 0.84, push: 1.06, pushEase: 'outCubic', pan: [20, -12] },
  { type: 'cu', actor: K_ID, anchor: { actor: K_ID, at: 'head', sx: 540, sy: 960 }, push: 1.08, pushEase: 'inOut', pan: [0, 10] },
  { type: 'cu', actor: G_ID, anchor: { actor: G_ID, at: 'head', sx: 540, sy: 960 }, push: 1.10, pushEase: 'outCubic', pan: [-8, 0] },
  { type: 'cu', actor: G_ID, push: 1.08, pushEase: 'inOut', pan: [8, 0] },
  { type: 'cu', actor: K_ID, push: 1.10, pushEase: 'outCubic', pan: [0, -6] },
  { type: 'wide', cx: 540, cy: 960, zoom: 0.86, push: 1.05, pushEase: 'inOut', pan: [0, -10] },
]);

// ---- EXTENDED C3 CLIFFHANGER (~16s dread hold, 6 shots) ----
spanShots(tCliff, D, [
  { type: 'wide', scene: 'domain-christmas-church', cx: 540, cy: 960, zoom: 0.86, push: 1.06, pushEase: 'lin', pan: [22, -6] },
  { type: 'cu', actor: K_ID, push: 1.08, pushEase: 'inOut', pan: [12, 0] },
  { type: 'ecu', actor: M_ID, anchor: { actor: M_ID, at: 'eye', sx: 540, sy: 960 }, push: 1.14, pushEase: 'inCubic', pan: [0, 14] },
  { type: 'wide', cx: 540, cy: 960, zoom: 0.88, push: 1.12, pushEase: 'lin', pan: [-10, 10] },
  { type: 'cu', actor: M_ID, push: 1.18, pushEase: 'inCubic', pan: [0, -8] },
  { type: 'ecu', actor: M_ID, anchor: { actor: M_ID, at: 'eye', sx: 540, sy: 960 }, push: 1.24, pushEase: 'inCubic', pan: [0, -6] },
]);
tl.fx.push({ type: 'glint', t0: U[25].t0 - 1.5, dur: 2.5, actor: M_ID, at: 'eye', color: '#ff2c3c' });
// CTA text size 48 so it fits inside 1080px without clipping
tl.text.push({ text: 'CAN ONE GRIM STOP THE DEATH COACH?', t0: U[25].t1 + 0.3, t1: D - 0.1, x: 540, y: 1580, size: 48, color: '#ff2c3c', anim: 'pop', shadow: '#000000' });

tl.cinema.push([tFight0, tAfter]);
tl.embers.push([tStory, tAfter, '#ffd866']);
tl.shots.sort((a, b) => a.t - b.t);

fs.writeFileSync(path.join(HERE, 'timeline.json'), JSON.stringify(tl, null, 2));
console.log(`Wrote timeline.json: ${tl.duration}s, ${tl.shots.length} shots, cuts=${JSON.stringify(T.cuts)}`);
