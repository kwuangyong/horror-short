#!/usr/bin/env node
// make_timeline.js — Episode #010: Sköll vs Apollo (Sakuga v3, 142.64s, 79 shots, A1+B1+C8+E1+F)
const fs = require('fs');
const path = require('path');
const kit = require('../../../tools/anim/episode_kit.js');

const HERE = __dirname;
const AUDIO = path.join(HERE, '..', 'audio-anim');
const secData = JSON.parse(fs.readFileSync(path.join(AUDIO, 'sections.json'), 'utf8'));
const wordsData = JSON.parse(fs.readFileSync(path.join(AUDIO, 'words.json'), 'utf8'));
const D = secData.duration;
const allU = Object.values(secData.sections).flat();

const findU = (sub) => allU.find((x) => x.text.toLowerCase().includes(sub.toLowerCase()));
const t0Of = (sub, def) => { const u = findU(sub); return u ? u.t0 : def; };
const t1Of = (sub, def) => { const u = findU(sub); return u ? u.t1 : def; };
const wordWins = (spk) => wordsData.filter((w) => w.spk === spk).map((w) => [w.start, w.end]);

// Exact audio section anchors
const tStory = t0Of('blood dusk', 22.31);
const tDrop = t0Of('something massive', 28.37);
const tLunge = t0Of('hungry for every', 35.04);
const tDescend = t0Of('pillar of golden', 40.50);
const tFlee = t0Of('kid sprinted', 46.14);
const tVolley = t0Of('silver bow', 51.18);
const tBlitz = t0Of('sky-chase speed', 58.27);
const tIron = t0Of('slammed the stone', 64.50);
const tHowl = t0Of('stained the heavens', 70.91);
const tFeed = t0Of('feed me your light', 77.11);
const tDevour = t0Of('apollo fired pure', 79.30);
const tKneel = t0Of('pure light only fed', 85.97);
const tLyre = t0Of('stopped fighting with light', 92.46);
const tPlague = t0Of('taste the plague', 99.25);
const tClash = t0Of('stunned and furious', 101.85);
const tClimax = t0Of('wolf built to eat', 109.49);
const tDawn = t0Of('warm morning light', 115.98);
const tTalkA = t0Of('go home, child', 122.04);
const tTalkK = t0Of('okay', 126.12);
const tPeace = t0Of('the next morning', 128.16);
const tCut = t1Of('quiet mountain', 131.67) + 0.35;
const tWhisper = t0Of('the hunt never ends', 136.17);

// Wide Sakuga battlefield coordinates (clear ~320px energy corridor between Sköll snout and Apollo bow!)
const SK_X = 125;   // Sköll snout reaches ~520
const AP_X = 945;   // Apollo bow reaches ~810

// Build giant ominous shadow wolf jaws behind the rising sun for C8 cliffhanger
function buildEclipseJawsShapes() {
  return [
    { k: 'glow', cx: 0, cy: 0, r: 245, color: '#ff281e', track: 'jawsOp' },
    // Upper jaw & snout curving OVER the sun disk
    { k: 'poly', pts: [[-260, -180], [-140, -250], [20, -240], [180, -185], [240, -110], [160, -90], [120, -135], [70, -85], [20, -130], [-40, -85], [-100, -132], [-180, -95]], fill: '#07060d', stroke: '#ff3426', sw: 3, track: 'jawsOp', tyTrack: 'jawsUpperY' },
    { k: 'poly', pts: [[-130, -108], [-102, -46], [-76, -112]], fill: '#ede4d2', track: 'jawsOp', tyTrack: 'jawsUpperY' },
    { k: 'poly', pts: [[-22, -118], [8, -42], [36, -118]], fill: '#ede4d2', track: 'jawsOp', tyTrack: 'jawsUpperY' },
    { k: 'poly', pts: [[92, -110], [122, -48], [148, -106]], fill: '#ede4d2', track: 'jawsOp', tyTrack: 'jawsUpperY' },
    // Lower jaw & fangs rising from BELOW the sun disk
    { k: 'poly', pts: [[-230, 140], [-110, 210], [60, 215], [210, 150], [230, 95], [130, 128], [60, 92], [-10, 130], [-90, 94], [-180, 122]], fill: '#07060d', stroke: '#ff3426', sw: 3, track: 'jawsOp', tyTrack: 'jawsLowerY' },
    { k: 'poly', pts: [[-118, 114], [-94, 58], [-68, 116]], fill: '#ede4d2', track: 'jawsOp', tyTrack: 'jawsLowerY' },
    { k: 'poly', pts: [[16, 118], [44, 54], [72, 118]], fill: '#ede4d2', track: 'jawsOp', tyTrack: 'jawsLowerY' },
    // Piercing glowing red wolf eyes above the upper jaw
    { k: 'glow', cx: -86, cy: -178, r: 44, color: '#ff2430', track: 'jawsOp', tyTrack: 'jawsUpperY' },
    { k: 'glow', cx: 86, cy: -178, r: 44, color: '#ff2430', track: 'jawsOp', tyTrack: 'jawsUpperY' },
    { k: 'ell', cx: -86, cy: -178, rx: 18, ry: 9, fill: '#ff2430', track: 'jawsOp', tyTrack: 'jawsUpperY' },
    { k: 'ell', cx: 86, cy: -178, rx: 18, ry: 9, fill: '#ff2430', track: 'jawsOp', tyTrack: 'jawsUpperY' },
    { k: 'ell', cx: -86, cy: -178, rx: 4, ry: 8, fill: '#fff4c2', track: 'jawsOp', tyTrack: 'jawsUpperY' },
    { k: 'ell', cx: 86, cy: -178, rx: 4, ry: 8, fill: '#fff4c2', track: 'jawsOp', tyTrack: 'jawsUpperY' },
  ];
}

// Fallen marble temple pillar (low broken drum so kid peeks clearly over/beside it!)
function buildFallenPillarShapes() {
  return [
    { k: 'poly', pts: [[-110, 0], [-98, -110], [88, -116], [108, 0]], fill: '#c8beaa', stroke: '#8c806c', sw: 3 },
    { k: 'poly', pts: [[-98, -110], [-82, -124], [94, -128], [88, -116]], fill: '#e6decb' },
    { k: 'poly', pts: [[-56, -106], [-46, -106], [-52, -8], [-62, -8]], fill: '#9c907a', opacity: 0.65 },
    { k: 'poly', pts: [[-4, -108], [6, -108], [0, -8], [-10, -8]], fill: '#9c907a', opacity: 0.65 },
    { k: 'poly', pts: [[44, -110], [54, -110], [48, -8], [38, -8]], fill: '#9c907a', opacity: 0.65 },
  ];
}

const tl = {
  fps: 30,
  duration: +D.toFixed(3),
  sides: { left: 'skoll', right: 'apollo' },
  voices: {
    skoll: { words: wordWins('skoll') },
    skoll_whisper: { words: wordWins('skoll_whisper') },
    apollo: { words: wordWins('apollo') },
    kid: { words: wordWins('kid') },
  },
  domains: {
    ironwood: {
      sky: ['#10040a', '#3b0c16'], glow: '#ff3422', floor: ['#180b10', '#090407'],
      motif: 'spires', rock: '#201018', sigil: '#ff3824', motes: '#ff6e36', mist: '#3a0c16', horizon: 900,
    },
    olympus: {
      sky: ['#16142a', '#754e20'], glow: '#ffe484', floor: ['#382f26', '#18130f'],
      motif: 'columns', rock: '#dfd4be', sigil: '#ffd966', motes: '#fff2b0', mist: '#5a4324', horizon: 900,
    },
    delphi: {
      sky: ['#221428', '#8a3c28'], glow: '#ff9444', floor: ['#3b312a', '#181210'],
      motif: 'columns', rock: '#d4c9b2', sigil: '#ffd268', motes: '#ffbd66', mist: '#482422', horizon: 900,
      eclipse: { x: 540, y: 400, r: 122, track: 'eclipse', dir: 1, sun: '#ffe384', moon: '#08060e', corona: '#ff4222', dark: 0.78 },
    },
  },
  tracks: {
    eclipse: [
      { t0: 0, t1: 0, v: 0.85 },
      { t0: 3.0, t1: 3.1, v: 0.0 },
      { t0: tStory, t1: tStory + 3.2, v: 0.0 },
      { t0: tStory + 3.2, t1: tDrop + 1.0, v: 0.36, ease: 'inOut' },
      { t0: tHowl, t1: tFeed, v: 0.55, ease: 'inOut' },
      { t0: tDevour, t1: tDevour + 4.2, v: 1.0, ease: 'inOut' },
      { t0: tClimax + 1.8, t1: tDawn + 0.5, v: 0.0, ease: 'outCubic' },
      { t0: tPeace, t1: tCut, v: 0.0 },
      { t0: tCut, t1: D, v: 0.62, ease: 'inOut' },
    ],
    ironRise: [
      { t0: 0, t1: 0, v: 0 },
      { t0: tIron + 0.5, t1: tIron + 2.0, v: 1.0, ease: 'outCubic' },
      { t0: tLyre + 2.8, t1: tLyre + 3.7, v: 0.0, ease: 'inCubic' },
    ],
    jawsOp: [
      { t0: 0, t1: 0, v: 0 },
      { t0: tCut + 0.6, t1: tCut + 3.6, v: 1.0, ease: 'inOut' },
    ],
    jawsUpperY: [
      { t0: 0, t1: 0, v: -85 },
      { t0: tCut + 0.6, t1: D, v: 8, ease: 'inOut' },
    ],
    jawsLowerY: [
      { t0: 0, t1: 0, v: 85 },
      { t0: tCut + 0.6, t1: D, v: -8, ease: 'inOut' },
    ],
  },
  props: [
    // Ironwood spires rising on the single battlefield (domain-delphi)
    { type: 'spire', x: 60, y: 1120, scale: 1.05, h: 460, w: 120, tilt: 12, color: '#ff3422', rock: '#18101a', track: 'ironRise', scene: 'domain-delphi', z: 2 },
    { type: 'monolith', x: 420, y: 1090, scale: 0.9, h: 380, w: 110, tilt: -8, color: '#ff4824', rock: '#160f18', track: 'ironRise', scene: 'domain-delphi', z: 1 },
    { type: 'spire', x: 680, y: 1110, scale: 0.95, h: 420, w: 115, tilt: 9, color: '#ff3422', rock: '#18101a', track: 'ironRise', scene: 'domain-delphi', z: 2 },
    { type: 'spire', x: 1060, y: 1130, scale: 1.0, h: 450, w: 120, tilt: -14, color: '#ff4824', rock: '#160f18', track: 'ironRise', scene: 'domain-delphi', z: 2 },
    // Fallen marble temple drum placed slightly lower/right so kid's head & flashlight peek clearly over it!
    { type: 'shape', x: 1650, y: 1175, scale: 1.05, z: 8, scene: 'domain-delphi', shapes: buildFallenPillarShapes() },
    // Giant shadow wolf jaws closing around the morning sun for C8 cliffhanger!
    { type: 'shape', x: 540, y: 400, scale: 1.12, z: 14, scene: 'domain-delphi', shapes: buildEclipseJawsShapes() },
  ],
  actors: {
    skoll: {
      kind: 'skoll', x: SK_X, y: 1155, scale: 1.18, flip: 1, z: 5,
      rim: '#ff4428', rimPx: 7,
      aura: { colors: ['#5e0610', '#ff3420', '#ff9e38'], r: 300, h: 250, motes: true },
      vis: [[0, 3.05], [4.65, 12.1], [tDrop - 0.2, tDawn - 0.1]],
    },
    apollo: {
      kind: 'apollo', x: AP_X, y: 1165, scale: 0.92, flip: -1, z: 6,
      rim: '#ffe888', rimPx: 7,
      aura: { colors: ['#ff9c28', '#ffe478', '#ffffff'], r: 230, h: 260, motes: true },
      vis: [[0, 3.05], [13.5, 20.7], [tDescend - 0.1, tPeace - 0.1]],
    },
    kid: {
      kind: 'kid', x: 860, y: 1150, scale: 0.80, flip: -1, z: 7,
      vis: [[tStory - 0.2, tFlee + 1.28], [tKneel + 2.8, tKneel + 5.0], [tDawn - 0.1, tPeace - 0.1]],
    },
  },
  cues: [],
  shots: [],
  fx: [],
  text: [],
  shake: [],
  flash: [],
  tints: [],
  cinema: [],
  embers: [],
  glitch: [],
};

// ---- 1. STANDARD BATTLE SPIN OPENING
const T = kit.opening(tl, {
  hookEnd: 3.0,
  hookText: 1.85,
  lockL: 4.15,
  monsterIntro: [4.75, 11.95],
  lockR: 12.95,
  guardianIntro: [13.60, 20.50],
  story: 22.10,
  monster: {
    kind: 'skoll', label: 'SKÖLL', sub: 'SUN-DEVOURING WOLF', title: 'NORSE WOLF OF RAGNARÖK',
    domain: 'ironwood', color: '#ff4830', glow: '#7a0a14',
    card: { fx: -55, fy: 265, fscale: 0.48, idle: 'idle-card' },
    pillar: { x: 850, y: 1155, w: 145 },
  },
  guardian: {
    kind: 'apollo', label: 'APOLLO', sub: 'GOD OF SUN & PROPHECY', title: 'GREEK LORD OF LIGHT & DELPHI',
    domain: 'olympus', color: '#ffe478', glow: '#b86812',
    card: { fx: 10, fy: 265, fscale: 0.50, idle: 'idle' },
    pillar: { x: 250, y: 1165, w: 145 },
  },
});
console.log('CAPTIONS_CUTS=' + T.cuts.map((x) => x.toFixed(2)).join(','));

const shot = (s) => tl.shots.push(s);
const cue = (actor, action, t0, t1, params = {}) => tl.cues.push({ actor, action, t0, t1, params });
const fx = (f) => tl.fx.push(f);
const shake = (t0, dur, amp) => tl.shake.push({ t0, dur, amp });
const flash = (t0, dur, amp = 0.9, color = '#ffffff') => tl.flash.push({ t0, dur, amp, color });

// ---- 2. HOOK SHOTS (0.0 - 3.0 s): In medias res wide beam-clash + Impact Frame + glitch rewind
cue('skoll', 'beam-breath', 0.0, 3.05, { x: SK_X, y: 1155, scale: 1.18, flip: 1 });
cue('apollo', 'ultimate-shot', 0.0, 3.05, { x: AP_X, y: 1165, scale: 0.92, flip: -1 });
fx({ type: 'beam-clash', t0: 0.0, dur: 2.35, x: 465, y: 815, x2: 830, y2: 825, colorL: '#ff2c24', colorR: '#ffe478', w: 74, amp: 0.1, freq: 5.5 });
shot({ t: 0.0, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 840, zoom: 0.86, push: 1.16, pan: [20, -15] });
flash(1.10, 0.12, 1.0, '#ffffff');
tl.tints.push({ t0: 1.14, t1: 1.24, a: 0.85, color: '#05050a', fadeIn: 0.01, fadeOut: 0.03 });
shake(1.12, 0.5, 28);
fx({ type: 'impact', t0: 1.12, x: 640, y: 820, dur: 0.65, n: 18, r: 220 });
shot({ t: 1.12, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 840, zoom: 0.88, push: 1.14, pan: [-18, -22], crash: { at: 1.15, dur: 0.14, k: 1.18 } });
shot({ t: 2.15, type: 'cu', actor: 'skoll', scene: 'domain-delphi', zoom: 1.25, push: 1.15, pan: [24, 0] });

// Split-roll placeholder 1 (3.0..4.75)
shot({ t: 3.0, type: 'wide', scene: 'domain-ironwood', cx: 540, cy: 900, zoom: 1.0, push: 1.02 });

// ---- 3. MONSTER INTRO: SKÖLL (4.75 - 11.95 s)
cue('skoll', 'roar', 4.75, 5.55, { x: 420, y: 1155, scale: 1.32, flip: 1 });
cue('skoll', 'talk', 5.55, 11.95, { x: 420, y: 1155, scale: 1.32, flip: 1, voice: 'skoll' });
fx({ type: 'glint', t0: 9.2, actor: 'skoll', at: 'eye', color: '#ff3424', r: 120, dur: 0.6 });
shot({ t: 4.75, type: 'low', actor: 'skoll', scene: 'domain-ironwood', zoom: 1.18, ground: 0.84, push: 1.12, pan: [25, -18] });
shot({ t: 6.75, type: 'cu', actor: 'skoll', scene: 'domain-ironwood', zoom: 1.45, push: 1.12, pan: [18, -10] });
shot({ t: 8.85, type: 'ecu', actor: 'skoll', at: 'eye', scene: 'domain-ironwood', zoom: 2.9, push: 1.16, pan: [14, -6] });
shot({ t: 10.45, type: 'wide', scene: 'domain-ironwood', cx: 520, cy: 860, zoom: 0.95, push: 1.12, pan: [28, -14] });

// Split-roll placeholder 2 (11.95..13.60)
shot({ t: 11.95, type: 'wide', scene: 'domain-olympus', cx: 540, cy: 900, zoom: 1.0, push: 1.02 });

// ---- 4. GUARDIAN INTRO: APOLLO (13.60 - 20.50 s)
cue('apollo', 'power-up', 13.60, 14.35, { x: 560, y: 1165, scale: 1.02, flip: 1 });
cue('apollo', 'talk', 14.35, 20.50, { x: 560, y: 1165, scale: 1.02, flip: 1, voice: 'apollo' });
fx({ type: 'glint', t0: 17.6, actor: 'apollo', at: 'eye', color: '#fff2a8', r: 115, dur: 0.55 });
shot({ t: 13.60, type: 'low', actor: 'apollo', scene: 'domain-olympus', zoom: 1.35, ground: 0.86, push: 1.12, pan: [-18, -20] });
shot({ t: 15.55, type: 'cu', actor: 'apollo', scene: 'domain-olympus', zoom: 2.0, push: 1.12, pan: [14, -8] });
shot({ t: 17.45, type: 'ecu', actor: 'apollo', at: 'eye', scene: 'domain-olympus', zoom: 3.4, push: 1.15, pan: [-10, -4] });
shot({ t: 19.00, type: 'wide', scene: 'domain-olympus', cx: 560, cy: 860, zoom: 1.02, push: 1.12, pan: [-20, -16] });

// Split-roll placeholder 3 / VS (20.50..22.10)
shot({ t: 20.50, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 900, zoom: 1.0, push: 1.02 });

// ---- 5. STORY OPENING: DELPHI AT BLOOD DUSK & SKÖLL'S DESCENT (22.10 - 40.50 s)
tl.cinema.push([tDrop, tDawn]);
tl.embers.push([tStory, tDawn, '#ff6830']);

cue('kid', 'walk', tStory - 0.2, tDrop - 0.1, { x: [700, 880], y: 1150, scale: 0.80, flip: 1, speed: 1.3 });
cue('kid', 'idle-scared', tDrop - 0.1, tLunge + 1.5, { x: 880, y: 1150, scale: 0.80, flip: -1 });
cue('kid', 'cower', tLunge + 1.5, tFlee, { x: 960, y: 1150, scale: 0.80, flip: -1 });

shot({ t: 22.10, type: 'wide', scene: 'domain-delphi', cx: 660, cy: 820, zoom: 0.88, push: 1.10, pan: [38, -20] });
shot({ t: 24.40, type: 'follow', actor: 'kid', scene: 'domain-delphi', dy: -210, zoom: 1.45, push: 1.10, pan: [30, -12] });
shot({ t: 26.50, type: 'insert', scene: 'domain-delphi', cx: 540, cy: 410, zoom: 1.85, push: 1.16, pan: [0, -15] });

// Sköll crashes down from the dying sky onto Delphi!
cue('skoll', 'lunge', tDrop - 0.1, tDrop + 1.6, { x: [60, 175], y: [820, 1155], arc: 120, scale: 1.22, flip: 1 });
cue('skoll', 'prowl', tDrop + 1.6, tLunge, { x: [175, 220], y: 1155, scale: 1.22, flip: 1 });
shake(tDrop + 0.9, 0.65, 24);
fx({ type: 'dust', t0: tDrop + 0.9, x: 260, y: 1150, dur: 0.8, n: 18, r: 90, spread: 240 });

shot({ t: 28.35, type: 'low', actor: 'skoll', scene: 'domain-delphi', zoom: 1.05, ground: 0.85, push: 1.15, pan: [30, -25] });
shot({ t: 30.40, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 880, zoom: 0.82, push: 1.10, pan: [-26, -12] });
shot({ t: 32.50, type: 'ots', side: 'right', scene: 'domain-delphi', cx: 430, cy: 860, zoom: 1.24, push: 1.14, pan: [-20, -18] });

// Sköll lunges to erase the child (stops at x=280 so snout stays clear of Apollo's landing at x=860!)
cue('skoll', 'claw-slash', tLunge, tDescend, { x: [220, 280], y: 1155, scale: 1.22, flip: 1 });
fx({ type: 'slash', t0: tLunge + 2.2, x: 460, y: 920, x2: 800, y2: 960, r: 210, fly: 0.36, color: '#ff3024' });
shot({ t: 34.90, type: 'ecu', actor: 'skoll', at: 'eye', scene: 'domain-delphi', zoom: 2.8, push: 1.15, pan: [18, 0] });
shot({ t: 36.85, type: 'reaction', actor: 'kid', scene: 'domain-delphi', zoom: 2.1, push: 1.12, pan: [-12, -10] });
shot({ t: 38.65, type: 'low', actor: 'skoll', scene: 'domain-delphi', zoom: 1.14, ground: 0.85, push: 1.16, pan: [40, -14], tr: { type: 'whip', dur: 0.18, dir: 1 } });

// ---- 6. APOLLO'S SOLAR DESCENT + KID FLEES OFF-FRAME (40.50 - 51.18 s)
cue('apollo', 'land-hero', tDescend - 0.1, tDescend + 1.8, { x: 860, y: [680, 1165], scale: 0.92, flip: -1 });
cue('apollo', 'block', tDescend + 1.8, tFlee + 0.8, { x: 860, y: 1165, scale: 0.92, flip: -1 });
cue('skoll', 'hurt', tDescend + 1.9, tFlee + 0.6, { x: [280, SK_X], y: 1155, scale: 1.20, flip: 1 });

fx({ type: 'pillar', t0: tDescend, x: 860, y: 1165, w: 200, h: 1750, color: '#ffe478', dur: 0.78 });
flash(tDescend + 0.05, 0.22, 0.95, '#fff6cc');
shake(tDescend + 0.1, 0.6, 26);
fx({ type: 'impact', t0: tDescend + 1.85, x: 700, y: 900, dur: 0.55, n: 16, r: 180 });
fx({ type: 'sparks', t0: tDescend + 1.85, x: 700, y: 900, dur: 0.65, n: 22, r: 160 });

shot({ t: 40.45, type: 'wide', scene: 'domain-delphi', cx: 560, cy: 860, zoom: 0.82, push: 1.12, pan: [28, -22] });
shot({ t: 42.35, type: 'cu', actor: 'apollo', scene: 'domain-delphi', zoom: 1.85, push: 1.12, pan: [-24, -8], tr: { type: 'whip', dur: 0.18, dir: -1 } });
shot({ t: 44.20, type: 'versus', a: 'skoll', b: 'apollo', scene: 'domain-delphi', cy: 880, zoom: 0.88, push: 1.10, pan: [-18, -10] });

// Dedicated kidFlee shot: kid runs out of frame right & hides beside fallen marble drum!
kit.kidFlee(tl, { actor: 'kid', t: tFlee, dur: 1.25, x0: 960, x1: 1580, y: 1150, scale: 0.80 });
cue('kid', 'peek', tFlee + 1.25, tDawn - 0.1, { x: 1590, y: 1120, scale: 0.82, flip: -1 });

cue('skoll', 'idle', tFlee + 0.8, tVolley + 2.0, { x: SK_X, y: 1155, scale: 1.20, flip: 1 });
cue('apollo', 'idle', tFlee + 0.8, tVolley, { x: AP_X, y: 1165, scale: 0.92, flip: -1 });
shot({ t: 47.45, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 860, zoom: 0.78, push: 1.08, pan: [24, -12] });
shot({ t: 49.30, type: 'low', actor: 'apollo', scene: 'domain-delphi', zoom: 1.35, ground: 0.86, push: 1.10, pan: [-16, -18] });

// ---- 7. 1v1 BATTLE PHASE 1: SILVER BOW VOLLEY & PROPHECY COUNTER (51.18 - 64.50 s)
cue('apollo', 'bow-draw', tVolley, tVolley + 2.1, { x: AP_X, y: 1165, scale: 0.92, flip: -1 });
cue('apollo', 'bow-shoot', tVolley + 2.1, tVolley + 4.2, { x: AP_X, y: 1165, scale: 0.92, flip: -1 });
cue('skoll', 'hurt', tVolley + 2.7, tVolley + 5.2, { x: [SK_X, SK_X - 45], y: 1155, scale: 1.20, flip: 1 });
fx({ type: 'glint', t0: tVolley + 0.4, actor: 'apollo', at: 'bow', color: '#ffe478', r: 105, dur: 0.55 });
fx({ type: 'orbs', t0: tVolley + 2.15, x: 830, y: 830, x2: 390, y2: 870, n: 6, stagger: 0.11, fly: 0.48, arc: 220, r: 24, color: '#ffe478' });
fx({ type: 'slash', t0: tVolley + 2.4, x: 830, y: 840, x2: 380, y2: 860, r: 195, fly: 0.30, color: '#fff0a0' });
shake(tVolley + 2.75, 0.55, 22);
flash(tVolley + 2.75, 0.12, 0.75, '#fff4c4');

shot({ t: 51.18, type: 'ecu', actor: 'apollo', at: 'bow', scene: 'domain-delphi', zoom: 2.6, push: 1.15, pan: [-18, -6] });
shot({ t: 53.05, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 860, zoom: 0.82, push: 1.12, pan: [-42, 0], tr: { type: 'whip', dur: 0.18, dir: -1 } });
shot({ t: 54.85, type: 'cu', actor: 'skoll', scene: 'domain-delphi', zoom: 1.35, push: 1.12, pan: [-26, 10] });
shot({ t: 56.55, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 860, zoom: 0.78, push: 1.08, pan: [22, -14] });

// Sköll Skill 1 (Eternal Sky-Chase Blitz) vs Apollo Skill 3 (Delphic Prophecy Sight)
cue('skoll', 'lunge', tBlitz, tBlitz + 2.4, { x: [SK_X - 45, 310], y: 1155, scale: 1.22, flip: 1 });
cue('skoll', 'hurt', tBlitz + 2.8, tIron, { x: [310, SK_X], y: 1155, scale: 1.22, flip: 1 });
cue('apollo', 'dodge-slash', tBlitz + 1.8, tIron, { x: [AP_X, AP_X - 55], y: 1165, scale: 0.92, flip: -1 });
fx({ type: 'slash', t0: tBlitz + 0.8, x: 380, y: 900, x2: 800, y2: 880, r: 230, fly: 0.32, color: '#ff3824' });
fx({ type: 'glint', t0: tBlitz + 1.75, actor: 'apollo', at: 'eye', color: '#ffe888', r: 125, dur: 0.5 });
fx({ type: 'slash', t0: tBlitz + 2.65, x: 810, y: 860, x2: 460, y2: 840, r: 240, fly: 0.28, color: '#ffe878', flipV: true });
shake(tBlitz + 2.9, 0.45, 20);

shot({ t: 58.25, type: 'follow', actor: 'skoll', scene: 'domain-delphi', dx: 180, dy: -220, zoom: 1.12, push: 1.18, pan: [60, -10], tr: { type: 'whip', dur: 0.16, dir: 1 } });
shot({ t: 59.95, type: 'ecu', actor: 'apollo', at: 'eye', scene: 'domain-delphi', zoom: 3.3, push: 1.16, pan: [-14, 0] });
shot({ t: 61.35, type: 'versus', a: 'skoll', b: 'apollo', scene: 'domain-delphi', cy: 870, zoom: 0.86, push: 1.12, pan: [-32, -8], tr: { type: 'whip', dur: 0.16, dir: -1 } });
shot({ t: 62.95, type: 'cu', actor: 'skoll', scene: 'domain-delphi', zoom: 1.4, push: 1.10, pan: [-20, 12] });

// ---- 8. 1v1 BATTLE PHASE 2: IRONWOOD SPIRES RISE & BLOOD-SKY ECLIPSE ORBS (64.50 - 77.10 s)
cue('skoll', 'howl-summon', tIron, tHowl, { x: SK_X, y: 1155, scale: 1.24, flip: 1 });
cue('apollo', 'block', tIron + 1.4, tHowl, { x: [AP_X - 55, AP_X + 20], y: 1165, scale: 0.92, flip: -1 });
shake(tIron + 0.6, 1.4, 24);
fx({ type: 'dust', t0: tIron + 0.7, x: 420, y: 1120, dur: 1.1, n: 22, r: 120, spread: 420 });
fx({ type: 'dust', t0: tIron + 0.9, x: 700, y: 1120, dur: 1.1, n: 20, r: 120, spread: 360 });

shot({ t: 64.50, type: 'low', actor: 'skoll', scene: 'domain-delphi', zoom: 1.08, ground: 0.84, dutch: -5, dutchTo: 3, push: 1.14, pan: [20, -24] });
shot({ t: 66.20, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 850, zoom: 0.74, push: 1.12, pan: [0, -28] });
shot({ t: 68.10, type: 'cu', actor: 'apollo', scene: 'domain-delphi', zoom: 1.75, push: 1.12, pan: [24, -14], tr: { type: 'whip', dur: 0.18, dir: 1 } });
shot({ t: 69.50, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 840, zoom: 0.78, push: 1.10, pan: [-28, -10] });

// Sköll Skill 3: Blood-Sky Howl & Eclipse Orbs
cue('skoll', 'roar', tHowl, tFeed, { x: SK_X, y: 1155, scale: 1.28, flip: 1 });
cue('apollo', 'bow-shoot', tHowl + 1.8, tFeed, { x: AP_X + 20, y: 1165, scale: 0.92, flip: -1 });
fx({ type: 'ripple', t0: tHowl + 0.3, x: 440, y: 800, dur: 0.9, r: 280 });
fx({ type: 'orbs', t0: tHowl + 1.1, x: 460, y: 800, x2: 880, y2: 850, n: 7, stagger: 0.14, fly: 0.56, arc: 270, r: 30, color: '#ff2c24' });
shake(tHowl + 2.0, 0.8, 22);

shot({ t: 70.90, type: 'low', actor: 'skoll', scene: 'domain-delphi', zoom: 1.15, ground: 0.84, push: 1.14, pan: [26, -24] });
shot({ t: 72.50, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 840, zoom: 0.80, push: 1.12, pan: [44, -12], tr: { type: 'whip', dur: 0.18, dir: 1 } });
shot({ t: 74.15, type: 'ots', side: 'right', scene: 'domain-delphi', cx: 540, cy: 840, zoom: 1.20, push: 1.14, pan: [-28, -14] });
shot({ t: 75.70, type: 'cu', actor: 'apollo', scene: 'domain-delphi', zoom: 1.85, push: 1.12, pan: [18, -8] });

// ---- 9. 1v1 BATTLE PHASE 3 (A1 TURNAROUND): SKÖLL DEVOURS SUNLIGHT & TOTAL ECLIPSE (77.11 - 92.46 s)
cue('skoll', 'talk', tFeed, tDevour, { x: SK_X, y: 1155, scale: 1.30, flip: 1, voice: 'skoll' });
cue('apollo', 'bow-draw', tFeed, tDevour + 0.9, { x: AP_X, y: 1165, scale: 0.92, flip: -1 });
cue('apollo', 'bow-shoot', tDevour + 0.9, tDevour + 3.4, { x: AP_X, y: 1165, scale: 0.92, flip: -1 });
cue('skoll', 'devour', tDevour + 0.5, tKneel, { x: SK_X, y: 1155, scale: [1.30, 1.46], flip: 1 });

fx({ type: 'beam', t0: tDevour + 0.8, dur: 2.3, x: 825, y: 825, x2: 470, y2: 810, w: 78, color: '#ffe478', charge: 0.35, grow: 0.14 });
fx({ type: 'pillar', t0: tDevour + 2.8, x: 260, y: 1155, w: 250, h: 1750, color: '#ff2820', dur: 0.85 });
shake(tDevour + 2.8, 1.1, 28);
flash(tDevour + 2.85, 0.18, 0.85, '#ff3422');

shot({ t: 77.10, type: 'cu', actor: 'skoll', scene: 'domain-delphi', zoom: 1.45, push: 1.15, pan: [22, -10] });
shot({ t: 78.65, type: 'ecu', actor: 'apollo', at: 'bow', scene: 'domain-delphi', zoom: 2.7, push: 1.14, pan: [-18, 0] });
shot({ t: 80.25, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 840, zoom: 0.80, push: 1.12, pan: [-42, -12], tr: { type: 'whip', dur: 0.18, dir: -1 } });
shot({ t: 82.05, type: 'ecu', actor: 'skoll', at: 'mouth', scene: 'domain-delphi', zoom: 2.4, push: 1.18, pan: [16, -12] });
shot({ t: 83.85, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 760, zoom: 0.74, push: 1.12, pan: [0, -45] });

// Sköll Eclipse Beam slams Apollo to one knee + clean 2.2s Kid hiding-spot insert (B1)!
cue('skoll', 'beam-breath', tKneel - 0.1, tLyre, { x: SK_X, y: 1155, scale: 1.46, flip: 1 });
cue('apollo', 'hurt', tKneel + 0.5, tKneel + 1.8, { x: [AP_X, AP_X + 55], y: 1165, scale: 0.92, flip: -1 });
cue('apollo', 'kneel', tKneel + 1.8, tLyre, { x: AP_X + 55, y: 1165, scale: 0.92, flip: -1, pose: { sun: 0.15, eyeGlow: 0.45 } });
fx({ type: 'beam', t0: tKneel + 0.1, dur: 1.8, x: 495, y: 780, x2: 920, y2: 860, w: 86, color: '#ff2424', charge: 0.28, grow: 0.12 });
shake(tKneel + 0.5, 0.85, 28);
flash(tKneel + 0.55, 0.14, 0.8, '#ff4838');

shot({ t: 85.95, type: 'ots', side: 'right', scene: 'domain-delphi', cx: 610, cy: 840, zoom: 1.16, push: 1.16, pan: [-32, -10], tr: { type: 'whip', dur: 0.18, dir: 1 } });
shot({ t: 87.35, type: 'cu', actor: 'apollo', scene: 'domain-delphi', zoom: 1.9, push: 1.10, pan: [16, 22] });
// Short 2.2s hiding-spot insert: kid peeks CLEARLY over/beside the low fallen marble drum!
shot({ t: 88.75, type: 'insert', scene: 'domain-delphi', cx: 1610, cy: 980, zoom: 1.65, push: 1.12, pan: [-16, -12] });
shot({ t: 90.95, type: 'low', actor: 'skoll', scene: 'domain-delphi', zoom: 0.98, ground: 0.84, push: 1.12, pan: [22, -20] });

// ---- 10. 1v1 BATTLE PHASE 4 (LORE TURNAROUND & CLIMAX): GOLDEN LYRE + PLAGUE ARROWS (92.46 - 115.98 s)
cue('apollo', 'lyre-play', tLyre, tPlague, { x: AP_X, y: 1165, scale: 0.94, flip: -1 });
cue('skoll', 'stunned', tLyre + 2.4, tPlague + 1.0, { x: [SK_X, SK_X - 45], y: 1155, scale: 1.42, flip: 1 });
fx({ type: 'glint', t0: tLyre + 0.5, actor: 'apollo', at: 'lyre', color: '#ffe878', r: 140, dur: 0.7 });
fx({ type: 'ripple', t0: tLyre + 1.8, x: 860, y: 840, dur: 1.1, r: 360 });
fx({ type: 'slash', t0: tLyre + 2.6, x: 850, y: 840, x2: 360, y2: 830, r: 280, fly: 0.34, color: '#ffe878' });
// Trigger Golden Lyre aura pillar ONLY during the wide shot (95.9s) and offset behind Apollo so face is ALWAYS clear!
fx({ type: 'pillar', t0: 95.9, x: 1020, y: 1165, w: 170, h: 1650, color: '#ffe878', dur: 0.72 });
shake(tLyre + 2.6, 0.8, 22);

shot({ t: 92.45, type: 'ecu', actor: 'apollo', at: 'lyre', scene: 'domain-delphi', zoom: 3.1, push: 1.18, pan: [-14, -10] });
shot({ t: 94.15, type: 'cu', actor: 'apollo', scene: 'domain-delphi', zoom: 1.75, push: 1.14, pan: [-22, -14] });
shot({ t: 95.85, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 840, zoom: 0.78, push: 1.12, pan: [-36, -12], tr: { type: 'whip', dur: 0.18, dir: -1 } });
shot({ t: 97.55, type: 'cu', actor: 'skoll', scene: 'domain-delphi', zoom: 1.38, push: 1.12, pan: [-22, 14] });

// Apollo Skill 5: Plague Arrows of Smintheus (Iliad Book 1) + Climax Beam-Clash!
cue('apollo', 'talk', tPlague, tClash, { x: AP_X, y: 1165, scale: 0.94, flip: -1, voice: 'apollo', pose: { plague: 1, eyeGlow: 2.1 } });
cue('apollo', 'plague-draw', tClash, tClash + 2.0, { x: AP_X, y: 1165, scale: 0.95, flip: -1 });
cue('apollo', 'ultimate-shot', tClash + 2.0, tDawn - 0.1, { x: AP_X, y: 1165, scale: 0.96, flip: -1 });
cue('skoll', 'beam-breath', tClash + 0.6, tClimax + 1.8, { x: SK_X, y: 1155, scale: 1.40, flip: 1 });
cue('skoll', 'defeat', tClimax + 1.8, tDawn - 0.1, { x: [SK_X, SK_X - 80], y: 1155, scale: [1.40, 1.20], alpha: [1, 0], flip: 1 });

fx({ type: 'glint', t0: tPlague + 0.6, actor: 'apollo', at: 'bow', color: '#7dff70', r: 140, dur: 0.6 });
fx({ type: 'beam-clash', t0: tClash + 2.1, dur: 7.4, x: 475, y: 785, x2: 830, y2: 825, colorL: '#ff2820', colorR: '#7dff68', w: 86, amp: 0.11, freq: 5.2, win: 'R', winAt: 4.9 });
fx({ type: 'lightning', t0: tClash + 3.8, dur: 0.75, x: 640, y: 200, x2: 640, y2: 810, color: '#ffe478', color2: '#7dff68', w: 28, branches: 5 });

shot({ t: 99.25, type: 'cu', actor: 'apollo', scene: 'domain-delphi', zoom: 1.85, push: 1.14, pan: [-18, -10] });
shot({ t: 101.05, type: 'ecu', actor: 'apollo', at: 'bow', scene: 'domain-delphi', zoom: 2.8, push: 1.18, pan: [-20, 0] });
shot({ t: 102.75, type: 'low', actor: 'skoll', scene: 'domain-delphi', zoom: 1.05, ground: 0.84, push: 1.15, pan: [28, -22] });
shot({ t: 104.55, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 830, zoom: 0.80, push: 1.14, pan: [-24, -14], tr: { type: 'whip', dur: 0.18, dir: -1 } });
shot({ t: 106.55, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 810, zoom: 0.74, push: 1.16, pan: [-18, -22] });

// CLIMAX: Speed Ramp (0.35x super slow-mo bullet time -> Impact Frame B&W + Bass Drop + crash-zoom!)
shot({ t: 108.35, type: 'ecu', actor: 'skoll', at: 'mouth', scene: 'domain-delphi', zoom: 2.5, slow: 0.35, push: 1.24, pan: [-14, -8], crash: { at: 109.45, dur: 0.16, k: 1.28 } });
flash(109.55, 0.14, 1.0, '#ffffff');
tl.tints.push({ t0: 109.60, t1: 109.72, a: 0.92, color: '#040408', fadeIn: 0.01, fadeOut: 0.03 });
flash(109.74, 0.38, 1.0, '#fff6cc');
shake(109.55, 1.4, 34);
fx({ type: 'pillar', t0: 109.65, x: 260, y: 1155, w: 320, h: 1850, color: '#ffe878', dur: 1.4 });
fx({ type: 'impact', t0: 109.65, x: 300, y: 800, dur: 0.9, n: 24, r: 320 });
fx({ type: 'sparks', t0: 109.70, x: 300, y: 800, dur: 1.2, n: 32, r: 280 });

shot({ t: 109.65, type: 'wide', scene: 'domain-delphi', cx: 480, cy: 800, zoom: 0.80, push: 1.18, pan: [-32, -30], crash: { at: 109.7, dur: 0.18, k: 1.22 } });
shot({ t: 111.75, type: 'low', actor: 'apollo', scene: 'domain-delphi', zoom: 1.32, ground: 0.86, push: 1.12, pan: [-16, -24] });
shot({ t: 113.85, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 620, zoom: 0.92, push: 1.10, pan: [0, -34] });

// ---- 11. AFTERMATH & CLOSING DIALOGUE (115.98 - 128.16 s — B1 Kid Safe!)
cue('apollo', 'idle', tDawn - 0.1, tTalkA, { x: 640, y: 1165, scale: 0.92, flip: 1, pose: { sun: 0.75, plague: 0 } });
cue('apollo', 'talk', tTalkA, tTalkK - 0.1, { x: 640, y: 1165, scale: 0.92, flip: 1, voice: 'apollo', pose: { sun: 0.65, plague: 0 } });
cue('apollo', 'idle', tTalkK - 0.1, tPeace, { x: 640, y: 1165, scale: 0.92, flip: 1, pose: { sun: 0.55, plague: 0 } });
cue('kid', 'walk', tDawn - 0.1, tDawn + 2.4, { x: [1080, 860], y: 1150, scale: 0.80, flip: -1, speed: 1.2 });
cue('kid', 'look-up', tDawn + 2.4, tTalkK, { x: 860, y: 1150, scale: 0.80, flip: -1 });
cue('kid', 'talk', tTalkK, tPeace, { x: 860, y: 1150, scale: 0.80, flip: -1, voice: 'kid' });

shot({ t: 115.98, type: 'wide', scene: 'domain-delphi', cx: 740, cy: 860, zoom: 0.88, push: 1.08, pan: [-24, -14] });
shot({ t: 118.25, type: 'follow', actor: 'kid', scene: 'domain-delphi', dx: -60, dy: -210, zoom: 1.45, push: 1.08, pan: [-26, -8] });
shot({ t: 120.25, type: 'wide', scene: 'domain-delphi', cx: 740, cy: 900, zoom: 1.10, push: 1.08, pan: [16, -12] });
shot({ t: 122.00, type: 'cu', actor: 'apollo', scene: 'domain-delphi', zoom: 1.85, push: 1.08, pan: [12, -8] });
shot({ t: 124.00, type: 'cu', actor: 'apollo', scene: 'domain-delphi', zoom: 2.05, push: 1.10, pan: [-10, -6] });
shot({ t: 125.95, type: 'cu', actor: 'kid', scene: 'domain-delphi', zoom: 2.1, push: 1.08, pan: [10, -8] });

// ---- 12. EXTENDED C8 CLIFFHANGER: THE ETERNAL CHASE (128.16 - 142.64 s, 3 BEATS)
shot({ t: 128.15, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 760, zoom: 0.84, push: 1.08, pan: [22, -26], tr: { type: 'fade', dur: 0.4 } });
shot({ t: 130.10, type: 'wide', scene: 'domain-delphi', cx: 540, cy: 560, zoom: 1.05, push: 1.10, pan: [0, -34] });
shot({ t: 132.00, type: 'insert', scene: 'domain-delphi', cx: 540, cy: 430, zoom: 1.32, push: 1.12, pan: [0, -18] });
shot({ t: 134.15, type: 'insert', scene: 'domain-delphi', cx: 540, cy: 410, zoom: 1.56, push: 1.14, pan: [0, -12] });
shot({ t: 136.15, type: 'insert', scene: 'domain-delphi', cx: 540, cy: 400, zoom: 1.72, push: 1.10, pan: [0, -8] });
shot({ t: 138.60, type: 'insert', scene: 'domain-delphi', cx: 540, cy: 410, zoom: 1.84, push: 1.08, pan: [0, -6] });
shot({ t: 140.70, type: 'insert', scene: 'domain-delphi', cx: 540, cy: 420, zoom: 1.94, push: 1.06, pan: [0, -4] });

tl.text.push({
  t0: tWhisper + 1.75, t1: D,
  text: 'CAN APOLLO STOP\nRAGNARÖK?',
  x: 540, y: 1520, size: 78, color: '#ff5244', anim: 'blink', shadow: '#000000',
  bg: { fill: '#08050b', stroke: '#ff3426', sw: 5 },
});

tl.shots.sort((a, b) => a.t - b.t);
const outPath = path.join(HERE, 'timeline.json');
fs.writeFileSync(outPath, JSON.stringify(tl, null, 2));
console.log(`Wrote ${outPath}: duration=${D.toFixed(2)}s, shots=${tl.shots.length}, cues=${tl.cues.length}, fx=${tl.fx.length}`);
