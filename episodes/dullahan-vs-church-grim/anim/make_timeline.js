#!/usr/bin/env node
// make_timeline.js — Episode #009 v5: Dullahan vs Church Grim (2D Skeletal Cartoon + Real Motion + Cosmic/Anime Skills)
// - Church Grim perched on Gothic church roof -> parabolic leap down into the snow!
// - Dullahan gallops in from off-screen left, charges, recoils, blasts back!
// - Kid runs completely off-screen right when Grim lands (never stuck in the middle of 1v1!)
// - Exact sakuga.js FX coordinates (slash, spikes, orbs, lightning, pillar, beam-clash, glint) + Gold Coin prop!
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
const tGrimLand = tGrim + 1.1;       // Roof leap lands in the snow!
const tFlee = tGrimLand + 0.2;       // Kid immediately bolts off-screen right!
const tFight0 = findT0('no iron gate', 37.5);
const tBeat1b = findT0('sacrificial', 43.0);
const tBeat2 = findT0('dark bone', 50.0);
const tBell = findT0('tolling', 56.0);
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
    churchyard: { bg: ['#0a1220', '#182840'], motif: 'columns', accent: '#9ae8ff' },
    'christmas-church': { bg: ['#0c1524', '#1b2b42'], motif: 'monoliths', accent: '#ffd866' },
  },
  actors: {
    [M_ID]: {
      kind: 'dullahan', x: 270, y: 1410, scale: 0.92, flip: 1, z: 2,
      aura: { colors: ['#6e0d18', '#ff2c3c', '#ffe066'], r: 220, h: 240 }, rim: '#ff5a68', rimPx: 6,
      vis: [[0, tClimax + 4.2], [tWhisper - 2.0, D]],
    },
    [G_ID]: {
      kind: 'grim', variant: 'v2', x: 770, y: 1340, scale: 1.08, flip: -1, z: 2,
      aura: { colors: ['#1a4a8a', '#7ec8ff', '#ffffff'], r: 240, h: 210 }, rim: '#a8dcff', rimPx: 7,
      vis: [[0, 4.0], [11.5, tStory], [tGrim - 0.6, tCliff]],
    },
    [K_ID]: {
      kind: 'kid', variant: 'xmas', x: 620, y: 1320, scale: 0.80, flip: -1, z: 3,
      vis: [[tStory, tFlee + 1.5], [b6T0, b6T0 + 2.4], [tAfter, tCliff + 2.0]],
    },
  },
  props: [
    // Gleaming Gold Coin tossed into the snow by the child (B6 -> Climax)
    {
      type: 'shape', x: 540, y: 1340, scale: 1, z: 4,
      vis: [[b6T0 + 0.8, tAfter]],
      shapes: [
        { k: 'glow', cx: 0, cy: 0, r: 210, color: '#ffd866', op: 0.85 },
        { k: 'ell', cx: 0, cy: 0, rx: 22, ry: 12, fill: '#ffdf6b', stroke: '#fff7cc', sw: 4 },
        { k: 'poly', pts: [[0, -140], [10, -14], [0, 0], [-10, -14]], fill: '#fff8d6', op: 0.9 },
        { k: 'poly', pts: [[-120, 0], [-14, -8], [120, 0], [14, 8]], fill: '#fff8d6', op: 0.85 },
      ],
    },
  ],
  cues: [
    // --- HOOK (0..4.0s): Dullahan gallops in from left, Grim lunges from right ---
    { actor: M_ID, t0: 0, t1: 4.0, action: 'run', params: { x: [-200, 300], y: [1410, 1410], ease: 'outCubic' } },
    { actor: G_ID, t0: 0, t1: 4.0, action: 'lunge', params: { x: [1100, 760], y: [1340, 1340], arc: 140, ease: 'outCubic' } },

    // --- INTROS (4.5..18.8s) ---
    { actor: M_ID, t0: 4.5, t1: 11.2, action: 'talk', params: { x: [320, 320], y: [1410, 1410] } },
    { actor: G_ID, t0: 11.8, t1: 18.8, action: 'growl', params: { x: [740, 740], y: [1340, 1340] } },

    // --- STORY PART 1: Kid walks on steps, Dullahan GALLOPS IN from off-screen left! ---
    { actor: K_ID, t0: tStory, t1: tDullRide, action: 'walk', params: { x: [720, 600], y: [1310, 1320], flip: -1 } },
    { actor: K_ID, t0: tDullRide, t1: tFlee, action: 'cower', params: { x: [600, 620], y: [1320, 1320], flip: -1 } },
    // Kid RUNS COMPLETELY OFF-SCREEN RIGHT when Grim lands!
    { actor: K_ID, t0: tFlee, t1: tFlee + 1.5, action: 'run', params: { x: [620, 1420], y: [1320, 1320], flip: 1, speed: 3.0, ease: 'inCubic' } },
    { actor: M_ID, t0: tStory, t1: tDullRide, action: 'run', params: { x: [-480, -480], y: [1410, 1410] } },
    { actor: M_ID, t0: tDullRide, t1: tGrim, action: 'run', params: { x: [-420, 270], y: [1410, 1410], ease: 'outCubic' } },

    // --- CHURCH GRIM PERCHED ON CHURCH ROOF RIDGE -> LEAPS DOWN WITH MASSIVE ARC! ---
    { actor: G_ID, t0: tGrim - 0.6, t1: tGrim + 0.15, action: 'crouch', params: { x: [560, 560], y: [590, 590], scale: [0.58, 0.58], flip: -1 } },
    { actor: G_ID, t0: tGrim + 0.15, t1: tGrimLand, action: 'lunge', params: { x: [560, 770], y: [590, 1340], arc: 220, scale: [0.58, 1.12], flip: -1, ease: 'inCubic' } },
    { actor: G_ID, t0: tGrimLand, t1: tFight0, action: 'growl', params: { x: [770, 750], y: [1340, 1340], scale: [1.12, 1.12], flip: -1 } },

    // --- BEAT 1: Dullahan charges forward & slashes whip -> Grim knocked back -> rises & counter-lunges! ---
    { actor: M_ID, t0: tGrim, t1: tFight0, action: 'strike', params: { x: [270, 320], y: [1410, 1410] } },
    { actor: M_ID, t0: tFight0, t1: tBeat1b, action: 'attack', params: { x: [270, 440], y: [1410, 1410], ease: 'outCubic' } },
    { actor: G_ID, t0: tFight0, t1: tFight0 + 2.2, action: 'crouch', params: { x: [750, 750], y: [1340, 1340] } },
    { actor: G_ID, t0: tFight0 + 2.2, t1: tBeat1b, action: 'lunge', params: { x: [750, 880], y: [1340, 1340], arc: 70, ease: 'outCubic' } }, // knockback
    { actor: G_ID, t0: tBeat1b, t1: tBeat2, action: 'run', params: { x: [880, 680], y: [1340, 1340], ease: 'outCubic' } }, // counter-charge
    { actor: M_ID, t0: tBeat1b, t1: tBeat2, action: 'hurt', params: { x: [440, 260], y: [1410, 1410], ease: 'outCubic' } },

    // --- BEAT 2: Bone spikes & orbs -> Grim leaps & howls to toll Midnight Bell -> knocks Dullahan back! ---
    { actor: M_ID, t0: tBeat2, t1: tBell, action: 'special', params: { x: [260, 290], y: [1410, 1410] } },
    { actor: G_ID, t0: tBeat2, t1: tBell, action: 'crouch', params: { x: [680, 760], y: [1340, 1340] } },
    { actor: G_ID, t0: tBell, t1: tBeat3, action: 'growl', params: { x: [760, 740], y: [1340, 1280], arc: 120 } },
    { actor: M_ID, t0: tBell + 1.2, t1: tBeat3, action: 'hurt', params: { x: [290, 180], y: [1410, 1410], ease: 'outCubic' } },

    // --- BEAT 3: Fatal Name Call -> Kid tosses Gold Coin -> Cosmic Beam-Clash -> Dullahan blasted off-screen! ---
    { actor: M_ID, t0: tBeat3, t1: tClimax, action: 'roar', params: { x: [180, 270], y: [1410, 1410] } },
    { actor: K_ID, t0: b6T0, t1: b6T0 + 2.4, action: 'peek', params: { x: [880, 860], y: [1310, 1310], flip: -1 } },
    { actor: G_ID, t0: tBeat3, t1: tClimax, action: 'growl', params: { x: [740, 770], y: [1340, 1340] } },
    { actor: G_ID, t0: tClimax, t1: tAfter, action: 'lunge', params: { x: [770, 580], y: [1340, 1340], arc: 110, ease: 'outCubic' } },
    { actor: M_ID, t0: tClimax, t1: tClimax + 4.2, action: 'defeat', params: { x: [270, -480], y: [1410, 1410], arc: 90, ease: 'inCubic' } },

    // --- AFTERMATH & CLIFFHANGER ---
    { actor: G_ID, t0: tAfter, t1: tCliff, action: 'walk', params: { x: [580, 720], y: [1340, 1340] } },
    { actor: K_ID, t0: tAfter, t1: tCliff + 2.0, action: 'look-up', params: { x: [620, 620], y: [1320, 1320], flip: 1 } },
    { actor: M_ID, t0: tWhisper - 2.0, t1: D, action: 'talk', params: { x: [-280, 260], y: [1410, 1410], ease: 'outCubic' } },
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

// Standard Battle Spin opening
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
    domain: 'churchyard', color: '#9ae8ff', glow: '#1a2e4a',
    card: { fy: 260, fscale: 0.48 }, pillar: { x: 220, y: 1120 },
  },
});

const addShot = (t, type, opts = {}) => {
  const pushVal = Array.isArray(opts.push) ? opts.push[1] : (opts.push || 1.04);
  const s = { t: +t.toFixed(3), type, ...opts, push: pushVal, pan: opts.pan || [0, -8] };
  if (type === 'versus') { s.a = s.a || M_ID; s.b = s.b || G_ID; }
  tl.shots.push(s);
};

function spanShots(t0, t1, defs) {
  const n = defs.length, step = (t1 - t0) / n;
  defs.forEach((d, i) => addShot(t0 + i * step, d.type, d));
}

// 1. Triple Hook (0..4.0s)
spanShots(0, 4.0, [
  { type: 'wide', scene: 'domain-christmas-church', push: [1.0, 1.05], pan: [0, -8] },
  { type: 'follow', actor: M_ID, push: [1.0, 1.06], pan: [16, 0] },
  { type: 'versus', push: [1.0, 1.06], pan: [0, -6] },
]);
tl.text.push({ text: 'CHRISTMAS MIDNIGHT MASS', t0: 0.2, t1: 1.5, x: 540, y: 240, size: 54, color: '#ffd866', anim: 'pop' });
tl.text.push({ text: 'WHO OWNS THE THRESHOLD?', t0: 2.8, t1: 4.0, x: 540, y: 240, size: 50, color: '#9ae8ff', anim: 'pop' });
tl.fx.push({ type: 'slash', t0: 2.6, x: 300, y: 1060, x2: 760, y2: 1080, r: 210, fly: 0.35, color: '#ff2c3c' });
tl.flash.push({ t0: 2.8, dur: 0.1, amp: 0.75, color: '#ffffff' });

// 2. Monster & Guardian Intros (4.5..18.8s)
spanShots(4.5, 11.2, [
  { type: 'low', scene: 'domain-otherworld', actor: M_ID, push: [1.0, 1.05], pan: [0, -10] },
  { type: 'cu', actor: M_ID, push: [1.0, 1.05], pan: [6, -6] },
]);
spanShots(11.8, 18.8, [
  { type: 'low', scene: 'domain-churchyard', actor: G_ID, push: [1.0, 1.05], pan: [0, -10] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.05], pan: [-6, -6] },
]);

// 3. Story Part 1: Kid singing carols + Dullahan GALLOPS IN from left! (tStory..tGrim)
spanShots(tStory, tGrim, [
  { type: 'wide', scene: 'domain-christmas-church', push: [1.0, 1.04], pan: [-10, 0] },
  { type: 'cu', actor: K_ID, push: [1.0, 1.04], pan: [0, -6] },
  { type: 'wide', push: [1.0, 1.05], pan: [18, 0] },
  { type: 'follow', actor: M_ID, push: [1.0, 1.05], pan: [12, 0] },
]);

// 4. CHURCH GRIM ON ROOF -> LEAPS DOWN -> KID BOLTS OFF-SCREEN RIGHT! (tGrim..tFight0)
addShot(tGrim - 0.6, 'wide', { cx: 540, cy: 760, zoom: 1.15, push: [1.0, 1.06], pan: [0, -14] }); // Look UP at church roof!
addShot(tGrim + 0.15, 'wide', { cx: 560, cy: 1020, zoom: 0.96, push: [1.0, 1.04], pan: [0, 26] }); // Follow roof leap down!
addShot(tFlee, 'wide', { cx: 740, cy: 1120, zoom: 1.0, push: [1.0, 1.04], pan: [30, 0] }); // Kid runs off-screen right!
addShot(tFlee + 1.8, 'versus', { push: [1.0, 1.04], pan: [0, -6] }); // Clean 1v1 face-off (NO kid!)
tl.fx.push({ type: 'lightning', t0: tGrimLand - 0.1, dur: 0.6, x: 770, y: 200, x2: 770, y2: 1340, color: '#9ae8ff', color2: '#ffffff', w: 26, branches: 5 });
tl.fx.push({ type: 'pillar', t0: tGrimLand, dur: 0.7, x: 770, y: 1340, w: 180, color: '#9ae8ff' });
tl.flash.push({ t0: tGrimLand, dur: 0.12, amp: 0.85, color: '#d8f4ff' });
tl.shake.push({ t0: tGrimLand, dur: 0.5, amp: 22 });

// 5. Beat 1: Spine Whip Crescent Slash -> Hound Counter-Slash! (tFight0..tBeat2)
spanShots(tFight0, tBeat2, [
  { type: 'wide', push: [1.0, 1.05], pan: [12, 0] },
  { type: 'versus', push: [1.0, 1.05], pan: [10, 0] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.05], pan: [-6, 0] },
  { type: 'versus', push: [1.0, 1.06], pan: [-14, 0] },
]);
tl.fx.push({ type: 'slash', t0: tFight0 + 1.8, x: 360, y: 1040, x2: 780, y2: 1080, r: 250, fly: 0.34, color: '#ff2c3c' });
tl.shake.push({ t0: tFight0 + 2.1, dur: 0.4, amp: 18 });
tl.fx.push({ type: 'glint', t0: tBeat1b + 0.2, dur: 0.5, actor: G_ID, at: 'eye', color: '#9ae8ff', r: 130 });
tl.fx.push({ type: 'slash', t0: tBeat1b + 1.2, x: 740, y: 1100, x2: 300, y2: 1020, r: 230, fly: 0.32, color: '#9ae8ff', flipV: true });
tl.shake.push({ t0: tBeat1b + 1.5, dur: 0.4, amp: 18 });

// 6. Beat 2: Bone-Spike Volley & Phantom Orbs -> Midnight Bell Lightning & Shockwaves! (tBeat2..tBeat3)
spanShots(tBeat2, tBeat3, [
  { type: 'wide', push: [1.0, 1.05], pan: [0, -10] },
  { type: 'versus', push: [1.0, 1.05], pan: [8, 0] },
  { type: 'wide', cx: 540, cy: 860, zoom: 0.94, push: [1.0, 1.05], pan: [0, -16] }, // Bell tower + Grim howling!
  { type: 'versus', push: [1.0, 1.05], pan: [-12, 0] },
]);
tl.fx.push({ type: 'spikes', t0: tBeat2 + 0.5, dur: 1.8, x: 300, y: 1080, x2: 780, y2: 1120, n: 8, stagger: 0.1, fly: 0.45, arc: 160, color: '#e8dfc8', color2: '#ff2c3c' });
tl.fx.push({ type: 'orbs', t0: tBeat2 + 2.2, x: 280, y: 980, x2: 780, y2: 1040, n: 6, stagger: 0.12, fly: 0.55, arc: 220, r: 28, color: '#ff3848' });
// Midnight Bell Toll: Lightning & golden-silver orbs raining from the church bell tower!
tl.fx.push({ type: 'lightning', t0: tBell + 0.3, dur: 0.7, x: 480, y: 540, x2: 280, y2: 1180, color: '#ffd866', color2: '#9ae8ff', w: 28, branches: 5 });
tl.fx.push({ type: 'orbs', t0: tBell + 0.6, x: 480, y: 560, x2: 260, y2: 1140, n: 9, stagger: 0.09, fly: 0.55, arc: 240, r: 30, color: '#ffd866' });
tl.flash.push({ t0: tBell + 0.3, dur: 0.12, amp: 0.8, color: '#fff4c4' });
tl.shake.push({ t0: tBell + 0.5, dur: 0.5, amp: 20 });

// 7. Beat 3: Fatal Name Call + Gold Coin + COSMIC BEAM-CLASH CLIMAX! (tBeat3..tAfter)
addShot(tBeat3, 'cu', { actor: M_ID, push: [1.0, 1.06], pan: [0, -6] });
addShot(b6T0, 'cu', { actor: K_ID, push: [1.0, 1.05], pan: [-6, 0] }); // Dedicated kid insert at church edge!
addShot(b6T0 + 2.4, 'versus', { push: [1.0, 1.06], pan: [0, -8] });   // Full cosmic beam-clash!
addShot(tClimax + 1.8, 'wide', { push: [1.0, 1.05], pan: [-16, 0] }); // Dullahan blasted away!
tl.fx.push({ type: 'pillar', t0: b6T0 + 0.8, dur: 0.9, x: 540, y: 1340, w: 120, color: '#ffd866' });
tl.fx.push({ type: 'beam-clash', t0: b6T0 + 2.4, dur: 3.8, x: 300, y: 1060, x2: 760, y2: 1100, colorL: '#ff2c3c', colorR: '#ffd866', w: 84, win: 'R', winAt: 2.4 });
tl.fx.push({ type: 'lightning', t0: tClimax + 0.6, dur: 0.7, x: 540, y: 180, x2: 260, y2: 1200, color: '#ffd866', color2: '#9ae8ff', w: 32, branches: 6 });
tl.flash.push({ t0: tClimax + 0.6, dur: 0.16, amp: 0.95, color: '#ffffff' });
tl.shake.push({ t0: tClimax + 0.6, dur: 0.8, amp: 26 });

// 8. Aftermath & Cliffhanger C3
spanShots(tAfter, tCliff, [
  { type: 'wide', push: [1.0, 1.03], pan: [8, -6] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.04], pan: [-6, 0] },
  { type: 'cu', actor: K_ID, push: [1.0, 1.04], pan: [0, -4] },
]);
spanShots(tCliff, D, [
  { type: 'wide', scene: 'domain-christmas-church', push: [1.0, 1.03], pan: [-10, 0] },
  { type: 'cu', actor: M_ID, push: [1.0, 1.05], pan: [0, -6] },
  { type: 'wide', push: [1.0, 1.04], pan: [0, -6] },
]);
tl.fx.push({ type: 'glint', t0: tWhisper - 1.0, dur: 2.0, actor: M_ID, at: 'eye', color: '#ffe066', r: 140 });
tl.text.push({ text: 'CAN ONE GRIM STOP THE DEATH COACH?', t0: tWhisper + 1.6, t1: D - 0.1, x: 540, y: 1580, size: 48, color: '#ff2c3c', anim: 'pop' });

tl.cinema.push([tFight0, tAfter]);
tl.embers.push([tStory, D, '#ffd866']);
tl.shots.sort((a, b) => a.t - b.t);

fs.writeFileSync(path.join(HERE, 'timeline.json'), JSON.stringify(tl, null, 2));
console.log(`Wrote timeline.json: ${tl.duration}s, ${tl.shots.length} shots, cuts=${JSON.stringify(T.cuts)}`);
