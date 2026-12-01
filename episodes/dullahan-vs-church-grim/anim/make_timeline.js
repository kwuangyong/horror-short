#!/usr/bin/env node
// make_timeline.js — Episode #009 v4: Dullahan vs Church Grim (2D Skeletal Cartoon Animation)
// Calm, readable camera (~44 shots, 2.2-4.0s/shot), gentle push (1.0 -> 1.05), redesigned xmas kid, mounted Dullahan!
const fs = require('fs');
const path = require('path');
const kit = require('../../../tools/anim/episode_kit.js');

const HERE = __dirname;
const AUDIO = path.join(HERE, '..', 'audio-anim');
const secData = JSON.parse(fs.readFileSync(path.join(AUDIO, 'sections.json'), 'utf8'));
const D = secData.duration;
const allU = Object.values(secData.sections).flat();
const findT0 = (sub, def) => {
  const u = allU.find((x) => x.text.toLowerCase().includes(sub.toLowerCase()));
  return u ? u.t0 : def;
};

const M_ID = 'dullahan', G_ID = 'grim', K_ID = 'kid';

const tStory = 20.0;
const tDullRide = findT0('hoofbeats', 25.5);
const tGrim = findT0('shielding', 31.0);
const tFlee = tGrim + 2.2;
const tFight0 = findT0('no iron gate', 37.5);
const tBeat2 = findT0('dark bone', 50.0);
const tBeat3 = findT0('cornered', 62.0);
const b6T0 = findT0('gold coin', 67.5);
const tClimax = findT0('blinded by gold', 71.5);
const tAfter = findT0('christmas carols', 79.0);
const tCliff = findT0('church doors', 91.0);
const tWhisper = findT0('midnight mass is not over', D - 5.5);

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
      kind: 'dullahan', x: 270, y: 1410, scale: 0.92, flip: 1,
      aura: { color: '#ff2c3c', intensity: 0.85 }, rim: '#ff6e7a',
      vis: [[0, tClimax + 3.8], [tWhisper - 2.0, D]],
    },
    [G_ID]: {
      kind: 'grim', x: 770, y: 1320, scale: 1.08, flip: -1,
      aura: { color: '#b8dcff', intensity: 0.9 }, rim: '#e8f4ff',
      vis: [[0, 4.0], [11.5, tStory], [tGrim, tCliff]],
    },
    [K_ID]: {
      kind: 'kid', variant: 'xmas', x: 640, y: 1370, scale: 0.85, flip: -1,
      vis: [[tStory, tFlee + 2.0], [b6T0, b6T0 + 2.5], [tAfter, tCliff + 2.0]],
    },
  },
  cues: [
    { actor: M_ID, t0: 0, t1: 4.0, action: 'run' },
    { actor: M_ID, t0: 4.5, t1: 11.5, action: 'talk' },
    { actor: M_ID, t0: tDullRide, t1: tFight0, action: 'run' },
    { actor: M_ID, t0: tFight0, t1: tBeat2, action: 'strike' },
    { actor: M_ID, t0: tBeat2, t1: tBeat3, action: 'special' },
    { actor: M_ID, t0: tBeat3, t1: tClimax, action: 'roar' },
    { actor: M_ID, t0: tClimax, t1: tClimax + 3.8, action: 'defeat' },
    { actor: M_ID, t0: tWhisper - 2.0, t1: D, action: 'talk' },
    { actor: G_ID, t0: 0, t1: 4.0, action: 'growl' },
    { actor: G_ID, t0: 11.8, t1: tStory, action: 'growl' },
    { actor: G_ID, t0: tGrim, t1: tGrim + 1.8, action: 'lunge' },
    { actor: G_ID, t0: tGrim + 1.8, t1: tFight0, action: 'crouch' },
    { actor: G_ID, t0: tFight0, t1: tBeat2, action: 'crouch' },
    { actor: G_ID, t0: tBeat2, t1: tBeat3, action: 'growl' },
    { actor: G_ID, t0: tBeat3, t1: tAfter, action: 'lunge' },
    { actor: G_ID, t0: tAfter, t1: tCliff, action: 'walk' },
    { actor: K_ID, t0: tStory, t1: tDullRide, action: 'walk' },
    { actor: K_ID, t0: tDullRide, t1: tFlee, action: 'cower' },
    { actor: K_ID, t0: tFlee, t1: tFlee + 2.0, action: 'run' },
    { actor: K_ID, t0: b6T0, t1: b6T0 + 2.5, action: 'peek' },
    { actor: K_ID, t0: tAfter, t1: tCliff + 2.0, action: 'look-up' },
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

// Standard Battle Spin opening (calm timing)
const T = kit.opening(tl, {
  hookEnd: 4.0, hookText: 2.8,
  lockL: 4.2, monsterIntro: [4.5, 11.2],
  lockR: 11.5, guardianIntro: [11.8, 18.8],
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
  const pushVal = Array.isArray(opts.push) ? opts.push[1] : (opts.push || 1.04);
  const s = {
    t: +t.toFixed(3), type,
    ...opts,
    push: pushVal,
    pan: opts.pan || [0, -8],
  };
  if (type === 'versus') { s.a = s.a || M_ID; s.b = s.b || G_ID; }
  tl.shots.push(s);
};

function spanShots(t0, t1, defs) {
  const n = defs.length, step = (t1 - t0) / n;
  defs.forEach((d, i) => addShot(t0 + i * step, d.type, d));
}

// 1. Calm Triple Hook (0..4.0s) — 3 readable shots
spanShots(0, 4.0, [
  { type: 'wide', scene: 'domain-christmas-church', push: [1.0, 1.04], pan: [0, -6] },
  { type: 'cu', actor: M_ID, push: [1.0, 1.05], pan: [8, 0] },
  { type: 'versus', push: [1.0, 1.05], pan: [0, -6] },
]);
tl.text.push({ text: 'CHRISTMAS MIDNIGHT MASS', t0: 0.2, t1: 1.5, x: 540, y: 240, size: 54, color: '#ffd866', anim: 'pop' });
tl.text.push({ text: 'WHO OWNS THE THRESHOLD?', t0: 2.8, t1: 4.0, x: 540, y: 240, size: 50, color: '#b8dcff', anim: 'pop' });
tl.flash.push({ t0: 2.8, dur: 0.1, amp: 0.75, color: '#ffffff' });

// 2. Monster Intro (4.5..11.2s) — 2 calm shots (low -> cu)
spanShots(4.5, 11.2, [
  { type: 'low', scene: 'domain-otherworld', actor: M_ID, push: [1.0, 1.05], pan: [0, -10] },
  { type: 'cu', actor: M_ID, push: [1.0, 1.05], pan: [6, -6] },
]);

// 3. Guardian Intro (11.8..18.8s) — 2 calm shots (low -> cu)
spanShots(11.8, 18.8, [
  { type: 'low', scene: 'domain-churchyard', actor: G_ID, push: [1.0, 1.05], pan: [0, -10] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.05], pan: [-6, -6] },
]);

// 4. Story Part 1: Child singing carols + Dullahan rides in (tStory..tGrim) — 4 calm shots
spanShots(tStory, tGrim, [
  { type: 'wide', scene: 'domain-christmas-church', push: [1.0, 1.04], pan: [-12, 0] },
  { type: 'cu', actor: K_ID, push: [1.0, 1.04], pan: [0, -6] },
  { type: 'follow', actor: M_ID, push: [1.0, 1.05], pan: [16, 0] },
  { type: 'cu', actor: M_ID, push: [1.0, 1.04], pan: [0, -6] },
]);

// 5. Block & Kid Flees behind Church Door (tGrim..tFight0) — 3 calm shots
spanShots(tGrim, tFight0, [
  { type: 'wide', push: [1.0, 1.04], pan: [0, -8] },
  { type: 'versus', push: [1.0, 1.04], pan: [0, -6] },
  { type: 'follow', actor: K_ID, push: [1.0, 1.04], pan: [18, 0] },
]);
tl.fx.push({ type: 'pillar', t0: tGrim, dur: 0.7, x: 770, color: '#b8dcff' });
tl.fx.push({ type: 'slash', t0: tGrim + 0.6, dur: 0.45, x: 540, y: 960, ang: -22, color: '#ff2c3c' });
tl.fx.push({ type: 'impact', t0: tGrim + 0.9, dur: 0.4, x: 580, y: 960, color: '#b8dcff' });

// 6. Beat 1: Unbroken Gate & Spine Whip vs Sacrificial Resilience (tFight0..tBeat2) — 4 calm shots
spanShots(tFight0, tBeat2, [
  { type: 'wide', push: [1.0, 1.04], pan: [10, 0] },
  { type: 'versus', push: [1.0, 1.05], pan: [12, 0] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.04], pan: [-8, 0] },
  { type: 'low', actor: G_ID, push: [1.0, 1.05], pan: [0, -10] },
]);
tl.fx.push({ type: 'slash', t0: tFight0 + 2.2, dur: 0.45, x: 660, y: 980, ang: 18, color: '#ff2c3c' });
tl.shake.push({ t0: tFight0 + 2.4, dur: 0.35, amp: 12 });

// 7. Beat 2: Bone Spires + Midnight Bell Toll (tBeat2..tBeat3) — 4 calm shots
spanShots(tBeat2, tBeat3, [
  { type: 'wide', push: [1.0, 1.04], pan: [0, -10] },
  { type: 'cu', actor: M_ID, push: [1.0, 1.04], pan: [8, 0] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.05], pan: [0, -10] },
  { type: 'versus', push: [1.0, 1.05], pan: [-12, 0] },
]);
tl.fx.push({ type: 'rise', t0: tBeat2 + 0.4, dur: 4.5, kind: 'monolith', color: '#2b1218' });
tl.fx.push({ type: 'orbs', t0: tBeat2 + 4.8, dur: 2.2, from: G_ID, to: M_ID, count: 8, color: '#ffd866' });

// 8. Beat 3: Fatal Name Call + Gold Coin + Moonlight Climax (tBeat3..tAfter) — 4 calm shots
spanShots(tBeat3, tAfter, [
  { type: 'cu', actor: M_ID, push: [1.0, 1.05], pan: [0, -6] },
  { type: 'insert', actor: K_ID, push: [1.0, 1.05], pan: [0, 8] },
  { type: 'versus', push: [1.0, 1.05], pan: [0, -8] },
  { type: 'wide', push: [1.0, 1.05], pan: [0, -6] },
]);
tl.fx.push({ type: 'beam-clash', t0: tClimax - 1.5, dur: 3.0, left: M_ID, right: G_ID, colL: '#ff2c3c', colR: '#ffd866', win: 'R' });
tl.flash.push({ t0: tClimax + 0.5, dur: 0.14, amp: 0.9, color: '#ffffff' });
tl.shake.push({ t0: tClimax + 0.5, dur: 0.6, amp: 18 });

// 9. Aftermath (tAfter..tCliff) — 3 calm emotional shots
spanShots(tAfter, tCliff, [
  { type: 'wide', push: [1.0, 1.03], pan: [8, -6] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.04], pan: [-6, 0] },
  { type: 'cu', actor: K_ID, push: [1.0, 1.04], pan: [0, -4] },
]);

// 10. Cliffhanger C3 (tCliff..D) — 3 calm eerie shots
spanShots(tCliff, D, [
  { type: 'wide', scene: 'domain-christmas-church', push: [1.0, 1.03], pan: [-10, 0] },
  { type: 'cu', actor: M_ID, push: [1.0, 1.05], pan: [0, -6] },
  { type: 'wide', push: [1.0, 1.04], pan: [0, -6] },
]);
tl.fx.push({ type: 'glint', t0: tWhisper - 1.0, dur: 2.0, actor: M_ID, marker: 'eye', color: '#ffe066' });
tl.text.push({ text: 'CAN ONE GRIM STOP THE DEATH COACH?', t0: tWhisper + 1.6, t1: D - 0.1, x: 540, y: 1580, size: 48, color: '#ff2c3c', anim: 'pop' });

tl.cinema.push([tFight0, tAfter]);
tl.embers.push([tStory, D, '#ffd866']);
tl.shots.sort((a, b) => a.t - b.t);

fs.writeFileSync(path.join(HERE, 'timeline.json'), JSON.stringify(tl, null, 2));
console.log(`Wrote timeline.json: ${tl.duration}s, ${tl.shots.length} calm shots, cuts=${JSON.stringify(T.cuts)}`);
