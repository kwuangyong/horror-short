#!/usr/bin/env node
// make_timeline.js — Episode #009: Dullahan (Celtic) vs Church Grim (English/Nordic) — Christmas Midnight Mass
// Format: Sakuga v3 (>2m, ~136s, ~74 shots, 5+5 sourced powers, 4 Camera Angles, 4 Movements, Match Cut/Whip/Impact Frame/Speed Ramp, C3 extended cliffhanger)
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

const tStory = 23.0;
const tGrim = U[9].t0;             // Church Grim silver pillar arrival
const tFlee = U[10].t0;            // Kid bolts behind Christmas tree
const tFight0 = U[11].t0;          // 1v1 starts
const b6T0 = U[17].t0 + 0.8;       // Kid B6 gold coin toss insert
const tClimax = U[19].t0 - 1.2;    // Impact Frame + Bass drop
const tAfter = U[20].t0;           // Aftermath
const tCliff = U[24].t0;           // Extended C3 cliffhanger starts

const tl = {
  fps: 30,
  width: 1080,
  height: 1920,
  duration: +D.toFixed(3),
  sides: { left: M_ID, right: G_ID },
  domains: {
    otherworld: { bg: ['#14080e', '#2e0e18'], motif: 'spires', accent: '#ff2c3c' },
    churchyard: { bg: ['#0a1220', '#182840'], motif: 'columns', accent: '#b8dcff' },
    'christmas-church': { bg: ['#0c1524', '#1b2b42'], motif: 'monoliths', accent: '#ffd866' },
  },
  actors: {
    [M_ID]: {
      kind: 'dullahan', x: 300, y: 1240, scale: 1.30, flip: false,
      aura: { color: '#ff2c3c', intensity: 0.85 }, rim: '#ff6e7a',
      vis: [[0, tClimax + 3.2], [tCliff + 6.5, D]],
    },
    [G_ID]: {
      kind: 'grim', x: 770, y: 1310, scale: 1.08, flip: true,
      aura: { color: '#b8dcff', intensity: 0.9 }, rim: '#e8f4ff',
      vis: [[0, 3.0], [13.8, 23.0], [tGrim, tCliff]],
    },
    [K_ID]: {
      kind: 'kid', x: 640, y: 1360, scale: 0.82, flip: true,
      vis: [[tStory, tFlee + 2.2], [b6T0, b6T0 + 2.2], [tAfter, tCliff + 2.5]],
    },
  },
  cues: [
    { actor: M_ID, t0: 0, t1: 3.0, action: 'strike' },
    { actor: M_ID, t0: 5.0, t1: 11.8, action: 'talk' },
    { actor: M_ID, t0: tStory, t1: tFight0, action: 'special' },
    { actor: M_ID, t0: tFight0, t1: U[12].t0, action: 'strike' },
    { actor: M_ID, t0: U[12].t0, t1: U[13].t0, action: 'talk' },
    { actor: M_ID, t0: U[13].t0, t1: U[15].t0, action: 'special' },
    { actor: M_ID, t0: U[15].t0 + 2.0, t1: U[16].t0, action: 'hurt' },
    { actor: M_ID, t0: U[16].t0, t1: U[18].t0, action: 'hurt' },
    { actor: M_ID, t0: U[18].t0, t1: tClimax, action: 'roar' },
    { actor: M_ID, t0: tClimax, t1: tClimax + 3.2, action: 'defeat' },
    { actor: M_ID, t0: tCliff + 6.5, t1: D, action: 'talk' },
    { actor: G_ID, t0: 0, t1: 3.0, action: 'lunge' },
    { actor: G_ID, t0: 14.0, t1: 21.2, action: 'growl' },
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
    { actor: K_ID, t0: tFlee, t1: tFlee + 2.2, action: 'run' },
    { actor: K_ID, t0: b6T0, t1: b6T0 + 2.2, action: 'peek' },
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
};

// 1. Standard Battle Spin opening via episode_kit.opening()
const T = kit.opening(tl, {
  hookEnd: 3.0, hookText: 1.8,
  lockL: 4.3, monsterIntro: [5.0, 11.8],
  lockR: 13.3, guardianIntro: [14.0, 21.2],
  story: tStory,
  monster: {
    kind: 'dullahan', label: 'THE DULLAHAN', sub: 'IRISH HEADLESS RIDER', title: 'CELTIC HARBINGER OF DEATH',
    domain: 'otherworld', color: '#ff2c3c', glow: '#4d1018',
    card: { fy: 260, fscale: 0.48 }, pillar: { x: 860, y: 1120 },
  },
  guardian: {
    kind: 'grim', label: 'CHURCH GRIM', sub: 'SPECTRAL BLACK HOUND', title: 'GUARDIAN OF HALLOWED GROUND',
    domain: 'churchyard', color: '#b8dcff', glow: '#1a2e4a',
    card: { fy: 260, fscale: 0.48 }, pillar: { x: 220, y: 1120 },
  },
});

const addShot = (t, type, opts = {}) => {
  const pushVal = Array.isArray(opts.push) ? opts.push[1] : (opts.push || 1.08);
  const s = {
    t: +t.toFixed(3), type,
    ...opts,
    push: pushVal,
    pan: opts.pan || [0, -14],
  };
  if (type === 'versus') { s.a = s.a || M_ID; s.b = s.b || G_ID; }
  tl.shots.push(s);
};

function spanShots(t0, t1, defs) {
  const n = defs.length, step = (t1 - t0) / n;
  defs.forEach((d, i) => addShot(t0 + i * step, d.type, d));
}

// Hook shots (0..3.0s)
spanShots(0, 3.0, [
  { type: 'ecu', scene: 'domain-christmas-church', actor: M_ID, push: [1.0, 1.22], pan: [20, 0] },
  { type: 'wide', push: [1.04, 1.2], pan: [0, -16] },
  { type: 'cu', actor: G_ID, push: [1.14, 1.0], pan: [-12, 0] },
]);
tl.fx.push({ type: 'slash', t0: 0.35, dur: 0.55, x: 540, y: 920, ang: -28, color: '#ff2c3c' });
tl.fx.push({ type: 'slash', t0: 0.55, dur: 0.55, x: 540, y: 940, ang: 28, color: '#b8dcff' });
tl.fx.push({ type: 'impact', t0: 1.0, dur: 0.45, x: 540, y: 920, color: '#ffffff' });

// Intro Monster shots (5.0..11.8s: low -> cu -> ecu)
spanShots(5.0, 11.8, [
  { type: 'low', scene: 'domain-otherworld', actor: M_ID, push: [1.0, 1.12], pan: [0, -24] },
  { type: 'cu', actor: M_ID, push: [1.0, 1.1], pan: [12, -8] },
  { type: 'ecu', actor: M_ID, push: [1.02, 1.16], pan: [0, -10] },
]);

// Intro Guardian shots (14.0..21.2s: low -> cu -> ecu)
spanShots(14.0, 21.2, [
  { type: 'low', scene: 'domain-churchyard', actor: G_ID, push: [1.0, 1.12], pan: [0, -24] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.1], pan: [-12, -8] },
  { type: 'ecu', actor: G_ID, push: [1.02, 1.16], pan: [0, -10] },
]);

// Story Opening & Christmas Midnight Mass Context (8 shots)
spanShots(tStory, tGrim, [
  { type: 'wide', scene: 'domain-christmas-church', push: [1.0, 1.08], pan: [-30, 10] },
  { type: 'low', actor: M_ID, push: [1.02, 1.14], pan: [0, -24], dutch: -6 },
  { type: 'wide', push: [1.06, 1.0], pan: [26, -10] },
  { type: 'follow', actor: K_ID, push: [1.0, 1.1], pan: [40, 0] },
  { type: 'cu', actor: K_ID, push: [1.0, 1.12], pan: [0, -12] },
  { type: 'insert', actor: K_ID, push: [1.05, 1.18], pan: [12, 8] },
  { type: 'low', actor: M_ID, push: [1.0, 1.16], pan: [0, -32], tr: { type: 'whip', dir: 'L' } },
  { type: 'ecu', actor: M_ID, push: [1.04, 1.2], pan: [0, -10] },
]);

// Guardian Arrives + Kid Flees behind Christmas Tree (5 shots)
spanShots(tGrim, tFight0, [
  { type: 'wide', push: [1.08, 1.0], pan: [0, -24] },
  { type: 'low', actor: G_ID, push: [1.0, 1.14], pan: [0, -28] },
  { type: 'cu', actor: G_ID, push: [1.04, 1.12], pan: [-20, 0], tr: { type: 'whip', dir: 'R' } },
  { type: 'follow', actor: K_ID, push: [1.0, 1.1], pan: [50, 0] },
  { type: 'wide', push: [1.02, 1.08], pan: [0, -12] },
]);
tl.fx.push({ type: 'pillar', t0: tGrim, dur: 0.75, x: 770, color: '#b8dcff' });
tl.fx.push({ type: 'impact', t0: tGrim + 1.8, dur: 0.4, x: 640, y: 980, color: '#b8dcff' });
tl.shake.push({ t0: tGrim, dur: 0.5, amp: 18 });

// Beat 1: Unbroken Gate Passage + Spine Whip -> Sacrificial Soul Resilience (10 shots)
spanShots(tFight0, U[14].t0, [
  { type: 'ecu', actor: M_ID, push: [1.0, 1.18], pan: [0, -8] },
  { type: 'follow', actor: M_ID, push: [1.0, 1.14], pan: [60, 0] },
  { type: 'versus', push: [1.04, 1.12], pan: [30, 0], tr: { type: 'whip', dir: 'R' } },
  { type: 'cu', actor: G_ID, push: [1.14, 1.0], pan: [18, 8] },
  { type: 'wide', push: [1.0, 1.08], pan: [-16, -10] },
  { type: 'ecu', actor: M_ID, push: [1.0, 1.2], pan: [0, -10] },
  { type: 'low', actor: M_ID, push: [1.02, 1.14], pan: [0, -24] },
  { type: 'ecu', actor: G_ID, push: [1.0, 1.16], pan: [0, -8] },
  { type: 'versus', push: [1.0, 1.1], pan: [-24, 0], tr: { type: 'whip', dir: 'L' } },
  { type: 'cu', actor: G_ID, push: [1.1, 1.02], pan: [-20, 6] },
]);
tl.fx.push({ type: 'slash', t0: tFight0 + 1.8, dur: 0.45, x: 680, y: 940, ang: 20, color: '#ff2c3c' });
tl.fx.push({ type: 'impact', t0: tFight0 + 2.2, dur: 0.4, x: 740, y: 940, color: '#ff2c3c' });
tl.fx.push({ type: 'glint', t0: U[13].t0 + 0.5, dur: 0.5, actor: G_ID, marker: 'eye', color: '#b8dcff' });
tl.shake.push({ t0: tFight0 + 2.2, dur: 0.4, amp: 16 });

// Beat 2: Cóiste Bodhar Coffin Spires (rise) + All-Seeing Head Orbs -> Midnight Bell Toll (10 shots)
spanShots(U[14].t0, U[16].t0, [
  { type: 'low', actor: M_ID, push: [1.0, 1.15], pan: [0, -24], dutch: -8 },
  { type: 'wide', push: [1.0, 1.1], pan: [0, -18] },
  { type: 'cu', actor: M_ID, push: [1.04, 1.14], pan: [18, 10], tr: { type: 'whip', dir: 'R' } },
  { type: 'versus', push: [1.0, 1.08], pan: [18, -8] },
  { type: 'ecu', actor: G_ID, push: [1.0, 1.2], pan: [0, -14] },
  { type: 'wide', push: [1.12, 1.0], pan: [0, 26] },
  { type: 'versus', push: [1.0, 1.12], pan: [-32, 0], tr: { type: 'whip', dir: 'L' } },
  { type: 'cu', actor: M_ID, push: [1.1, 1.0], pan: [-16, 8] },
  { type: 'wide', push: [1.02, 1.1], pan: [12, -12] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.1], pan: [-10, -8] },
]);
tl.fx.push({ type: 'rise', t0: U[14].t0 + 0.6, dur: 5.5, kind: 'monolith', color: '#2b1218' });
tl.fx.push({ type: 'orbs', t0: U[15].t0 + 0.5, dur: 2.2, from: G_ID, to: M_ID, count: 9, color: '#ffd866' });
tl.fx.push({ type: 'impact', t0: U[15].t0 + 2.8, dur: 0.45, x: 420, y: 940, color: '#b8dcff' });
tl.shake.push({ t0: U[15].t0 + 2.8, dur: 0.5, amp: 20 });

// Beat 3: Spectral Hound Claws (A2) -> Kid Gold Coin Sacrifice (B6) (10 shots)
spanShots(U[16].t0, U[18].t0, [
  { type: 'low', actor: G_ID, push: [1.0, 1.18], pan: [0, -28] },
  { type: 'ecu', actor: G_ID, push: [1.04, 1.22], pan: [0, -8] },
  { type: 'versus', push: [1.0, 1.14], pan: [-36, 0], tr: { type: 'whip', dir: 'L' } },
  { type: 'cu', actor: M_ID, push: [1.0, 1.16], pan: [-16, 6] },
  { type: 'ecu', actor: M_ID, push: [1.06, 1.22], pan: [0, 8] },
  { type: 'wide', push: [1.14, 1.0], pan: [-24, -10] },
  { type: 'insert', actor: K_ID, push: [1.0, 1.18], pan: [0, 16] },
  { type: 'cu', actor: K_ID, push: [1.02, 1.14], pan: [12, 0] },
  { type: 'ecu', actor: G_ID, push: [1.02, 1.16], pan: [0, -8] },
  { type: 'wide', push: [1.0, 1.08], pan: [-14, -8] },
]);
tl.fx.push({ type: 'pillar', t0: U[16].t0 + 0.4, dur: 0.75, x: 770, color: '#b8dcff' });
tl.fx.push({ type: 'impact', t0: U[16].t0 + 3.2, dur: 0.5, x: 340, y: 960, color: '#ffd866' });
tl.shake.push({ t0: U[16].t0 + 3.2, dur: 0.6, amp: 22 });

// Beat 4: Climax — Fatal Name Call vs Moonlight Judgment Beam (Beam Clash + Speed Ramp + Impact Frame + Bass Drop) (10 shots)
spanShots(U[18].t0, tAfter, [
  { type: 'ecu', actor: M_ID, push: [1.0, 1.16], pan: [0, -10] },
  { type: 'low', actor: G_ID, push: [1.0, 1.18], pan: [0, -24] },
  { type: 'versus', push: [1.0, 1.12], pan: [0, -14] },
  { type: 'wide', push: [1.02, 1.1], pan: [0, -18], dutch: 5 },
  { type: 'follow', actor: G_ID, push: [1.0, 1.18], pan: [-56, 0], tr: { type: 'whip', dir: 'L' } },
  { type: 'ecu', actor: G_ID, push: [1.04, 1.24], pan: [-12, 0], slow: 0.3 },
  { type: 'wide', push: [1.0, 1.28], pan: [0, -16], crash: true },
  { type: 'cu', actor: M_ID, push: [1.14, 1.0], pan: [-18, 18] },
  { type: 'wide', push: [1.06, 1.0], pan: [0, -10] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.08], pan: [0, 10] },
]);
tl.fx.push({ type: 'beam-clash', t0: U[18].t0 + 1.8, dur: 3.4, left: M_ID, right: G_ID, colL: '#ff2c3c', colR: '#ffd866', win: 'R' });
tl.fx.push({ type: 'impact', t0: tClimax, dur: 0.7, x: 540, y: 920, color: '#ffffff' });
tl.flash.push({ t0: tClimax, dur: 0.16, amp: 1.0, color: '#ffffff' });
tl.shake.push({ t0: tClimax, dur: 0.9, amp: 28 });

// Aftermath + Final Dialogue (6 shots)
spanShots(tAfter, tCliff, [
  { type: 'wide', push: [1.0, 1.06], pan: [20, -12] },
  { type: 'cu', actor: K_ID, push: [1.0, 1.08], pan: [0, 10] },
  { type: 'cu', actor: G_ID, push: [1.02, 1.1], pan: [-8, 0] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.08], pan: [8, 0] },
  { type: 'cu', actor: K_ID, push: [1.0, 1.1], pan: [0, -6] },
  { type: 'wide', push: [1.04, 1.0], pan: [0, -10] },
]);

// Extended C3 Cliffhanger (~13s dread hold, 6 shots)
spanShots(tCliff, D, [
  { type: 'wide', scene: 'domain-christmas-church', push: [1.0, 1.06], pan: [22, -6] },
  { type: 'cu', actor: K_ID, push: [1.0, 1.08], pan: [12, 0] },
  { type: 'ecu', actor: M_ID, push: [1.0, 1.14], pan: [0, 14] },
  { type: 'wide', actor: M_ID, push: [1.0, 1.12], pan: [-10, 10] },
  { type: 'cu', actor: M_ID, push: [1.02, 1.18], pan: [0, -8] },
  { type: 'ecu', actor: M_ID, push: [1.04, 1.24], pan: [0, -6] },
]);
tl.fx.push({ type: 'glint', t0: U[25].t0 - 1.5, dur: 2.5, actor: M_ID, marker: 'eye', color: '#ff2c3c' });
tl.text.push({ text: 'CAN ONE GRIM STOP THE DEATH COACH?', t0: U[25].t1 + 0.3, t1: D - 0.1, x: 540, y: 1580, size: 48, color: '#ff2c3c', anim: 'pop' });

tl.cinema.push([tFight0, tAfter]);
tl.embers.push([tStory, tAfter, '#ffd866']);
tl.shots.sort((a, b) => a.t - b.t);

fs.writeFileSync(path.join(HERE, 'timeline.json'), JSON.stringify(tl, null, 2));
console.log(`Wrote timeline.json: ${tl.duration}s, ${tl.shots.length} shots, cuts=${JSON.stringify(T.cuts)}`);
