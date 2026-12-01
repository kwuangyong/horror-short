#!/usr/bin/env node
// make_timeline.js — Episode #009 v6: Dullahan vs Church Grim (Physical Folklore Melee + Wide Battlefield Spacing)
// - Wide battlefield spacing: Dullahan LEFT (x ~ 130, scale 0.82) vs Church Grim RIGHT (x ~ 930, scale 0.90) -> ~470px clear snowy gap!
// - ZERO Dragon Ball laser beams or random cosmic orbs! 100% folklore-accurate physical combat:
//   * Smooth heavy 4-beat warhorse gallop kicking up snow (dust)
//   * Church Grim perched on Gothic church roof -> parabolic leap down -> Kid bolts off-screen right
//   * Physical long serrated spine-whip / bone-chain lash stretching across the courtyard (sxTrack snap!)
//   * Church Grim sprints & pounces in to BITE & MAUL (maul + claw slash + sparks + recoil knockback)
//   * Physical bone spires erupting from snow + warhorse trample charge vs Midnight Bell concentric soundwave ripples
//   * Child tosses Gold Coin (Dullahan's folklore weakness) -> horse panics/rears -> Grim leaps through golden light to TACKLE & BITE Dullahan off-screen!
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

// Exact timestamps from sections.json (115.0s)
const tIntroM = findT0('i am the dullahan', 8.0);
const tIntroG = findT0('i am the church grim', 16.0);
const tStory = findT0('candlelit steps', 23.3);
const tDullRide = findT0('hoofbeats', 28.9);
const tGrim = findT0('shielding', 34.18);
const tGrimLand = tGrim + 1.05;      // Roof leap lands in the snow!
const tFlee = tGrimLand + 0.15;      // Kid immediately bolts off-screen right!
const tFight0 = findT0('no iron gate', 40.04);
const tBeat1b = findT0('sacrificial', 45.23);
const tBeat2 = findT0('dark bone', 50.75);
const tBell = findT0('tolling', 55.85);
const tBeat3 = findT0('cornered', 61.29);
const b6T0 = findT0('last gold coin', 67.33);
const tClimax = findT0('blinded by gold', 72.25);
const tAfter = findT0('christmas carols', 78.55);
const tCliff = findT0('church doors', 92.77);
const tWhisper = findT0('midnight mass is not over', 100.43);

// Build physical serrated spine-whip / bone-chain lash shapes (640px across courtyard)
function buildSpineWhipShapes() {
  const shapes = [];
  const N = 12;
  for (let i = 0; i < N; i++) {
    const u0 = i / N, u1 = (i + 1) / N;
    const x0 = u0 * 640, x1 = u1 * 640;
    const y0 = Math.sin(u0 * Math.PI * 1.35) * -72 + u0 * 110;
    const y1 = Math.sin(u1 * Math.PI * 1.35) * -72 + u1 * 110;
    const xm = (x0 + x1) / 2, ym = (y0 + y1) / 2;
    const thick = 16 - i * 0.7;
    // Dark iron chain connector
    shapes.push({
      k: 'poly',
      pts: [[x0, y0 - thick * 0.45], [x1, y1 - thick * 0.4], [x1, y1 + thick * 0.4], [x0, y0 + thick * 0.45]],
      fill: '#2a161b', stroke: '#ff3848', sw: 2,
      track: 'whipOp', sxTrack: 'whipExt', syTrack: 'whipSy', pivot: [0, 0],
    });
    // Serrated ivory vertebra tooth
    shapes.push({
      k: 'poly',
      pts: [[x0 + 8, y0 - thick * 0.6], [xm, ym - thick * 1.45], [x1 - 6, y1 - thick * 0.55], [xm, ym + thick * 0.85]],
      fill: '#e6dcc2', stroke: '#1d1014', sw: 2.5,
      track: 'whipOp', sxTrack: 'whipExt', syTrack: 'whipSy', pivot: [0, 0],
    });
  }
  // Jagged bone-hook tip + crimson gleam
  shapes.push({
    k: 'poly',
    pts: [[630, 96], [685, 112], [656, 138], [670, 118], [625, 116]],
    fill: '#f4ebd4', stroke: '#ff2c3c', sw: 3,
    track: 'whipOp', sxTrack: 'whipExt', syTrack: 'whipSy', pivot: [0, 0],
  });
  return shapes;
}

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
  tracks: {
    // Physical serrated spine-whip lash track (Hook + Beat 1 + Beat 3) — stage.js numTrack format: [{t0,t1,v,ease}]
    whipOp: [
      { t0: 0, t1: 0, v: 0 },
      { t0: 2.45, t1: 2.55, v: 1 }, { t0: 3.15, t1: 3.3, v: 0 },
      { t0: tFight0 + 1.55, t1: tFight0 + 1.65, v: 1 }, { t0: tFight0 + 2.45, t1: tFight0 + 2.65, v: 0 },
      { t0: tBeat3 + 2.1, t1: tBeat3 + 2.2, v: 1 }, { t0: tBeat3 + 2.95, t1: tBeat3 + 3.15, v: 0 },
    ],
    whipExt: [
      { t0: 0, t1: 0, v: 0.05 },
      { t0: 2.45, t1: 2.72, v: 1.0, ease: 'outCubic' }, { t0: 3.05, t1: 3.3, v: 0.05, ease: 'inCubic' },
      { t0: tFight0 + 1.55, t1: tFight0 + 1.85, v: 1.02, ease: 'outCubic' }, { t0: tFight0 + 2.35, t1: tFight0 + 2.65, v: 0.05, ease: 'inCubic' },
      { t0: tBeat3 + 2.1, t1: tBeat3 + 2.38, v: 0.96, ease: 'outCubic' }, { t0: tBeat3 + 2.85, t1: tBeat3 + 3.15, v: 0.05, ease: 'inCubic' },
    ],
    whipSy: [
      { t0: 0, t1: 0, v: 0.4 },
      { t0: 2.45, t1: 2.72, v: 1.05 }, { t0: 3.05, t1: 3.3, v: 0.4 },
      { t0: tFight0 + 1.55, t1: tFight0 + 1.85, v: 1.08 }, { t0: tFight0 + 2.35, t1: tFight0 + 2.65, v: 0.4 },
      { t0: tBeat3 + 2.1, t1: tBeat3 + 2.38, v: 1.04 }, { t0: tBeat3 + 2.85, t1: tBeat3 + 3.15, v: 0.4 },
    ],
    // Bone spires erupting in Beat 2 and shattered by Midnight Bell
    spireRise: [
      { t0: 0, t1: 0, v: 0 },
      { t0: tBeat2 + 0.3, t1: tBeat2 + 1.0, v: 1, ease: 'outCubic' },
      { t0: tBell + 0.65, t1: tBell + 1.05, v: 0, ease: 'inCubic' },
    ],
    // Gold Coin visibility track (only appears when child tosses it at b6T0 + 0.8s!)
    coinOp: [
      { t0: 0, t1: 0, v: 0 },
      { t0: b6T0 + 0.75, t1: b6T0 + 0.9, v: 1 },
      { t0: tAfter - 0.3, t1: tAfter + 0.2, v: 0 },
    ],
  },
  actors: {
    [M_ID]: {
      kind: 'dullahan', x: 130, y: 1410, scale: 0.82, flip: 1, z: 2,
      aura: { colors: ['#6e0d18', '#ff2c3c', '#ffe066'], r: 170, h: 190 }, rim: '#ff5a68', rimPx: 5,
      vis: [[0, tClimax + 3.8], [tWhisper - 2.0, D]],
    },
    [G_ID]: {
      kind: 'grim', variant: 'v2', x: 930, y: 1345, scale: 0.90, flip: -1, z: 2,
      aura: { colors: ['#1a4a8a', '#7ec8ff', '#ffffff'], r: 180, h: 170 }, rim: '#a8dcff', rimPx: 6,
      vis: [[0, 4.0], [tIntroG - 0.5, tStory], [tGrim - 0.5, tCliff]],
    },
    [K_ID]: {
      kind: 'kid', variant: 'xmas', x: 640, y: 1320, scale: 0.78, flip: -1, z: 3,
      vis: [[tStory, tFlee + 1.4], [b6T0, b6T0 + 2.4], [tAfter, tCliff + 2.0]],
    },
  },
  props: [
    // Physical serrated spine-whip / bone-chain lash stretching from Dullahan's hand across the snowy courtyard!
    {
      type: 'shape', x: 245, y: 1090, scale: 1, z: 4,
      shapes: buildSpineWhipShapes(),
    },
    // Physical dark bone spires erupting from the snow in Beat 2 (shattered by Midnight Bell)
    { type: 'spire', x: 430, y: 1405, scale: 0.62, h: 420, w: 110, tilt: 10, color: '#ff2c3c', rock: '#251a1d', track: 'spireRise', seed: 1, z: 1 },
    { type: 'spire', x: 560, y: 1400, scale: 0.72, h: 480, w: 120, tilt: -6, color: '#ff2c3c', rock: '#2a1e20', track: 'spireRise', seed: 2, z: 1 },
    { type: 'spire', x: 690, y: 1405, scale: 0.66, h: 440, w: 115, tilt: 8, color: '#ff2c3c', rock: '#251a1d', track: 'spireRise', seed: 3, z: 1 },
    { type: 'spire', x: 810, y: 1400, scale: 0.55, h: 380, w: 100, tilt: -12, color: '#ff2c3c', rock: '#281c1e', track: 'spireRise', seed: 4, z: 1 },
    // Gleaming Gold Coin tossed into the snow by the child (B6 -> Climax)
    {
      type: 'shape', x: 540, y: 1350, scale: 1, z: 4,
      shapes: [
        { k: 'glow', cx: 0, cy: 0, r: 220, color: '#ffd866', op: 0.85, track: 'coinOp' },
        { k: 'ell', cx: 0, cy: 0, rx: 24, ry: 13, fill: '#ffdf6b', stroke: '#fff7cc', sw: 4, track: 'coinOp' },
        { k: 'poly', pts: [[0, -150], [10, -16], [0, 0], [-10, -16]], fill: '#fff8d6', op: 0.9, track: 'coinOp' },
        { k: 'poly', pts: [[-130, 0], [-16, -8], [130, 0], [16, 8]], fill: '#fff8d6', op: 0.85, track: 'coinOp' },
      ],
    },
  ],
  cues: [
    // --- HOOK (0..4.0s): Smooth heavy warhorse gallop from left, Grim bounds in from right -> wide 500px gap! ---
    { actor: M_ID, t0: 0, t1: 2.3, action: 'run', params: { x: [-340, 140], y: [1410, 1410], ease: 'outCubic' } },
    { actor: M_ID, t0: 2.3, t1: 4.0, action: 'attack', params: { x: [140, 160], y: [1410, 1410] } },
    { actor: G_ID, t0: 0, t1: 2.4, action: 'lunge', params: { x: [1280, 930], y: [1345, 1345], arc: 120, ease: 'outCubic' } },
    { actor: G_ID, t0: 2.4, t1: 4.0, action: 'growl', params: { x: [930, 930], y: [1345, 1345] } },

    // --- INTROS (synced to sections.json: Dullahan 8.0..14.8s, Grim 16.0..22.0s) ---
    { actor: M_ID, t0: tIntroM - 0.5, t1: tIntroG - 1.0, action: 'talk', params: { x: [260, 260], y: [1410, 1410] } },
    { actor: G_ID, t0: tIntroG - 0.5, t1: tStory, action: 'growl', params: { x: [800, 800], y: [1345, 1345] } },

    // --- STORY PART 1 (23.3..34.1s): Kid sings carols -> Dullahan gallops smoothly in from far left! ---
    { actor: K_ID, t0: tStory, t1: tDullRide, action: 'walk', params: { x: [740, 620], y: [1315, 1320], flip: -1 } },
    { actor: K_ID, t0: tDullRide, t1: tFlee, action: 'cower', params: { x: [620, 640], y: [1320, 1320], flip: -1 } },
    // Kid RUNS COMPLETELY OFF-SCREEN RIGHT when Grim lands!
    { actor: K_ID, t0: tFlee, t1: tFlee + 1.4, action: 'run', params: { x: [640, 1480], y: [1320, 1320], flip: 1, speed: 3.2, ease: 'inCubic' } },
    { actor: M_ID, t0: tStory, t1: tDullRide, action: 'idle', params: { x: [-520, -520], y: [1410, 1410] } },
    { actor: M_ID, t0: tDullRide, t1: tGrim, action: 'run', params: { x: [-460, 140], y: [1410, 1410], ease: 'outCubic' } },

    // --- CHURCH GRIM PERCHED ON CHURCH ROOF RIDGE -> PARABOLIC LEAP INTO SNOW! (33.7..40.0s) ---
    { actor: G_ID, t0: tGrim - 0.5, t1: tGrim + 0.15, action: 'crouch', params: { x: [560, 560], y: [590, 590], scale: [0.54, 0.54], flip: -1 } },
    { actor: G_ID, t0: tGrim + 0.15, t1: tGrimLand, action: 'lunge', params: { x: [560, 920], y: [590, 1345], arc: 230, scale: [0.54, 0.90], flip: -1, ease: 'inCubic' } },
    { actor: G_ID, t0: tGrimLand, t1: tGrimLand + 0.6, action: 'land', params: { x: [920, 920], y: [1345, 1345], scale: [0.90, 0.90], flip: -1 } },
    { actor: G_ID, t0: tGrimLand + 0.6, t1: tFight0, action: 'growl', params: { x: [920, 920], y: [1345, 1345], scale: [0.90, 0.90], flip: -1 } },
    { actor: M_ID, t0: tGrim, t1: tFight0, action: 'idle', params: { x: [140, 140], y: [1410, 1410] } },

    // --- BEAT 1 (40.0..50.7s): Dullahan SPINE-WHIP/CHAIN LASH -> Grim knocked back -> SPRINTS & POUNCES TO BITE & MAUL! ---
    { actor: M_ID, t0: tFight0, t1: tFight0 + 1.5, action: 'run', params: { x: [140, 200], y: [1410, 1410], ease: 'outCubic' } },
    { actor: M_ID, t0: tFight0 + 1.5, t1: tBeat1b, action: 'attack', params: { x: [200, 200], y: [1410, 1410] } },
    { actor: G_ID, t0: tFight0, t1: tFight0 + 1.85, action: 'crouch', params: { x: [920, 910], y: [1345, 1345] } },
    // Whip strikes Grim -> physical recoil & knockback!
    { actor: G_ID, t0: tFight0 + 1.85, t1: tBeat1b, action: 'recoil', params: { x: [910, 1020], y: [1345, 1345], arc: 65, ease: 'outCubic' } },
    // Grim springs up -> POUNCES across the courtyard -> BITES & MAULS Dullahan's warhorse/cloak -> springs back!
    { actor: G_ID, t0: tBeat1b, t1: tBeat1b + 0.9, action: 'run', params: { x: [1020, 740], y: [1345, 1345], ease: 'inCubic' } },
    { actor: G_ID, t0: tBeat1b + 0.9, t1: tBeat1b + 1.7, action: 'lunge', params: { x: [740, 440], y: [1345, 1345], arc: 150, ease: 'outCubic' } },
    { actor: G_ID, t0: tBeat1b + 1.7, t1: tBeat1b + 3.5, action: 'maul', params: { x: [440, 420], y: [1345, 1345] } },
    { actor: G_ID, t0: tBeat1b + 3.5, t1: tBeat2, action: 'jump', params: { x: [420, 910], y: [1345, 1345], arc: 140, ease: 'outCubic' } },
    { actor: M_ID, t0: tBeat1b, t1: tBeat1b + 1.7, action: 'idle', params: { x: [200, 200], y: [1410, 1410] } },
    { actor: M_ID, t0: tBeat1b + 1.7, t1: tBeat2, action: 'hurt', params: { x: [200, 110], y: [1410, 1410], ease: 'outCubic' } },

    // --- BEAT 2 (50.7..61.2s): Bone Spires + Warhorse Trample Charge -> Grim HOWLS Midnight Bell Soundwave! ---
    { actor: M_ID, t0: tBeat2, t1: tBeat2 + 1.5, action: 'special', params: { x: [110, 130], y: [1410, 1410] } },
    { actor: M_ID, t0: tBeat2 + 1.5, t1: tBell, action: 'run', params: { x: [130, 420], y: [1410, 1410], ease: 'inOut' } },
    { actor: G_ID, t0: tBeat2, t1: tBell, action: 'crouch', params: { x: [910, 960], y: [1345, 1345] } },
    // Midnight Bell Howl!
    { actor: G_ID, t0: tBell, t1: tBeat3, action: 'howl', params: { x: [960, 940], y: [1345, 1345] } },
    { actor: M_ID, t0: tBell, t1: tBell + 0.65, action: 'attack', params: { x: [420, 420], y: [1410, 1410] } },
    { actor: M_ID, t0: tBell + 0.65, t1: tBeat3, action: 'hurt', params: { x: [420, 120], y: [1410, 1410], ease: 'outCubic' } },

    // --- BEAT 3 (61.2..78.5s): Cornered Whip Lash -> Child's Gold Coin -> Horse Panics -> GRIM TACKLES & BITES DULLAHAN OFF-SCREEN! ---
    { actor: M_ID, t0: tBeat3, t1: tBeat3 + 2.0, action: 'roar', params: { x: [120, 200], y: [1410, 1410] } },
    { actor: M_ID, t0: tBeat3 + 2.0, t1: tClimax, action: 'attack', params: { x: [200, 240], y: [1410, 1410] } },
    { actor: K_ID, t0: b6T0, t1: b6T0 + 2.4, action: 'peek', params: { x: [910, 890], y: [1310, 1310], flip: -1 } },
    { actor: G_ID, t0: tBeat3, t1: tClimax, action: 'growl', params: { x: [940, 920], y: [1345, 1345] } },
    // Gold blinds/spooks Dullahan's warhorse -> Grim sprints & leaps through the golden light to BITE & TACKLE him away!
    { actor: M_ID, t0: tClimax, t1: tClimax + 1.35, action: 'hurt', params: { x: [240, 190], y: [1410, 1410] } },
    { actor: G_ID, t0: tClimax, t1: tClimax + 1.35, action: 'lunge', params: { x: [920, 390], y: [1345, 1345], arc: 190, ease: 'inCubic' } },
    { actor: G_ID, t0: tClimax + 1.35, t1: tClimax + 2.6, action: 'maul', params: { x: [390, 330], y: [1345, 1345] } },
    { actor: G_ID, t0: tClimax + 2.6, t1: tAfter, action: 'land', params: { x: [330, 480], y: [1345, 1345], ease: 'outCubic' } },
    { actor: M_ID, t0: tClimax + 1.35, t1: tClimax + 3.8, action: 'defeat', params: { x: [190, -540], y: [1410, 1410], arc: 110, ease: 'inCubic' } },

    // --- AFTERMATH & CLIFFHANGER C3 (78.5..115.0s) ---
    { actor: G_ID, t0: tAfter, t1: tAfter + 5.0, action: 'walk', params: { x: [480, 740], y: [1345, 1345] } },
    { actor: G_ID, t0: tAfter + 5.0, t1: tCliff, action: 'sit', params: { x: [740, 740], y: [1345, 1345] } },
    { actor: K_ID, t0: tAfter, t1: tCliff + 2.0, action: 'look-up', params: { x: [560, 560], y: [1320, 1320], flip: 1 } },
    { actor: M_ID, t0: tWhisper - 2.0, t1: D, action: 'walk', params: { x: [-300, 180], y: [1410, 1410], ease: 'outCubic' } },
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

// Standard Battle Spin opening synced to sections.json!
const T = kit.opening(tl, {
  hookEnd: 4.0, hookText: 2.6,
  lockL: 4.3, monsterIntro: [tIntroM - 0.5, tIntroG - 1.2],
  lockR: tIntroG - 0.9, guardianIntro: [tIntroG - 0.5, tStory - 0.6],
  story: tStory,
  monster: {
    kind: 'dullahan', label: 'THE DULLAHAN', sub: 'IRISH HEADLESS RIDER', title: 'CELTIC HARBINGER OF DEATH',
    domain: 'otherworld', color: '#ff2c3c', glow: '#4d1018',
    card: { fy: 260, fscale: 0.44 }, pillar: { x: 860, y: 1120 },
  },
  guardian: {
    kind: 'grim', label: 'CHURCH GRIM', sub: 'SPECTRAL BLACK HOUND', title: 'GUARDIAN OF HALLOWED GROUND',
    domain: 'churchyard', color: '#9ae8ff', glow: '#1a2e4a',
    card: { fy: 260, fscale: 0.48 }, pillar: { x: 220, y: 1120 },
  },
});

const addShot = (t, type, opts = {}) => {
  const pushVal = Array.isArray(opts.push) ? opts.push[1] : (opts.push || 1.03);
  const s = { t: +t.toFixed(3), type, ...opts, push: pushVal, pan: opts.pan || [0, -6] };
  if (type === 'versus') {
    s.a = s.a || M_ID;
    s.b = s.b || G_ID;
    // Wide readable versus framing: NEVER force zoom >= 1.2 so both fighters have generous snowy space!
    s.zoom = opts.zoom || 0.86;
    s.cy = opts.cy || 1060;
  }
  tl.shots.push(s);
};

function spanShots(t0, t1, defs) {
  const n = defs.length, step = (t1 - t0) / n;
  defs.forEach((d, i) => addShot(t0 + i * step, d.type, d));
}

// 1. Triple Hook (0..4.0s) — Wide readable framing + snow dust + physical whip crack!
spanShots(0, 4.0, [
  { type: 'wide', scene: 'domain-christmas-church', cx: 540, cy: 1060, zoom: 0.86, push: [1.0, 1.04], pan: [0, -6] },
  { type: 'versus', zoom: 0.86, cy: 1060, push: [1.0, 1.04], pan: [0, -4] },
]);
tl.text.push({ text: 'CHRISTMAS MIDNIGHT MASS', t0: 0.2, t1: 1.5, x: 540, y: 240, size: 54, color: '#ffd866', anim: 'pop' });
tl.text.push({ text: 'WHO OWNS THE THRESHOLD?', t0: 2.6, t1: 4.0, x: 540, y: 240, size: 50, color: '#9ae8ff', anim: 'pop' });
tl.fx.push({ type: 'dust', t0: 0.4, dur: 1.8, x: 140, y: 1410, n: 12, color: '#dce8f5' });
tl.fx.push({ type: 'slash', t0: 2.6, x: 250, y: 1090, x2: 880, y2: 1180, r: 210, fly: 0.28, color: '#ff2c3c' });
tl.fx.push({ type: 'sparks', t0: 2.8, dur: 0.5, x: 860, y: 1180, n: 16, color: '#ffe4a8' });
tl.flash.push({ t0: 2.8, dur: 0.08, amp: 0.55, color: '#ffffff' });

// 2. Monster & Guardian Intros (synced to sections.json)
spanShots(tIntroM - 0.5, tIntroG - 1.2, [
  { type: 'low', scene: 'domain-otherworld', actor: M_ID, push: [1.0, 1.04], pan: [0, -8] },
  { type: 'cu', actor: M_ID, push: [1.0, 1.04], pan: [4, -4] },
]);
spanShots(tIntroG - 0.5, tStory - 0.6, [
  { type: 'low', scene: 'domain-churchyard', actor: G_ID, push: [1.0, 1.04], pan: [0, -8] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.04], pan: [-4, -4] },
]);

// 3. Story Part 1: Kid singing carols + Dullahan GALLOPS IN smoothly from far left! (tStory..tGrim)
spanShots(tStory, tGrim - 0.5, [
  { type: 'wide', scene: 'domain-christmas-church', cx: 560, cy: 1080, zoom: 0.90, push: [1.0, 1.03], pan: [-6, 0] },
  { type: 'cu', actor: K_ID, push: [1.0, 1.03], pan: [0, -4] },
  { type: 'wide', cx: 520, cy: 1080, zoom: 0.86, push: [1.0, 1.04], pan: [10, 0] },
]);
tl.fx.push({ type: 'notes', t0: tStory + 0.4, dur: 4.5, x: 640, y: 1140, dx: -160, dy: -120, n: 8, color: '#ffe082' });
tl.fx.push({ type: 'dust', t0: tDullRide + 0.3, dur: 2.2, x: 100, y: 1410, n: 16, color: '#d8e6f5' });
tl.fx.push({ type: 'dust', t0: tDullRide + 1.5, dur: 1.8, x: 160, y: 1410, n: 14, color: '#d8e6f5' });

// 4. CHURCH GRIM ON ROOF -> PARABOLIC LEAP DOWN -> KID BOLTS OFF-SCREEN RIGHT! (tGrim..tFight0)
addShot(tGrim - 0.5, 'wide', { cx: 560, cy: 760, zoom: 1.08, push: [1.0, 1.04], pan: [0, -10] }); // Look UP at Gothic church roof!
addShot(tGrim + 0.15, 'wide', { cx: 640, cy: 1040, zoom: 0.88, push: [1.0, 1.03], pan: [12, 20] }); // Track parabolic leap into snow!
addShot(tFlee, 'wide', { cx: 760, cy: 1120, zoom: 0.92, push: [1.0, 1.03], pan: [24, 0] }); // Kid sprints off-screen right!
addShot(tFlee + 1.5, 'versus', { zoom: 0.85, cy: 1060, push: [1.0, 1.03], pan: [0, -4] }); // Wide clean 1v1 face-off (NO kid, ~470px gap!)
// Physical snow burst + impact on roof landing (NO cosmic laser beam!)
tl.fx.push({ type: 'dust', t0: tGrimLand - 0.05, dur: 1.3, x: 920, y: 1350, n: 22, color: '#e6f2ff' });
tl.fx.push({ type: 'impact', t0: tGrimLand, dur: 0.35, x: 920, y: 1345 });
tl.shake.push({ t0: tGrimLand, dur: 0.45, amp: 20 });

// 5. BEAT 1: Physical Serrated Spine-Whip Lash -> Grim Pounce, BITE & MAUL! (tFight0..tBeat2)
addShot(tFight0, 'versus', { zoom: 0.85, cy: 1060, push: [1.0, 1.04], pan: [6, 0] });
addShot(tBeat1b, 'wide', { cx: 540, cy: 1070, zoom: 0.86, push: [1.0, 1.05], pan: [-10, 0] }); // Grim sprints & pounces across!
addShot(tBeat1b + 1.7, 'wide', { cx: 340, cy: 1120, zoom: 1.04, push: [1.0, 1.05], pan: [-4, 0] }); // Tight on Grim BITING & MAULING Dullahan!
addShot(tBeat1b + 3.5, 'versus', { zoom: 0.85, cy: 1060, push: [1.0, 1.03], pan: [6, 0] }); // Grim leaps back to wide spacing!
// Whip crack impact on Grim
tl.fx.push({ type: 'slash', t0: tFight0 + 1.7, x: 250, y: 1090, x2: 890, y2: 1190, r: 200, fly: 0.28, color: '#ff2c3c' });
tl.fx.push({ type: 'impact', t0: tFight0 + 1.9, dur: 0.3, x: 890, y: 1190 });
tl.fx.push({ type: 'sparks', t0: tFight0 + 1.9, dur: 0.65, x: 890, y: 1190, n: 22, color: '#ffb8a0' });
tl.shake.push({ t0: tFight0 + 1.9, dur: 0.35, amp: 18 });
// Grim pounce + BITE & CLAW MAUL on Dullahan!
tl.fx.push({ type: 'dust', t0: tBeat1b + 0.3, dur: 0.9, x: 960, y: 1350, n: 14, color: '#dce8f5' });
tl.fx.push({ type: 'speed', t0: tBeat1b + 0.9, dur: 0.8, x: 560, y: 1140, n: 20 });
tl.fx.push({ type: 'slash', t0: tBeat1b + 1.75, x: 480, y: 1040, x2: 240, y2: 1200, r: 190, fly: 0.24, color: '#e8f6ff', flipV: true });
tl.fx.push({ type: 'slash', t0: tBeat1b + 2.35, x: 460, y: 1220, x2: 220, y2: 1030, r: 190, fly: 0.24, color: '#9ae8ff' });
tl.fx.push({ type: 'impact', t0: tBeat1b + 1.85, dur: 0.35, x: 310, y: 1120 });
tl.fx.push({ type: 'sparks', t0: tBeat1b + 1.85, dur: 0.75, x: 310, y: 1120, n: 24, color: '#e8f6ff' });
tl.fx.push({ type: 'sparks', t0: tBeat1b + 2.45, dur: 0.65, x: 290, y: 1140, n: 20, color: '#ffd8a8' });
tl.shake.push({ t0: tBeat1b + 1.85, dur: 0.5, amp: 20 });

// 6. BEAT 2: Physical Bone Spires & Warhorse Charge vs Midnight Bell Concentric Soundwave! (tBeat2..tBeat3)
addShot(tBeat2, 'wide', { cx: 540, cy: 1060, zoom: 0.84, push: [1.0, 1.04], pan: [0, -6] });
addShot(tBeat2 + 2.4, 'versus', { zoom: 0.86, cy: 1060, push: [1.0, 1.04], pan: [8, 0] });
addShot(tBell, 'wide', { cx: 540, cy: 880, zoom: 0.82, push: [1.0, 1.04], pan: [0, -10] }); // Bell tower + Grim howling!
addShot(tBell + 2.2, 'versus', { zoom: 0.85, cy: 1060, push: [1.0, 1.03], pan: [-10, 0] });
// Bone spikes erupting + horse gallop dust
tl.fx.push({ type: 'dust', t0: tBeat2 + 0.4, dur: 1.2, x: 560, y: 1405, n: 20, color: '#d8e6f5' });
tl.fx.push({ type: 'spikes', t0: tBeat2 + 1.2, dur: 1.5, x: 260, y: 1140, x2: 860, y2: 1180, n: 6, stagger: 0.12, fly: 0.42, arc: 120, color: '#e8dfc8', color2: '#ff2c3c' });
tl.fx.push({ type: 'dust', t0: tBeat2 + 1.8, dur: 1.8, x: 300, y: 1410, n: 16, color: '#d8e6f5' });
// Midnight Bell Toll: Expanding golden-silver soundwave ripples from the church bell tower (NO laser orbs!)
tl.fx.push({ type: 'ripple', t0: tBell + 0.3, dur: 1.8, x: 540, y: 520, r: 980, color: '#ffd866' });
tl.fx.push({ type: 'ripple', t0: tBell + 0.7, dur: 1.8, x: 540, y: 520, r: 980, color: '#9ae8ff' });
tl.fx.push({ type: 'sparks', t0: tBell + 0.8, dur: 0.8, x: 560, y: 1280, n: 26, color: '#ffe4a8' }); // Shattering bone spires!
tl.flash.push({ t0: tBell + 0.35, dur: 0.1, amp: 0.65, color: '#fff4c4' });
tl.shake.push({ t0: tBell + 0.5, dur: 0.5, amp: 20 });

// 7. BEAT 3: Cornered Whip Lash -> Child's Gold Coin -> Horse Panics -> GRIM POUNCE TACKLE & BITE CLIMAX! (tBeat3..tAfter)
addShot(tBeat3, 'cu', { actor: M_ID, push: [1.0, 1.05], pan: [0, -4] });
addShot(tBeat3 + 2.0, 'versus', { zoom: 0.85, cy: 1060, push: [1.0, 1.04], pan: [4, 0] }); // Cornered spine-whip lash
addShot(b6T0, 'cu', { actor: K_ID, push: [1.0, 1.04], pan: [-4, 0] }); // Dedicated kid insert tossing Gold Coin!
addShot(b6T0 + 2.4, 'wide', { cx: 540, cy: 1080, zoom: 0.85, push: [1.0, 1.04], pan: [0, -4] }); // Gold coin gleams on snow!
addShot(tClimax, 'wide', { cx: 480, cy: 1060, zoom: 0.86, push: [1.0, 1.06], pan: [-18, 0] }); // Grim leaps through golden light & TACKLES Dullahan!
addShot(tClimax + 2.0, 'wide', { cx: 380, cy: 1080, zoom: 0.84, push: [1.0, 1.04], pan: [-22, 0] }); // Dullahan hurled clean off-screen left!
// Cornered whip lash FX
tl.fx.push({ type: 'slash', t0: tBeat3 + 2.25, x: 250, y: 1090, x2: 860, y2: 1180, r: 190, fly: 0.26, color: '#ff2c3c' });
tl.fx.push({ type: 'sparks', t0: tBeat3 + 2.45, dur: 0.5, x: 860, y: 1180, n: 18, color: '#ffb8a0' });
// Gold Coin flash (folklore weakness blinds & spooks Dullahan's horse — NO Dragon Ball beam-clash!)
tl.fx.push({ type: 'pillar', t0: b6T0 + 0.9, dur: 0.8, x: 540, y: 1350, w: 90, color: '#ffd866' });
tl.fx.push({ type: 'sparks', t0: b6T0 + 0.9, dur: 1.0, x: 540, y: 1340, n: 22, color: '#ffe48a' });
// Grim's final pounce tackle & bite finish!
tl.fx.push({ type: 'speed', t0: tClimax + 0.3, dur: 1.1, x: 540, y: 1120, n: 26 });
tl.fx.push({ type: 'slash', t0: tClimax + 1.35, x: 460, y: 1020, x2: 160, y2: 1240, r: 240, fly: 0.25, color: '#ffffff', flipV: true });
tl.fx.push({ type: 'slash', t0: tClimax + 1.55, x: 420, y: 1240, x2: 140, y2: 1000, r: 220, fly: 0.25, color: '#ffd866' });
tl.fx.push({ type: 'impact', t0: tClimax + 1.4, dur: 0.45, x: 260, y: 1140 });
tl.fx.push({ type: 'sparks', t0: tClimax + 1.4, dur: 1.1, x: 260, y: 1140, n: 32, color: '#ffe699' });
tl.fx.push({ type: 'dust', t0: tClimax + 1.5, dur: 1.4, x: 220, y: 1410, n: 24, color: '#e6f2ff' });
tl.flash.push({ t0: tClimax + 1.4, dur: 0.14, amp: 0.85, color: '#fff8d6' });
tl.shake.push({ t0: tClimax + 1.4, dur: 0.7, amp: 26 });

// 8. Aftermath & Cliffhanger C3
spanShots(tAfter, tCliff, [
  { type: 'wide', cx: 600, cy: 1080, zoom: 0.90, push: [1.0, 1.03], pan: [6, -4] },
  { type: 'cu', actor: G_ID, push: [1.0, 1.03], pan: [-4, 0] },
  { type: 'cu', actor: K_ID, push: [1.0, 1.03], pan: [0, -4] },
]);
spanShots(tCliff, D, [
  { type: 'wide', scene: 'domain-christmas-church', cx: 540, cy: 1060, zoom: 0.88, push: [1.0, 1.03], pan: [-8, 0] },
  { type: 'cu', actor: M_ID, push: [1.0, 1.04], pan: [0, -4] },
  { type: 'wide', cx: 480, cy: 1060, zoom: 0.88, push: [1.0, 1.03], pan: [0, -4] },
]);
tl.fx.push({ type: 'glint', t0: tWhisper - 1.0, dur: 2.0, actor: M_ID, at: 'eye', color: '#ffe066', r: 130 });
tl.text.push({ text: 'CAN ONE GRIM STOP THE DEATH COACH?', t0: tWhisper + 1.6, t1: D - 0.1, x: 540, y: 1580, size: 48, color: '#ff2c3c', anim: 'pop' });

tl.cinema.push([tFight0, tAfter]);
tl.embers.push([tStory, D, '#ffd866']);
tl.shots.sort((a, b) => a.t - b.t);

fs.writeFileSync(path.join(HERE, 'timeline.json'), JSON.stringify(tl, null, 2));
console.log(`Wrote timeline.json (v6): ${tl.duration}s, ${tl.shots.length} shots, cuts=${JSON.stringify(T.cuts)}`);
