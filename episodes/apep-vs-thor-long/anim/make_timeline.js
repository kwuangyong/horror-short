#!/usr/bin/env node
// make_timeline.js - Episode #011: APEP vs THOR (LONG). 78 shots from script-anim.md SHOT LIST, Apep LEFT / Thor RIGHT.
// Script shot times (the SHOT LIST grid) are mapped onto the real voice timing: T(scriptTime) = piecewise-linear through
// (script anchor of each narration line -> actual start of that line in sections.json). Opening (hook, split-roll, intros) uses real times.
//   node episodes/apep-vs-thor-long/anim/make_timeline.js   -> anim/timeline.json (+ audio-anim/cues.json for the music script)
const fs = require('fs');
const path = require('path');
const kit = require('../../../tools/anim/episode_kit.js');

const HERE = __dirname;
const AUDIO = path.join(HERE, '..', 'audio-anim');
const secData = JSON.parse(fs.readFileSync(path.join(AUDIO, 'sections.json'), 'utf8'));
const wordsData = JSON.parse(fs.readFileSync(path.join(AUDIO, 'words.json'), 'utf8'));
const D = secData.duration;
const allU = Object.values(secData.sections).flat();
const wordWins = (spks) => wordsData.filter((w) => spks.includes(w.spk)).map((w) => [w.start, w.end]);

// ---------------------------------------------------------------- opening times (real seconds)
const STORY = +(secData.story - 0.2).toFixed(2);       // split-roll shatters into the story
const OPEN = { hookEnd: 3.0, hookText: 2.0, lockL: 4.1, monsterIntro: [4.75, 11.45], lockR: 12.3, guardianIntro: [12.85, 19.15], story: STORY };

// ---------------------------------------------------------------- script time -> real time map
const pts = [[17.4, STORY]];
for (const u of allU) { if (u.line_first && u.sanchor > 17.5 && u.t0 > STORY) pts.push([u.sanchor, u.t0]); }
pts.sort((a, b) => a[0] - b[0]);
for (let i = 1; i < pts.length; i++) if (pts[i][1] <= pts[i - 1][1] + 0.3) pts[i][1] = pts[i - 1][1] + 0.3;
const T = (t) => {
  if (t <= pts[0][0]) return pts[0][1] + (t - pts[0][0]);
  const n = pts.length - 1;
  if (t >= pts[n][0]) return pts[n][1] + (t - pts[n][0]);
  let i = 1; while (pts[i][0] < t) i++;
  const u = (t - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]);
  return pts[i - 1][1] + u * (pts[i][1] - pts[i - 1][1]);
};
const TD = (t, d) => T(t + d) - T(t);       // mapped duration

// ---------------------------------------------------------------- layout (world px): Apep colossal (same as ep #003), Thor ~1/4.5 of his reared height
const AX = -560, FY = 1230, AS = 2.8, TS = 0.8, TX0 = 1080, SQ = 1080, TEND = 1260, ALX = 1420, ALY = 1295, SPX = 1640;
const WRAPX = (SQ - AX) / AS;
const APOSE = { girth: 0.78, len: 1.5, lam: 900, rearK: 0.72 }, APOSE_SQ = Object.assign({}, APOSE, { girth: 0.42 });
const AURA_A = { colors: ['#3a1470', '#9a5ae8', '#e0c8ff'], r: 330, h: 320 };

const tl = {
  fps: 30, duration: +D.toFixed(3), holeX: 130, sides: { left: 'apep', right: 'thor' }, camInit: { cx: 540, cy: 960, zoom: 1 },
  voices: { apep: { words: wordWins(['apep', 'apep_whisper']) }, thor: { words: wordWins(['thor', 'thor_hoarse']) }, kid: { words: wordWins(['kid']) } },
  tracks: {}, scenes: [], cues: [], shots: [], shake: [], flash: [], fx: [], text: [], glitch: [], cinema: [], embers: [], props: [], tints: [], black: [], freeze: [], slow: [], invert: [],
};
tl.domains = {
  duat: { sky: ['#02050a', '#0b2a2c'], glow: '#7a3aff', floor: ['#0a2128', '#020608'], motif: 'spires', rock: '#050b12', sigil: '#7affc0', motes: '#9a7aff', mist: '#2a7a6a', horizon: 950 },
  thrudheim: { sky: ['#0a1030', '#4a6ac8'], glow: '#cfeaff', floor: ['#26346a', '#080c22'], motif: 'columns', rock: '#4a3a2a', sigil: '#bfe6ff', motes: '#e8f6ff', mist: '#7a9ad8', horizon: 950 },
  'karnak-nile': { sky: ['#04060e', '#1c2a46'], glow: '#6a8ad8', floor: ['#1a2030', '#05070d'], motif: 'karnak', rock: '#141a2a', hi: '#3a4a6a', far: '#0a0f1c', cloud: '#070a14', flash: '#cfe0ff', motes: '#9ab8ff', mist: '#34466a', horizon: 1000 },
  'karnak-dawn': { sky: ['#3a3c62', '#f4b86a'], glow: '#ffc880', floor: ['#4a4456', '#1c1a26'], motif: 'karnak', storm: false, rock: '#2c2a40', hi: '#e0a870', far: '#5a4a62', cloud: '#7a6a82', motes: '#ffe0a0', mist: '#d8a8a0', horizon: 1000 },
};
tl.actors = {
  apep: { kind: 'apep', x: AX, y: FY, scale: AS, flip: 1, z: 2, pose: APOSE, aura: AURA_A, rim: '#d8b8ff', rimPx: 9 },
  apepB: { kind: 'apep', x: AX, y: FY, scale: AS, flip: 1, z: 1, pose: APOSE_SQ, rim: '#d8b8ff', rimPx: 9 },
  apepF: { kind: 'apep', x: AX, y: FY, scale: AS, flip: 1, z: 3, pose: APOSE_SQ, aura: AURA_A, rim: '#d8b8ff', rimPx: 9 },
  thor: { kind: 'thor', x: TX0, y: FY, scale: TS, flip: -1, z: 2, aura: { colors: ['#2a5ac8', '#8ad0ff', '#ffffff'], r: 250, h: 230 }, rim: '#b8e4ff', rimPx: 9 },
  kid: { kind: 'kid', x: 900, y: 1150, scale: 0.8, flip: 1, z: 3 },
};

// ---------------------------------------------------------------- builders (script-time versions: s*, real-time versions: r*)
const A = (actor, action, t0, t1, params) => tl.cues.push({ actor, action, t0: T(t0), t1: T(t1), params: params || {} });
const Ar = (actor, action, t0, t1, params) => tl.cues.push({ actor, action, t0, t1, params: params || {} });
const DEF = { push: 1.1, pan: [22, -8] };
const S = (t, type, o) => { o = Object.assign({}, o || {}); if (o.crash) o.crash = Object.assign({}, o.crash, { at: T(o.crash.at) }); tl.shots.push(Object.assign({ t: T(t), type }, DEF, o)); };
const Sr = (t, type, o) => tl.shots.push(Object.assign({ t, type }, DEF, o || {}));
const TR = (name, t0, t1, v, ease) => (tl.tracks[name] = tl.tracks[name] || []).push({ t0: T(t0), t1: T(t1), v, ease });
const TRr = (name, t0, t1, v, ease) => (tl.tracks[name] = tl.tracks[name] || []).push({ t0, t1, v, ease });
const SH = (t0, dur, amp) => tl.shake.push({ t0: T(t0), dur, amp });
const FL = (t0, dur, amp, color) => tl.flash.push({ t0: T(t0), dur, amp, color });
const FXe = [];   // energy events for the music script
const FX = (type, t0, o) => { o = Object.assign({}, o); if (o.dm) { o.dur = TD(t0, o.dm); delete o.dm; } if (o.winAtM) { o.winAt = TD(t0, o.winAtM); delete o.winAtM; } const f = Object.assign({ type, t0: T(t0) }, o); tl.fx.push(f); FXe.push({ type, t0: f.t0, dur: f.dur }); return f; };
const FXr = (type, t0, o) => { const f = Object.assign({ type, t0 }, o); tl.fx.push(f); FXe.push({ type, t0, dur: f.dur }); return f; };
const whip = (dir, dur) => ({ tr: { type: 'whip', dur: dur || 0.18, dir } });
const IMPACT = (ts, dx) => {    // Impact Frame: B&W invert 2 frames + flash + shake + bass drop (music reads cues.json)
  const t = T(ts); tl.invert.push([t, t + 0.07]); tl.flash.push({ t0: t + 0.07, dur: 0.3, amp: 1, color: '#ffffff' }); tl.shake.push({ t0: t, dur: 1.3, amp: 34 }); BASS.push(t); };
const BASS = [];
const mapW = (arr) => arr.map(([a, b]) => [T(a), T(b)]);

// ---------------------------------------------------------------- PROPS
const COIL = { body: '#14101e', body2: '#2c2048', sheen: '#6a4ca8', vein: '#b07aff', sand: '#10141f', haze: '#2a3a5a', sp: 1 };
const DUATC = { body: '#06141c', body2: '#123a40', sheen: '#2a8a8a', vein: '#7affc0', sand: '#07161c', haze: '#0b3a3c', sp: 1 };
const NILE = 'domain-karnak-nile', DAWN = 'domain-karnak-dawn';
const pushP = (...a) => a.forEach((p) => tl.props.push(p));
pushP(
  // ---- colossal Apep as terrain on the Nile bank: far ridges (track cf), mid arcs (rise), near arcs passing in front of the actors (rise)
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 0.1, scene: NILE, track: 'cf', ...COIL, arcs: [
    { x0: -1250, x1: -520, y: 1010, h: 560, w: 180, d: 0.7, ph: 1.0 }, { x0: -40, x1: 620, y: 1006, h: 640, w: 200, d: 0.72, ph: 2.1, delay: 0.1 }, { x0: 760, x1: 1420, y: 1008, h: 560, w: 190, d: 0.7, ph: 3.4, delay: 0.2 }, { x0: 1560, x1: 2300, y: 1010, h: 680, w: 200, d: 0.72, ph: 5.0, delay: 0.3 }] },
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 0.4, scene: NILE, track: 'rise', ...COIL, arcs: [
    { x0: -1150, x1: -380, y: 1140, h: 760, w: 250, d: 0.3, ph: 0.5 }, { x0: 260, x1: 1000, y: 1160, h: 700, w: 240, d: 0.28, ph: 2.2, delay: 0.12 }, { x0: 900, x1: 1760, y: 1150, h: 820, w: 260, d: 0.28, ph: 4.0, delay: 0.25 }] },
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 3.6, scene: NILE, track: 'rise', ...COIL, arcs: [
    { x0: -1700, x1: -1000, y: 1360, h: 460, w: 330, d: 0, ph: 1.4 }, { x0: 1560, x1: 2350, y: 1370, h: 420, w: 320, d: 0, ph: 3.0, delay: 0.2 }] },
  // Duat river: the same serpent filling the underground black water (intro)
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 0.3, scene: 'domain-duat', track: 'cd', ...DUATC, arcs: [
    { x0: -900, x1: -80, y: 1040, h: 720, w: 250, d: 0.45, ph: 0.6 }, { x0: 560, x1: 1380, y: 1050, h: 800, w: 270, d: 0.4, ph: 2.3, delay: 0.1 }, { x0: -300, x1: 520, y: 1010, h: 520, w: 190, d: 0.7, ph: 4.2, delay: 0.2 }, { x0: 1100, x1: 1900, y: 1010, h: 560, w: 200, d: 0.7, ph: 5.1, delay: 0.3 }] },
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 3.6, scene: 'domain-duat', track: 'cd', ...DUATC, arcs: [{ x0: -1300, x1: -560, y: 1330, h: 480, w: 330, d: 0, ph: 1.9 }, { x0: 900, x1: 1700, y: 1340, h: 420, w: 320, d: 0, ph: 3.7, delay: 0.15 }] },
);

// Karnak ground-level scenery (shape props, so they sit under the actors): black river LEFT, temple steps RIGHT, altar with the wax effigy (foreground right), toppled sphinx far right.
function karnakProps(scene, P) {
  const pre = P.pre, out = [];
  const water = P.water, wHi = P.waterHi;
  // river (black water, left) + bank edge + light streaks
  out.push({ type: 'shape', x: 0, y: 0, scale: 1, z: 0.02, scene, shapes: [
    { k: 'poly', pts: [[-1800, 1010], [200, 1015], [330, 1060], [300, 1160], [380, 1280], [330, 1420], [420, 1600], [380, 1800], [-1800, 2000]], fill: water },
    { k: 'poly', pts: [[330, 1060], [350, 1066], [320, 1166], [400, 1284], [352, 1424], [440, 1604], [392, 1804], [372, 1800], [420, 1600], [330, 1420], [380, 1280], [300, 1160]], fill: P.bank, op: 0.9 },
    ...[[-900, 1090, 380], [-300, 1150, 320], [100, 1230, 260], [-640, 1300, 420], [-60, 1420, 340], [-1000, 1480, 380], [150, 1600, 260]].map(([x, y, w], i) => ({ k: 'ell', cx: x, cy: y, rx: w, ry: 5, fill: wHi, op: P.sheen, flick: 0.5 + (i % 3) * 0.12 })) ] });
  // temple steps (right, background) + wall
  out.push({ type: 'shape', x: 0, y: 0, scale: 1, z: 0.03, scene, shapes: [
    { k: 'poly', pts: [[700, 1130], [2500, 1130], [2500, 1235], [700, 1235]], fill: P.step1 }, { k: 'poly', pts: [[700, 1130], [2500, 1130], [2500, 1142], [700, 1142]], fill: P.stepHi, op: 0.55 },
    { k: 'poly', pts: [[860, 1086], [2500, 1086], [2500, 1130], [860, 1130]], fill: P.step2 }, { k: 'poly', pts: [[860, 1086], [2500, 1086], [2500, 1096], [860, 1096]], fill: P.stepHi, op: 0.45 },
    { k: 'poly', pts: [[1030, 1046], [2500, 1046], [2500, 1086], [1030, 1086]], fill: P.step3 }, { k: 'poly', pts: [[1030, 1046], [2500, 1046], [2500, 1056], [1030, 1056]], fill: P.stepHi, op: 0.4 }] });
  // altar + wax effigy bound in red cord (plant) + glyphs (cord, spear, flame) + heat/cord glow
  const g = (x, n) => [
    { k: 'glow', cx: x, cy: -82, r: 60, color: '#ffd060', op: 0.85, track: pre + 'g' + n },
    n === 1 ? { k: 'poly', pts: [[x - 24, -92], [x - 12, -72], [x, -92], [x + 12, -72], [x + 24, -92]], fill: 'none', stroke: '#ffe27a', sw: 5, op: 0.9 }
      : n === 2 ? { k: 'poly', pts: [[x, -108], [x + 7, -88], [x, -56], [x - 7, -88]], fill: '#ffe27a', op: 0.9 }
        : { k: 'poly', pts: [[x, -108], [x + 18, -78], [x + 8, -56], [x - 8, -56], [x - 18, -80]], fill: '#ffe27a', op: 0.9 }];
  const cordS = (pts, n) => ({ k: 'poly', pts, fill: 'none', stroke: '#ff3a3a', sw: 9, track: pre + 'c' + n, tyTrack: pre + 't' + n });
  const eff = P.burnt ? [
    { k: 'glow', cx: 0, cy: -154, r: 130, color: '#ff7a3a', op: 0.7, track: pre + 'ember' },
    { k: 'poly', pts: [[-90, -142], [-62, -184], [-36, -148], [-8, -186], [18, -150]], fill: 'none', stroke: '#eadcae', sw: 20 },
    { k: 'poly', pts: [[18, -150], [46, -182], [72, -150], [90, -158]], fill: 'none', stroke: '#1a1218', sw: 20 },
    { k: 'ell', cx: 96, cy: -160, rx: 17, ry: 12, fill: '#1a1218' }, { k: 'ell', cx: 96, cy: -162, rx: 4, ry: 5, fill: '#ff8a40', op: 0.8 },
    { k: 'ell', cx: 4, cy: -140, rx: 120, ry: 8, fill: '#2a1a20', op: 0.8 },
    cordS([[-70, -176], [-52, -140], [-34, -178], [-16, -142]], 1), cordS([[-4, -182], [12, -146], [28, -184], [44, -150]], 2), cordS([[56, -178], [72, -146], [90, -172], [104, -146]], 3),
    { k: 'glow', cx: -8, cy: -170, r: 70, color: '#ffb060', op: 1, track: pre + 'crack' },
    { k: 'poly', pts: [[-22, -204], [-6, -182], [-20, -164], [-2, -140]], fill: 'none', stroke: '#fff0c0', sw: 5, track: pre + 'crack' },
  ] : [
    { k: 'glow', cx: 0, cy: -152, r: 100, color: '#ff9a50', op: 0.7, track: pre + 'heat' },
    { k: 'poly', pts: [[-82, -142], [-58, -178], [-32, -146], [-4, -180], [24, -148], [52, -178], [78, -152]], fill: 'none', stroke: '#e0d6aa', sw: 16, op: 1, track: pre + 'effOn', syTrack: pre + 'melt', pivot: [0, -138] },
    { k: 'ell', cx: 88, cy: -156, rx: 15, ry: 11, fill: '#e0d6aa', op: 1, track: pre + 'effOn', syTrack: pre + 'melt', pivot: [0, -138] },
    { k: 'ell', cx: 92, cy: -158, rx: 3.5, ry: 5, fill: '#2a1810', track: pre + 'effOn', syTrack: pre + 'melt', pivot: [0, -138] },
    { k: 'glow', cx: 0, cy: -154, r: 84, color: '#ff2a2a', op: 0.5, track: pre + 'cordGlow' },
    { k: 'poly', pts: [[-66, -170], [-48, -138], [-30, -172], [-12, -140]], fill: 'none', stroke: '#e01c28', sw: 7, track: pre + 'c1', syTrack: pre + 'melt', pivot: [0, -138] },
    { k: 'poly', pts: [[-6, -178], [12, -142], [30, -176], [48, -146]], fill: 'none', stroke: '#e01c28', sw: 7, track: pre + 'c2', syTrack: pre + 'melt', pivot: [0, -138] },
    { k: 'poly', pts: [[40, -176], [56, -148], [70, -170], [82, -150]], fill: 'none', stroke: '#e01c28', sw: 7, track: pre + 'c3', syTrack: pre + 'melt', pivot: [0, -138] },
  ];
  out.push({ type: 'shape', x: ALX, y: ALY, scale: 1, z: 4, scene, shapes: [
    { k: 'ell', cx: 0, cy: 6, rx: 230, ry: 20, fill: '#000', op: 0.4 },
    { k: 'poly', pts: [[-200, 0], [200, 0], [176, -46], [-176, -46]], fill: P.alt1 }, { k: 'poly', pts: [[-200, 0], [-176, -46], [-160, -46], [-180, 0]], fill: P.stepHi, op: 0.35 },
    { k: 'poly', pts: [[-154, -46], [154, -46], [142, -124], [-142, -124]], fill: P.alt2 }, { k: 'poly', pts: [[-154, -46], [-142, -124], [-124, -124], [-134, -46]], fill: P.stepHi, op: 0.3 },
    { k: 'poly', pts: [[-176, -124], [176, -124], [186, -140], [-186, -140]], fill: P.alt3 },
    ...g(-80, 1), ...g(0, 2), ...g(80, 3), ...eff] });
  // toppled sphinx (far right) = the kid's hiding place; fallen head leans over the hollow
  out.push({ type: 'shape', x: 1900, y: 1262, scale: 1, z: 4.5, scene, shapes: [
    { k: 'ell', cx: 20, cy: 6, rx: 380, ry: 22, fill: '#000', op: 0.4 },
    { k: 'poly', pts: [[-190, 0], [-170, -120], [-60, -170], [120, -160], [330, -130], [380, -60], [370, 0]], fill: P.sph1 },
    { k: 'poly', pts: [[-170, -120], [-60, -170], [120, -160], [330, -130], [320, -116], [110, -142], [-56, -152], [-160, -108]], fill: P.stepHi, op: 0.4 },
    { k: 'poly', pts: [[-250, 0], [-250, -90], [-210, -150], [-130, -168], [-100, -110], [-110, 0]], fill: P.sph2 },
    { k: 'poly', pts: [[-250, -90], [-210, -150], [-130, -168], [-176, -120]], fill: P.stepHi, op: 0.4 },
    { k: 'ell', cx: -182, cy: -108, rx: 12, ry: 8, fill: '#06080e' }, { k: 'poly', pts: [[-190, -76], [-170, -68], [-196, -62]], fill: '#06080e' },
    { k: 'poly', pts: [[-300, 0], [-290, -34], [-240, -40], [-230, 0]], fill: P.sph1 }] });
  return out;
}
const PAL_N = { pre: '', water: '#04070c', waterHi: '#5a7ab0', sheen: 0.28, bank: '#2a344a', step1: '#1a2234', step2: '#202a40', step3: '#262f48', stepHi: '#6a82b0', alt1: '#232c40', alt2: '#2c364e', alt3: '#38425c', sph1: '#1c2436', sph2: '#222c42', burnt: false };
const PAL_D = { pre: 'd', water: '#06080e', waterHi: '#ffd8a0', sheen: 0.22, bank: '#5a4a52', step1: '#4a3e50', step2: '#5a4a58', step3: '#6a5662', stepHi: '#ffd8a8', alt1: '#4a3e50', alt2: '#5c4c5c', alt3: '#6c5a68', sph1: '#44384c', sph2: '#52445a', burnt: true };
pushP(...karnakProps(NILE, PAL_N), ...karnakProps(DAWN, PAL_D));

// ---- story props: scarab, goat carts, gauntlet, effigy in Thor's hand, hiding-place flashlight/scarf/boots/hand, dawn team + eye
const goat = (x, y, a) => [
  { k: 'poly', pts: [[x - 80, y - 10], [x - 70, y - 70], [x + 40, y - 74], [x + 62, y - 50], [x + 54, y - 10]], fill: '#eef2fb' },                      // body
  { k: 'poly', pts: [[x + 40, y - 74], [x + 70, y - 112], [x + 108, y - 104], [x + 112, y - 78], [x + 62, y - 50]], fill: '#f6f8ff' },               // neck + head
  { k: 'poly', pts: [[x + 70, y - 108], [x + 60, y - 150], [x + 84, y - 116]], fill: '#c8b078' }, { k: 'poly', pts: [[x + 96, y - 104], [x + 100, y - 148], [x + 112, y - 100]], fill: '#c8b078' },
  { k: 'poly', pts: [[x + 106, y - 78], [x + 124, y - 56], [x + 100, y - 60]], fill: '#d8dff0' }, { k: 'ell', cx: x + 98, cy: y - 92, rx: 5, ry: 5, fill: '#14182a' },
  { k: 'poly', pts: [[x - 60, y - 10], [x - 52, y + 56], [x - 38, y + 56], [x - 36, y - 10]], fill: '#b8c2dc' }, { k: 'poly', pts: [[x + 30, y - 10], [x + 40, y + 56], [x + 54, y + 56], [x + 50, y - 10]], fill: '#b8c2dc' },
  { k: 'poly', pts: [[x - 80, y - 60], [x - 112, y - 46], [x - 84, y - 36]], fill: '#eef2fb' }].map((q) => Object.assign({}, q, { track: a }));
const cartShapes = (a) => [
  { k: 'glow', cx: 60, cy: -60, r: 200, color: '#bfe6ff', op: 0.35 },
  { k: 'poly', pts: [[-460, -20], [-250, -140], [-200, -90], [-420, 10]], fill: '#cfeaff', op: 0.7 }, { k: 'poly', pts: [[-520, -120], [-300, -170], [-280, -150], [-500, -100]], fill: '#9fd8ff', op: 0.7 },
  { k: 'poly', pts: [[-130, -40], [100, -40], [120, -150], [-150, -150]], fill: '#7a5436' }, { k: 'poly', pts: [[-150, -150], [120, -150], [114, -130], [-146, -130]], fill: '#e0b860' }, { k: 'poly', pts: [[-130, -40], [100, -40], [96, -58], [-126, -58]], fill: '#4a3220' },
  { k: 'ell', cx: -70, cy: 0, rx: 52, ry: 52, fill: '#2a2230' }, { k: 'ell', cx: -70, cy: 0, rx: 36, ry: 36, fill: 'none', stroke: '#e8d8b0', sw: 8 }, { k: 'poly', pts: [[-70, -50], [-62, 50], [-78, 50]], fill: '#e8d8b0' }, { k: 'poly', pts: [[-120, -8], [-20, 8], [-20, -8], [-120, 8]], fill: '#e8d8b0' },
  { k: 'ell', cx: 50, cy: 0, rx: 52, ry: 52, fill: '#2a2230' }, { k: 'ell', cx: 50, cy: 0, rx: 36, ry: 36, fill: 'none', stroke: '#e8d8b0', sw: 8 }, { k: 'poly', pts: [[50, -50], [58, 50], [42, 50]], fill: '#e8d8b0' }, { k: 'poly', pts: [[0, -8], [100, 8], [100, -8], [0, 8]], fill: '#e8d8b0' },
  { k: 'poly', pts: [[110, -100], [330, -80], [330, -70], [110, -88]], fill: '#e0b860' },
  ...goat(180, -10, 'x').map((q) => { const { track, ...r } = q; return r; }), ...goat(330, -10, 'x').map((q) => { const { track, ...r } = q; return r; })].map((q) => Object.assign({}, q, { track: a }));
const bounds = (a, b) => [T(a), T(b)];
pushP(
  { type: 'shape', x: 0, y: 0, scale: 1.5, z: 4, scene: NILE, vis: [bounds(33.2, 35.0)], xTrack: 'cartX', yTrack: 'cartY', shapes: cartShapes('cartA') },
  { type: 'shape', x: 0, y: 0, scale: 1.2, z: 4, scene: NILE, vis: [bounds(49.7, 51.7)], xTrack: 'cart2X', yTrack: 'cart2Y', shapes: cartShapes('cart2A') },
  // golden scarab guiding the kid
  { type: 'shape', x: 0, y: 0, scale: 1, z: 3.2, scene: NILE, vis: [bounds(17.3, 26.3)], xTrack: 'scX', yTrack: 'scY', shapes: [
    { k: 'glow', cx: 0, cy: 0, r: 70, color: '#ffd45a', op: 0.9, flick: 0.3 }, { k: 'ell', cx: 0, cy: 0, rx: 13, ry: 9, fill: '#ffcf3a' }, { k: 'ell', cx: 8, cy: -2, rx: 6, ry: 6, fill: '#a8741a' }, { k: 'poly', pts: [[-6, -6], [-16, -16], [-2, -10]], fill: '#ffe48a' }] },
  // iron glove torn off by the fangs, tumbling into the river
  { type: 'shape', x: 0, y: 0, scale: 1, z: 4, scene: NILE, vis: [bounds(76.9, 78.3)], xTrack: 'glvX', yTrack: 'glvY', rotTrack: 'glvR', shapes: [
    { k: 'poly', pts: [[-22, -26], [22, -26], [26, 14], [-18, 22]], fill: '#8a94aa' }, { k: 'poly', pts: [[-22, -26], [22, -26], [18, -16], [-18, -16]], fill: '#c6cee0' }, { k: 'poly', pts: [[22, -14], [40, -10], [38, 4], [24, 2]], fill: '#8a94aa' }, { k: 'glow', cx: 0, cy: 0, r: 46, color: '#bfe6ff', op: 0.5 }] },
  // wax effigy + red cord wound on Thor's bare hand (attached to his hand marker)
  { type: 'shape', x: 1200, y: 900, scale: 1, z: 6, scene: NILE, vis: [bounds(96.7, 105.9)], attach: { actor: 'thor', marker: 'hand' }, shapes: [
    { k: 'glow', cx: 0, cy: 0, r: 100, color: '#ff4a30', op: 0.7, track: 'eh' },
    { k: 'poly', pts: [[-40, 8], [-24, -22], [-8, 6], [10, -24], [26, 4], [42, -20]], fill: 'none', stroke: '#e0d6aa', sw: 12, syTrack: 'melt2', pivot: [0, 18] },
    { k: 'ell', cx: 0, cy: 14, rx: 34, ry: 22, fill: 'none', stroke: '#e01c28', sw: 8 }, { k: 'ell', cx: 0, cy: 14, rx: 26, ry: 16, fill: 'none', stroke: '#ff5a50', sw: 6 }, { k: 'glow', cx: 0, cy: 6, r: 60, color: '#ffb070', op: 0.8, track: 'eh2' }] },
  // hiding place: flashlight (flicker / roll / dark / relight), red scarf corner, boots, small hand
  { type: 'shape', x: SPX - 30, y: 1268, scale: 1, z: 4.8, scene: NILE, vis: [bounds(83.9, 89.2), bounds(113.3, 121.0)], xTrack: 'flx', rotTrack: 'flrot', shapes: [
    { k: 'poly', pts: [[-520, -20], [-70, -22], [-70, 22], [-520, 120]], fill: '#fff0aa', op: 0.34, track: 'fl', flick: 0.4 }, { k: 'glow', cx: -76, cy: 0, r: 150, color: '#ffe9a0', op: 0.9, track: 'fl', flick: 0.5 },
    { k: 'poly', pts: [[-44, -12], [44, -12], [44, 12], [-44, 12]], fill: '#8a94b8' }, { k: 'poly', pts: [[-34, -20], [-70, -28], [-70, 28], [-34, 20]], fill: '#cdd6ee' }, { k: 'poly', pts: [[14, -12], [28, -12], [28, 12], [14, 12]], fill: '#c4121f' }, { k: 'ell', cx: -70, cy: 0, rx: 7, ry: 24, fill: '#fff6c8', track: 'fl' }] },
  { type: 'shape', x: SPX + 60, y: 1272, scale: 1, z: 4.9, scene: NILE, vis: [bounds(113.3, 121.0)], shapes: [{ k: 'poly', pts: [[0, 0], [38, -34], [74, -18], [60, 6]], fill: '#c4121f' }, { k: 'poly', pts: [[0, 0], [38, -34], [46, -26], [14, 2]], fill: '#e8404a', op: 0.7 }] },
  { type: 'shape', x: SPX + 140, y: 1272, scale: 1, z: 4.9, scene: NILE, vis: [bounds(113.4, 115.4)], txTrack: 'bootX', shapes: [
    { k: 'poly', pts: [[-60, 0], [-56, -70], [-16, -74], [-6, -20], [34, -14], [40, 0]], fill: '#1e1a22' }, { k: 'poly', pts: [[-60, 0], [-56, -70], [-46, -70], [-50, 0]], fill: '#4a4a62', op: 0.5 },
    { k: 'poly', pts: [[-180, 0], [-176, -70], [-136, -74], [-126, -20], [-86, -14], [-80, 0]], fill: '#1e1a22' }] },
  { type: 'shape', x: SPX - 90, y: 1262, scale: 1, z: 4.95, scene: NILE, vis: [bounds(119.0, 120.9)], shapes: [
    { k: 'poly', pts: [[10, -6], [4, -34], [20, -52], [48, -50], [60, -30], [70, -8], [40, 10]], fill: '#e8c0a0' }, { k: 'poly', pts: [[40, -54], [58, -66], [66, -52], [50, -40]], fill: '#e8c0a0' }, { k: 'poly', pts: [[10, -6], [4, -34], [14, -34], [20, -6]], fill: '#f4d6b8', op: 0.7 }, { k: 'glow', cx: 40, cy: -28, r: 80, color: '#ffe9a0', op: 0.6 }] },
  // dawn (fake peace): archaeology team far away (tiny silhouettes) + eye under the black water + ripples
  { type: 'shape', x: 760, y: 1075, scale: 1, z: 0.3, scene: DAWN, shapes: [
    ...[0, 46, 96, 150].map((x, i) => ({ k: 'poly', pts: [[x - 8, 0], [x - 6, -44 - (i % 2) * 6], [x - 14, -52], [x - 2, -62], [x + 10, -52], [x + 4, -44], [x + 8, 0]], fill: '#201826' })),
    { k: 'poly', pts: [[190, 0], [214, -50], [238, 0]], fill: '#7a5a48' }, { k: 'glow', cx: 214, cy: -20, r: 60, color: '#ffc870', op: 0.5 }] },
  { type: 'shape', x: 260, y: 1190, scale: 1.1, z: 0.4, scene: DAWN, shapes: [
    { k: 'ell', cx: 0, cy: 10, rx: 420, ry: 90, fill: '#02030a', op: 0.9, track: 'eyeO' },
    { k: 'glow', cx: 0, cy: 0, r: 340, color: '#8a4ae0', op: 0.85, track: 'eyeO' },
    { k: 'poly', pts: [[-230, 6], [-120, -70], [0, -96], [120, -70], [230, 6], [120, 52], [0, 70], [-120, 52]], fill: '#2a1648', track: 'eyeO', syTrack: 'eyeO', pivot: [0, 0] },
    { k: 'poly', pts: [[-200, 4], [-110, -58], [0, -80], [110, -58], [200, 4], [110, 44], [0, 58], [-110, 44]], fill: '#d89a28', track: 'eyeO', syTrack: 'eyeO', pivot: [0, 0] },
    { k: 'poly', pts: [[-150, 2], [-80, -40], [0, -56], [80, -40], [150, 2], [80, 32], [0, 42], [-80, 32]], fill: '#ffd860', track: 'eyeO', syTrack: 'eyeO', pivot: [0, 0] },
    { k: 'ell', cx: 0, cy: 0, rx: 20, ry: 62, fill: '#05020a', track: 'eyeO', syTrack: 'eyeO', pivot: [0, 0] },
    { k: 'poly', pts: [[-250, -4], [-130, -96], [0, -128], [130, -96], [250, -4], [130, -72], [0, -104], [-130, -72]], fill: '#3a2262', track: 'eyeO', syTrack: 'eyeO', pivot: [0, 0] },
    { k: 'ell', cx: -36, cy: -30, rx: 9, ry: 6, fill: '#ffffff', op: 0.9, track: 'eyeO' },
    { k: 'poly', pts: [[0, -300], [20, -28], [0, -6], [-20, -28]], fill: '#fff0c0', op: 0.85, track: 'star' }, { k: 'poly', pts: [[-300, 0], [-26, -16], [300, 0], [26, 16]], fill: '#fff0c0', op: 0.8, track: 'star' }] },
  { type: 'shape', x: 260, y: 1190, scale: 1.1, z: 0.35, scene: DAWN, shapes: [0, 1, 2].map((i) => ({ k: 'ell', cx: 0, cy: 0, rx: 300, ry: 38, fill: 'none', stroke: '#ffe8c0', sw: 5 + i, op: 1, track: 'ripO' + i, sxTrack: 'rip' + i, syTrack: 'rip' + i, pivot: [0, 0] })) },
  { type: 'shape', x: 0, y: 1190, scale: 1, z: 0.36, scene: DAWN, shapes: [[-280, 70, 150], [-120, -30, 110], [40, 120, 170], [-200, 190, 130], [-20, 260, 120], [-330, 20, 90]].map(([x, y, w], i) => ({ k: 'poly', pts: [[x - w, y], [x, y - 7], [x + w, y], [x, y + 7]], fill: '#ffe8c0', op: 0.75, txTrack: 'upX', txK: 0.6 + (i % 3) * 0.3 })) },
);

// ---------------------------------------------------------------- TRACKS (script time)
TR('rise', 0, 0.01, 1); TRr('rise', STORY - 0.05, STORY - 0.04, 0); TR('rise', 46.2, 47.0, 1, 'out'); TR('rise', 109.6, 111.4, 0, 'inOut');
TR('cf', 0, 0.01, 1); TRr('cf', STORY - 0.05, STORY - 0.04, 0); TR('cf', 28.2, 29.6, 1, 'out'); TR('cf', 109.6, 111.4, 0, 'inOut');
tl.tracks.cd = [{ t0: 0, t1: 0.01, v: 0 }, { t0: 4.7, t1: 6.0, v: 1, ease: 'out' }, { t0: OPEN.monsterIntro[1] + 0.3, t1: OPEN.monsterIntro[1] + 0.31, v: 0 }];
// hook: all coils up behind the clash; carts
TR('cartA', 0, 0.01, 0); TR('cartA', 33.3, 33.31, 1); TR('cartA', 34.4, 35.0, 0); TR('cartX', 0, 0.01, 2000); TR('cartX', 33.2, 33.7, 1300, 'out'); TR('cartX', 33.7, 34.8, 880, 'in'); TR('cartY', 0, 0.01, -500); TR('cartY', 33.2, 33.7, 1000, 'in'); TR('cartY', 33.7, 34.8, 980);
TR('cart2A', 0, 0.01, 0); TR('cart2A', 49.8, 49.81, 1); TR('cart2A', 51.3, 51.6, 0); TR('cart2X', 0, 0.01, 1700); TR('cart2X', 49.8, 51.5, -300, 'inOut'); TR('cart2Y', 0, 0.01, 880); TR('cart2Y', 49.8, 51.5, 960);
TR('scX', 0, 0.01, 1000); TR('scX', 17.4, 19.2, 1280, 'inOut'); TR('scX', 19.2, 21.0, 1390, 'inOut'); TR('scX', 21.0, 24.6, 1390); TR('scX', 24.6, 25.4, 1400);
TR('scY', 0, 0.01, 1010); TR('scY', 17.4, 19.2, 1000, 'inOut'); TR('scY', 19.2, 21.0, 1010); TR('scY', 24.6, 25.4, 1050);
TR('glvX', 0, 0.01, 1040); TR('glvX', 76.9, 77.9, 340, 'out'); TR('glvY', 0, 0.01, 920); TR('glvY', 76.9, 77.3, 740, 'out'); TR('glvY', 77.3, 77.9, 1300, 'in'); TR('glvR', 0, 0.01, 0); TR('glvR', 76.9, 77.9, 720);
// altar glyph sequence (#18), cord strands (#17..#20), heat, melt (#63), burnt
TR('g1', 0, 0.01, 0); TR('g1', 22.9, 23.2, 1); TR('g1', 25.0, 25.6, 0.2); TR('g2', 0, 0.01, 0); TR('g2', 23.4, 23.7, 1); TR('g2', 25.0, 25.6, 0.2); TR('g3', 0, 0.01, 0); TR('g3', 23.9, 24.2, 1); TR('g3', 25.0, 25.6, 0.2);
TR('heat', 0, 0.01, 0.15); TR('heat', 21.0, 21.6, 0.7); TR('heat', 26.4, 28.2, 1); TR('cordGlow', 0, 0.01, 0.2); TR('cordGlow', 26.5, 26.8, 1); TR('cordGlow', 28.2, 37.2, 0.35); TR('cordGlow', 93.0, 94.8, 1, 'inOut');
TR('c1', 0, 0.01, 1); TR('c2', 0, 0.01, 1); TR('c3', 0, 0.01, 1); TR('c3', 26.4, 26.46, 0.15); TR('c3', 26.46, 26.52, 0.9); TR('c3', 26.52, 26.6, 0.0);
TR('effOn', 0, 0.01, 1); TR('effOn', 96.6, 96.9, 0);
TR('eh', 0, 0.01, 0.4); TR('eh', 100.4, 103.8, 0.8); TR('eh2', 0, 0.01, 0.2); TR('eh2', 102.0, 103.8, 0.4); TR('eh2', 103.9, 104.6, 1.4); TR('eh2', 105.6, 106.0, 0); TR('melt2', 0, 0.01, 1); TR('melt2', 103.9, 105.5, 0.12, 'in');
// kid's flashlight: flickers when hit (#52), rolls and dies (#53), relights (#71)
{ TR('fl', 0, 0.01, 0); TR('fl', 83.9, 84.0, 1); let t = 84.0; for (; t < 85.6; t += 0.14) TR('fl', t, t + 0.05, Math.floor(t * 100) % 3 === 0 ? 0.2 : 1); TR('fl', 85.6, 86.0, 0.7); TR('fl', 86.9, 87.1, 0); TR('fl', 118.9, 119.1, 0.3); TR('fl', 119.1, 119.3, 1); TR('fl', 119.4, 119.55, 0.3); TR('fl', 119.55, 120.3, 1); }
TR('flx', 0, 0.01, 0); TR('flx', 85.8, 86.8, -120, 'out'); TR('flx', 113.0, 113.01, 0); TR('flrot', 0, 0.01, 0); TR('flrot', 85.8, 86.8, -420, 'out'); TR('flrot', 113.0, 113.01, -90);
TR('bootX', 0, 0.01, -420); TR('bootX', 113.5, 115.0, -40, 'out');
// dawn: eye under black water, star glint, ripples against the current
TR('eyeO', 0, 0.01, 0.02); TR('eyeO', 134.6, 136.4, 1, 'inOut'); TR('star', 0, 0.01, 0); TR('star', 136.4, 136.5, 1); TR('star', 136.5, 137.4, 0);
for (let i = 0; i < 3; i++) { TR('rip' + i, 0, 0.01, 0.1); TR('rip' + i, 131.0 + i * 0.9, 137.0 + i * 0.9, 1.8, 'out'); TR('ripO' + i, 0, 0.01, 0); TR('ripO' + i, 131.0 + i * 0.9, 131.6 + i * 0.9, 1); TR('ripO' + i, 131.6 + i * 0.9, 137.0 + i * 0.9, 0.15); }
TR('upX', 0, 0.01, -260); TR('upX', 130.5, 134.5, 420, 'inOut');
// dawn altar: burnt effigy, the leftover cords retie and snap one by one (#75)
TR('dember', 0, 0.01, 0.5); TR('dember', 129.0, 133.0, 1, 'inOut'); TR('dc1', 0, 0.01, 1); TR('dc2', 0, 0.01, 1); TR('dc3', 0, 0.01, 1); TR('dcrack', 0, 0.01, 0); TR('dcrack', 132.0, 133.2, 1, 'out');
for (const n of [1, 2, 3]) { TR('dt' + n, 0, 0.01, 0); for (let k = 0; k < 10; k++) TR('dt' + n, 129.0 + n * 0.3 + k * 0.17, 129.0 + n * 0.3 + k * 0.17 + 0.09, k % 2 ? -10 : 8); TR('dt' + n, 131.2, 131.3, 0); }
for (const [n, a] of [[1, 130.0], [2, 130.8], [3, 131.6]]) { TR('dc' + n, a, a + 0.25, 0.3); TR('dc' + n, a + 0.25, a + 0.45, 1); TR('dc' + n, a + 0.45, a + 0.55, 0.0); }
tl.tracks.dg1 = [{ t0: 0, t1: 0.01, v: 0.12 }]; tl.tracks.dg2 = [{ t0: 0, t1: 0.01, v: 0.12 }]; tl.tracks.dg3 = [{ t0: 0, t1: 0.01, v: 0.12 }];

// ================================================================ 0. OPENING (kit): hook text + glitch, 3 split-roll instances, intro plates, VS + CTA
const kitCfg = Object.assign({}, OPEN, {
  monster: { kind: 'apep', label: 'APEP', sub: 'SERPENT OF CHAOS', title: 'EGYPTIAN SERPENT OF CHAOS', domain: 'duat', color: '#b07aff', glow: '#3a1a7a', card: { fx: 10, fy: 255, fscale: 0.4, idle: 'idle-card' }, pillar: { x: 1030, y: 1130, w: 150 } },
  guardian: { kind: 'thor', label: 'THOR', sub: 'GOD OF THUNDER', title: 'NORSE GOD OF THUNDER', domain: 'thrudheim', color: '#8ad0ff', glow: '#27367c', card: { fy: 270, fscale: 0.5 }, pillar: { x: 940, y: 1120, w: 150 } },
});
const TK = kit.opening(tl, kitCfg);
console.log('CAPTIONS_CUTS=' + TK.cuts.map((x) => x.toFixed(2)).join(','));
const [mi0, mi1] = OPEN.monsterIntro, [gi0, gi1] = OPEN.guardianIntro;

// actors visibility
tl.actors.apep.vis = [[0, 2.95], [mi0 - 0.15, TK.emerge.L[0] + 0.3], [T(28.2) - 0.05, T(73.2)], [T(74.8), T(113.0)]];
tl.actors.apepB.vis = [[T(73.2), T(78.0)]];
tl.actors.apepF.vis = [[T(73.2), T(78.0)]];
tl.actors.thor.vis = [[0, 2.95], [gi0 - 0.05, TK.emerge.R[0] + 0.45], [T(33.5), T(123.8)]];
tl.actors.kid.vis = [[T(17.4) - 0.05, T(35.4) + 1.3], [T(123.8) - 0.1, T(125.4) + 0.02]];

// ---- HOOK (0-3 s): real frames from the fight (#56 pillar, #45 gaze eye, #60 clash); no narration
Ar('apep', 'hypno-gaze', 0, 2.95, { x: AX, y: FY, scale: AS, flip: 1, pose: { eyeGlow: 1.8 } });
Ar('thor', 'belt-power', 0, 2.95, { x: TX0, y: FY, scale: TS, flip: -1, aura: [1, 1.6], pose: { eyeGlow: 2.2 } });
Sr(0, 'low', { scene: NILE, actor: 'thor', dx: -60, zoom: 1.05, ground: 0.86, push: 1.14, pan: [26, -16], hand: 3 });
FXr('pillar', 0.0, { x: TX0 + 190, y: FY, w: 170, h: 1800, color: '#bfe6ff', dur: 0.9 }); tl.shake.push({ t0: 0.02, dur: 0.6, amp: 14 }); tl.flash.push({ t0: 0.02, dur: 0.18, amp: 0.8, color: '#e8f6ff' });
Sr(1.0, 'ecu', { actor: 'apep', at: 'eye', zoom: 1.5, push: 1.22, pan: [-14, 6] }); FXr('glint', 1.1, { actor: 'apep', at: 'eye', color: '#c090ff', r: 190, dur: 0.6 });
Sr(2.0, 'low', { actor: 'thor', dx: -300, zoom: 0.66, ground: 0.84, push: 1.12, pan: [30, 14], dutch: -4 });
FXr('beam-clash', 1.9, { dur: 1.1, x: 660, y: 340, x2: 1060, y2: 700, colorL: '#a040ff', colorR: '#9fd8ff', w: 110, amp: 0.1, freq: 5.5 });
tl.shake.push({ t0: 2.0, dur: 0.8, amp: 16 });
Sr(3.0, 'wide', { scene: 'domain-duat', cx: 540, cy: 900, zoom: 1.0, push: 1.04, pan: [10, 0] });   // split-roll 1 placeholder

// ---- INTRO L: APEP in Duat (real seconds)
const AIX = 330, AIY = 1130, AIS = 2.1;
Ar('apep', 'rise-from-sand', mi0, mi0 + 1.3, { x: [AIX, AIX], y: [AIY, AIY], scale: AIS, flip: 1, clipY: AIY + 1, pose: { eyeGlow: 1.6 } });
Ar('apep', 'talk', mi0 + 1.3, mi0 + 3.2, { voice: 'apep', hypno: 0.2, pose: { hood: 1 } });
Ar('apep', 'hypno-gaze', mi0 + 3.2, mi0 + 4.4, {});
Ar('apep', 'talk', mi0 + 4.4, mi1 + 0.35, { voice: 'apep', hypno: 0.2, pose: { hood: 1 } });
Sr(mi0, 'low', { scene: 'domain-duat', actor: 'apep', dx: 520, zoom: 0.62, ground: 0.86, push: 1.14, pan: [-30, 16] });
Sr(mi0 + 1.6, 'cu', { actor: 'apep', fill: 0.72, push: 1.16, pan: [24, -12], dutch: 6 });
Sr(mi0 + 3.2, 'ecu', { actor: 'apep', at: 'eye', zoom: 1.7, push: 1.25, pan: [-16, 6], ...whip(-1, 0.2) });
FXr('glint', mi0 + 3.45, { actor: 'apep', at: 'eye', color: '#b07aff', r: 190, dur: 0.6 });
Sr(mi0 + 4.5, 'wide', { cx: 700, cy: 700, zoom: 0.6, push: 1.14, pan: [0, -26], ...whip(1, 0.2) });
FXr('orbs', mi0 + 4.7, { x: AIX + 700, y: 560, x2: 1250, y2: 420, n: 4, color: '#9a5aff', arc: 200 });
Sr(TK.emerge.L[0], 'wide', { scene: 'domain-duat', cx: 560, cy: 900, zoom: 1.0, push: 1.04, pan: [8, 0] });     // split-roll 2 placeholder

// ---- INTRO R: THOR in Thrudheim
const TIX = 640, TIY = 1120, TIS = 0.86;
Ar('thor', 'land-hero', gi0 - 0.05, gi0 + 1.3, { x: [TIX, TIX], y: [TIY, TIY], scale: TIS, flip: -1, pose: { eyeGlow: 2.0 } });
Ar('thor', 'talk', gi0 + 1.3, gi0 + 4.4, { voice: 'thor', pose: { eyeGlow: 2.4, brow: 1 } });
Ar('thor', 'swing', gi0 + 4.4, gi1 + 0.3, { pose: { eyeGlow: 2.2 } });
Sr(gi0, 'low', { scene: 'domain-thrudheim', actor: 'thor', zoom: 1.25, ground: 0.86, push: 1.14, pan: [30, 14] });
Sr(gi0 + 1.7, 'cu', { actor: 'thor', fill: 0.62, push: 1.15, pan: [-22, -10], dutch: -5 });
Sr(gi0 + 3.2, 'ecu', { actor: 'thor', at: 'eye', zoom: 4.4, push: 1.25, pan: [16, 4], ...whip(1, 0.2) });
FXr('glint', gi0 + 3.4, { actor: 'thor', at: 'eye', color: '#7ad8ff', r: 130, dur: 0.6 });
Sr(gi0 + 4.5, 'wide', { cx: 580, cy: 900, zoom: 0.92, push: 1.14, pan: [0, -24], ...whip(-1, 0.2) });
FXr('orbs', gi0 + 4.7, { x: TIX - 120, y: 560, x2: -100, y2: 520, n: 4, color: '#9fd8ff', arc: 220 }); tl.flash.push({ t0: gi0 + 4.65, dur: 0.1, amp: 0.6, color: '#e8f6ff' });
Sr(TK.emerge.R[0], 'wide', { scene: 'domain-thrudheim', cx: 580, cy: 900, zoom: 1.0, push: 1.04, pan: [-8, 0] });   // VS / split-roll 3 placeholder

// ================================================================ 1. STORY on ONE battlefield (domain karnak-nile)
tl.cinema.push([T(26.4), T(110.4)]);                                                  // letterbox in the action
tl.embers.push([STORY, T(111.6), '#8ab4ff'], [T(111.6), T(125.4), '#ffd8a0'], [T(125.4), D, '#ffb070']);

// ---- kid: scarab -> flooded hall -> altar (cord cracks) -> Apep erupts -> Thor blocks -> kid runs to the sphinx (hidden for the whole 1v1)
A('kid', 'walk', 17.4, 19.2, { x: [820, 1000], y: 1150, scale: 0.8, flip: 1, speed: 1.3 });
A('kid', 'walk', 19.2, 24.6, { x: [1000, 1010], y: 1160, scale: 0.8, flip: 1, speed: 1.0 });
A('kid', 'idle-scared', 24.6, 26.4, { x: [1010, 1010], y: 1160, scale: 0.8, flip: 1, pose: { aR: 100, lookX: 0.6, beam: 1.6 } });
A('kid', 'gasp', 26.4, 28.2, {});
A('kid', 'scared-back', 28.2, 30.0, { x: [1010, 1470], y: [1160, 1190], flip: 1 });
A('kid', 'cower', 30.0, 35.4, { x: [1470, 1470], y: 1190, flip: -1 });
const fleeEnd = kit.kidFlee(tl, { actor: 'kid', t: T(35.4), dur: 1.25, x0: 1480, x1: 2300, y: 1190, scale: 0.8 });
Ar('kid', 'talk', T(123.8), T(125.4), { voice: 'kid', x: [SPX - 40, SPX - 40], y: [1262, 1262], scale: 0.9, flip: 1, z: 5, pose: { beam: 0.3 } });
Ar('kid', 'idle-scared', T(125.4), T(125.4) + 0.2, { x: [SPX - 40, SPX - 40], y: [1262, 1262], scale: 0.9, flip: 1 });

// ---- Apep + Thor cues
A('apep', 'rise-from-sand', 28.2, 29.6, { x: [AX, AX], y: [FY, FY], scale: AS, flip: 1, clipY: FY + 1, pose: Object.assign({ eyeGlow: 1.6 }, APOSE) });
A('apep', 'roar', 29.6, 31.8, {});
A('apep', 'strike', 31.8, 33.2, { reach: 560, rear2: 0.4 });
A('apep', 'hurt', 33.6, 34.8, {});
A('apep', 'hypno-gaze', 34.8, 39.9, {});
A('apep', 'hypno-gaze', 39.9, 42.5, {});
A('apep', 'recoil', 42.5, 43.8, {});
A('apep', 'hypno-gaze', 43.8, 46.2, {});
A('apep', 'roar', 46.2, 48.3, {});
A('apep', 'hypno-gaze', 48.3, 54.8, {});
A('apep', 'recoil', 55.0, 56.6, {});
A('apep', 'hypno-gaze', 56.6, 58.8, { pose: { eyeGlow: 1.7 } });
A('apep', 'roar', 58.8, 62.0, {});
A('apep', 'hypno-gaze', 62.0, 66.0, { pose: { eyeGlow: 2.6 } });
A('apep', 'roar', 66.0, 68.0, { pose: { eyeGlow: 2.2 } });
A('apep', 'recoil', 68.0, 69.8, {});
A('apep', 'hypno-gaze', 69.8, 73.2, {});
A('apep', 'strike', 74.8, 76.6, { reach: 345, rear2: 0.67, z: 2.5 });
A('apep', 'recoil', 76.6, 78.2, {});
A('apep', 'hypno-gaze', 78.2, 80.8, {});
A('apep', 'talk', 80.8, 82.0, { voice: 'apep' });
A('apep', 'strike', 82.0, 83.6, { reach: 300, rear2: 0.5 });
A('apep', 'hypno-gaze', 83.6, 94.0, {});
A('apep', 'roar', 94.0, 105.0, { pose: { jaw: 0.95 } });
A('apep', 'hurt', 103.8, 105.6, {});
A('apep', 'roar', 105.6, 107.0, { pose: { eyeGlow: 2.4 } });
A('apep', 'recoil', 107.0, 109.8, { pose: { eyeGlow: 0.5 } });
A('apep', 'sink', 110.0, 112.6, { clipY: FY + 1 });
// squeeze (#46): two Apep layers around Thor
const SQA = { wrapX: WRAPX, wrapY: 40, wrapR: 80, wrapH: 150, coilLift: 320, turns: 1.25, headRot: -5 };
A('apepB', 'coil-squeeze', 73.2, 78.0, Object.assign({ layer: 1 }, SQA));
A('apepF', 'coil-squeeze', 73.2, 74.8, Object.assign({ layer: 2 }, SQA)); A('apepF', 'coil-squeeze', 74.8, 78.0, Object.assign({ layer: 3, age: 1.6 }, SQA));

A('thor', 'land-hero', 33.5, 34.4, { x: [1130, 1130], y: [FY, FY], scale: TS, flip: -1, pose: { eyeGlow: 2.0 } });
A('thor', 'block', 34.4, 35.6, {});
A('thor', 'idle', 35.6, 39.0, { x: [1130, TX0], pose: { eyeGlow: 1.6 } });
A('thor', 'throw-hammer', 40.1, 41.9, { pose: { eyeGlow: 2.0 } });
A('thor', 'catch-hammer', 44.2, 46.2, {});
A('thor', 'recoil', 46.2, 47.6, {});
A('thor', 'run', 47.8, 49.8, { x: [TX0, 840], speed: 2.4 });
A('thor', 'run', 49.8, 51.4, { x: [840, 1000], speed: 2.4 });
A('thor', 'lightning-call', 51.6, 55.2, { x: [1000, 1000], pose: { eyeGlow: 2.4 } });
A('thor', 'idle', 55.2, 62.2, { x: [1000, TX0], pose: { eyeGlow: 1.8 } });
A('thor', 'recoil', 62.2, 64.2, { x: [TX0, 1190] });
A('thor', 'swing', 64.2, 66.0, { x: [1190, 1160], pose: { eyeGlow: 2.2 } });
A('thor', 'lightning-call', 66.0, 68.6, { x: [1160, 1160], pose: { eyeGlow: 2.6 } });
A('thor', 'recoil', 68.0, 69.4, { x: [1160, 1230] });
A('thor', 'kneel', 69.6, 71.2, { x: [1230, 1230], pose: { eyeGlow: 1.8 } });
A('thor', 'strangled', 72.4, 74.8, { x: [SQ, SQ], pose: { eyeGlow: 2.2 } });
A('thor', 'strangled', 74.8, 76.8, { pose: { venom: 0.8, eyeGlow: 2.2 } });
A('thor', 'stagger-venom', 76.8, 80.4, { x: [SQ, TEND], pose: { venom: 0.9, eyeGlow: 2.0 } });
A('thor', 'kneel', 80.4, 89.4, { x: [TEND, TEND], pose: { venom: 0.9, eyeGlow: 1.2 } });
A('thor', 'belt-power', 89.4, 93.0, { aura: [1, 1.7], pose: { venom: 0.4, eyeGlow: 2.6 } });
A('thor', 'walk', 93.0, 96.6, { x: [TEND, 1340], speed: 0.9, pose: { venom: 0.4, eyeGlow: 2.2 } });
A('thor', 'idle', 96.6, 98.4, { x: [1340, 1340], pose: { venom: 0.4, eyeGlow: 2.2, aR: [60, 70] } });
A('thor', 'lightning-call', 98.4, 105.6, { x: [1340, 1200], pose: { venom: 0.4, eyeGlow: 3.0 } });
A('thor', 'talk', 101.9, 103.8, { voice: 'thor', pose: { venom: 0.4, eyeGlow: 2.8, aR: [172, 178], aL: [150, 165], hAng: -2 } });
A('thor', 'lightning-call', 103.8, 108.4, { x: [1200, 1130], pose: { venom: 0.4, eyeGlow: 3.2 } });
A('thor', 'idle', 108.4, 111.6, { x: [1130, 1130], pose: { venom: 0.6, eyeGlow: 0.8, head: 8, aR: [8, -4], aL: [-4, 0] } });
A('thor', 'walk', 111.6, 115.2, { x: [1130, 1560], speed: 0.7, pose: { venom: 0.6, eyeGlow: 1.0 } });
A('thor', 'lightning-call', 115.2, 118.6, { x: [1560, 1560], pose: { venom: 0.6, eyeGlow: 1.8, crackle: 0.4 } });
A('thor', 'talk', 118.6, 123.8, { x: [1560, 1560], voice: 'thor', pose: { venom: 0.6, eyeGlow: 1.6, bodyY: 112, bodyRot: 8, head: 22, lF: [90, 0], lB: [6, -88], hammer: 0 } });

// ================================================================ STORY SHOTS (SHOT LIST #15-#78) on the Karnak battlefield
// #15-#20 the kid and the effigy
S(17.4, 'wide', { scene: NILE, cx: 1080, cy: 960, zoom: 0.86, push: 1.1, pan: [30, -10] });
S(19.2, 'follow', { actor: 'kid', dy: -200, zoom: 1.45, push: 1.12, pan: [36, -10] });
S(21.0, 'insert', { cx: ALX, cy: ALY - 150, zoom: 2.5, push: 1.15, pan: [-18, -6] }); FXr('glint', T(21.4), { x: ALX + 10, y: ALY - 155, color: '#ffb070', r: 90, dur: 0.6 });
S(22.8, 'insert', { cx: ALX, cy: ALY - 85, zoom: 3.1, push: 1.14, pan: [26, 0] }); FX('glint', 23.2, { x: ALX, y: ALY - 85, color: '#ffe27a', r: 120, dur: 0.6 });
S(24.6, 'cu', { actor: 'kid', fill: 0.5, dy: -20, push: 1.14, pan: [-18, -4] });
S(26.4, 'insert', { cx: ALX + 10, cy: ALY - 150, zoom: 3.6, push: 1.14, pan: [18, 0] }); FL(26.45, 0.14, 0.8, '#fff0d0'); SH(26.45, 0.35, 8); FX('sparks', 26.5, { x: ALX + 50, y: ALY - 148, n: 14, color: '#ffb070' });
// #21-#22 Apep erupts / bridge of scales
S(28.2, 'low', { actor: 'apep', dx: 700, zoom: 0.5, ground: 0.84, push: 1.12, pan: [26, -16], dutch: 5, dutchTo: -3 });
FX('pillar', 28.3, { x: AX + 420, y: FY, w: 260, h: 1800, color: '#7a3aff', dur: 0.7 }); FX('soil', 28.4, { x: AX + 400, y: FY, n: 30 }); SH(28.3, 1.0, 22); FL(28.3, 0.2, 0.7, '#c8a8ff');
S(30.0, 'wide', { cx: 700, cy: 700, zoom: 0.55, push: 1.12, pan: [34, -12] });
// #23 strike, whip right
S(31.8, 'wide', { cx: 640, cy: 760, zoom: 0.74, push: 1.12, pan: [70, 0], ...whip(1, 0.2) });
// #24 Thor lands in the goat cart and catches the fangs
S(33.6, 'wide', { cx: 1250, cy: 900, zoom: 0.85, push: 1.12, pan: [-36, 0], ...whip(1, 0.2) });
FX('beam', 33.3, { x: 1130, y: -200, x2: 1130, y2: 1090, w: 110, color: '#cfeaff', charge: 0.0, dur: 0.5, r: 260 }); FL(33.7, 0.15, 0.9, '#e8f6ff'); SH(33.7, 0.5, 22); FX('impact', 34.0, { x: 1040, y: 800, r: 220 });
// #25 kid runs (kidFlee shot pushed by kit at T(35.4))
// #26 face-off establishing
S(37.2, 'wide', { cx: 700, cy: 700, zoom: 0.58, push: 1.1, pan: [30, -10], ...whip(1, 0.2) });
// #27-#30 P1 hammer chain
S(39.0, 'cu', { actor: 'thor', fill: 0.8, dy: -10, push: 1.2, pan: [14, 0] }); FX('glint', 39.9, { actor: 'thor', at: 'hand', color: '#bfe6ff', r: 90, dur: 0.6 });
S(40.8, 'versus', { a: 'apep', b: 'thor', cy: 600, zoom: 0.66, push: 1.1, pan: [-46, 0], ...whip(-1, 0.18) });
FX('slash', 41.2, { x: 1000, y: 800, x2: 560, y2: 760, r: 260, color: '#bfe6ff', fly: 0.3 });
S(42.6, 'wide', { cx: 560, cy: 760, zoom: 1.3, push: 1.1, pan: [30, -6] });
FX('impact', 42.6, { x: 560, y: 760, r: 240 }); FX('sparks', 42.65, { x: 560, y: 760, n: 26, color: '#c8e4ff' }); FL(42.6, 0.14, 0.9, '#ffffff'); SH(42.6, 0.7, 28);
S(44.4, 'cu', { actor: 'thor', fill: 0.8, dy: -10, push: 1.14, pan: [-16, 0] }); FX('glint', 44.6, { actor: 'thor', at: 'hand', color: '#d8f0ff', r: 120, dur: 0.5 });
// #31-#33 A4 terrain rises under Thor, leap, goat-cart chase
S(46.2, 'low', { actor: 'thor', dx: -380, zoom: 0.62, ground: 0.86, push: 1.14, pan: [-30, 14], dutch: -7, dutchTo: -2 });
SH(46.2, 1.5, 26); FX('soil', 46.3, { x: 800, y: FY, n: 30 }); FX('dust', 46.4, { x: 1240, y: FY, n: 24, r: 120 });
S(48.0, 'wide', { cx: 600, cy: 720, zoom: 0.9, push: 1.14, pan: [-30, -6] });
S(49.8, 'follow', { actor: 'thor', dx: 150, dy: -160, zoom: 0.9, push: 1.14, pan: [-60, 0] }); FX('sparks', 50.4, { x: 700, y: 980, n: 22, color: '#ffe9a0' });
// #34-#37 P2 lightning chain, A5 regrow
S(51.6, 'cu', { actor: 'thor', fill: 0.8, dy: 0, push: 1.18, pan: [-20, 8], dutch: 3, dutchTo: -3 });
S(53.4, 'versus', { a: 'apep', b: 'thor', cy: 600, zoom: 0.66, push: 1.1, pan: [-44, 0], ...whip(-1, 0.18) });
FX('beam', 53.4, { x: 1000, y: 690, x2: 540, y2: 770, w: 70, color: '#cfeaff', charge: 0.3, grow: 0.12, dm: 1.5 });
S(55.2, 'wide', { cx: 540, cy: 760, zoom: 1.45, push: 1.12, pan: [-14, -4] });
FX('impact', 55.3, { x: 540, y: 770, r: 230 }); FX('sparks', 55.3, { x: 540, y: 770, n: 28, color: '#e0f0ff' }); SH(55.3, 0.8, 26); FL(55.3, 0.12, 0.8, '#e8f6ff'); FX('smoke', 55.5, { x: 540, y: 770, n: 14, dark: true, spread: 200 });
S(57.0, 'wide', { cx: 460, cy: 760, zoom: 0.8, push: 1.12, pan: [26, -6] }); FX('glint', 57.6, { actor: 'apep', at: 'body', color: '#c090ff', r: 150, dur: 0.7 });
// #38-#40 A3 roar + sound orbs
S(58.8, 'low', { actor: 'apep', dx: 700, zoom: 0.5, ground: 0.84, push: 1.2, pan: [10, -14] }); SH(58.8, 1.6, 22); FX('dust', 59.3, { x: 900, y: FY, n: 22, r: 130 });
S(60.6, 'versus', { a: 'apep', b: 'thor', cy: 600, zoom: 0.66, push: 1.1, pan: [50, 0], ...whip(1, 0.18) });
FX('orbs', 60.7, { x: 660, y: 330, x2: 1060, y2: 840, n: 5, color: '#9a5aff', arc: 300, r: 40 });
S(62.4, 'cu', { actor: 'thor', fill: 0.88, push: 1.16, pan: [-22, 6] }); FL(62.4, 0.15, 0.9, '#d8b8ff'); SH(62.4, 0.8, 24); FX('dust', 62.5, { x: 1140, y: FY - 6, n: 22, r: 120 });
// #41-#43 A1 the storm's light, clash 1 (no winner), Impact Frame
S(64.2, 'ecu', { actor: 'apep', at: 'eye', zoom: 1.5, push: 1.22, pan: [-12, 4] }); FX('glint', 64.5, { actor: 'apep', at: 'eye', color: '#c090ff', r: 200, dur: 0.7 });
tl.tints.push({ t0: T(64.2), t1: T(66.0), a: 0.35, color: '#10061e', fadeIn: 0.6, fadeOut: 0.3 });
S(66.0, 'versus', { a: 'apep', b: 'thor', cy: 560, zoom: 0.66, push: 1.12, pan: [40, 0], dutch: 3, dutchTo: -3, hand: 4 });
FX('beam-clash', 66.0, { dm: 2.4, x: 660, y: 340, x2: 1100, y2: 700, colorL: '#a040ff', colorR: '#9fd8ff', w: 110, amp: 0.1, freq: 5.2 }); SH(66.2, 1.6, 18);
S(67.8, 'wide', { cx: 640, cy: 700, zoom: 0.7, push: 1.14, pan: [0, -20], slow: 0.5, crash: { at: 68.1, dur: 0.14, k: 1.25 } });
IMPACT(67.8 + 0.18); FX('impact', 68.0, { x: 880, y: 700, dur: 0.9, n: 22, r: 340 }); FX('sparks', 68.05, { x: 880, y: 700, n: 34, color: '#ffffff' });
S(69.6, 'cu', { actor: 'thor', fill: 0.9, push: 1.14, pan: [18, 8] });
// #45-#47 A2 hypno gaze, A4 coils, A6 venom
S(71.4, 'ecu', { actor: 'apep', at: 'eye', zoom: 1.6, push: 1.2, pan: [-12, 4] }); FX('glint', 71.7, { actor: 'apep', at: 'eye', color: '#d8a0ff', r: 200, dur: 0.6 });
S(73.2, 'wide', { cx: 700, cy: 700, zoom: 0.62, push: 1.12, pan: [40, -14] }); FX('sparks', 74.2, { x: SQ - 50, y: 640, n: 16, color: '#bfe6ff' });
S(75.0, 'ecu', { actor: 'thor', at: 'body', zoom: 2.6, push: 1.2, pan: [14, -6] }); FL(75.2, 0.16, 0.8, '#9aff7a'); SH(75.2, 0.45, 18);
// #48-#50 loses the iron glove, nine steps, Apep looms
S(76.8, 'cu', { actor: 'thor', fill: 0.9, push: 1.14, pan: [-16, 6], hand: 3 }); FL(76.8, 0.15, 0.9, '#e8f6ff'); FX('sparks', 76.9, { x: 1040, y: 920, n: 20, color: '#bfe6ff' });
S(78.6, 'follow', { actor: 'thor', dx: 120, dy: -200, zoom: 0.95, push: 1.1, pan: [30, -8] });
S(80.4, 'low', { actor: 'thor', dx: -320, zoom: 0.62, ground: 0.86, push: 1.12, pan: [-26, 12], dutch: 5 });
// #51-#53 stray blast, the kid's light goes out (implication only)
S(82.2, 'wide', { cx: 700, cy: 700, zoom: 0.8, push: 1.12, pan: [50, -6], ...whip(1, 0.2) });
FX('orbs', 82.6, { x: 700, y: 430, x2: SPX, y2: 1200, n: 1, color: '#9a5aff', arc: 380, r: 46, fly: 0.7 });
S(84.0, 'insert', { cx: SPX - 10, cy: 1230, zoom: 2.0, push: 1.12, pan: [-20, -6] }); FL(84.0, 0.2, 1, '#ffffff'); SH(84.0, 0.7, 22); FX('dust', 84.05, { x: SPX + 20, y: 1260, n: 24, r: 90 });
S(85.8, 'insert', { cx: SPX, cy: 1250, zoom: 2.2, push: 1.12, pan: [26, 0] }); FL(85.8, 0.14, 0.8, '#ffffff'); tl.black.push([T(86.9), T(87.4), 0.5]); SH(85.8, 0.4, 12);
// #54-#56 P3 Megingjord awakening (hook frame)
S(87.6, 'cu', { actor: 'thor', fill: 1.0, push: 1.16, pan: [-14, -6], dutch: -3 }); FX('glint', 88.1, { actor: 'thor', at: 'eye', color: '#7ad8ff', r: 140, dur: 0.6 });
S(89.4, 'cu', { actor: 'thor', fill: 0.9, dy: 90, push: 1.2, pan: [10, 0] });
S(91.2, 'wide', { cx: 900, cy: 760, zoom: 0.82, push: 1.14, pan: [-20, -14] });
FX('pillar', 91.3, { x: TEND + 190, y: FY, w: 190, h: 1850, color: '#bfe6ff', dur: 1.0 }); FL(91.3, 0.22, 1, '#e8f6ff'); SH(91.3, 1.3, 30); FX('dust', 91.4, { x: TEND, y: FY - 10, n: 30, r: 160, spread: 380 }); FX('ripple', 91.35, { x: TEND, y: FY, dur: 1.0, r: 360 });
// #57-#59 the effigy, last crushing beam, cord wound on the fist
S(93.0, 'follow', { actor: 'thor', dx: 180, dy: -200, zoom: 0.95, push: 1.1, pan: [30, -6] });
S(94.8, 'wide', { cx: 640, cy: 500, zoom: 0.9, push: 1.18, pan: [-20, 0] });
FX('beam', 95.0, { x: 660, y: 340, x2: 680, y2: 345, w: 110, color: '#a040ff', charge: 1.4, grow: 0.05, dm: 1.8, hit: false });
S(96.6, 'cu', { actor: 'thor', fill: 0.85, dy: 0, push: 1.16, pan: [14, 4] });
// #60-#65 clash 2 (Apep pushes), cord, rite, clash turns, Impact Frame
S(98.4, 'versus', { a: 'apep', b: 'thor', cy: 560, zoom: 0.66, push: 1.12, pan: [40, 0], dutch: -3, dutchTo: 3, hand: 5, ...whip(-1, 0.18) });
FX('beam-clash', 98.4, { dm: 6.8, x: 660, y: 340, x2: 1250, y2: 700, colorL: '#a040ff', colorR: '#9fd8ff', w: 120, amp: 0.1, freq: 5.0, win: 'R', winAtM: 5.6 });
SH(98.5, 3.0, 20);
S(100.2, 'low', { actor: 'thor', dx: -300, zoom: 0.7, ground: 0.86, push: 1.1, pan: [-30, 12], dutch: 5 }); FX('sparks', 100.4, { x: 1290, y: FY - 10, n: 26, color: '#ff9a50' }); SH(100.3, 1.5, 24);
S(102.0, 'ecu', { actor: 'thor', at: 'mouth', zoom: 2.2, push: 1.16, pan: [-12, -4] });
S(103.8, 'ecu', { actor: 'thor', at: 'hand', zoom: 1.7, push: 1.14, pan: [14, 0] }); FL(103.9, 0.18, 0.9, '#ffb070'); FX('sparks', 104.0, { x: 1220, y: 800, n: 24, color: '#ff7a40' });
S(105.6, 'versus', { a: 'apep', b: 'thor', cy: 560, zoom: 0.66, push: 1.14, pan: [60, 0], slow: 0.35, crash: { at: 106.9, dur: 0.18, k: 1.3 }, dutch: -3, dutchTo: 3 });
IMPACT(106.5); FX('pillar', 106.7, { x: AX + 800, y: FY, w: 320, h: 1850, color: '#bfe6ff', dur: 1.2 }); FX('impact', 106.6, { x: 640, y: 340, dur: 1.0, n: 26, r: 380 });
S(108.0, 'ecu', { actor: 'apep', at: 'eye', zoom: 1.4, push: 1.25, pan: [0, 0], crash: { at: 108.1, dur: 0.16, k: 1.3 } }); FX('glint', 108.15, { actor: 'apep', at: 'eye', color: '#ff5a50', r: 240, dur: 0.6 }); FL(108.05, 0.2, 1, '#ffffff'); SH(108.05, 0.9, 28);
S(109.6, 'wide', { cx: 460, cy: 640, zoom: 0.55, push: 1.12, pan: [30, -14] });
tl.tints.push({ t0: T(109.6), t1: T(113.4), a: 0.22, color: '#2a3a5a', fadeIn: 0.8, fadeOut: 1.2 });
// #67-#73 Mjolnir revives the kid (P6)
S(111.6, 'wide', { cx: 1180, cy: 900, zoom: 0.8, push: 1.1, pan: [30, -8] });
S(113.4, 'insert', { cx: SPX + 20, cy: 1230, zoom: 2.4, push: 1.12, pan: [-18, -4] });
S(115.2, 'cu', { actor: 'thor', fill: 0.95, dy: 30, push: 1.12, pan: [-14, -4] });
S(117.2, 'wide', { cx: 1500, cy: 940, zoom: 0.95, push: 1.12, pan: [-26, -10] });
FX('pillar', 117.3, { x: SPX + 40, y: 1262, w: 120, h: 1300, color: '#bfe6ff', dur: 1.3 }); FL(117.3, 0.2, 0.6, '#e8f6ff'); SH(117.3, 0.9, 8);
S(119.0, 'insert', { cx: SPX - 70, cy: 1235, zoom: 2.4, push: 1.12, pan: [24, -2] });
S(120.8, 'cu', { actor: 'thor', fill: 0.92, dy: 40, push: 1.1, pan: [14, 4] });
S(123.8, 'cu', { actor: 'kid', fill: 0.6, push: 1.1, pan: [-12, -6] });
// #74 fake peace (dawn variant of the same battlefield), #75-#78 long stinger
S(125.4, 'wide', { scene: DAWN, cx: 760, cy: 940, zoom: 0.92, push: 1.1, pan: [-30, -8], tr: { type: 'fade', dur: 0.5 } });
S(129.0, 'insert', { cx: ALX, cy: ALY - 140, zoom: 2.2, push: 1.3, pan: [0, -4] });
S(132.0, 'low', { x: 960, zoom: 0.7, ground: 0.82, push: 1.2, pan: [-60, -8], dutch: -3, dutchTo: 2 });
S(134.6, 'insert', { cx: 260, cy: 1190, zoom: 1.9, push: 1.14, pan: [0, -4] });
S(138.8, 'insert', { cx: 260, cy: 1190, zoom: 3.0, push: 1.35, pan: [0, 0], tr: { type: 'fade', dur: 0.2 } });
tl.tints.push({ t0: T(125.4), t1: T(132.0), a: 0.0, color: '#000', fadeIn: 0.1 });
tl.tints.push({ t0: T(129.0), t1: T(134.6), a: 0.12, color: '#0a0818', fadeIn: 2.0, fadeOut: 1.0 });
// CTA + fade to black
tl.text.push({ t0: T(138.0), t1: D - 0.2, text: 'IS IT REALLY SEALED?', x: 540, y: 1560, size: 84, color: '#d8c0ff', anim: 'blink', shadow: '#000' });
tl.tints.push({ t0: D - 1.7, t1: D, a: 1, color: '#000000', fadeIn: 1.5, fadeOut: 0.01 });

// ---- audio cue sheet for make_music.py (all in real seconds)
const find = (sub) => allU.find((u) => u.text.toLowerCase().startsWith(sub));
const cues = {
  duration: D, story: STORY, lockL: OPEN.lockL, lockR: OPEN.lockR, vs: TK.vs, mi: OPEN.monsterIntro, gi: OPEN.guardianIntro, emerge: TK.emerge, dive: TK.dive,
  bassDrops: BASS, musicCut: T(129.0) - 0.15, hold: T(134.6), whisper: find('the cord never holds').t0, fx: FXe.filter((e) => ['beam', 'beam-clash', 'orbs', 'slash', 'pillar'].includes(e.type)),
  shakes: tl.shake.filter((s) => s.amp >= 24).map((s) => s.t0), cordSnap: T(26.45), awaken: T(91.3), dawn: T(125.4), tAfter: T(111.6),
};
fs.writeFileSync(path.join(AUDIO, 'cues.json'), JSON.stringify(cues, null, 1));

// ---- finish
tl.shots.sort((a, b) => a.t - b.t);
tl.shake.sort((a, b) => a.t0 - b.t0);
const outPath = path.join(HERE, 'timeline.json');
fs.writeFileSync(outPath, JSON.stringify(tl));
const mins = tl.shots.map((s, i) => (i + 1 < tl.shots.length ? tl.shots[i + 1].t : D) - s.t);
console.log(`Wrote ${outPath}: duration=${D.toFixed(2)}s, shots=${tl.shots.length}, cues=${tl.cues.length}, fx=${tl.fx.length}, shot len min/max=${Math.min(...mins).toFixed(2)}/${Math.max(...mins).toFixed(2)}`);
