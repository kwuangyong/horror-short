#!/usr/bin/env node
// make_timeline_8min.js - Episode #011 APEP vs THOR, LONG 8-MINUTE CUT (script-8min.md, 200 shots, 8 chapters). Apep LEFT / Thor RIGHT.
// Script shot times (the SHOT grid of script-8min.md) are mapped onto the real voice timing: T(scriptTime) = piecewise-linear through
// (script anchor of each narration line -> real start of that line in audio-anim-8min/sections.json). Opening uses real times.
//   node episodes/apep-vs-thor-long/anim/make_timeline_8min.js   -> anim/timeline-8min.json (+ audio-anim-8min/cues.json for make_music.py)
const fs = require('fs');
const path = require('path');
const kit = require('../../../tools/anim/episode_kit.js');

const HERE = __dirname;
const AUDIO = path.join(HERE, '..', 'audio-anim-8min');
const secData = JSON.parse(fs.readFileSync(path.join(AUDIO, 'sections.json'), 'utf8'));
const wordsData = JSON.parse(fs.readFileSync(path.join(AUDIO, 'words.json'), 'utf8'));
const D = secData.duration;
const allU = Object.values(secData.sections).flat();
const wordWins = (spks) => wordsData.filter((w) => spks.includes(w.spk)).map((w) => [w.start, w.end]);

// ---------------------------------------------------------------- opening times (real seconds, from the voice)
const STORY = +(secData.story - 0.2).toFixed(2);       // split-roll shatters into the story
const uApep = allU.filter((u) => u.spk === 'apep' && u.t0 < 20), uThor = allU.filter((u) => u.spk === 'thor' && u.t0 < 22);
const mi1 = +(uApep[uApep.length - 1].t1 + 0.35).toFixed(2), gi0 = +(uThor[0].t0 - 0.12).toFixed(2), gi1 = +(uThor[uThor.length - 1].t1 + 0.3).toFixed(2);
const OPEN = { hookEnd: 3.0, hookText: 2.0, lockL: 4.1, monsterIntro: [4.75, mi1], lockR: +(gi0 - 0.55).toFixed(2), guardianIntro: [gi0, gi1], story: STORY };

// ---------------------------------------------------------------- script time -> real time map
const FIRST = 24.2;                                   // script time of #16, the first shot after the VS shatter
const pts = [[FIRST, STORY]];
for (const u of allU) { if (u.line_first && u.sanchor > FIRST + 0.1 && u.t0 > STORY) pts.push([u.sanchor, u.t0]); }
pts.sort((a, b) => a[0] - b[0]);
for (let i = 1; i < pts.length; i++) { if (pts[i][0] === pts[i - 1][0]) { pts.splice(i, 1); i--; continue; } if (pts[i][1] <= pts[i - 1][1] + 0.3) pts[i][1] = pts[i - 1][1] + 0.3; }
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
  tracks: {}, scenes: [], cues: [], shots: [], shake: [], flash: [], fx: [], text: [], glitch: [], cinema: [], embers: [], props: [], tints: [], black: [], freeze: [], slow: [], invert: [], filters: [],
};
tl.domains = {
  duat: { sky: ['#02050a', '#0b2a2c'], glow: '#7a3aff', floor: ['#0a2128', '#020608'], motif: 'spires', rock: '#050b12', sigil: '#7affc0', motes: '#9a7aff', mist: '#2a7a6a', horizon: 950 },
  thrudheim: { sky: ['#0a1030', '#4a6ac8'], glow: '#cfeaff', floor: ['#26346a', '#080c22'], motif: 'columns', rock: '#4a3a2a', sigil: '#bfe6ff', motes: '#e8f6ff', mist: '#7a9ad8', horizon: 950 },
  'karnak-nile': { sky: ['#04060e', '#1c2a46'], glow: '#6a8ad8', floor: ['#1a2030', '#05070d'], motif: 'karnak', rock: '#141a2a', hi: '#3a4a6a', far: '#0a0f1c', cloud: '#070a14', flash: '#cfe0ff', motes: '#9ab8ff', mist: '#34466a', horizon: 1000 },
  'flooded-hall': { sky: ['#02060a', '#0a1c22'], glow: '#2a7a80', floor: ['#06141a', '#01060a'], motif: 'none', motes: '#7ad8d0', mist: '#2a5a60', horizon: 1010 },
  sea: { sky: ['#4a5862', '#b8c4cc'], glow: '#dce6ea', floor: ['#5a6a76', '#18242c'], motif: 'none', motes: '#e8f0f4', mist: '#d0dce2', horizon: 990 },
  'karnak-camp': { sky: ['#04060e', '#1c2a46'], glow: '#6a8ad8', floor: ['#161c28', '#05070d'], motif: 'karnak', rock: '#141a2a', hi: '#3a4a6a', far: '#0a0f1c', cloud: '#070a14', flash: '#cfe0ff', motes: '#9ab8ff', mist: '#34466a', horizon: 1000 },
  'karnak-dawn': { sky: ['#3a3c62', '#f4b86a'], glow: '#ffc880', floor: ['#4a4456', '#1c1a26'], motif: 'karnak', storm: false, rock: '#2c2a40', hi: '#e0a870', far: '#5a4a62', cloud: '#7a6a82', motes: '#ffe0a0', mist: '#d8a8a0', horizon: 1000 },
};
tl.actors = {
  apep: { kind: 'apep', x: AX, y: FY, scale: AS, flip: 1, z: 2, pose: APOSE, aura: AURA_A, rim: '#d8b8ff', rimPx: 9 },
  apepB: { kind: 'apep', x: AX, y: FY, scale: AS, flip: 1, z: 1, pose: APOSE_SQ, rim: '#d8b8ff', rimPx: 9 },
  apepF: { kind: 'apep', x: AX, y: FY, scale: AS, flip: 1, z: 3, pose: APOSE_SQ, aura: AURA_A, rim: '#d8b8ff', rimPx: 9 },
  thor: { kind: 'thor', x: TX0, y: FY, scale: TS, flip: -1, z: 2, aura: { colors: ['#2a5ac8', '#8ad0ff', '#ffffff'], r: 250, h: 230 }, rim: '#b8e4ff', rimPx: 9 },
  kid: { kind: 'kid', x: 900, y: 1150, scale: 0.8, flip: 1, z: 3 },
  // FB-2 sea-serpent = the Apep rig palette-swapped grey-green (CSS tone filter), no aura, no violet rim
  sea: { kind: 'apep', x: -300, y: 1120, scale: 2.3, flip: 1, z: 2, pose: { girth: 0.7, len: 1.3, lam: 800, rearK: 0.7 }, tone: 'hue-rotate(-100deg) saturate(0.4) brightness(1.5) contrast(0.9)', rim: '#cfe0d8', rimPx: 6 },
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
const HALL = 'domain-flooded-hall', SEA = 'domain-sea', CAMP = 'domain-karnak-camp', DUAT = 'domain-duat';
const pol = (pts, fill, op, more) => Object.assign({ k: 'poly', pts, fill }, op === undefined ? {} : { op }, more || {});
const ell = (cx, cy, rx, ry, fill, op, more) => Object.assign({ k: 'ell', cx, cy, rx, ry, fill }, op === undefined ? {} : { op }, more || {});
const glw = (cx, cy, r, color, op, more) => Object.assign({ k: 'glow', cx, cy, r, color, op }, more || {});
const SIL = '#080a14';
const mirror = (arr) => arr.map((q) => (q.pts ? Object.assign({}, q, { pts: q.pts.map(([x, y]) => [-x, y]) }) : q));
// small silhouette of a person (feet at x,y, h = height in px) for the dig team; `lamp` = hand lantern glow
const person = (x, y, h, col, lamp, more) => { const u = h / 110, P = (a, b) => [x + a * u, y + b * u], m = (q) => Object.assign({}, q, more || {}); return [
  m(ell(x, y - 98 * u, 11 * u, 12 * u, col)), m(pol([P(-13, -84), P(13, -84), P(15, -42), P(-15, -42)], col)), m(pol([P(-13, -44), P(-2, -44), P(-5, 0), P(-15, 0)], col)), m(pol([P(2, -44), P(13, -44), P(16, 0), P(6, 0)], col)),
  m(pol([P(-13, -82), P(-24, -56), P(-18, -52), P(-9, -72)], col)), ...(lamp ? [m(glw(x + 22 * u, y - 46 * u, 46 * u, '#ffc870', 0.8, { flick: 0.3 })), m(ell(x + 22 * u, y - 52 * u, 5 * u, 7 * u, '#ffd890'))] : [])]; };
const tent = (x, y, w, h, lit) => [pol([[x - w, y], [x, y - h], [x + w, y]], '#0e1424'), pol([[x - w, y], [x, y - h], [x - w * 0.3, y]], '#162038', 0.9), ...(lit ? [glw(x, y - h * 0.28, w * 0.7, '#ffb850', 0.55, { flick: 0.25 }), pol([[x - w * 0.18, y], [x, y - h * 0.5], [x + w * 0.18, y]], '#ffcf80', 0.8, { flick: 0.2 })] : [])];
const jeep = (x, y, s) => { const q = (a, b) => [x + a * s, y + b * s]; return [
  pol([q(-130, -4), q(-130, -66), q(-70, -72), q(-40, -112), q(40, -112), q(60, -72), q(130, -66), q(136, -4)], '#0a0e1a'), pol([q(-34, -104), q(34, -104), q(50, -74), q(-50, -74)], '#1c2c46'),
  ell(x - 80 * s, y, 24 * s, 24 * s, '#04060c'), ell(x + 84 * s, y, 24 * s, 24 * s, '#04060c'), ell(x + 136 * s, y - 40 * s, 9 * s, 9 * s, '#fff6c8'),
  pol([q(138, -44), q(700, -150), q(700, 70), q(138, -34)], '#fff2b8', 0.28, { flick: 0.1 }), glw(x + 138 * s, y - 40 * s, 120 * s, '#fff6c8', 0.7)]; };
const dsc = (x, y, r, col) => [glw(x, y, r * 2.6, col, 0.7), ell(x, y, r, r, col)];
// wavy sea band
const wave = (y, h, fill, op, amp, trk, k) => { const pts = [[-1800, y]]; for (let x = -1800; x <= 2900; x += 160) pts.push([x, y + amp * Math.sin(x * 0.011 + (k || 0))]); pts.push([2900, y + h], [-1800, y + h]); return pol(pts, fill, op, trk ? { tyTrack: trk, tyK: (k % 2 ? -1 : 1) } : {}); };
pushP(
  // ================= GOAT CART #1 (#45 Thor crashes in), #2 (#68-#71 the chase along the coils), #3 (#190 leaves)
  { type: 'shape', x: 0, y: 0, scale: 1.5, z: 4, scene: NILE, vis: [bounds(90.8, 94.4)], xTrack: 'cartX', yTrack: 'cartY', shapes: cartShapes('cartA') },
  { type: 'shape', x: 0, y: 0, scale: 1.2, z: 4, scene: NILE, vis: [bounds(148.4, 158.9)], xTrack: 'cart2X', yTrack: 'cart2Y', shapes: cartShapes('cart2A') },
  { type: 'shape', x: 0, y: 0, scale: 1.2, z: 4, scene: NILE, vis: [bounds(440.4, 446.0)], xTrack: 'cart3X', yTrack: 'cart3Y', shapes: cartShapes('cart3A') },
  // ================= golden scarab: Nile battlefield path (scX/scY) and flooded-hall path (hX/hY)
  { type: 'shape', x: 0, y: 0, scale: 1, z: 3.2, scene: NILE, vis: [bounds(32.4, 35.4), bounds(40.4, 45.5), bounds(50.2, 52.6), bounds(71.8, 84.2), bounds(98.6, 101.6)], xTrack: 'scX', yTrack: 'scY', shapes: [
    glw(0, 0, 70, '#ffd45a', 0.9, { flick: 0.3 }), ell(0, 0, 13, 9, '#ffcf3a'), ell(8, -2, 6, 6, '#a8741a'), pol([[-6, -6], [-16, -16], [-2, -10]], '#ffe48a')] },
  { type: 'shape', x: 0, y: 0, scale: 1, z: 3.2, scene: HALL, vis: [bounds(45.5, 50.3)], xTrack: 'hX', yTrack: 'hY', shapes: [
    glw(0, 0, 90, '#ffd45a', 0.9, { flick: 0.3 }), ell(0, 0, 13, 9, '#ffcf3a'), ell(8, -2, 6, 6, '#a8741a'), pol([[-6, -6], [-16, -16], [-2, -10]], '#ffe48a')] },
  // iron glove torn off by the fangs, tumbling into the river (#131-#132)
  { type: 'shape', x: 0, y: 0, scale: 1, z: 4, scene: NILE, vis: [bounds(299.6, 304.0)], xTrack: 'glvX', yTrack: 'glvY', rotTrack: 'glvR', shapes: [
    pol([[-22, -26], [22, -26], [26, 14], [-18, 22]], '#8a94aa'), pol([[-22, -26], [22, -26], [18, -16], [-18, -16]], '#c6cee0'), pol([[22, -14], [40, -10], [38, 4], [24, 2]], '#8a94aa'), glw(0, 0, 46, '#bfe6ff', 0.5)] },
  // wax effigy + red cord wound on Thor's bare hand (#168-#181)
  { type: 'shape', x: 1200, y: 900, scale: 1, z: 6, scene: NILE, vis: [bounds(387.2, 420.5)], attach: { actor: 'thor', marker: 'hand' }, shapes: [
    glw(0, 0, 100, '#ff4a30', 0.7, { track: 'eh' }),
    pol([[-40, 8], [-24, -22], [-8, 6], [10, -24], [26, 4], [42, -20]], 'none', 1, { stroke: '#e0d6aa', sw: 12, syTrack: 'melt2', pivot: [0, 18] }),
    ell(0, 14, 34, 22, 'none', 1, { stroke: '#e01c28', sw: 8 }), ell(0, 14, 26, 16, 'none', 1, { stroke: '#ff5a50', sw: 6 }), glw(0, 6, 60, '#ffb070', 0.8, { track: 'eh2' })] },
  // hiding place under the toppled sphinx: flashlight (flicker / roll / dark / relight), red scarf corner, boots, small hand
  { type: 'shape', x: SPX - 30, y: 1268, scale: 1, z: 4.8, scene: NILE, vis: [bounds(103.8, 106.3), bounds(260.9, 263.5), bounds(330.4, 333.7), bounds(424.6, 441.6)], xTrack: 'flx', rotTrack: 'flrot', shapes: [
    pol([[-520, -20], [-70, -22], [-70, 22], [-520, 120]], '#fff0aa', 0.34, { track: 'fl', flick: 0.4 }), glw(-76, 0, 150, '#ffe9a0', 0.9, { track: 'fl', flick: 0.5 }),
    pol([[-44, -12], [44, -12], [44, 12], [-44, 12]], '#8a94b8'), pol([[-34, -20], [-70, -28], [-70, 28], [-34, 20]], '#cdd6ee'), pol([[14, -12], [28, -12], [28, 12], [14, 12]], '#c4121f'), ell(-70, 0, 7, 24, '#fff6c8', undefined, { track: 'fl' })] },
  { type: 'shape', x: SPX + 60, y: 1272, scale: 1, z: 4.9, scene: NILE, vis: [bounds(424.6, 441.6)], shapes: [pol([[0, 0], [38, -34], [74, -18], [60, 6]], '#c4121f'), pol([[0, 0], [38, -34], [46, -26], [14, 2]], '#e8404a', 0.7)] },
  { type: 'shape', x: SPX + 140, y: 1272, scale: 1, z: 4.9, scene: NILE, vis: [bounds(425.4, 429.6)], txTrack: 'bootX', shapes: [
    pol([[-60, 0], [-56, -70], [-16, -74], [-6, -20], [34, -14], [40, 0]], '#1e1a22'), pol([[-60, 0], [-56, -70], [-46, -70], [-50, 0]], '#4a4a62', 0.5), pol([[-180, 0], [-176, -70], [-136, -74], [-126, -20], [-86, -14], [-80, 0]], '#1e1a22')] },
  { type: 'shape', x: SPX - 90, y: 1262, scale: 1, z: 4.95, scene: NILE, vis: [bounds(434.6, 436.8)], shapes: [
    pol([[10, -6], [4, -34], [20, -52], [48, -50], [60, -30], [70, -8], [40, 10]], '#e8c0a0'), pol([[40, -54], [58, -66], [66, -52], [50, -40]], '#e8c0a0'), pol([[10, -6], [4, -34], [14, -34], [20, -6]], '#f4d6b8', 0.7), glw(40, -28, 80, '#ffe9a0', 0.6)] },
  // red cord wrapping Apep's coils as the seal closes (#178)
  { type: 'shape', x: 0, y: 0, scale: 1, z: 3.9, scene: NILE, vis: [bounds(409.6, 417.0)], shapes: [0, 1, 2, 3].map((i) => pol((() => { const pts = []; for (let k = 0; k <= 14; k++) pts.push([-700 + i * 60 + k * 70, 780 + i * 70 + 50 * Math.sin(k * 1.1 + i)]); return pts; })(), 'none', 1, { stroke: i % 2 ? '#ff5a50' : '#e01c28', sw: 10, track: 'rcA', flick: 0.2 })) },
  // leftover singed threads on the battlefield altar after the rite (#181, #193)
  { type: 'shape', x: ALX, y: ALY, scale: 1, z: 4.1, scene: NILE, vis: [bounds(409.0, 460.0)], shapes: [pol([[-60, -142], [-40, -132], [-20, -146], [0, -134], [24, -146]], 'none', 1, { stroke: '#8a1018', sw: 5 }), glw(0, -140, 40, '#ff5a3a', 0.4, { track: 'thr' })] },
  // ================= DIG TEAM + JEEP (camp scene): #20 count heads, #21 empty sleeping bag + footprints, #78 / #160 far road headlights
  { type: 'shape', x: 0, y: 0, scale: 1, z: 0.3, scene: CAMP, shapes: [
    ...tent(220, 1190, 190, 190, true), ...tent(1000, 1170, 220, 220, true), ...tent(1600, 1180, 170, 170, false),
    glw(560, 1000, 120, '#ffb850', 0.55, { flick: 0.3 }), glw(860, 1010, 110, '#ffb850', 0.5, { flick: 0.3 }),
    ...[430, 500, 570, 640].flatMap((x, i) => person(x, 1230 + (i % 2) * 12, 150 - (i % 2) * 8, SIL, i === 1)),
    ...jeep(1330, 1235, 1.2)] },
  { type: 'shape', x: 0, y: 0, scale: 1, z: 0.35, scene: CAMP, shapes: [   // #21 the empty sleeping bag, muddy footprints leading out, a gold glimmer ahead, the flashlight sweep
    pol([[300, 1260], [560, 1240], [600, 1275], [330, 1300]], '#26365a'), pol([[300, 1260], [350, 1250], [360, 1296], [330, 1300]], '#3a4c78'), ell(330, 1262, 34, 22, '#31446e'),
    ...[0, 1, 2, 3, 4, 5].flatMap((i) => [ell(660 + i * 120, 1290 + (i % 2) * 14 - i * 5, 17, 9, '#0c0806', 0.95), ell(668 + i * 120, 1262 + (i % 2) * 14 - i * 5, 17, 9, '#0c0806', 0.95)]),
    glw(1420, 1200, 70, '#ffd45a', 0.85, { track: 'gl21', flick: 0.3 }),
    pol([[-300, 1050], [200, 1140], [1000, 1240], [200, 1330]], '#fff4c0', 0.22, { txTrack: 'sw21', txK: 1 })] },
  { type: 'shape', x: 0, y: 1000, scale: 1, z: 0.3, scene: CAMP, vis: [bounds(173.0, 178.6), bounds(366.0, 370.0)], xTrack: 'rdX', shapes: [   // far road headlights (#78 crawl, #160 stop and rush)
    ...[0, 1, 2].flatMap((i) => [glw(-900 + i * 360, 190 - i * 8, 62, '#fff2b8', 0.9, { flick: 0.1 }), glw(-860 + i * 360, 190 - i * 8, 62, '#fff2b8', 0.9, { flick: 0.1 }), pol([[-860 + i * 360, 190 - i * 8], [-300 + i * 360, 120], [-300 + i * 360, 260]], '#fff2b8', 0.18),
      ...person(-700 + i * 360, 220, 70, SIL, true)])] },
  // ================= FB-1 (Duat, gold): Ra's sun-boat with crew, Set at the prow, Ra as Mau the cat
  { type: 'shape', x: 0, y: 0, scale: 1, z: 3.5, scene: DUAT, vis: [bounds(57.0, 71.5), [OPEN.monsterIntro[0] + 3.7, OPEN.monsterIntro[1] + 0.4]], xTrack: 'raX', yTrack: 'raY', rotTrack: 'raR', shapes: [
    glw(0, -90, 220, '#ffd070', 0.8), pol([[-190, -50], [190, -50], [150, 6], [-150, 6]], '#c8963a'), pol([[-190, -50], [-230, -110], [-210, -112], [-170, -60]], '#e8b84a'), pol([[190, -50], [236, -120], [214, -122], [170, -60]], '#e8b84a'),
    ...dsc(0, -150, 34, '#ffe08a'), pol([[-30, -50], [0, -118], [30, -50]], '#f0c860'),
    ...[-110, -60, 60, 110].flatMap((x, i) => person(x, -50, 70, '#3a2a14', i === 0)), glw(-200, -100, 50, '#ffdf90', 0.8, { flick: 0.3 }), glw(210, -108, 50, '#ffdf90', 0.8, { flick: 0.3 })] },
  { type: 'shape', x: 0, y: 0, scale: 1, z: 3.6, scene: DUAT, vis: [bounds(57.0, 71.5)], xTrack: 'raX', yTrack: 'raY', rotTrack: 'raR', shapes: mirror([     // Set at the prow: jackal-like head with long straight ears, forked tail, spear (story look)
    pol([[166, -52], [174, -150], [196, -156], [200, -52]], '#1a1008'), pol([[170, -150], [190, -172], [210, -166], [236, -150], [214, -140], [196, -136]], '#1a1008'),
    pol([[186, -170], [180, -216], [196, -176]], '#1a1008'), pol([[200, -170], [212, -214], [212, -166]], '#1a1008'), pol([[168, -60], [140, -96], [150, -100], [176, -80]], '#1a1008'), pol([[166, -58], [136, -40], [144, -34], [172, -46]], '#1a1008'),
    pol([[200, -150], [270, -140], [276, -146], [204, -160]], '#2a1c0c', undefined, { txTrack: 'spearX', txK: 1 }), pol([[270, -142], [300, -143], [270, -151]], '#e8d8a0', undefined, { txTrack: 'spearX', txK: 1 })]) },
  { type: 'shape', x: 0, y: 0, scale: 1, z: 3.7, scene: DUAT, vis: [bounds(66.0, 68.2)], xTrack: 'catX', yTrack: 'catY', rotTrack: 'catR', shapes: [   // Ra as Mau, the golden cat
    glw(0, -30, 110, '#ffd070', 0.9), pol([[-70, 0], [-60, -40], [-20, -52], [30, -46], [66, -60], [90, -50], [100, -34], [70, -20], [40, -10], [10, -4], [-20, 6]], '#f0c040'), pol([[60, -60], [66, -84], [78, -62]], '#f0c040'), pol([[84, -58], [96, -80], [98, -52]], '#f0c040'),
    pol([[-70, -4], [-120, -30], [-150, -20], [-110, 6]], '#d8a020'), ell(86, -44, 5, 4, '#fff6c8'), pol([[-30, 4], [-20, 30], [-4, 28], [-6, 4]], '#d8a020'), pol([[40, -6], [60, 22], [74, 18], [58, -8]], '#d8a020')] },
  { type: 'shape', x: 700, y: 900, scale: 1, z: 0.35, scene: DUAT, vis: [bounds(68.0, 70.2)], shapes: [glw(700, 120, 700, '#ffd070', 0.85, { track: 'fbDawn' }), ...dsc(700, 150, 80, '#fff0b0').map((q) => Object.assign(q, { track: 'fbDawn' }))] },
  // ================= FB-2 (grey sea): swells, Thor's rowing boat, line + ox-head bait
  { type: 'shape', x: 0, y: 0, scale: 1, z: 0.2, scene: SEA, shapes: [wave(1010, 600, '#6e7e8a', 1, 14, 'swell', 0), wave(1060, 600, '#566672', 1, 18, 'swell', 1), wave(1130, 700, '#3e4e5a', 1, 22, 'swell', 2), glw(540, 980, 700, '#e0ecf0', 0.5)] },
  { type: 'shape', x: 0, y: 0, scale: 1, z: 3.3, scene: SEA, vis: [bounds(178.4, 190.6)], xTrack: 'sbX', yTrack: 'sbY', rotTrack: 'sbR', shapes: [
    pol([[-190, -44], [190, -44], [140, 14], [-140, 14]], '#2a2018'), pol([[-190, -44], [190, -44], [186, -52], [-186, -52]], '#6a5240'), pol([[-190, -44], [-230, -70], [-200, -44]], '#2a2018'),
    pol([[-60, -50], [-250, -10], [-246, -2], [-56, -42]], '#5a4430', undefined, { rot: 0 }), pol([[40, -50], [230, -2], [232, 6], [44, -42]], '#5a4430'),
    pol([[190, -70], [206, 40], [210, 40], [200, -70]], '#cdd8de', 0.9, { track: 'lineA' }), ell(204, 60, 22, 14, '#0a0a0e', undefined, { track: 'lineA', tyTrack: 'baitY' }), pol([[186, 54], [176, 40], [196, 46]], '#0a0a0e', undefined, { track: 'lineA', tyTrack: 'baitY' })] },
  // ================= flooded hall (#24-#25): carved columns, black water, ripple ring, torch cone comes from the kid's flashlight
  { type: 'shape', x: 0, y: 0, scale: 1, z: 0.25, scene: HALL, shapes: [
    ...[-200, 190, 600, 1010, 1420, 1830].flatMap((x, i) => [pol([[x - 70, 1100], [x - 56, 360], [x + 56, 360], [x + 70, 1100]], i % 2 ? '#10242c' : '#0c1c24'), pol([[x - 90, 360], [x + 90, 360], [x + 70, 320], [x - 70, 320]], '#183840'),
      ...[0, 1, 2, 3, 4, 5].map((k) => pol([[x - 36, 460 + k * 100], [x - 14, 440 + k * 100], [x + 6, 470 + k * 100], [x + 28, 444 + k * 100], [x + 36, 466 + k * 100]], 'none', 0.5, { stroke: '#4ad0b8', sw: 5, flick: 0.3 }))]),
    pol([[-1800, 1100], [2900, 1100], [2900, 2000], [-1800, 2000]], '#04121a', 0.95), ...[[200, 1190, 420], [800, 1260, 520], [1400, 1330, 460], [500, 1500, 560]].map(([x, y, w], i) => ell(x, y, w, 8, '#7ad8d0', 0.22, { flick: 0.5 + i * 0.1 })),
    ...[0, 1].map((i) => ell(1250, 1230, 260, 34, 'none', 1, { stroke: '#a8f0e8', sw: 5, track: 'hrO' + i, sxTrack: 'hr' + i, syTrack: 'hr' + i, pivot: [1250, 1230] }))] },
);
pushP(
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
// dawn arrival (#191): team silhouettes run across the sand toward the kid, who wears a blanket
pushP({ type: 'shape', x: 0, y: 0, scale: 1, z: 4, scene: DAWN, xTrack: 'tmX', shapes: [...[0, 1, 2, 3, 4].flatMap((i) => person(-500 - i * 110, 1250 + (i % 2) * 14, 230 - (i % 3) * 14, '#1a1220', i === 2))] });

// ---------------------------------------------------------------- TRACKS (script time unless marked r)
const KF = (name, arr) => arr.forEach(([t0, t1, v, e]) => TR(name, t0, t1, v, e));     // keyframes in ascending order
// terrain: far ridges (cf) rise with Apep (#42), mid + near arcs (rise) with the A4 terrain (#65); both sink at the seal (#178). Duat vault (cd) in FB-1.
KF('rise', [[0, 0.01, 0], [118.8, 121.8, 0.3, 'out'], [141.0, 142.6, 1, 'out'], [412.4, 415.4, 0, 'inOut']]);
KF('cf', [[0, 0.01, 0], [83.6, 85.4, 1, 'out'], [412.4, 415.6, 0, 'inOut']]);
tl.tracks.cd = [{ t0: 0, t1: 0.01, v: 0 }, { t0: 4.7, t1: 6.0, v: 1, ease: 'out' }, { t0: OPEN.monsterIntro[1] + 0.3, t1: OPEN.monsterIntro[1] + 0.31, v: 0 }, { t0: T(60.8), t1: T(62.2), v: 1, ease: 'out' }, { t0: T(69.4), t1: T(70.6), v: 0, ease: 'inOut' }];
// goat carts: #45 crash-landing, #68-#71 the chase along the scale bridge, #190 leaving into the clouds
KF('cartA', [[0, 0.01, 0], [90.9, 90.91, 1], [92.8, 93.4, 0]]); KF('cartX', [[0, 0.01, 2000], [90.9, 91.5, 1300, 'out'], [91.5, 92.7, 880, 'in']]); KF('cartY', [[0, 0.01, -500], [90.9, 91.5, 1000, 'in'], [91.5, 92.7, 980]]);
KF('cart2A', [[0, 0.01, 0], [148.5, 148.51, 1], [158.4, 158.8, 0]]);
KF('cart2X', [[0, 0.01, 1900], [148.5, 151.0, 1350, 'inOut'], [151.0, 153.6, 1000, 'inOut'], [153.6, 156.2, 560, 'inOut']]);
KF('cart2Y', [[0, 0.01, 960], [148.5, 151.0, 930], [151.0, 153.6, 940], [153.6, 154.7, 760, 'out'], [154.7, 156.2, 970, 'in']]);
KF('cart3A', [[0, 0.01, 0], [440.8, 440.81, 1], [443.8, 443.95, 0]]); KF('cart3X', [[0, 0.01, 1380], [442.4, 442.5, 1380], [442.5, 443.9, 2350, 'in']]); KF('cart3Y', [[0, 0.01, 1262], [442.4, 442.5, 1262], [442.5, 443.9, 120, 'in']]);
// scarab (battlefield + flooded hall)
KF('scX', [[0, 0.01, 980], [32.4, 35.4, 1060, 'inOut'], [35.4, 40.4, 1000], [40.4, 45.4, 1300, 'inOut'], [45.4, 50.2, 1390], [50.2, 52.6, 1400], [52.6, 71.8, 1390], [71.8, 77.0, 1390], [77.0, 79.0, 1400], [79.0, 81.6, 1430], [81.6, 84.0, 1700, 'in'], [84.0, 98.6, 1500], [98.6, 101.6, 1560]]);
KF('scY', [[0, 0.01, 1000], [35.4, 40.4, 1000], [40.4, 45.4, 990], [45.4, 50.2, 1010], [50.2, 52.6, 1050], [52.6, 71.8, 1020], [71.8, 76.6, 1030], [76.6, 77.4, 1140, 'out'], [77.4, 79.0, 1130], [79.0, 81.6, 1060], [81.6, 84.0, 700, 'in'], [84.0, 98.6, 990], [98.6, 101.6, 985]]);
KF('hX', [[0, 0.01, 640], [45.5, 50.3, 1010, 'inOut']]); KF('hY', [[0, 0.01, 960], [45.5, 50.3, 985]]);
// altar: glyph sequence (#27), flare (#28), cord snap (#40), the second strand lets go with the clash shock (#112), the last one glows (#159), effigy taken (#168)
KF('g1', [[0, 0.01, 0], [52.6, 52.9, 1], [56.6, 57.4, 0.2]]); KF('g2', [[0, 0.01, 0], [53.4, 53.7, 1], [56.6, 57.4, 0.2], [364.8, 365.2, 1], [388, 389, 0.2]]); KF('g3', [[0, 0.01, 0], [54.2, 54.5, 1], [55.2, 55.5, 1.0], [56.6, 57.4, 0.2]]);
KF('heat', [[0, 0.01, 0.15], [50.2, 51.0, 0.7], [74.4, 79.0, 1], [84, 90, 0.5], [364, 366, 0.9]]);
KF('cordGlow', [[0, 0.01, 0.2], [50.2, 51.0, 0.6], [79.2, 79.5, 1], [80, 84, 0.35], [364, 366, 0.9]]);
for (const n of [1, 2, 3]) TR('c' + n, 0, 0.01, 1);
KF('c3', [[79.1, 79.16, 0.15], [79.16, 79.22, 0.9], [79.22, 79.3, 0]]); KF('c2', [[253.7, 253.76, 0.2], [253.76, 253.82, 0.9], [253.82, 253.9, 0]]);
KF('effOn', [[0, 0.01, 1], [387.4, 387.8, 0]]);
KF('eh', [[0, 0.01, 0.4], [390, 396, 0.8]]); KF('eh2', [[0, 0.01, 0.2], [396, 399.8, 0.4], [399.9, 400.6, 1.4], [401.6, 402.4, 0]]); KF('melt2', [[0, 0.01, 1], [399.9, 402.4, 0.12, 'in']]);
// kid's flashlight: click off (#50), dark (#115), hit and rolls (#144-#145), dark (#183), relit (#187)
KF('fl', [[0, 0.01, 0], [103.8, 103.85, 1], [104.5, 104.55, 0], [330.4, 330.45, 1]]);
{ let t = 330.45; for (; t < 331.8; t += 0.14) TR('fl', t, t + 0.05, Math.floor(t * 100) % 3 === 0 ? 0.2 : 1); KF('fl', [[331.8, 332.3, 0.6], [332.6, 332.8, 0], [434.7, 434.9, 0.3], [434.9, 435.1, 1], [435.2, 435.35, 0.3], [435.35, 436.8, 1]]); }
KF('flx', [[0, 0.01, 0], [331.2, 333.2, -120, 'out'], [424.4, 424.41, 0]]); KF('flrot', [[0, 0.01, 0], [331.2, 333.2, -420, 'out'], [424.4, 424.41, -90]]);
KF('bootX', [[0, 0.01, -420], [425.4, 427.2, -40, 'out']]);
// flooded hall ripple rings (#25), camp glimmer + flashlight sweep (#21), far road (#78, #160)
for (let i = 0; i < 2; i++) { KF('hr' + i, [[0, 0.01, 0.1], [47.2 + i * 1.0, 52.4 + i * 1.0, 1.7, 'out']]); KF('hrO' + i, [[0, 0.01, 0], [47.2 + i * 1.0, 47.7 + i * 1.0, 1], [47.7 + i * 1.0, 52.4 + i * 1.0, 0.1]]); }
KF('gl21', [[0, 0.01, 0], [39.6, 40.2, 1]]); KF('sw21', [[0, 0.01, -300], [36.4, 39.0, 900, 'inOut']]);
KF('rdX', [[0, 0.01, 0], [173.0, 178.4, 520], [365.4, 366.6, 200], [366.6, 368.6, 200], [368.6, 370.0, 1500, 'in']]);
// FB-1: Ra's boat glides in, rocks when the beam hits (#32), Set's spear thrust (#33), Mau leaps (#34), dawn glow (#35)
KF('raX', [[0, 0.01, 1380], [57.2, 63.0, 1180, 'inOut'], [63.0, 66.0, 1150], [66.0, 71.0, 1060, 'inOut']]); KF('raY', [[0, 0.01, 1148]]);
KF('raR', [[0, 0.01, 0], [63.0, 63.3, 5], [63.3, 63.8, -4], [63.8, 64.3, 3], [64.3, 64.8, 0]]);
KF('spearX', [[0, 0.01, 0], [64.6, 64.9, 18], [64.9, 65.2, -220, 'out'], [65.8, 66.6, 0]]);
KF('catX', [[0, 0.01, 1100], [66.0, 66.5, 900, 'out'], [66.5, 67.6, 560, 'inOut']]); KF('catY', [[0, 0.01, 1040], [66.0, 66.6, 860, 'out'], [66.6, 67.7, 1040, 'in']]); KF('catR', [[0, 0.01, 0], [66.0, 66.6, -22], [66.6, 67.7, 24]]);
KF('fbDawn', [[0, 0.01, 0], [68.4, 69.6, 1, 'out'], [70.0, 70.3, 0]]);
// FB-2: swell, rocking boat, line + ox-head bait
{ let t = 178.4; for (let k = 0; t < 191; k++, t += 0.9) TR('swell', t, t + 0.9, k % 2 ? -18 : 18, 'inOut'); }
KF('sbX', [[0, 0.01, 1240]]); KF('sbY', [[0, 0.01, 1176]]); KF('sbR', [[0, 0.01, 0], [182.8, 184.6, -3], [184.6, 185.8, -9, 'in'], [186.8, 188.2, 0]]);
KF('lineA', [[0, 0.01, 0], [180.6, 180.9, 1], [185.8, 186.4, 0]]); KF('baitY', [[0, 0.01, -60], [180.8, 182.6, 130, 'inOut']]);
// battlefield altar threads, red cord wrap on the sealed coils
KF('thr', [[0, 0.01, 0.5], [419.9, 421, 0.9], [448, 452, 0.6]]); KF('rcA', [[0, 0.01, 0], [409.8, 410.6, 1], [415.0, 417.0, 0.3]]);
// dawn: the team runs in (#191); eye under the black water (#198); rings against the current (#196); river runs backwards (#197); cords retie and snap (#194-#195)
KF('tmX', [[0, 0.01, 0], [444.0, 446.4, 1900, 'inOut']]);
KF('eyeO', [[0, 0.01, 0.02], [462.8, 465.0, 1, 'inOut']]); KF('star', [[0, 0.01, 0], [465.0, 465.1, 1], [465.1, 466.2, 0]]);
for (let i = 0; i < 3; i++) { KF('rip' + i, [[0, 0.01, 0.1], [456.6 + i * 0.9, 463.0 + i * 0.9, 1.8, 'out']]); KF('ripO' + i, [[0, 0.01, 0], [456.6 + i * 0.9, 457.2 + i * 0.9, 1], [457.2 + i * 0.9, 463.0 + i * 0.9, 0.15]]); }
KF('upX', [[0, 0.01, -260], [458.6, 462.6, 420, 'inOut']]);
KF('dember', [[0, 0.01, 0.5], [448.8, 454.0, 1, 'inOut']]); KF('dcrack', [[0, 0.01, 0], [457.0, 458.6, 1, 'out']]);
for (const n of [1, 2, 3]) { TR('dc' + n, 0, 0.01, 1); TR('dt' + n, 0, 0.01, 0); for (let k = 0; k < 12; k++) TR('dt' + n, 451.2 + n * 0.3 + k * 0.17, 451.2 + n * 0.3 + k * 0.17 + 0.09, k % 2 ? -10 : 8); TR('dt' + n, 453.6, 453.7, 0); }
for (const [n, a] of [[1, 454.6], [2, 455.4], [3, 456.2]]) { TR('dc' + n, a, a + 0.25, 0.3); TR('dc' + n, a + 0.25, a + 0.45, 1); TR('dc' + n, a + 0.45, a + 0.55, 0.0); }
// Thor's rune belt / heat on the altar glyph row stay as set above

// ================================================================ 0. OPENING (kit): hook text + glitch, 3 split-roll instances, intro plates, VS + CTA
const kitCfg = Object.assign({}, OPEN, {
  monster: { kind: 'apep', label: 'APEP', sub: 'SERPENT OF CHAOS', title: 'EGYPTIAN SERPENT OF CHAOS', domain: 'duat', color: '#b07aff', glow: '#3a1a7a', card: { fx: 10, fy: 255, fscale: 0.4, idle: 'idle-card' }, pillar: { x: 1030, y: 1130, w: 150 } },
  guardian: { kind: 'thor', label: 'THOR', sub: 'GOD OF THUNDER', title: 'NORSE GOD OF THUNDER', domain: 'thrudheim', color: '#8ad0ff', glow: '#27367c', card: { fy: 270, fscale: 0.5 }, pillar: { x: 940, y: 1120, w: 150 } },
});
const TK = kit.opening(tl, kitCfg);
console.log('CAPTIONS_CUTS=' + TK.cuts.map((x) => x.toFixed(2)).join(','));
const [mi0, mi1_] = OPEN.monsterIntro, [gi0_, gi1_] = OPEN.guardianIntro;
const Wm = mi1_ - mi0, Wg = gi1_ - gi0_;

// actor visibility (script time windows mapped to real time; opening windows in real time)
const FB2 = [T(182.4), T(190.6)];
tl.actors.apep.vis = [[0, 2.95], [mi0 - 0.15, TK.emerge.L[0] + 0.3], [T(24.0), T(33.2)], [T(60.8), T(72.0)], [T(83.4), T(176.4)], [T(190.6), T(413.6)]];
tl.actors.apepB.vis = [[T(277.0), T(299.6)]];
tl.actors.apepF.vis = [[T(277.0), T(299.6)]];
tl.actors.thor.vis = [[0, 2.95], [gi0_ - 0.05, TK.emerge.R[0] + 0.45], [T(24.0), T(33.2)], [T(90.6), T(443.95)]];
tl.actors.sea.vis = [FB2];
tl.actors.kid.vis = [[T(40.4), T(50.35)], [T(74.0), T(103.0)], [T(438.8), T(446.6)]];

// ---- HOOK (0-3 s): real frames from the fight (#152 pillar, #119 gaze eye, #164 clash); no narration
Ar('apep', 'hypno-gaze', 0, 2.95, { x: AX, y: FY, scale: AS, flip: 1, pose: { eyeGlow: 1.8 } });
Ar('thor', 'belt-power', 0, 2.95, { x: TX0, y: FY, scale: TS, flip: -1, aura: [1, 1.6], pose: { eyeGlow: 2.2 } });
Sr(0, 'low', { scene: NILE, actor: 'thor', dx: -60, zoom: 1.05, ground: 0.86, push: 1.14, pan: [26, -16], hand: 3 });                                              // #1
FXr('pillar', 0.0, { x: TX0 + 190, y: FY, w: 170, h: 1800, color: '#bfe6ff', dur: 0.9 }); tl.shake.push({ t0: 0.02, dur: 0.6, amp: 14 }); tl.flash.push({ t0: 0.02, dur: 0.18, amp: 0.8, color: '#e8f6ff' });
Sr(0.9, 'ecu', { actor: 'apep', at: 'eye', zoom: 1.5, push: 1.22, pan: [-14, 6] }); FXr('glint', 1.0, { actor: 'apep', at: 'eye', color: '#c090ff', r: 190, dur: 0.6 });   // #2
Sr(1.7, 'low', { actor: 'thor', dx: -300, zoom: 0.66, ground: 0.84, push: 1.12, pan: [30, 14], dutch: -4 });                                                       // #3
FXr('beam-clash', 1.6, { dur: 1.35, x: 660, y: 340, x2: 1060, y2: 700, colorL: '#a040ff', colorR: '#9fd8ff', w: 110, amp: 0.1, freq: 5.5 });
tl.shake.push({ t0: 1.7, dur: 0.8, amp: 16 });
Sr(3.0, 'wide', { scene: 'domain-duat', cx: 540, cy: 900, zoom: 1.0, push: 1.04, pan: [10, 0] });   // #4 split-roll placeholder

// ---- INTRO L (#5-#9): APEP in Duat (real seconds)
const AIX = 330, AIY = 1130, AIS = 2.1;
const mI = (f) => +(mi0 + f * Wm).toFixed(3);
Ar('apep', 'rise-from-sand', mi0, mi0 + 1.3, { x: [AIX, AIX], y: [AIY, AIY], scale: AIS, flip: 1, clipY: AIY + 1, pose: { eyeGlow: 1.6 } });
Ar('apep', 'talk', mi0 + 1.3, mI(0.5), { voice: 'apep', hypno: 0.2, pose: { hood: 1 } });
Ar('apep', 'hypno-gaze', mI(0.5), mI(0.58), {});
Ar('apep', 'talk', mI(0.58), mi1_ + 0.35, { voice: 'apep', hypno: 0.2, pose: { hood: 1 } });
Sr(mi0, 'low', { scene: 'domain-duat', actor: 'apep', dx: 520, zoom: 0.62, ground: 0.86, push: 1.14, pan: [-30, 16] });                                         // #5
Sr(mI(0.205), 'cu', { actor: 'apep', fill: 0.72, push: 1.16, pan: [24, -12], dutch: 6 });                                                                         // #6
Sr(mI(0.386), 'ecu', { actor: 'apep', at: 'eye', zoom: 1.7, push: 1.25, pan: [-16, 6], ...whip(-1, 0.2) });                                                       // #7
FXr('glint', mI(0.386) + 0.25, { actor: 'apep', at: 'eye', color: '#b07aff', r: 190, dur: 0.6 });
Sr(mI(0.568), 'wide', { cx: 700, cy: 700, zoom: 0.6, push: 1.14, pan: [0, -26], ...whip(1, 0.2) });                                                              // #8 hood flare, boat tiny far
FXr('orbs', mI(0.568) + 0.2, { x: AIX + 700, y: 560, x2: 1250, y2: 420, n: 4, color: '#9a5aff', arc: 200 });
Sr(mI(0.773), 'low', { scene: 'domain-duat', actor: 'apep', dx: 700, zoom: 0.46, ground: 0.86, push: 1.12, pan: [20, -10], dutch: -3 });                         // #9 serpent coils arch like a vault
Sr(TK.emerge.L[0], 'wide', { scene: 'domain-duat', cx: 560, cy: 900, zoom: 1.0, push: 1.04, pan: [8, 0] });                                                       // #10 split-roll placeholder

// ---- INTRO R (#11-#14): THOR in Thrudheim
const TIX = 640, TIY = 1120, TIS = 0.86;
const gI = (f) => +(gi0_ + f * Wg).toFixed(3);
Ar('thor', 'land-hero', gi0_ - 0.05, gi0_ + 1.3, { x: [TIX, TIX], y: [TIY, TIY], scale: TIS, flip: -1, pose: { eyeGlow: 2.0 } });
Ar('thor', 'talk', gi0_ + 1.3, gI(0.68), { voice: 'thor', pose: { eyeGlow: 2.4, brow: 1 } });
Ar('thor', 'swing', gI(0.68), gi1_ + 0.3, { pose: { eyeGlow: 2.2 } });
Sr(gi0_, 'low', { scene: 'domain-thrudheim', actor: 'thor', zoom: 1.25, ground: 0.86, push: 1.14, pan: [30, 14] });                                              // #11
Sr(gI(0.26), 'cu', { actor: 'thor', fill: 0.62, push: 1.15, pan: [-22, -10], dutch: -5 });                                                                         // #12
Sr(gI(0.47), 'ecu', { actor: 'thor', at: 'eye', zoom: 4.4, push: 1.25, pan: [16, 4], ...whip(1, 0.2) });                                                          // #13
FXr('glint', gI(0.47) + 0.2, { actor: 'thor', at: 'eye', color: '#7ad8ff', r: 130, dur: 0.6 });
Sr(gI(0.68), 'wide', { cx: 580, cy: 900, zoom: 0.92, push: 1.14, pan: [0, -24], ...whip(-1, 0.2) });                                                              // #14
FXr('orbs', gI(0.68) + 0.2, { x: TIX - 120, y: 560, x2: -100, y2: 520, n: 4, color: '#9fd8ff', arc: 220 }); tl.flash.push({ t0: gI(0.68) + 0.15, dur: 0.1, amp: 0.6, color: '#e8f6ff' });
Sr(TK.emerge.R[0], 'wide', { scene: 'domain-thrudheim', cx: 580, cy: 900, zoom: 1.0, push: 1.04, pan: [-8, 0] });                                                  // #15 VS placeholder

// ================================================================ STORY ON ONE BATTLEFIELD (karnak-nile) + cutaways
tl.cinema.push([T(24.2), T(55.0)], [T(57.4), T(72.2)], [T(88.8), T(420.0)], [T(443.5), T(473)]);
tl.embers.push([STORY, T(82.0), '#8ab4ff'], [T(82.0), T(424.0), '#8ab4ff'], [T(424.0), D, '#ffd8a0']);
// sepia + grain in FB-1, cold grey in FB-2 (CSS filters on the whole frame); no filter in the present
tl.filters.push({ t0: T(55.4), t1: T(71.6), css: 'sepia(0.85) saturate(1.5) brightness(1.08) contrast(1.05)', grain: true });
tl.filters.push({ t0: T(176.7), t1: T(190.6), css: 'saturate(0.3) hue-rotate(-14deg) brightness(1.06) contrast(0.95)', grain: true });

// ================================================================ ACTOR CUES (script time). Names: new actions are existing actions + pose overrides.
const TP = { x: [TX0, TX0], y: [FY, FY], scale: TS, flip: -1 };          // Thor home pose params
const THp = (x0, x1, extra) => Object.assign({ x: [x0, x1], y: [FY, FY], scale: TS, flip: -1 }, extra || {});
const HURT = { head: 8, bodyRot: 5, venom: 0.5, eyeGlow: 1.0, aR: [10, 20] };
// ---- teaser (#16-#18): scorched coil, hammer catch, silhouette face-off
A('apep', 'hurt', 24.0, 25.6, { x: [AX, AX], y: [FY, FY], scale: AS, flip: 1, pose: Object.assign({ eyeGlow: 1.5 }, APOSE) });
A('apep', 'hypno-gaze', 25.6, 33.2, {});
A('thor', 'idle', 24.0, 26.4, THp(TX0, TX0, { pose: { eyeGlow: 1.6 } })); A('thor', 'catch-hammer', 26.4, 28.2, {}); A('thor', 'idle', 28.2, 33.2, { pose: { eyeGlow: 1.5 } });
// ---- kid: camp (not shown), battlefield (#22-#23), flooded hall (#24-#25), altar (#38-#43), run (#49)
A('kid', 'walk', 40.5, 43.2, { x: [820, 1060], y: 1150, scale: 0.8, flip: 1, speed: 1.3 });
A('kid', 'walk', 43.2, 45.5, { x: [1060, 1200], y: 1160, scale: 0.8, flip: 1, speed: 1.2 });
A('kid', 'walk', 45.6, 48.0, { x: [560, 760], y: 1190, scale: 0.9, flip: 1, speed: 1.1, pose: { beam: 1.4 } });
A('kid', 'idle-scared', 48.0, 50.3, { x: [760, 770], y: 1190, scale: 0.9, flip: 1, pose: { aR: 100, lookX: 0.6, beam: 1.4 } });
A('kid', 'walk', 74.1, 76.4, { x: [1160, 1330], y: 1180, scale: 0.8, flip: 1, speed: 1.0 });
A('kid', 'idle-scared', 76.4, 81.0, { x: [1330, 1340], y: 1180, scale: 0.8, flip: 1, pose: { aR: [95, 110], lookX: 0.6, beam: 1.6 } });
A('kid', 'scared-back', 81.0, 84.0, { x: [1340, 1470], y: [1180, 1190], flip: 1 });
A('kid', 'gasp', 84.0, 91.0, { x: [1470, 1470], y: 1190, flip: -1 });
A('kid', 'cower', 91.0, 101.1, { x: [1470, 1470], y: 1190, flip: -1 });
const fleeEnd = kit.kidFlee(tl, { actor: 'kid', t: T(101.3), dur: 1.3, x0: 1480, x1: 2300, y: 1190, scale: 0.8 });          // #49 OWN SHOT
Ar('kid', 'talk', T(439.1), T(441.7), { voice: 'kid', x: [SPX - 40, SPX - 40], y: [1262, 1262], scale: 0.9, flip: 1, z: 5, pose: { beam: 0.3 } });
Ar('kid', 'walk', T(444.0), T(446.6), { x: [1250, 1330], y: 1250, scale: 0.8, flip: 1, speed: 0.8, pose: { beam: 0.2 } });

// ---- FB-1 (Duat): Apep rises, beam at the boat, driven back by Set + Mau, dawn sinks him, the eye opens again
A('apep', 'rise-from-sand', 60.8, 62.4, { x: [AIX, AIX], y: [AIY, AIY], scale: AIS, flip: 1, clipY: AIY + 1, pose: { eyeGlow: 1.6, hood: 1 } });
A('apep', 'strike', 62.6, 64.4, { reach: 500, rear2: 0.4 });
A('apep', 'hurt', 64.8, 66.4, {}); A('apep', 'hypno-gaze', 66.4, 68.0, {}); A('apep', 'recoil', 68.0, 69.4, {});
A('apep', 'sink', 69.4, 70.4, { clipY: AIY + 1 }); A('apep', 'rise-from-sand', 70.4, 70.9, { x: [AIX, AIX], y: [AIY, AIY], clipY: AIY + 1, pose: { eyeGlow: 2.0, hood: 1 } }); A('apep', 'hypno-gaze', 70.9, 72.0, {});

// ---- Apep on the Nile (#42-#178)
A('apep', 'rise-from-sand', 83.4, 85.0, { x: [AX, AX], y: [FY, FY], scale: AS, flip: 1, clipY: FY + 1, pose: Object.assign({ eyeGlow: 1.6 }, APOSE) });
A('apep', 'roar', 85.0, 88.4, {});
A('apep', 'strike', 88.4, 90.6, { reach: 560, rear2: 0.4 });
A('apep', 'hurt', 91.0, 93.0, {}); A('apep', 'hypno-gaze', 93.0, 133.6, {});
A('apep', 'recoil', 133.8, 135.8, {}); A('apep', 'hypno-gaze', 135.8, 140.8, { pose: { eyeGlow: 1.7 } });
A('apep', 'roar', 141.0, 143.6, { pose: { eyeGlow: 1.8 } }); A('apep', 'hypno-gaze', 143.6, 163.8, {});
A('apep', 'recoil', 163.8, 165.8, {}); A('apep', 'hypno-gaze', 165.8, 176.4, { pose: { eyeGlow: 1.7 } });
A('apep', 'rise-from-sand', 190.4, 191.0, { x: [AX, AX], y: [FY, FY], scale: AS, flip: 1, clipY: FY + 1, pose: Object.assign({ eyeGlow: 1.6 }, APOSE) });
A('apep', 'hypno-gaze', 191.0, 200.8, {}); A('apep', 'roar', 200.8, 205.8, { pose: { jaw: 0.3 } });
A('apep', 'roar', 205.8, 210.6, { pose: { eyeGlow: 2.2 } }); A('apep', 'strike', 210.6, 212.6, { reach: 600, rear2: 0.5 });
A('apep', 'hypno-gaze', 212.6, 224.6, {}); A('apep', 'strike', 224.8, 226.8, { reach: 700, rear2: 0.3 }); A('apep', 'hypno-gaze', 227.0, 232.0, {});
A('apep', 'recoil', 232.2, 234.2, {}); A('apep', 'hypno-gaze', 234.2, 236.8, {});
A('apep', 'roar', 237.0, 244.0, { pose: { jaw: 0.95, eyeGlow: 2.4 } }); A('apep', 'roar', 244.0, 254.0, { pose: { jaw: 0.95, eyeGlow: 2.8 } });
A('apep', 'recoil', 256.0, 258.4, { pose: { eyeGlow: 1.6 } }); A('apep', 'hypno-gaze', 258.4, 268.0, {});
A('apep', 'hypno-gaze', 268.0, 277.2, { pose: { eyeGlow: 2.6 } });
// squeeze (#122-#128): two Apep layers wound around Thor
const SQA = { wrapX: WRAPX, wrapY: 40, wrapR: 80, wrapH: 150, coilLift: 320, turns: 1.25, headRot: -5 };
A('apep', 'hypno-gaze', 277.2, 292.2, { pose: { eyeGlow: 2.4 } });
A('apepB', 'coil-squeeze', 277.2, 299.4, Object.assign({ layer: 1 }, SQA));
A('apepF', 'coil-squeeze', 277.2, 282.0, Object.assign({ layer: 2 }, SQA)); A('apepF', 'coil-squeeze', 282.0, 299.4, Object.assign({ layer: 3, age: 1.6 }, SQA));
A('apep', 'strike', 292.2, 296.6, { reach: 345, rear2: 0.67, z: 2.5 }); A('apep', 'hurt', 296.8, 298.6, {});
A('apep', 'hypno-gaze', 298.6, 316.2, {}); A('apep', 'talk', 316.4, 321.0, { voice: 'apep' }); A('apep', 'hypno-gaze', 321.0, 326.0, {});
A('apep', 'strike', 326.2, 330.0, { reach: 300, rear2: 0.5 }); A('apep', 'hypno-gaze', 330.0, 350.0, {});
A('apep', 'recoil', 350.2, 353.2, { pose: { eyeGlow: 1.2 } }); A('apep', 'hypno-gaze', 353.2, 357.4, {});
A('apep', 'roar', 357.6, 369.9, { pose: { jaw: 0.5, eyeGlow: 2.0 } });
A('apep', 'roar', 369.9, 384.9, { pose: { jaw: 0.95, eyeGlow: 2.6 } }); A('apep', 'hurt', 385.0, 387.0, {}); A('apep', 'hypno-gaze', 387.0, 392.2, {});
A('apep', 'roar', 392.4, 402.2, { pose: { jaw: 0.95, eyeGlow: 2.6 } }); A('apep', 'recoil', 402.4, 404.6, {});
A('apep', 'roar', 404.8, 409.8, { pose: { jaw: 0.95, eyeGlow: 2.8 } }); A('apep', 'recoil', 409.9, 412.4, { pose: { eyeGlow: 2.4 } });
A('apep', 'sink', 412.4, 415.0, { clipY: FY + 1 });

// ---- Thor on the Nile
A('thor', 'land-hero', 90.8, 92.0, THp(1130, 1130, { pose: { eyeGlow: 2.0 } })); A('thor', 'block', 92.0, 99.6, {});
A('thor', 'idle', 99.6, 113.8, { x: [1130, TX0], pose: { eyeGlow: 1.6 } });
A('thor', 'block', 113.8, 116.3, { pose: { eyeGlow: 1.9 } }); A('thor', 'idle', 116.3, 121.3, { pose: { eyeGlow: 1.6 } });
A('thor', 'walk', 121.3, 123.8, { x: [TX0, 1010], speed: 0.8, pose: { eyeGlow: 1.6 } }); A('thor', 'idle', 123.8, 128.8, { x: [1010, 1010], pose: { eyeGlow: 1.8 } });
A('thor', 'throw-hammer', 128.9, 133.4, { pose: { eyeGlow: 2.0 } }); A('thor', 'catch-hammer', 136.0, 138.4, {}); A('thor', 'idle', 138.4, 141.0, {});
A('thor', 'recoil', 141.2, 143.0, { x: [1010, 1010] });
A('thor', 'run', 143.2, 148.4, { x: [1010, 880], speed: 2.4 });
// P4: goat cart along the scale bridge (Thor stands on the deck; y = cartY - 180)
A('thor', 'idle', 148.5, 151.0, { x: [1900, 1350], y: [750, 750], pose: { eyeGlow: 2.0 } });
A('thor', 'idle', 151.0, 153.6, { x: [1350, 1000], y: [750, 760], pose: { eyeGlow: 2.0, bodyRot: 6 } });
A('thor', 'idle', 153.6, 154.7, { x: [1000, 780], y: [760, 580], pose: { eyeGlow: 2.2, bodyRot: 10 } });
A('thor', 'block', 154.7, 156.2, { x: [780, 560], y: [580, 790] });
A('thor', 'land-hero', 157.6, 158.8, { x: [560, 560], y: [790, FY], pose: { eyeGlow: 2.0 } });
A('thor', 'lightning-call', 158.8, 164.4, { x: [560, 560], y: [FY, FY], pose: { eyeGlow: 2.4 } });
A('thor', 'idle', 164.4, 176.4, { x: [560, 560], pose: { eyeGlow: 1.8 } });
// FB-2: Thor in a rowing boat on the grey sea (pose overrides on `idle`; he sits low, flipped to face the serpent on the LEFT)
const SB = { x: [1240, 1240], y: [1146, 1146], scale: 0.62, flip: -1 }, SIT = { bodyY: 74, lF: [88, 0], lB: [88, 0], hammer: 0, eyeGlow: 0.6, venom: 0 };
for (let k = 0; k < 4; k++) A('thor', 'idle', 178.8 + k * 0.5, 179.3 + k * 0.5, Object.assign({}, k ? {} : SB, { pose: Object.assign({}, SIT, { aL: k % 2 ? [-30, -50] : [58, 20], aR: k % 2 ? [-30, -50] : [58, 20], bodyRot: k % 2 ? -6 : 6 }) }));   // row
A('thor', 'idle', 180.8, 182.8, { pose: Object.assign({}, SIT, { aR: [100, 62], aL: [76, 30], head: 12, bodyRot: 4 }) });                                   // fish-hook: ox-head lowered
A('thor', 'idle', 182.8, 184.8, { pose: Object.assign({}, SIT, { bodyY: 20, lF: [30, 4], lB: [10, -4], aR: [64, 10], aL: [50, 0], bodyRot: -8, hammer: 1 }) });   // heave-line: bracing
A('thor', 'idle', 184.8, 186.0, { pose: Object.assign({}, SIT, { bodyY: 0, lF: [18, 6], lB: [-8, -10], aR: [176, 190], aL: [100, 120], bodyRot: -10, hammer: 1, crackle: 0.5, eyeGlow: 2.0 }) });   // raise-hammer
A('thor', 'throw-hammer', 186.0, 188.4, { pose: { eyeGlow: 2.0 } }); A('thor', 'idle', 188.6, 190.6, { pose: { eyeGlow: 0.8, head: 14, hammer: 1, aR: [12, 22] } });
A('sea', 'rise-from-sand', 182.4, 184.0, { x: [-300, -300], y: [1120, 1120], scale: 2.3, flip: 1, clipY: 1121, pose: { girth: 0.7, len: 1.3, lam: 800, rearK: 0.7, eyeGlow: 0.6, hood: 0.15 } });
A('sea', 'strike', 184.0, 186.0, { reach: 520, rear2: 0.4 }); A('sea', 'recoil', 186.6, 188.0, {}); A('sea', 'sink', 188.2, 190.5, { clipY: 1121 });
// back in the present
A('thor', 'idle', 190.8, 195.8, { x: [560, 700], y: [FY, FY], scale: TS, flip: -1, pose: { eyeGlow: 1.8 } });
A('thor', 'run', 195.8, 198.3, { x: [700, 940], speed: 2.4 }); A('thor', 'run', 198.3, 203.0, { x: [940, 700], speed: 2.4 }); A('thor', 'idle', 203.0, 211.0, { x: [700, 700], pose: { eyeGlow: 1.8 } });
A('thor', 'recoil', 212.6, 215.4, { x: [700, 940] }); A('thor', 'idle', 215.4, 217.4, { x: [940, 940], pose: { eyeGlow: 1.2, head: 8 } });
A('thor', 'lightning-call', 217.6, 222.4, { x: [940, 940], pose: { eyeGlow: 2.4 } });
A('thor', 'run', 225.6, 227.8, { x: [940, 830], speed: 2.4 }); A('thor', 'throw-hammer', 228.4, 232.0, { x: [830, 830], pose: { eyeGlow: 2.0 } });
A('thor', 'catch-hammer', 232.4, 234.4, {}); A('thor', 'idle', 234.6, 237.0, { x: [830, 830], pose: { eyeGlow: 2.0, aR: [30, 82] } });          // belt-reach (stops short)
A('thor', 'idle', 237.0, 241.4, { x: [830, 760], pose: { eyeGlow: 2.0 } });
A('thor', 'lightning-call', 241.6, 256.0, { x: [760, 760], pose: { eyeGlow: 3.0, crackle: 1 } });
A('thor', 'recoil', 256.0, 258.4, { x: [760, 1060] });
A('thor', 'kneel', 258.6, 266.0, { x: [1060, 1060], pose: { eyeGlow: 1.4 } });
A('thor', 'idle', 266.0, 275.6, { x: [1060, SQ], pose: { eyeGlow: 2.2, head: 4, aR: [48, 62], aL: [-10, 0] } });                                             // frozen: statue, hand stopped short of the belt
A('thor', 'strangled', 275.6, 294.4, { x: [SQ, SQ], pose: { eyeGlow: 2.2 } });
A('thor', 'strangled', 294.4, 299.2, { pose: { venom: 0.8, eyeGlow: 2.2 } });
A('thor', 'stagger-venom', 299.4, 311.4, { x: [SQ, TEND], pose: { venom: 0.9, eyeGlow: 2.0 } });
A('thor', 'throw-hammer', 311.4, 313.8, { x: [TEND, TEND], pose: { venom: 0.9, eyeGlow: 1.8, hammer: 1 } });
A('thor', 'kneel', 313.8, 336.0, { x: [TEND, TEND], pose: { venom: 0.9, eyeGlow: 1.2, hammer: 0 } });
A('thor', 'kneel', 336.0, 340.8, { x: [TEND, TEND], pose: { venom: 0.8, eyeGlow: 2.2, hammer: 0, head: 6 } });
A('thor', 'idle', 340.8, 343.2, { x: [TEND, TEND], pose: { venom: 0.5, eyeGlow: 2.2, aR: [30, 84], hammer: 0 } });
A('thor', 'belt-power', 343.2, 355.2, { aura: [1, 1.7], pose: { venom: 0.4, eyeGlow: 2.6, hammer: 1 } });
A('thor', 'block', 355.2, 357.6, { pose: { venom: 0.4, eyeGlow: 2.2, shakeX: 2 } }); A('thor', 'idle', 357.6, 362.4, { pose: { venom: 0.4, eyeGlow: 2.2 }, aura: [1, 1.4] });
A('thor', 'walk', 362.4, 366.0, { x: [TEND, 1340], speed: 0.9, pose: { venom: 0.4, eyeGlow: 2.2 } });
A('thor', 'idle', 366.0, 374.9, { x: [1340, 1340], pose: { venom: 0.4, eyeGlow: 2.2, aR: [60, 70] } });
A('thor', 'lightning-call', 374.9, 377.4, { x: [1340, 1340], pose: { venom: 0.4, eyeGlow: 3.0 } });
A('thor', 'lightning-call', 377.4, 382.4, { x: [1340, 1400], pose: { venom: 0.4, eyeGlow: 3.2, crackle: 1.2, bodyRot: -12 } });
A('thor', 'recoil', 382.4, 384.9, { x: [1400, 1470] });
A('thor', 'recoil', 384.9, 387.2, { x: [1470, 1440], pose: { venom: 0.5, eyeGlow: 1.6 } });
A('thor', 'idle', 387.4, 394.9, { x: [1440, 1440], pose: { venom: 0.4, eyeGlow: 2.2, aR: [58, 108], aL: [48, 92], hammer: 1 } });                          // wrap-cord
A('thor', 'lightning-call', 394.9, 397.2, { x: [1440, 1400], pose: { venom: 0.4, eyeGlow: 2.6, aL: [150, 165] } });                                          // raise-hammer + hold-effigy
A('thor', 'talk', 397.2, 399.8, { x: [1400, 1400], voice: 'thor', pose: { venom: 0.4, eyeGlow: 2.8, aR: [172, 178], aL: [150, 165], hAng: -2 } });
A('thor', 'lightning-call', 399.9, 410.0, { x: [1400, 1330], pose: { venom: 0.4, eyeGlow: 3.2, crackle: 1.2, aL: [150, 165] } });
A('thor', 'idle', 410.0, 422.4, { x: [1330, 1330], pose: Object.assign({}, HURT, { eyeGlow: 0.8 }) });
A('thor', 'walk', 422.4, 425.0, { x: [1330, 1560], speed: 0.7, pose: { venom: 0.6, eyeGlow: 1.0 } });
A('thor', 'kneel', 425.0, 431.5, { x: [1560, 1560], pose: { venom: 0.6, eyeGlow: 1.4, aR: [150, 170], hammer: 1 } });                                         // raise-hammer over the dark sand
A('thor', 'kneel', 431.5, 436.6, { x: [1560, 1560], pose: { venom: 0.6, eyeGlow: 2.0, aR: [40, 20], hammer: 1, crackle: 0.4 } });
A('thor', 'talk', 436.8, 439.0, { x: [1560, 1560], voice: 'thor', pose: { venom: 0.6, eyeGlow: 1.2, bodyY: 112, bodyRot: 8, head: 22, lF: [90, 0], lB: [6, -88], hammer: 0 } });
A('thor', 'idle', 439.0, 440.8, { x: [1560, 1560], pose: { venom: 0.6, eyeGlow: 1.0 } });
A('thor', 'walk', 440.8, 442.0, { x: [1560, 1380], y: [1262, 1262], scale: TS, flip: -1, speed: 0.7, pose: { eyeGlow: 1.4 } });
A('thor', 'idle', 442.0, 442.4, { x: [1380, 1380], y: [1262, 1082], pose: { eyeGlow: 1.6 } });
A('thor', 'idle', 442.4, 443.9, { x: [1380, 2350], y: [1082, -60], pose: { eyeGlow: 1.6 } });

// ================================================================ SHOTS (script SHOT LIST #16-#200). Shorthand builders.
const W_ = (t, cx, cy, zoom, o) => S(t, 'wide', Object.assign({ cx, cy, zoom }, o));
const CU = (t, actor, fill, o) => S(t, 'cu', Object.assign({ actor, fill }, o));
const EC = (t, actor, at, zoom, o) => S(t, 'ecu', Object.assign({ actor, at, zoom }, o));
const LO = (t, actor, dx, zoom, o) => S(t, 'low', Object.assign({ actor, dx, zoom, ground: 0.85 }, o));
const VSH = (t, o) => S(t, 'versus', Object.assign({ a: 'apep', b: 'thor', cy: 600, zoom: 0.66 }, o));
const INS = (t, cx, cy, zoom, o) => S(t, 'insert', Object.assign({ cx, cy, zoom }, o));
const FOL = (t, actor, dx, dy, zoom, o) => S(t, 'follow', Object.assign({ actor, dx, dy, zoom }, o));
const OTS = (t, dx, zoom, o) => S(t, 'follow', Object.assign({ actor: 'thor', dx: -dx, dy: -260, zoom, rack: { bg: 3 } }, o));    // over-the-shoulder: Thor's back at the frame edge, facing Apep
const GL = (t, actor, at, color, r, dur) => FX('glint', t, { actor, at, color, r: r || 150, dur: dur || 0.6 });
const IMP = (t, x, y, r) => { FX('impact', t, { x, y, r: r || 230 }); FX('sparks', t + 0.05, { x, y, n: 26, color: '#c8e4ff' }); };
const MOUTH = [660, 340], HANDT = [1060, 700];     // Apep mouth when reared, Thor's raised hand
const CLASH = (t, dm, extra) => FX('beam-clash', t, Object.assign({ dm, x: MOUTH[0], y: MOUTH[1], x2: HANDT[0] + 60, y2: HANDT[1], colorL: '#a040ff', colorR: '#9fd8ff', w: 115, amp: 0.1, freq: 5.2 }, extra));

// ---- CHAPTER 1 tail: tale of the tape (#16-#19)
S(24.2, 'ecu', { scene: NILE, actor: 'apep', at: 'body', zoom: 1.5, push: 1.16, pan: [-12, 6] }); GL(24.9, 'apep', 'body', '#c090ff', 170, 0.8);                                  // #16 regrow teaser
S(26.4, 'ecu', { actor: 'thor', at: 'hand', zoom: 1.7, push: 1.14, pan: [14, 0], ...whip(1, 0.18) }); GL(27.0, 'thor', 'hand', '#d8f0ff', 110, 0.5); FL(27.3, 0.12, 0.5, '#9aa8b4');   // #17
W_(29.4, 640, 780, 0.6, { push: 1.12, pan: [26, -10] });                                                                                                                        // #18 silhouette face-off
INS(32.8, 1040, 1000, 4.0, { push: 1.25, pan: [-30, -6], hand: 4 }); FX('glint', 33.1, { x: 1060, y: 1000, color: '#ffd45a', r: 140, dur: 0.8 });                          // #19 scarab (match cut)
// ---- CHAPTER 2: the dig camp, the kid, the flooded hall, the altar, FB-1
S(36.0, 'wide', { scene: CAMP, cx: 820, cy: 1000, zoom: 0.9, push: 1.12, pan: [30, -6] });                                                                                       // #20 cutaway 1
S(38.4, 'insert', { cx: 700, cy: 1250, zoom: 1.5, push: 1.1, pan: [380, -20] }); FX('glint', 40.0, { x: 1420, y: 1200, color: '#ffd45a', r: 150, dur: 0.8 });                // #21
S(40.8, 'wide', { scene: NILE, cx: 1000, cy: 960, zoom: 0.86, push: 1.1, pan: [34, -10] });                                                                                     // #22
S(43.2, 'follow', { actor: 'kid', dx: 120, dy: -200, zoom: 1.45, push: 1.12, pan: [36, -10], ...whip(1, 0.2) });                                                                // #23
S(45.6, 'follow', { scene: HALL, actor: 'kid', dx: 140, dy: -210, zoom: 1.3, push: 1.12, pan: [30, -8] });                                                                      // #24 flooded hall
S(48.0, 'low', { scene: HALL, x: 1000, zoom: 0.8, ground: 0.84, push: 1.14, pan: [-26, -12], dutch: 4, dutchTo: -3 });                                                         // #25 (breath)
S(50.4, 'insert', { scene: NILE, cx: ALX, cy: ALY - 150, zoom: 2.5, push: 1.15, pan: [-18, -6] }); FX('glint', 50.9, { x: ALX + 10, y: ALY - 155, color: '#ff7a5a', r: 100, dur: 0.7 });                              // #26 effigy
S(52.8, 'insert', { cx: ALX, cy: ALY - 85, zoom: 3.1, push: 1.14, pan: [26, 0] });                                                                                                // #27 glyphs
S(55.2, 'insert', { cx: ALX + 60, cy: ALY - 85, zoom: 3.4, push: 1.12, pan: [-10, 0] }); FL(55.4, 0.5, 0.9, '#ffd070'); SH(55.4, 0.4, 10);                                     // #28 flame glyph, match cut to gold
tl.tints.push({ t0: T(55.4), t1: T(72.0), a: 0.16, color: '#a86a10', fadeIn: 0.5, fadeOut: 0.5 });
// FB-1 (pale gold sepia, grain, letterbox): Ra's boat ambushed in Duat
S(57.6, 'wide', { scene: DUAT, cx: 1000, cy: 960, zoom: 0.72, push: 1.12, pan: [-40, -6] }); FX('glint', 58.6, { x: 1250, y: 1020, color: '#ffe08a', r: 120, dur: 0.8 });          // #29
S(59.4, 'insert', { cx: 1120, cy: 1000, zoom: 2.4, push: 1.14, pan: [-40, -4] }); FX('sparks', 59.6, { x: 1090, y: 960, n: 12, color: '#ffd070' });                          // #30 Set at the prow
S(61.2, 'low', { actor: 'apep', dx: 640, zoom: 0.46, ground: 0.84, push: 1.14, pan: [20, -12], dutch: 4, dutchTo: -3 }); FX('pillar', 61.2, { x: AIX + 360, y: AIY, w: 240, h: 1700, color: '#5a1aa8', dur: 0.7 }); SH(61.2, 0.9, 20);   // #31
S(63.0, 'wide', { cx: 760, cy: 860, zoom: 0.66, push: 1.12, pan: [50, 0], ...whip(1, 0.2) }); FX('beam', 63.0, { x: 790, y: 470, x2: 1170, y2: 1090, w: 90, color: '#b070ff', charge: 0.2, dm: 1.6, grow: 0.1 }); FL(63.4, 0.18, 0.7, '#e0c8ff'); SH(63.3, 0.8, 18);   // #32
S(64.8, 'insert', { cx: 940, cy: 1030, zoom: 1.7, push: 1.12, pan: [-30, 0], ...whip(-1, 0.18) }); FX('slash', 65.1, { x: 1070, y: 1000, x2: 840, y2: 1010, r: 200, color: '#f0d890', fly: 0.2 }); IMP(65.3, 840, 1010, 160);   // #33 Set's spear LEFT
S(66.6, 'insert', { cx: 780, cy: 950, zoom: 1.8, push: 1.14, pan: [-20, 6] }); FX('slash', 67.0, { x: 880, y: 880, x2: 640, y2: 1000, r: 220, color: '#ffe27a', fly: 0.25 }); FX('glint', 67.3, { x: 700, y: 980, color: '#ffd45a', r: 140, dur: 0.5 });   // #34 Mau
S(68.4, 'wide', { cx: 760, cy: 860, zoom: 0.62, push: 1.12, pan: [30, -10] }); FX('dust', 69.0, { x: AIX + 200, y: AIY, n: 16, r: 140 });                                          // #35 dawn pushes him back
S(70.2, 'ecu', { actor: 'apep', at: 'eye', zoom: 1.6, push: 1.2, pan: [-12, 4] }); GL(70.6, 'apep', 'eye', '#c090ff', 190, 0.6); FL(71.6, 0.3, 0.9, '#dbe8ff');                   // #36 the eye opens again
S(72.0, 'insert', { scene: NILE, cx: ALX, cy: ALY - 150, zoom: 2.6, push: 1.14, pan: [20, -4] }); FX('glint', 72.5, { x: ALX + 10, y: ALY - 155, color: '#ff7a5a', r: 100, dur: 0.7 });                                // #37 match cut to the present
tl.tints.push({ t0: T(72.0), t1: T(75.0), a: 0.22, color: '#1c2c5a', fadeIn: 0.1, fadeOut: 1.2 });
S(74.4, 'wide', { cx: 1300, cy: 1000, zoom: 1.0, push: 1.12, pan: [20, -6] });                                                                                                   // #38
S(76.8, 'insert', { cx: ALX - 50, cy: ALY - 175, zoom: 2.4, push: 1.14, pan: [20, -4] }); FX('glint', 77.2, { x: ALX - 10, y: ALY - 150, color: '#ffd45a', r: 120, dur: 0.5 });                                              // #39 kid's hand, the scarab on the cord
S(79.2, 'insert', { cx: ALX + 20, cy: ALY - 150, zoom: 4.2, push: 1.16, pan: [10, 0] }); FL(79.15, 0.14, 0.9, '#fff0d0'); SH(79.15, 0.4, 10); FX('sparks', 79.2, { x: ALX + 60, y: ALY - 148, n: 14, color: '#ffb070' });   // #40 cord snaps
S(81.6, 'cu', { actor: 'kid', fill: 0.5, dy: -20, push: 1.14, pan: [-18, -4], hand: 7 }); SH(81.6, 1.8, 14); FX('ripple', 81.8, { x: 330, y: 1100, dur: 1.0, r: 300 });         // #41 the water boils, torch shakes
S(84.0, 'low', { actor: 'apep', dx: 700, zoom: 0.5, ground: 0.84, push: 1.12, pan: [26, -16], dutch: 5, dutchTo: -3 });                                                    // #42 Apep rises
FX('pillar', 84.1, { x: AX + 420, y: FY, w: 260, h: 1800, color: '#7a3aff', dur: 0.7 }); FX('soil', 84.2, { x: AX + 400, y: FY, n: 30 }); SH(84.1, 1.0, 22); FL(84.1, 0.2, 0.7, '#c8a8ff');
S(86.4, 'wide', { cx: 700, cy: 700, zoom: 0.55, push: 1.12, pan: [34, -12], ...whip(1, 0.2) });                                                                                  // #43 bridge of black scales
// ---- CHAPTER 3: Thor blocks, the kid runs
S(88.8, 'wide', { cx: 640, cy: 760, zoom: 0.74, push: 1.12, pan: [70, 0], ...whip(1, 0.2) }); FX('speed', 89.0, { x: 700, y: 800, n: 10 });                                       // #44
S(91.3, 'wide', { cx: 1250, cy: 900, zoom: 0.85, push: 1.12, pan: [-36, 0], ...whip(1, 0.2) });                                                                                  // #45 goat cart
FX('beam', 90.9, { x: 1130, y: -200, x2: 1130, y2: 1090, w: 110, color: '#cfeaff', charge: 0, dur: 0.5, r: 260 }); FL(91.4, 0.15, 0.9, '#e8f6ff'); SH(91.4, 0.5, 22); IMP(91.7, 1040, 800, 220);
S(93.8, 'cu', { actor: 'thor', fill: 0.85, dy: -10, push: 1.14, pan: [-16, 0], hand: 4 }); SH(93.8, 0.6, 16); FX('sparks', 94.0, { x: 1040, y: 850, n: 22, color: '#ffffff' }); GL(94.2, 'thor', 'hand', '#bfe6ff', 110, 0.5);   // #46
S(96.3, 'ecu', { actor: 'thor', at: 'eye', zoom: 4.2, push: 1.18, pan: [10, 4] }); GL(96.6, 'thor', 'eye', '#7ad8ff', 130, 0.6);                                                  // #47
S(98.8, 'cu', { actor: 'kid', fill: 0.55, dx: -60, push: 1.1, pan: [-14, -4], rack: { fg: 2 } });                                                                                // #48 over Thor's hip
// #49 kid runs out of frame: own shot (kit.kidFlee above)
S(103.8, 'insert', { cx: SPX - 10, cy: 1240, zoom: 2.0, push: 1.12, pan: [-18, -4] }); FX('dust', 104.0, { x: SPX + 40, y: 1260, n: 12, r: 80 });                                // #50 K1: sphinx shadow, light clicks off
W_(106.3, 1000, 820, 0.62, { push: 1.1, pan: [26, -8] });                                                                                                                         // #51 establishing
LO(108.8, 'apep', 700, 0.5, { push: 1.14, pan: [8, -12] }); SH(108.8, 2.0, 8);                                                                                                   // #52 scale
OTS(111.3, 220, 0.8, { push: 1.1, pan: [20, -6] });                                                                                                                              // #53
EC(113.8, 'thor', 'hand', 1.9, { push: 1.2, pan: [-8, 0] }); GL(114.6, 'thor', 'hand', '#cfd8ea', 100, 0.6);                                                                      // #54 iron gloves plant
EC(116.3, 'apep', 'eye', 1.5, { push: 1.2, pan: [-12, 4] }); GL(116.8, 'apep', 'eye', '#c090ff', 190, 0.7);                                                                        // #55
W_(118.8, 600, 760, 0.6, { push: 1.12, pan: [28, -8] }); FX('dust', 120.0, { x: 500, y: FY, n: 20, r: 140 });                                                                    // #56 coils glide
LO(121.3, 'thor', -300, 0.7, { push: 1.1, pan: [-26, 12], dutch: -4 }); SH(121.5, 1.5, 6);                                                                                         // #57
VSH(123.8, { push: 1.08, pan: [40, 0], hand: 2 });                                                                                                                                  // #58 (breath)
CU(126.3, 'thor', 0.85, { push: 1.1, pan: [14, -4] }); FX('smoke', 126.6, { x: 1040, y: 880, n: 8, spread: 90 });                                                                // #59

// ---- CHAPTER 4: beat 1 probing + FB-2 (#60-#91)
CU(128.8, 'thor', 0.8, { push: 1.2, pan: [14, 0] }); GL(129.6, 'thor', 'hand', '#bfe6ff', 90, 0.6);                                                                            // #60 P1 prep
VSH(131.3, { push: 1.1, pan: [-46, 0], ...whip(-1, 0.18) }); FX('slash', 131.5, { x: 1000, y: 800, x2: 560, y2: 760, r: 260, color: '#bfe6ff', fly: 0.3 });                    // #61 hammer LEFT
W_(133.8, 560, 760, 1.3, { push: 1.1, pan: [30, -6] }); IMP(133.8, 560, 760, 240); FL(133.8, 0.14, 0.9, '#ffffff'); SH(133.8, 0.7, 28);                                         // #62 impact
CU(136.3, 'thor', 0.8, { push: 1.14, pan: [-16, 0] }); GL(136.5, 'thor', 'hand', '#d8f0ff', 120, 0.5);                                                                         // #63 catch
EC(138.8, 'apep', 'eye', 1.5, { push: 1.2, pan: [-12, 4] }); GL(139.2, 'apep', 'eye', '#c090ff', 190, 0.7); FX('sparks', 138.9, { x: 560, y: 900, n: 8, color: '#8a6ac8' });   // #64 studies the glove
LO(141.3, 'thor', -380, 0.62, { push: 1.14, pan: [-30, 14], dutch: -7, dutchTo: -2 }); SH(141.3, 1.5, 26); FX('soil', 141.4, { x: 800, y: FY, n: 30 }); FX('dust', 141.5, { x: 1240, y: FY, n: 24, r: 120 });   // #65 A4 trigger
OTS(143.8, 260, 0.9, { push: 1.14, pan: [-60, 0] }); FX('dust', 144.0, { x: 900, y: 1100, n: 18, r: 100 });                                                                  // #66
W_(146.3, 600, 720, 0.9, { push: 1.1, pan: [-30, -6] });                                                                                              // #67
W_(148.8, 1300, 820, 0.8, { push: 1.12, pan: [-40, 0], tr: { type: 'whip', dur: 0.18, dir: -1 } }); FX('sparks', 149.2, { x: 1500, y: 780, n: 22, color: '#ffe9a0' });         // #68 vaults onto the cart
FOL(151.3, 'thor', 150, -160, 0.9, { push: 1.2, pan: [-60, 0] }); FX('sparks', 151.8, { x: 1000, y: 940, n: 22, color: '#ffe9a0' }); FX('speed', 151.5, { x: 800, y: 800, n: 12 });   // #69 FPV chase
S(153.8, 'low', { x: 800, zoom: 0.7, ground: 0.8, push: 1.16, pan: [-40, 10], slow: 0.45 }); FX('slash', 154.0, { x: 1000, y: 800, x2: 520, y2: 900, r: 200, color: '#bfe6ff', fly: 0.5 });   // #70 speed ramp
CU(156.3, 'thor', 0.9, { push: 1.12, pan: [10, 6], hand: 4 }); SH(156.4, 0.8, 22); FX('sparks', 156.4, { x: 600, y: 940, n: 26, color: '#ffe9a0' });                           // #71
CU(158.8, 'thor', 0.8, { push: 1.18, pan: [-20, 8], dutch: 3, dutchTo: -3 }); GL(159.6, 'thor', 'hand', '#bfe6ff', 120, 0.8);                                                  // #72 P2 prep
VSH(161.3, { push: 1.1, pan: [-44, 0], ...whip(-1, 0.18) }); FX('beam', 161.3, { x: 1000, y: 690, x2: 540, y2: 770, w: 70, color: '#cfeaff', charge: 0.3, grow: 0.12, dm: 1.5 });   // #73
W_(163.8, 540, 760, 1.45, { push: 1.12, pan: [-14, -4] }); IMP(163.9, 540, 770, 230); SH(163.9, 0.8, 26); FL(163.9, 0.12, 0.8, '#e8f6ff'); FX('smoke', 164.1, { x: 540, y: 770, n: 14, dark: true, spread: 200 });   // #74
W_(166.3, 460, 760, 0.8, { push: 1.12, pan: [26, -6] }); FX('smoke', 166.6, { x: 540, y: 800, n: 12, dark: true, spread: 240 });                                                  // #75
EC(168.8, 'apep', 'body', 1.6, { push: 1.14, pan: [-10, 4] }); GL(169.4, 'apep', 'body', '#c090ff', 160, 0.9);                                                                  // #76 regrowth
EC(171.3, 'apep', 'eye', 1.6, { push: 1.2, pan: [-12, 4] }); GL(171.8, 'apep', 'eye', '#d8a0ff', 200, 0.7);                                                                   // #77
S(173.8, 'wide', { scene: CAMP, cx: 800, cy: 1010, zoom: 0.95, push: 1.1, pan: [26, -4] });                                                                                       // #78 cutaway 2: headlights crawl
S(176.3, 'ecu', { scene: NILE, actor: 'thor', at: 'eye', zoom: 4.4, push: 1.3, pan: [0, 0] }); GL(176.8, 'thor', 'eye', '#7ad8ff', 130, 0.6);                                       // #79 match cut into the flashback
// FB-2 (cold blue-grey, desaturated, mist): Thor fishes the World Serpent
S(178.8, 'wide', { scene: SEA, cx: 1000, cy: 1020, zoom: 1.1, push: 1.1, pan: [30, -6] });                                                                                         // #80
S(180.8, 'insert', { cx: 1380, cy: 1290, zoom: 2.0, push: 1.12, pan: [-20, 8] }); FX('ripple', 181.6, { x: 1444, y: 1330, dur: 1.0, r: 200 }); FX('glint', 182.0, { x: 1444, y: 1340, color: '#cfe0e8', r: 90, dur: 0.6 });   // #81
S(182.8, 'low', { actor: 'sea', dx: 600, zoom: 0.5, ground: 0.84, push: 1.14, pan: [20, -12] }); FX('ripple', 182.9, { x: -100, y: 1130, dur: 1.2, r: 480 }); SH(182.9, 1.2, 18);  // #82
S(184.8, 'wide', { cx: 1000, cy: 960, zoom: 0.78, push: 1.1, pan: [-30, -6] }); FX('dust', 185.0, { x: 1100, y: 1150, n: 18, r: 120 }); FL(185.4, 0.12, 0.5, '#e8f4ff');       // #83
S(186.8, 'versus', { a: 'sea', b: 'thor', cy: 800, zoom: 0.7, push: 1.1, pan: [-44, 0], ...whip(-1, 0.18) }); FX('slash', 187.0, { x: 1100, y: 940, x2: 440, y2: 760, r: 240, color: '#e8f4ff', fly: 0.35 }); FL(187.6, 0.12, 0.8, '#ffffff'); IMP(187.7, 440, 770, 200);   // #84
S(188.8, 'wide', { cx: 760, cy: 1060, zoom: 0.62, push: 1.12, pan: [26, -8] }); FX('ripple', 189.0, { x: 100, y: 1140, dur: 1.4, r: 520 });                                     // #85
S(190.8, 'ecu', { scene: NILE, actor: 'thor', at: 'eye', zoom: 4.4, push: 1.3, pan: [0, 0] }); GL(191.0, 'thor', 'eye', '#7ad8ff', 130, 0.7); FL(190.8, 0.2, 0.6, '#cfe8ff');       // #86 back in the present
W_(193.3, 700, 700, 0.62, { push: 1.1, pan: [20, -10] });                                                                                                                         // #87
LO(195.8, 'thor', -360, 0.62, { push: 1.14, pan: [-30, 12], dutch: 5, dutchTo: -2 }); SH(195.9, 1.6, 24); FX('dust', 196.2, { x: 900, y: FY, n: 26, r: 140 });                // #88 coil sweep
OTS(198.3, 260, 0.9, { push: 1.12, pan: [-50, 0] }); FX('dust', 198.6, { x: 800, y: 1100, n: 16, r: 100 });                                                                    // #89
CU(200.8, 'apep', 0.8, { push: 1.16, pan: [8, -4] }); GL(201.6, 'apep', 'eye', '#c090ff', 180, 0.8);                                                                            // #90
W_(203.3, 760, 780, 0.7, { push: 1.1, pan: [-20, -6] });                                                                                                                          // #91 (breath)
// ---- CHAPTER 5: beat 2, escalation + beam-clash 1 (#92-#124)
LO(205.8, 'apep', 700, 0.5, { push: 1.2, pan: [10, -14] }); SH(205.8, 2.0, 22); FX('dust', 206.3, { x: 900, y: FY, n: 22, r: 130 });                                          // #92
CU(208.2, 'apep', 0.8, { push: 1.12, pan: [6, -4] }); FX('orbs', 208.8, { x: 660, y: 340, x2: 690, y2: 350, n: 6, color: '#9a5aff', arc: 30, r: 26 });                       // #93
VSH(210.6, { push: 1.1, pan: [50, 0], ...whip(1, 0.18) }); FX('orbs', 210.7, { x: 660, y: 330, x2: 1060, y2: 840, n: 5, color: '#9a5aff', arc: 300, r: 40 });                  // #94
CU(213.0, 'thor', 0.88, { push: 1.16, pan: [-22, 6] }); FL(213.0, 0.15, 0.9, '#d8b8ff'); SH(213.0, 0.8, 24); FX('dust', 213.1, { x: 940, y: FY - 6, n: 22, r: 120 });          // #95
W_(215.4, 640, 760, 0.66, { push: 1.1, pan: [20, -8] }); SH(215.5, 1.6, 26); FX('dust', 215.6, { x: 700, y: FY, n: 26, r: 220 }); FX('ripple', 215.6, { x: 200, y: 1130, dur: 1.2, r: 420 });   // #96
CU(217.8, 'thor', 0.85, { push: 1.14, pan: [-16, 0] }); FX('orbs', 218.3, { x: 1040, y: 900, x2: 760, y2: 760, n: 4, color: '#bfe6ff', arc: 140, r: 28 }); GL(218.0, 'thor', 'hand', '#cfeaff', 100, 0.6);   // #97 chain lightning
W_(220.2, 700, 740, 0.7, { push: 1.1, pan: [-30, -6], ...whip(-1, 0.18) }); FX('beam', 220.2, { x: 940, y: 800, x2: 520, y2: 760, w: 36, color: '#cfeaff', charge: 0.2, grow: 0.1, dm: 1.2 }); SH(220.8, 1.2, 20); FX('sparks', 220.9, { x: 520, y: 760, n: 28, color: '#e0f0ff' });   // #98
CU(222.6, 'apep', 0.8, { push: 1.1, pan: [-10, 4] }); GL(223.2, 'apep', 'eye', '#c090ff', 170, 0.6);                                                                            // #99
LO(225.0, 'apep', 700, 0.5, { push: 1.12, pan: [20, -10], dutch: -4 }); SH(225.0, 1.6, 24); FX('dust', 225.3, { x: 700, y: FY - 20, n: 28, r: 220 });                         // #100 coil scythe
OTS(227.4, 240, 0.9, { push: 1.12, pan: [-30, 0] });                                                                                                                              // #101
VSH(229.8, { push: 1.1, pan: [-46, 0], ...whip(-1, 0.18) }); FX('slash', 230.0, { x: 1000, y: 800, x2: 560, y2: 760, r: 260, color: '#bfe6ff', fly: 0.3 });                    // #102
W_(232.2, 560, 760, 1.3, { push: 1.1, pan: [30, -6] }); IMP(232.2, 560, 760, 240); FL(232.2, 0.14, 0.9, '#ffffff'); SH(232.2, 0.7, 26); GL(233.6, 'thor', 'hand', '#d8f0ff', 110, 0.5);   // #103
EC(234.6, 'thor', 'body', 2.3, { push: 1.16, pan: [8, 0] }); FX('glint', 235.0, { x: TX0 - 20, y: 880, color: '#ffd070', r: 90, dur: 0.7 });                                   // #104 belt-reach (stopped)
LO(237.0, 'apep', 700, 0.5, { push: 1.12, pan: [8, -12] }); tl.tints.push({ t0: T(237.0), t1: T(241.8), a: 0.38, color: '#06021a', fadeIn: 1.2, fadeOut: 0.5 }); GL(238.4, 'apep', 'eye', '#c090ff', 200, 0.8);   // #105 drinks the light
EC(239.4, 'apep', 'eye', 1.6, { push: 1.22, pan: [-12, 4] }); GL(239.8, 'apep', 'eye', '#d8a0ff', 220, 0.7);                                                                   // #106
CU(241.8, 'apep', 0.8, { push: 1.14, pan: [-8, 0] }); FX('beam', 242.0, { x: MOUTH[0], y: MOUTH[1], x2: MOUTH[0] + 20, y2: MOUTH[1] + 5, w: 110, color: '#a040ff', charge: 1.4, grow: 0.05, dm: 1.8, hit: false });   // #107
CU(244.2, 'thor', 0.85, { push: 1.14, pan: [14, 4] }); FX('beam', 244.4, { x: 1040, y: 720, x2: 1050, y2: 722, w: 70, color: '#cfeaff', charge: 1.2, grow: 0.05, dm: 1.6, hit: false });   // #108
VSH(246.6, { push: 1.12, pan: [40, 0], dutch: 3, dutchTo: -3, hand: 4 }); CLASH(246.6, 7.2); SH(246.8, 3.0, 18);                                                                 // #109 beam-clash 1 (draw)
CU(249.0, 'thor', 0.9, { push: 1.12, pan: [18, 6] }); FX('sparks', 249.2, { x: 1040, y: 760, n: 24, color: '#e0f0ff' });                                                         // #110
CU(251.4, 'apep', 0.85, { push: 1.12, pan: [-14, 0] }); GL(251.8, 'apep', 'eye', '#ff90c0', 200, 0.6);                                                                           // #111
S(253.8, 'wide', { cx: 640, cy: 700, zoom: 0.7, push: 1.14, pan: [0, -20], slow: 0.5, crash: { at: 254.1, dur: 0.14, k: 1.25 } });                                              // #112 Impact Frame + bass drop
IMPACT(253.8 + 0.18); IMP(254.0, 880, 700, 340); FX('pillar', 254.2, { x: 700, y: FY, w: 280, h: 1850, color: '#bfe6ff', dur: 1.0 });
W_(256.2, 520, 760, 0.7, { push: 1.1, pan: [20, -6] }); SH(256.3, 1.5, 24); FX('dust', 256.4, { x: 900, y: FY, n: 24, r: 200 });                                                  // #113
W_(258.6, 640, 780, 0.8, { push: 1.1, pan: [-16, -8] }); FX('smoke', 258.8, { x: 700, y: 900, n: 14, dark: true, spread: 300 });                                               // #114 aftermath
S(261.0, 'insert', { cx: SPX - 10, cy: 1240, zoom: 2.0, push: 1.12, pan: [20, -6] }); SH(261.0, 0.6, 8); FX('dust', 261.1, { x: SPX + 20, y: 1260, n: 22, r: 90 });            // #115 K2
CU(263.4, 'thor', 0.9, { push: 1.12, pan: [-12, 4] }); FX('smoke', 263.6, { x: 1060, y: 900, n: 8, spread: 80 });                                                              // #116
W_(265.8, 700, 720, 0.6, { push: 1.1, pan: [-24, -8] });                                                                                                                          // #117 (breath)
LO(268.2, 'apep', 700, 0.5, { push: 1.2, pan: [8, -10] }); SH(268.2, 2.0, 10);                                                                                                   // #118
EC(270.6, 'apep', 'eye', 1.7, { push: 1.2, pan: [-12, 4] }); GL(271.0, 'apep', 'eye', '#d8a0ff', 210, 0.7);                                                                      // #119
S(273.0, 'ecu', { actor: 'apep', at: 'eye', zoom: 3.0, push: 1.14, pan: [0, 0], slow: 0.3 }); tl.tints.push({ t0: T(273.0), t1: T(275.4), a: 0.34, color: '#3a1a6a', fadeIn: 0.3, fadeOut: 0.3 });   // #120 POV swirl, frozen rain
EC(275.4, 'thor', 'hand', 1.5, { push: 1.14, pan: [10, 0] }); FX('glint', 275.9, { x: TX0 - 10, y: 880, color: '#ffd070', r: 70, dur: 0.6 });                                   // #121
W_(277.8, 900, 800, 0.8, { push: 1.1, pan: [-20, -6] }); SH(278.0, 2.0, 10);                                                                                                      // #122
LO(280.2, 'thor', -200, 0.8, { push: 1.12, pan: [-18, 8], dutch: 4 }); SH(280.2, 1.5, 12);                                                                                       // #123
W_(282.6, 1000, 800, 0.9, { push: 1.22, pan: [0, -4] });                                                                                                                         // #124 hold

// ---- CHAPTER 6: beat 3, the turn (#125-#157)
pushP({ type: 'shape', x: TEND - 20, y: 1262, scale: 1, z: 4.2, scene: NILE, vis: [bounds(313.7, 330.0)], shapes: [   // Mjolnir lying on the wet stone, runes flickering
  pol([[-70, -22], [40, -34], [46, 6], [-60, 14]], '#7a8296'), pol([[40, -30], [140, -28], [140, -18], [40, -14]], '#4a3220'), pol([[-70, -22], [40, -34], [40, -28], [-66, -16]], '#aab4cc', 0.8), glw(-10, -10, 80, '#bfe6ff', 0.6, { flick: 0.6 })] });
W_(285.0, 900, 800, 0.8, { push: 1.1, pan: [-20, -6] }); SH(285.1, 1.5, 12);                                                                                                       // #125
CU(287.4, 'thor', 0.85, { push: 1.12, pan: [-14, 4] }); GL(287.8, 'apep', 'eye', '#c090ff', 140, 0.6);                                                                           // #126
EC(289.8, 'apep', 'eye', 1.6, { push: 1.2, pan: [-12, 4] }); GL(290.2, 'apep', 'eye', '#d8a0ff', 200, 0.7);                                                                   // #127
LO(292.2, 'apep', 700, 0.5, { push: 1.2, pan: [8, -12] }); FX('orbs', 293.2, { x: 700, y: 520, x2: 705, y2: 540, n: 3, color: '#7aff5a', arc: 10, r: 22 });                      // #128 green venom drop (story)
S(294.6, 'ecu', { actor: 'thor', at: 'body', zoom: 2.6, push: 1.2, pan: [14, -6] }); FL(294.8, 0.16, 0.8, '#9aff7a'); SH(294.8, 0.45, 18);                                     // #129 fangs
CU(297.0, 'thor', 0.9, { push: 1.14, pan: [-16, 6], hand: 3 }); FX('glint', 297.4, { x: 1040, y: 760, color: '#5aff6a', r: 120, dur: 0.8 });                                  // #130
S(299.4, 'cu', { actor: 'thor', fill: 0.9, push: 1.14, pan: [-16, 6], hand: 3 }); FL(299.4, 0.15, 0.9, '#e8f6ff'); SH(299.4, 0.6, 26); FX('sparks', 299.5, { x: 1040, y: 920, n: 22, color: '#bfe6ff' });   // #131
W_(301.8, 700, 1050, 1.1, { push: 1.1, pan: [-30, 8] }); FX('ripple', 303.0, { x: 340, y: 1290, dur: 1.0, r: 240 }); FX('dust', 302.9, { x: 340, y: 1290, n: 12, r: 90 });       // #132 the glove vanishes into the Nile
S(304.2, 'wide', { cx: 1150, cy: 1000, zoom: 0.85, push: 1.12, pan: [30, -8], ...whip(1, 0.2) }); FX('dust', 304.8, { x: 1200, y: FY, n: 22, r: 140 });                         // #133
S(306.6, 'follow', { actor: 'thor', dx: 120, dy: -200, zoom: 0.95, push: 1.1, pan: [30, -8] }); FX('smoke', 307.0, { x: 1200, y: 960, n: 8, spread: 70 });                      // #134 nine steps; the effigy in the foreground
EC(309.0, 'thor', 'hand', 1.7, { push: 1.14, pan: [8, 0] }); FX('smoke', 309.2, { x: 1210, y: 980, n: 10, spread: 60 });                                                       // #135
EC(311.4, 'thor', 'hand', 1.5, { push: 1.16, pan: [-8, 0] }); FX('sparks', 313.0, { x: 1230, y: 1000, n: 12, color: '#ff9a50' });                                              // #136 the hammer slips
S(313.8, 'insert', { cx: TEND - 30, cy: 1250, zoom: 2.2, push: 1.12, pan: [20, 0] }); SH(313.8, 0.4, 14); FX('sparks', 313.85, { x: TEND - 30, y: 1250, n: 20, color: '#bfe6ff' }); FX('ripple', 313.9, { x: TEND - 30, y: 1262, dur: 0.8, r: 140 });   // #137
LO(316.2, 'apep', 700, 0.5, { push: 1.14, pan: [8, -12] }); SH(316.2, 1.5, 8);                                                                                                   // #138
CU(318.6, 'apep', 0.8, { push: 1.1, pan: [-10, 4] });                                                                                                                              // #139
CU(321.0, 'thor', 0.9, { push: 1.1, pan: [8, 4] }); tl.tints.push({ t0: T(321.0), t1: T(323.4), a: 0.3, color: '#10200a', fadeIn: 0.4, fadeOut: 0.4 });                          // #140 vision blurs
W_(323.4, 1000, 800, 0.62, { push: 1.08, pan: [-20, -6] });                                                                                                                       // #141 (breath)
CU(325.8, 'apep', 0.85, { push: 1.1, pan: [10, 2] }); GL(326.4, 'apep', 'eye', '#c090ff', 150, 0.6);                                                                            // #142
OTS(328.2, 240, 0.85, { push: 1.12, pan: [50, 0], ...whip(1, 0.2) }); FX('orbs', 328.4, { x: 700, y: 430, x2: SPX, y2: 1200, n: 1, color: '#9a5aff', arc: 380, r: 46, fly: 0.7 });   // #143
S(330.6, 'insert', { cx: SPX - 10, cy: 1235, zoom: 2.0, push: 1.12, pan: [-20, -6] }); FL(330.6, 0.2, 1, '#ffffff'); SH(330.6, 0.7, 22); FX('dust', 330.65, { x: SPX + 20, y: 1260, n: 24, r: 90 });   // #144 K3
S(332.1, 'insert', { cx: SPX, cy: 1250, zoom: 2.2, push: 1.12, pan: [26, 0] }); FL(332.1, 0.14, 0.8, '#ffffff'); tl.black.push([T(333.0), T(333.5), 0.55]); SH(332.1, 0.4, 12);   // #145 the light goes out
S(333.6, 'ecu', { actor: 'thor', at: 'eye', zoom: 4.4, push: 1.3, pan: [0, 0] }); GL(334.0, 'thor', 'eye', '#7ad8ff', 140, 0.6);                                                   // #146 match cut
CU(336.0, 'thor', 1.0, { push: 1.16, pan: [-14, -6], dutch: -3 }); FX('smoke', 336.4, { x: 1060, y: 1000, n: 6, spread: 70 });                                                  // #147
CU(338.4, 'thor', 0.95, { push: 1.1, pan: [10, 0] });                                                                                                                              // #148
LO(340.8, 'thor', -300, 0.7, { push: 1.2, pan: [-12, 10] }); SH(340.8, 2.0, 12);                                                                                                  // #149
EC(343.2, 'thor', 'body', 2.4, { push: 1.2, pan: [10, -4] }); FX('glint', 343.9, { x: TEND - 20, y: 900, color: '#ffd070', r: 110, dur: 1.0 });                                // #150 Megingjord ignites
CU(345.6, 'thor', 0.9, { push: 1.2, pan: [10, 0] }); GL(346.2, 'thor', 'eye', '#9ae0ff', 150, 0.8);                                                                              // #151
S(348.0, 'wide', { cx: 900, cy: 760, zoom: 0.82, push: 1.14, pan: [-20, -14] });                                                                                                  // #152 the hook frame
FX('pillar', 348.1, { x: TEND + 190, y: FY, w: 190, h: 1850, color: '#bfe6ff', dur: 1.0 }); FL(348.1, 0.22, 1, '#e8f6ff'); SH(348.1, 1.3, 30); FX('dust', 348.2, { x: TEND, y: FY - 10, n: 30, r: 160, spread: 380 }); FX('ripple', 348.15, { x: TEND, y: FY, dur: 1.0, r: 360 });
LO(350.4, 'apep', 700, 0.5, { push: 1.12, pan: [10, -12] }); SH(350.5, 1.4, 20); FX('dust', 350.7, { x: 700, y: FY, n: 20, r: 160 });                                           // #153
CU(352.8, 'thor', 0.9, { push: 1.12, pan: [-10, 0] }); GL(353.2, 'thor', 'eye', '#9ae0ff', 130, 0.7);                                                                           // #154
EC(355.2, 'thor', 'hand', 1.6, { push: 1.14, pan: [8, 0] }); FX('smoke', 355.6, { x: TEND - 20, y: 1000, n: 8, spread: 60 });                                                  // #155
OTS(357.6, 250, 0.9, { push: 1.12, pan: [-20, 0] }); FX('glint', 358.4, { x: MOUTH[0], y: MOUTH[1], color: '#a040ff', r: 160, dur: 1.0 });                                      // #156
W_(360.0, 1300, 940, 0.85, { push: 1.2, pan: [-24, -6] });                                                                                                                        // #157 altar in the foreground
// ---- CHAPTER 7: the decisive blow (#158-#181)
S(362.4, 'follow', { actor: 'thor', dx: 160, dy: -200, zoom: 0.95, push: 1.1, pan: [30, -6] }); FX('dust', 363.0, { x: 1300, y: FY, n: 6, r: 60 });                              // #158
INS(364.9, ALX + 10, ALY - 150, 2.8, { push: 1.14, pan: [-14, 0] }); FX('glint', 365.4, { x: ALX + 60, y: ALY - 150, color: '#ff5a50', r: 90, dur: 0.9 });                       // #159
S(367.4, 'wide', { scene: CAMP, cx: 800, cy: 1010, zoom: 0.95, push: 1.1, pan: [30, -4] }); FL(368.9, 0.4, 0.4, '#c8b0ff');                                                       // #160 cutaway 3
S(369.9, 'follow', { scene: NILE, actor: 'thor', dx: -300, dy: -300, zoom: 0.8, push: 1.2, pan: [-20, 0], rack: { bg: 3 } }); FX('beam', 370.1, { x: MOUTH[0], y: MOUTH[1], x2: MOUTH[0] + 20, y2: MOUTH[1] + 5, w: 130, color: '#a040ff', charge: 1.8, grow: 0.05, dm: 2.2, hit: false });   // #161
CU(372.4, 'apep', 0.85, { push: 1.12, pan: [8, -2] }); GL(372.8, 'apep', 'eye', '#ffd860', 200, 0.7);                                                                           // #162
CU(374.9, 'thor', 0.85, { push: 1.14, pan: [14, 4] }); FX('beam', 375.1, { x: 1040, y: 720, x2: 1050, y2: 722, w: 70, color: '#cfeaff', charge: 1.2, grow: 0.05, dm: 1.8, hit: false });   // #163
VSH(377.4, { push: 1.12, pan: [40, 0], dutch: -3, dutchTo: 3, hand: 5, ...whip(-1, 0.18) }); CLASH(377.4, 7.5, { win: 'L', winAtM: 0.6 }); SH(377.5, 3.4, 20); tl.shake.push({ t0: T(377.4), dur: 0.9, amp: 26 });   // #164 beam-clash 2 (Apep pushes)
LO(379.9, 'thor', -300, 0.7, { push: 1.1, pan: [-30, 12], dutch: 5 }); FX('sparks', 380.1, { x: 1290, y: FY - 10, n: 26, color: '#ff9a50' }); SH(380.0, 2.0, 24);                // #165
W_(382.4, 1100, 760, 0.8, { push: 1.1, pan: [30, -6] }); FX('dust', 382.6, { x: 1300, y: FY, n: 20, r: 160 });                                                                   // #166
CU(384.9, 'thor', 0.9, { push: 1.14, pan: [18, 8], hand: 5 }); FL(384.9, 0.18, 0.9, '#ffffff'); SH(384.9, 1.0, 30); FX('sparks', 385.0, { x: 1400, y: 900, n: 28, color: '#ffffff' });   // #167
EC(387.4, 'thor', 'hand', 1.7, { push: 1.16, pan: [-10, 0] }); GL(387.8, 'thor', 'hand', '#ff5a50', 120, 0.9); FL(387.5, 0.14, 0.5, '#ff8060');                                   // #168 the cord winds round his fist
EC(389.9, 'thor', 'hand', 1.5, { push: 1.12, pan: [8, 0] }); GL(390.3, 'thor', 'hand', '#ffd070', 130, 0.8); FX('smoke', 390.0, { x: 1330, y: 920, n: 6, spread: 50 });         // #169
CU(392.4, 'apep', 0.85, { push: 1.12, pan: [-8, 0] }); FX('beam', 392.6, { x: MOUTH[0], y: MOUTH[1], x2: MOUTH[0] + 20, y2: MOUTH[1] + 5, w: 130, color: '#a040ff', charge: 1.6, grow: 0.05, dm: 2.2, hit: false });   // #170
W_(394.9, 1300, 900, 0.85, { push: 1.14, pan: [-20, -6] }); FX('glint', 395.4, { x: 1380, y: 720, color: '#ff5a50', r: 160, dur: 1.2 });                                          // #171 red threads in the lightning
EC(397.4, 'thor', 'mouth', 2.2, { push: 1.16, pan: [-12, -4] });                                                                                                                  // #172
EC(399.9, 'thor', 'hand', 1.5, { push: 1.14, pan: [10, 0] }); FL(399.9, 0.2, 0.8, '#ffb070'); FX('sparks', 400.1, { x: 1330, y: 800, n: 24, color: '#ff7a40' });                // #173 the effigy blazes
CU(402.4, 'apep', 0.85, { push: 1.14, pan: [10, 0] }); FL(402.4, 0.14, 0.8, '#ffe0b0');                                                                                          // #174
VSH(404.9, { push: 1.12, pan: [40, 0], dutch: -3, dutchTo: 3 }); CLASH(404.9, 5.0, { win: 'R', winAtM: 2.5, colorR: '#ffb0a0' });                                               // #175 beam-clash 3 begins, the cord turns it
S(407.4, 'versus', { a: 'apep', b: 'thor', cy: 560, zoom: 0.66, push: 1.14, pan: [60, 0], slow: 0.3, crash: { at: 408.0, dur: 0.18, k: 1.3 }, dutch: -3, dutchTo: 3 });                  // #176 Impact Frame + bass drop
IMPACT(407.4 + 0.6); FX('pillar', 407.8, { x: AX + 800, y: FY, w: 320, h: 1850, color: '#ffb0a0', dur: 1.2 }); FX('impact', 407.7, { x: 640, y: 340, dur: 1.0, n: 26, r: 380 });
S(409.9, 'ecu', { actor: 'apep', at: 'eye', zoom: 1.4, push: 1.25, pan: [0, 0], crash: { at: 410.0, dur: 0.16, k: 1.3 } }); GL(410.1, 'apep', 'eye', '#ff5a50', 240, 0.6); FL(410.0, 0.2, 1, '#ffffff'); SH(410.0, 0.9, 28);   // #177
S(412.4, 'wide', { cx: 460, cy: 640, zoom: 0.55, push: 1.12, pan: [30, -14] }); SH(412.5, 2.4, 20); FX('dust', 413.0, { x: 400, y: FY, n: 26, r: 220 });                           // #178
tl.tints.push({ t0: T(412.4), t1: T(416.5), a: 0.22, color: '#7a1218', fadeIn: 0.4, fadeOut: 1.4 });
W_(414.9, 560, 760, 0.7, { push: 1.1, pan: [-20, -8] }); FX('smoke', 415.2, { x: 300, y: 1000, n: 10, spread: 260 });                                                          // #179 the storm thins
tl.tints.push({ t0: T(414.9), t1: T(424.0), a: 0.2, color: '#6a7a98', fadeIn: 2.0, fadeOut: 2.0 });
LO(417.4, 'thor', -300, 0.7, { push: 1.1, pan: [-20, 12] }); FX('smoke', 417.8, { x: 1330, y: 1000, n: 8, spread: 70 });                                                         // #180
CU(419.9, 'thor', 0.9, { push: 1.1, pan: [-10, 0] }); FX('smoke', 420.2, { x: 1330, y: 900, n: 8, spread: 40, dark: true });                                                    // #181
// ---- CHAPTER 8: aftermath, revival, the long stinger (#182-#200)
S(422.4, 'follow', { actor: 'thor', dx: 160, dy: -200, zoom: 0.95, push: 1.1, pan: [26, -6] });                                                                                  // #182
S(424.8, 'insert', { cx: SPX - 10, cy: 1240, zoom: 2.0, push: 1.1, pan: [-16, -4] });                                                                                              // #183 K4a
S(427.2, 'cu', { actor: 'thor', fill: 0.95, dy: 30, push: 1.14, pan: [-14, -4] }); GL(428.2, 'thor', 'hand', '#9ae0ff', 100, 0.8);                                                // #184
CU(429.6, 'thor', 0.95, { push: 1.1, pan: [14, 4] }); FX('glint', 430.4, { x: 1560, y: 900, color: '#bfe6ff', r: 110, dur: 0.9 });                                                // #185
W_(432.0, 1500, 940, 0.95, { push: 1.12, pan: [-26, -10] }); FX('pillar', 432.2, { x: SPX + 40, y: 1262, w: 110, h: 1300, color: '#bfe6ff', dur: 1.4 }); FL(432.2, 0.2, 0.6, '#e8f6ff'); SH(432.2, 0.9, 8); FX('ripple', 432.3, { x: SPX + 40, y: 1262, dur: 1.2, r: 260 });   // #186 soft thunder
S(434.4, 'insert', { cx: SPX - 70, cy: 1235, zoom: 2.4, push: 1.12, pan: [24, -2] }); FX('sparks', 434.6, { x: SPX - 60, y: 1240, n: 14, color: '#ffe9a0' });                     // #187 K4b
CU(436.8, 'thor', 0.92, { push: 1.1, pan: [14, 4] });                                                                                                                              // #188
CU(439.2, 'kid', 0.6, { push: 1.1, pan: [-12, -6] });                                                                                                                              // #189
W_(441.6, 1500, 960, 0.85, { push: 1.12, pan: [26, -10] }); FX('beam', 442.3, { x: 1380, y: -200, x2: 1380, y2: 1240, w: 60, color: '#cfeaff', charge: 0, dur: 0.6, r: 140 }); FX('sparks', 442.4, { x: 1400, y: 1000, n: 16, color: '#bfe6ff' });   // #190
tl.embers.push([T(441.6), T(444.0), '#bfe6ff']);
S(444.0, 'wide', { scene: DAWN, cx: 800, cy: 1010, zoom: 0.95, push: 1.1, pan: [30, -6], tr: { type: 'fade', dur: 0.5 } });                                                      // #191 stinger beat 1: fake peace
S(446.4, 'wide', { cx: 760, cy: 940, zoom: 0.92, push: 1.08, pan: [-30, -8] });                                                                                                   // #192
S(448.8, 'insert', { cx: ALX, cy: ALY - 140, zoom: 2.2, push: 1.3, pan: [0, -4] });                                                                                              // #193
S(451.2, 'insert', { cx: ALX, cy: ALY - 140, zoom: 3.0, push: 1.35, pan: [0, 0], tr: { type: 'fade', dur: 0.2 } });                                                             // #194 silence: the threads re-tie
S(454.2, 'insert', { cx: ALX + 10, cy: ALY - 135, zoom: 3.4, push: 1.3, pan: [0, 0] });                                                                                          // #195 they snap
S(456.6, 'low', { x: 960, zoom: 0.7, ground: 0.82, push: 1.2, pan: [-60, -8], dutch: -3, dutchTo: 2 });                                                                         // #196
S(459.6, 'wide', { cx: 760, cy: 940, zoom: 0.9, push: 1.14, pan: [20, -6] });                                                                                                    // #197 the river runs backwards
S(462.8, 'insert', { cx: 260, cy: 1190, zoom: 1.9, push: 1.3, pan: [0, -4] });                                                                                                   // #198 the eye opens (hold)
S(466.4, 'insert', { cx: 260, cy: 1190, zoom: 3.0, push: 1.35, pan: [0, 0] });                                                                                                    // #199 whisper + CTA
S(470.0, 'insert', { cx: 260, cy: 1190, zoom: 3.8, push: 1.3, pan: [0, 0], tr: { type: 'fade', dur: 0.2 } });                                                                   // #200 fade to black
tl.tints.push({ t0: T(444.0), t1: T(450.0), a: 0.0, color: '#000', fadeIn: 0.1 });
tl.tints.push({ t0: T(450.0), t1: T(462.8), a: 0.12, color: '#0a0818', fadeIn: 3.0, fadeOut: 1.0 });
tl.text.push({ t0: T(467.6), t1: D - 0.2, text: 'IS IT REALLY SEALED?', x: 540, y: 1560, size: 84, color: '#d8c0ff', anim: 'blink', shadow: '#000' });
tl.tints.push({ t0: D - 1.7, t1: D, a: 1, color: '#000000', fadeIn: 1.5, fadeOut: 0.01 });

// ---- audio cue sheet for make_music.py (all in real seconds)
const find = (sub) => allU.find((u) => u.text.toLowerCase().startsWith(sub));
const CH = [0, 24.2, 36.0, 88.8, 128.8, 205.8, 285.0, 362.4, 422.4].map((t, i) => (i === 0 ? 0 : i === 1 ? STORY : T(t)));
const cues = {
  duration: D, story: STORY, lockL: OPEN.lockL, lockR: OPEN.lockR, vs: TK.vs, mi: OPEN.monsterIntro, gi: OPEN.guardianIntro, emerge: TK.emerge, dive: TK.dive,
  chapters: [0, T(36.0), T(88.8), T(128.8), T(205.8), T(285.0), T(362.4), T(422.4)], bassDrops: BASS, hits: [T(377.4), T(348.0), T(84.0), T(91.3)],
  musicCut: T(451.2) - 0.15, hold: T(462.8), whisper: find('the cord never holds').t0, fx: FXe.filter((e) => ['beam', 'beam-clash', 'orbs', 'slash', 'pillar'].includes(e.type)),
  shakes: tl.shake.filter((s) => s.amp >= 24).map((s) => s.t0), cordSnap: T(79.15), fb1: [T(55.4), T(71.6)], fb2: [T(176.7), T(190.6)], rise: T(141.0), dim: [T(237.0), T(246.6)], awaken: T(348.0), dawn: T(444.0), soft: T(432.2),
};
fs.writeFileSync(path.join(AUDIO, 'cues.json'), JSON.stringify(cues, null, 1));

// ---- finish
tl.shots.sort((a, b) => a.t - b.t);
tl.shake.sort((a, b) => a.t0 - b.t0);
const outPath = path.join(HERE, 'timeline-8min.json');
fs.writeFileSync(outPath, JSON.stringify(tl));
const mins = tl.shots.map((s, i) => (i + 1 < tl.shots.length ? tl.shots[i + 1].t : D) - s.t);
console.log(`Wrote ${outPath}: duration=${D.toFixed(2)}s, shots=${tl.shots.length}, cues=${tl.cues.length}, fx=${tl.fx.length}, shot len min/max=${Math.min(...mins).toFixed(2)}/${Math.max(...mins).toFixed(2)}`);
