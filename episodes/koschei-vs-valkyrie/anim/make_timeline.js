#!/usr/bin/env node
// make_timeline.js — Episode #008: Koschei the Deathless (Slav) vs Valkyrie (Norse)
// Format: Sakuga v3 (>2m, ~137s, ~74 shots, 5+5 sourced powers, 4 Camera Angles, 4 Movements, Match Cut/Whip/Impact Frame/Speed Ramp, extended cliffhanger)
const fs = require('fs');
const path = require('path');
const kit = require('../../../tools/anim/episode_kit.js');

const HERE = __dirname;
const AUDIO = path.join(HERE, '..', 'audio-anim');
const secData = JSON.parse(fs.readFileSync(path.join(AUDIO, 'sections.json'), 'utf8'));
const D = secData.duration;
const allU = Object.values(secData.sections).flat();
const U = Object.fromEntries(allU.map((u) => [u.id, u]));

const M_ID = 'koschei', G_ID = 'valkyrie', K_ID = 'kid';

const tStory = 23.0;
const tVal = U[9].t0;            // Valkyrie Aurora arrival
const tFlee = U[10].t0;          // Kid bolts into shadows
const tFight0 = U[11].t0;        // 1v1 starts
const tClimax = U[21].t0 - 1.2;  // Impact Frame + Bass drop
const tAfter = U[22].t0;         // Aftermath
const tCliff = U[26].t0;         // Extended cliffhanger starts
const b5T0 = U[17].t0 + (U[19].t0 - U[17].t0) * 0.7;

const tl = {
  fps: 30,
  width: 1080,
  height: 1920,
  duration: +D.toFixed(3),
  sides: { left: M_ID, right: G_ID },
  domains: {
    buyan: { bg: ['#07120e', '#10281e'], motif: 'spires', accent: '#38ff88' },
    valhalla: { bg: ['#071422', '#12304a'], motif: 'columns', accent: '#7cf4ff' },
    castle: { bg: ['#0a101a', '#162438'], motif: 'monoliths', accent: '#7cf4ff' },
  },
  actors: {
    [M_ID]: {
      kind: 'koschei', x: 310, y: 1240, scale: 1.32, flip: false,
      aura: { color: '#38ff88', intensity: 0.85 }, rim: '#6bffa8',
      vis: [[0, tClimax + 3.2]],
    },
    [G_ID]: {
      kind: 'valkyrie', x: 770, y: 1240, scale: 1.24, flip: true,
      aura: { color: '#7cf4ff', intensity: 0.9 }, rim: '#c4f8ff',
      vis: [[0, 3.0], [13.8, 23.0], [tVal, tCliff]],
    },
    [K_ID]: {
      kind: 'kid', x: 640, y: 1360, scale: 0.82, flip: true,
      vis: [[tStory, tFlee + 2.2], [b5T0, b5T0 + 2.2], [tAfter, D]],
    },
  },
  cues: [
    { actor: M_ID, t0: 0, t1: 3.0, action: 'strike' },
    { actor: M_ID, t0: 5.0, t1: 11.8, action: 'talk' },
    { actor: M_ID, t0: tStory, t1: tFight0, action: 'special' },
    { actor: M_ID, t0: tFight0, t1: tFight0 + 2.5, action: 'idle' },
    { actor: M_ID, t0: tFight0 + 2.5, t1: U[12].t0, action: 'hurt' },
    { actor: M_ID, t0: U[12].t0, t1: U[15].t0, action: 'talk' },
    { actor: M_ID, t0: U[15].t0, t1: U[17].t0, action: 'special' },
    { actor: M_ID, t0: U[17].t0, t1: U[20].t0, action: 'strike' },
    { actor: M_ID, t0: U[20].t0, t1: tClimax, action: 'roar' },
    { actor: M_ID, t0: tClimax, t1: tClimax + 3.2, action: 'defeat' },
    { actor: G_ID, t0: 0, t1: 3.0, action: 'attack' },
    { actor: G_ID, t0: 14.0, t1: 21.2, action: 'talk' },
    { actor: G_ID, t0: tVal, t1: tVal + 1.5, action: 'land-hero' },
    { actor: G_ID, t0: tVal + 1.5, t1: tFight0, action: 'block' },
    { actor: G_ID, t0: tFight0, t1: U[15].t0 + 1.5, action: 'attack' },
    { actor: G_ID, t0: U[15].t0 + 1.5, t1: U[16].t0, action: 'hurt' },
    { actor: G_ID, t0: U[16].t0, t1: U[17].t0 + 2.0, action: 'power-up' },
    { actor: G_ID, t0: U[17].t0 + 2.0, t1: U[17].t0 + 3.5, action: 'block' },
    { actor: G_ID, t0: U[17].t0 + 3.5, t1: U[19].t0, action: 'kneel' },
    { actor: G_ID, t0: U[19].t0, t1: U[20].t0 + 3.0, action: 'power-up' },
    { actor: G_ID, t0: U[20].t0 + 3.0, t1: tAfter, action: 'attack' },
    { actor: G_ID, t0: tAfter, t1: U[23].t0, action: 'kneel' },
    { actor: G_ID, t0: U[23].t0, t1: tCliff, action: 'talk' },
    { actor: K_ID, t0: tStory, t1: tStory + 6.0, action: 'run' },
    { actor: K_ID, t0: tStory + 6.0, t1: tFlee, action: 'cower' },
    { actor: K_ID, t0: tFlee, t1: tFlee + 2.2, action: 'run' },
    { actor: K_ID, t0: b5T0, t1: b5T0 + 2.2, action: 'peek' },
    { actor: K_ID, t0: tAfter, t1: U[25].t0, action: 'look-up' },
    { actor: K_ID, t0: U[25].t0, t1: tCliff, action: 'talk' },
    { actor: K_ID, t0: tCliff, t1: D, action: 'walk' },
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
    kind: 'koschei', label: 'KOSCHEI', sub: 'THE DEATHLESS', title: 'SLAVIC DEATHLESS SORCERER',
    domain: 'buyan', color: '#38ff88', glow: '#144d2a',
    card: { fy: 260, fscale: 0.48 }, pillar: { x: 860, y: 1120 },
  },
  guardian: {
    kind: 'valkyrie', label: 'VALKYRIE', sub: 'CHOOSER OF THE SLAIN', title: 'NORSE WARRIOR OF VALHALLA',
    domain: 'valhalla', color: '#7cf4ff', glow: '#1b4f72',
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
  { type: 'ecu', scene: 'domain-castle', actor: G_ID, push: [1.0, 1.18], pan: [-20, 0] },
  { type: 'wide', push: [1.04, 1.2], pan: [0, -16] },
  { type: 'cu', actor: M_ID, push: [1.14, 1.0], pan: [12, 0] },
]);
tl.fx.push({ type: 'slash', t0: 0.35, dur: 0.55, x: 540, y: 920, ang: -28, color: '#e8fbff' });
tl.fx.push({ type: 'slash', t0: 0.55, dur: 0.55, x: 540, y: 940, ang: 28, color: '#38ff88' });
tl.fx.push({ type: 'impact', t0: 1.0, dur: 0.45, x: 540, y: 920, color: '#ffffff' });

// Intro Monster shots (5.0..11.8s: low -> cu -> ecu)
spanShots(5.0, 11.8, [
  { type: 'low', scene: 'domain-buyan', actor: M_ID, push: [1.0, 1.12], pan: [0, -24] },
  { type: 'cu', actor: M_ID, push: [1.0, 1.1], pan: [12, -8] },
  { type: 'ecu', actor: M_ID, push: [1.02, 1.16], pan: [0, -10] },
]);

// Intro Guardian shots (14.0..21.2s: low -> cu -> ecu)
spanShots(14.0, 21.2, [
  { type: 'low', scene: 'domain-valhalla', actor: G_ID, push: [1.0, 1.12], pan: [0, -24] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.1], pan: [-12, -8] },
  { type: 'ecu', actor: G_ID, push: [1.02, 1.16], pan: [0, -10] },
]);

// Story Opening & Context (8 shots)
spanShots(tStory, tVal, [
  { type: 'wide', scene: 'domain-castle', push: [1.0, 1.08], pan: [-30, 10] },
  { type: 'low', actor: M_ID, push: [1.02, 1.14], pan: [0, -24], dutch: -6 },
  { type: 'wide', push: [1.06, 1.0], pan: [26, -10] },
  { type: 'follow', actor: K_ID, push: [1.0, 1.1], pan: [40, 0] },
  { type: 'cu', actor: K_ID, push: [1.0, 1.12], pan: [0, -12] },
  { type: 'insert', actor: K_ID, push: [1.05, 1.18], pan: [12, 8] },
  { type: 'low', actor: M_ID, push: [1.0, 1.16], pan: [0, -32], tr: { type: 'whip', dir: 'L' } },
  { type: 'ecu', actor: M_ID, push: [1.04, 1.2], pan: [0, -10] },
]);
tl.fx.push({ type: 'rise', t0: tStory + 1.2, dur: 4.0, kind: 'spire', color: '#1b3828' });

// Guardian Arrives + Kid Flees (5 shots)
spanShots(tVal, tFight0, [
  { type: 'wide', push: [1.08, 1.0], pan: [0, -24] },
  { type: 'low', actor: G_ID, push: [1.0, 1.14], pan: [0, -28] },
  { type: 'cu', actor: G_ID, push: [1.04, 1.12], pan: [-20, 0], tr: { type: 'whip', dir: 'R' } },
  { type: 'follow', actor: K_ID, push: [1.0, 1.1], pan: [50, 0] },
  { type: 'wide', push: [1.02, 1.08], pan: [0, -12] },
]);
tl.fx.push({ type: 'pillar', t0: tVal, dur: 0.75, x: 760, color: '#7cf4ff' });
tl.fx.push({ type: 'impact', t0: tVal + 1.8, dur: 0.4, x: 660, y: 980, color: '#7cf4ff' });
tl.shake.push({ t0: tVal, dur: 0.5, amp: 18 });

// Beat 1: Spear of the Slain -> External Soul Immortality (10 shots)
spanShots(tFight0, U[15].t0, [
  { type: 'ecu', actor: G_ID, push: [1.0, 1.18], pan: [0, -8] },
  { type: 'follow', actor: G_ID, push: [1.0, 1.14], pan: [-60, 0] },
  { type: 'versus', push: [1.04, 1.12], pan: [-30, 0], tr: { type: 'whip', dir: 'L' } },
  { type: 'cu', actor: M_ID, push: [1.14, 1.0], pan: [-18, 8] },
  { type: 'wide', push: [1.0, 1.08], pan: [16, -10] },
  { type: 'ecu', actor: M_ID, push: [1.0, 1.2], pan: [0, -10] },
  { type: 'low', actor: M_ID, push: [1.02, 1.14], pan: [0, -24] },
  { type: 'cu', actor: M_ID, push: [1.0, 1.1], pan: [10, -8] },
  { type: 'versus', push: [1.0, 1.1], pan: [24, 0], tr: { type: 'whip', dir: 'R' } },
  { type: 'cu', actor: G_ID, push: [1.1, 1.02], pan: [20, 6] },
]);
tl.fx.push({ type: 'slash', t0: tFight0 + 2.2, dur: 0.45, x: 420, y: 940, ang: -18, color: '#e8fbff' });
tl.fx.push({ type: 'impact', t0: tFight0 + 2.5, dur: 0.4, x: 360, y: 940, color: '#e8fbff' });
tl.fx.push({ type: 'glint', t0: U[12].t0, dur: 0.5, actor: M_ID, marker: 'eye', color: '#38ff88' });
tl.shake.push({ t0: tFight0 + 2.5, dur: 0.4, amp: 16 });

// Beat 2: Twelve Iron Chains + Whirlwind -> Valhalla Volley (10 shots)
spanShots(U[15].t0, U[17].t0, [
  { type: 'low', actor: M_ID, push: [1.0, 1.15], pan: [0, -24], dutch: -8 },
  { type: 'wide', push: [1.0, 1.1], pan: [0, -18] },
  { type: 'cu', actor: G_ID, push: [1.04, 1.14], pan: [-16, 10], tr: { type: 'whip', dir: 'R' } },
  { type: 'versus', push: [1.0, 1.08], pan: [18, -8] },
  { type: 'ecu', actor: G_ID, push: [1.0, 1.2], pan: [0, -14] },
  { type: 'wide', push: [1.12, 1.0], pan: [0, 26] },
  { type: 'versus', push: [1.0, 1.12], pan: [-32, 0], tr: { type: 'whip', dir: 'L' } },
  { type: 'cu', actor: M_ID, push: [1.1, 1.0], pan: [-16, 8] },
  { type: 'wide', push: [1.02, 1.1], pan: [12, -12] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.1], pan: [-10, -8] },
]);
tl.fx.push({ type: 'rise', t0: U[15].t0 + 0.8, dur: 5.5, kind: 'monolith', color: '#24342e' });
tl.fx.push({ type: 'pillar', t0: U[16].t0 + 0.4, dur: 0.7, x: 760, color: '#7cf4ff' });
tl.fx.push({ type: 'orbs', t0: U[16].t0 + 1.2, dur: 2.2, from: G_ID, to: M_ID, count: 9, color: '#9ef2ff' });
tl.shake.push({ t0: U[16].t0 + 2.2, dur: 0.5, amp: 18 });

// Beat 3: Dark Steed & Bone Cleaver + Necrotic Soul Beam -> Shield Cracks -> Kid B5 (10 shots)
spanShots(U[17].t0, U[19].t0, [
  { type: 'low', actor: M_ID, push: [1.0, 1.16], pan: [0, -28] },
  { type: 'ecu', actor: M_ID, push: [1.04, 1.22], pan: [0, -8] },
  { type: 'versus', push: [1.0, 1.14], pan: [36, 0], tr: { type: 'whip', dir: 'R' } },
  { type: 'cu', actor: G_ID, push: [1.0, 1.16], pan: [16, 6] },
  { type: 'ecu', actor: G_ID, push: [1.06, 1.22], pan: [0, 8] },
  { type: 'wide', push: [1.14, 1.0], pan: [28, -10] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.08], pan: [0, 16] },
  { type: 'insert', actor: K_ID, push: [1.0, 1.16], pan: [20, 0] },
  { type: 'cu', actor: M_ID, push: [1.02, 1.14], pan: [12, -8] },
  { type: 'wide', push: [1.0, 1.08], pan: [-14, -8] },
]);
tl.fx.push({ type: 'beam', t0: U[17].t0 + 1.6, dur: 2.4, from: M_ID, to: G_ID, color: '#38ff88' });
tl.fx.push({ type: 'impact', t0: U[17].t0 + 3.4, dur: 0.5, x: 740, y: 940, color: '#38ff88' });
tl.shake.push({ t0: U[17].t0 + 3.4, dur: 0.6, amp: 22 });

// Beat 4: Climax — Beam Clash + Speed Ramp + Impact Frame + Bass Drop (10 shots)
spanShots(U[19].t0, tAfter, [
  { type: 'low', actor: G_ID, push: [1.0, 1.16], pan: [0, -26] },
  { type: 'ecu', actor: M_ID, push: [1.0, 1.2], pan: [0, -10] },
  { type: 'versus', push: [1.0, 1.12], pan: [0, -14] },
  { type: 'wide', push: [1.02, 1.1], pan: [0, -18], dutch: 5 },
  { type: 'follow', actor: G_ID, push: [1.0, 1.18], pan: [-56, 0], tr: { type: 'whip', dir: 'L' } },
  { type: 'ecu', actor: G_ID, push: [1.04, 1.24], pan: [-12, 0], slow: 0.3 },
  { type: 'wide', push: [1.0, 1.28], pan: [0, -16], crash: true },
  { type: 'cu', actor: M_ID, push: [1.14, 1.0], pan: [-12, 18] },
  { type: 'wide', push: [1.06, 1.0], pan: [0, -10] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.08], pan: [0, 12] },
]);
tl.fx.push({ type: 'beam-clash', t0: U[20].t0 + 0.4, dur: 3.4, left: M_ID, right: G_ID, colL: '#38ff88', colR: '#7cf4ff', win: 'R' });
tl.fx.push({ type: 'impact', t0: tClimax, dur: 0.7, x: 540, y: 920, color: '#ffffff' });
tl.flash.push({ t0: tClimax, dur: 0.16, amp: 1.0, color: '#ffffff' });
tl.shake.push({ t0: tClimax, dur: 0.9, amp: 28 });

// Aftermath + Final Dialogue (6 shots)
spanShots(tAfter, tCliff, [
  { type: 'wide', push: [1.0, 1.06], pan: [20, -12] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.08], pan: [0, 10] },
  { type: 'cu', actor: G_ID, push: [1.02, 1.1], pan: [-8, 0] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.08], pan: [8, 0] },
  { type: 'cu', actor: K_ID, push: [1.0, 1.1], pan: [0, -6] },
  { type: 'wide', push: [1.04, 1.0], pan: [0, -10] },
]);

// Extended Cliffhanger (~13s dread hold, 6 shots)
spanShots(tCliff, D, [
  { type: 'wide', scene: 'domain-castle', push: [1.0, 1.06], pan: [22, -6] },
  { type: 'cu', actor: K_ID, push: [1.0, 1.08], pan: [12, 0] },
  { type: 'ecu', actor: K_ID, push: [1.0, 1.14], pan: [0, 14] },
  { type: 'wide', actor: K_ID, push: [1.0, 1.12], pan: [-10, 10] },
  { type: 'cu', actor: K_ID, push: [1.02, 1.16], pan: [0, -8] },
  { type: 'ecu', actor: K_ID, push: [1.04, 1.2], pan: [0, -6] },
]);
tl.fx.push({ type: 'glint', t0: U[27].t0 - 1.2, dur: 2.2, actor: K_ID, marker: 'eye', color: '#38ff88' });
tl.text.push({ text: 'DID THE KID REALLY ESCAPE?', t0: U[27].t1 + 0.3, t1: D - 0.1, x: 540, y: 1580, size: 68, color: '#38ff88', anim: 'pop' });

tl.cinema.push([tFight0, tAfter]);
tl.embers.push([tStory, tAfter, '#7cf4ff']);
tl.shots.sort((a, b) => a.t - b.t);

fs.writeFileSync(path.join(HERE, 'timeline.json'), JSON.stringify(tl, null, 2));
console.log(`Wrote timeline.json: ${tl.duration}s, ${tl.shots.length} shots, cuts=${JSON.stringify(T.cuts)}`);
