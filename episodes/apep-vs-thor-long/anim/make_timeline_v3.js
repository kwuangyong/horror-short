#!/usr/bin/env node
// make_timeline_v3.js - Episode #011 APEP vs THOR, LONG CUT v3 (script-8min-v3.md, 224 shots, NO intro block, fast tempo). Apep LEFT / Thor RIGHT.
// Script-driven: every [SHOT #n t type | cam | img] line of the script becomes a timeline shot. Script time -> real time through the anchors
// (script anchor of each narration line -> real start of that line in audio-anim-v3/sections.json). Hook (0-3 s) is in real seconds.
// Same structure as timeline-8min.json (shots, fx, filters, tints, flash, invert, black, shake, cinema, embers, text, glitch, cues, actors, props, domains).
//   node episodes/apep-vs-thor-long/anim/make_timeline_v3.js   -> anim/timeline-v3.json (+ audio-anim-v3/cues.json for make_music.py)
const fs = require('fs');
const path = require('path');

const HERE = __dirname;
const AUDIO = path.join(HERE, '..', 'audio-anim-v3');
const SCRIPT = path.join(HERE, '..', 'script-8min-v3.md');
const secData = JSON.parse(fs.readFileSync(path.join(AUDIO, 'sections.json'), 'utf8'));
const wordsData = JSON.parse(fs.readFileSync(path.join(AUDIO, 'words.json'), 'utf8'));
const D = secData.duration;
const allU = Object.values(secData.sections).flat();
const wordWins = (spks) => wordsData.filter((w) => spks.includes(w.spk)).map((w) => [w.start, w.end]);
const STORY = secData.story;                           // first narration line, right after the hook

// ---------------------------------------------------------------- script time -> real time map (anchors = narration lines)
const pts = [[0, 0], [3.0, STORY]];
for (const u of allU) { if (u.line_first && u.sanchor > 3.1) pts.push([u.sanchor, u.t0]); }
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


// ---------------------------------------------------------------- v3 flags
tl.noIntro = true;                    // no split-roll / intros / VS in v3 (validate.js --long skips those checks)
tl.storyT = STORY;
const HALL = 'domain-flooded-hall', DUAT = 'domain-duat', THRUD = 'domain-thrudheim', SEA = 'domain-sea';
// tracks used by the altar props (static: glyphs dim, cord glowing, effigy intact on the NILE altar; burnt variant on the DAWN altar)
for (const [k, v] of Object.entries({ g1: 0.25, g2: 0.25, g3: 0.25, heat: 0.5, cordGlow: 0.6, c1: 1, c2: 1, c3: 1, effOn: 1, melt: 1, dember: 0.6, dcrack: 0, dc1: 1, dc2: 1, dc3: 1, dt1: 0, dt2: 0, dt3: 0, cf: 0, rise: 0 })) tl.tracks[k] = [{ t0: 0, t1: 0.01, v }];
tl.tracks.cd = [{ t0: 0, t1: 0.01, v: 0 }];

// ---------------------------------------------------------------- parse the script
const SH_RE = /^\[SHOT #(\d+) ([\d.]+) ([^|\]]*)\|([^|\]]*)\|\s*img ([^\]]*)\]\s*(.*)$/;
const sc = []; let cur = null;
for (const l of fs.readFileSync(SCRIPT, 'utf8').split('\n')) {
  if (l.startsWith('## POWERS USED')) break;
  const m = SH_RE.exec(l);
  if (m) { cur = { n: +m[1], ts: +m[2], type: m[3].trim(), cam: m[4].trim(), img: m[5].trim(), desc: m[6], extra: '' }; sc.push(cur); continue; }
  if (cur && (l.startsWith('[ANIM]') || l.startsWith('[FX]'))) cur.extra += ' ' + l;
}
if (sc.length !== 224) throw new Error('expected 224 shots in script-8min-v3.md, found ' + sc.length);
const byN = {}; sc.forEach((s) => (byN[s.n] = s));
// Real start of each shot: least-squares smoothing. Shot starts are soft-anchored (spring) to the start of the narration line they carry; every shot duration is
// pulled toward mu x its script duration. Result: cuts stay within ~0.5 s of the line starts, no flicker (min shot ~0.9 s) and no 3 s dead shot in a dense stretch.
const RT = {};
{
  const N = sc.length, g = sc.map((s, i) => (i + 1 < N ? sc[i + 1].ts : 364.1) - s.ts), mu = (D - STORY) / g.slice(3).reduce((a, b) => a + b, 0);
  const anch = {}; const whisperT0 = allU[allU.length - 1].t0;
  for (const u of allU) { if (!u.line_first || u.sanchor <= 3.1) continue; let bi = 0; sc.forEach((s, i) => { if (Math.abs(s.ts - u.sanchor) < Math.abs(sc[bi].ts - u.sanchor)) bi = i; }); if (!(bi in anch)) anch[bi] = { a: u.t0, w: u.t0 === whisperT0 ? 30 : 4 }; }
  const tau = new Array(N).fill(0); tau[0] = 0; tau[1] = 0.9; tau[2] = 1.7; tau[3] = STORY;
  for (let i = 4; i < N; i++) tau[i] = tau[i - 1] + mu * g[i - 1];
  for (let it = 0; it < 6000; it++) for (let i = 4; i < N; i++) {
    let w = 2, s = tau[i - 1] + mu * g[i - 1]; if (i < N - 1) s += tau[i + 1] - mu * g[i]; else w = 1;
    if (anch[i]) { s += anch[i].w * anch[i].a; w += anch[i].w; }
    tau[i] = s / w;
  }
  for (let i = 4; i < N; i++) if (tau[i] < tau[i - 1] + 0.8) tau[i] = tau[i - 1] + 0.8;       // safety (should not trigger)
  sc.forEach((s, i) => { RT[s.n] = tau[i]; });
  tl.anchorOffsets = Object.entries(anch).map(([i, v]) => +(tau[i] - v.a).toFixed(2));
}
const RE = (n) => (n + 1 <= 224 ? RT[n + 1] : D);                                       // real end
const fxText = (s) => { const i = s.extra.indexOf('[FX]'); return (i >= 0 ? s.extra.slice(i) : '') + ' ' + s.desc; };
const FB1 = [72, 79], FB2 = [87, 92], KIDSH = new Set([6, 7, 8, 9, 14, 15, 16, 17, 28, 29, 30, 31, 114, 149, 150, 203, 208, 209, 211, 215]);

// ---------------------------------------------------------------- scenes
const sceneOf = (n) => (n <= 3 ? NILE : n <= 7 ? NILE : n <= 10 ? HALL : n <= 12 ? DUAT : n <= 15 ? HALL : n === 18 ? THRUD : (n >= FB1[0] && n <= FB1[1]) ? DUAT : (n >= FB2[0] && n <= FB2[1]) ? SEA : n >= 214 ? DAWN : NILE);

// ---------------------------------------------------------------- shot generator
const MOUTH = [660, 340], HANDT = [1060, 700];
const subjOf = (s) => {
  const d = s.desc.toLowerCase(); const idx = (re) => { const i = d.search(re); return i < 0 ? 1e9 : i; };
  const a = idx(/apep|serpent|hood|fang|coil|eye of the|pupil|tongue/), t = idx(/thor|hammer|beard|gauntlet|fist|boots|belt|mjolnir|god/), k = idx(/child|torch|scarab/);
  if (KIDSH.has(s.n) && k <= Math.min(a, t) && (s.type.startsWith('cu') || s.type.startsWith('follow'))) return 'kid';
  return a < t ? 'apep' : 'thor';
};
let dsign = 1;
const baseOf = (s, subj) => {
  const ty = s.type.split(/\s+/)[0], d = s.desc.toLowerCase();
  const at = /\b(hand|fist|gauntlet|palm|fingers)\b/.test(d) ? 'hand' : /\b(mouth|fang|jaw|teeth|tongue|lips)\b/.test(d) && subj === 'apep' ? 'mouth' : /belt|buckle|chest/.test(d) ? 'body' : 'eye';
  switch (ty) {
    case 'wide': return { type: 'wide', cx: 760, cy: 930, zoom: 0.82 };
    case 'wide-low': return { type: 'low', x: 800, zoom: 0.7, ground: 0.82 };
    case 'low': return subj === 'apep' ? { type: 'low', actor: 'apep', dx: 700, zoom: 0.5, ground: 0.85 } : { type: 'low', actor: 'thor', dx: -300, zoom: 0.7, ground: 0.85 };
    case 'cu': return subj === 'kid' ? { type: 'cu', actor: 'kid', fill: 0.6 } : { type: 'cu', actor: subj, fill: subj === 'apep' ? 0.85 : 0.92 };
    case 'ecu': return { type: 'ecu', actor: subj === 'kid' ? 'thor' : subj, at: subj === 'apep' && at === 'hand' ? 'eye' : at, zoom: subj === 'apep' ? 1.5 : at === 'eye' ? 4.4 : 1.8 };
    case 'insert': return KIDSH.has(s.n) ? { type: 'insert', cx: SPX - 10, cy: 1240, zoom: 2.0 } : /altar|effigy|wax|cord|glyph|threads|lump/.test(d) ? { type: 'insert', cx: ALX + 10, cy: ALY - 150, zoom: 2.6 } : { type: 'insert', cx: subj === 'apep' ? 700 : 1100, cy: 960, zoom: 1.9 };
    case 'versus': return { type: 'versus', a: 'apep', b: 'thor', cy: 600, zoom: 0.66 };
    case 'ots': return { type: 'follow', actor: 'thor', dx: -240, dy: -260, zoom: 0.85, rack: { bg: 3 } };
    case 'follow': return subj === 'kid' ? { type: 'follow', actor: 'kid', dx: 120, dy: -200, zoom: 1.4 } : { type: 'follow', actor: 'thor', dx: 160, dy: -200, zoom: 0.95 };
    default: return { type: 'wide', cx: 760, cy: 930, zoom: 0.82 };
  }
};
const SLOWMO = { 111: 0.5, 58: 0.45, 193: 0.3 };
for (const s of sc) {
  const subj = subjOf(s), cam = s.cam.toLowerCase(), ty = s.type.toLowerCase();
  const o = baseOf(s, subj);
  const t = RT[s.n];
  o.t = t; o.push = /dolly in|push in|creep|slow push|slow dolly|orbit/.test(cam) ? 1.2 : 1.1; o.pan = [22 * dsign, -8]; dsign = -dsign;
  const w = /whip ([LR])/.exec(s.cam);
  if (w) { const dir = w[1] === 'L' ? -1 : 1; o.tr = { type: 'whip', dur: 0.18, dir }; o.pan = [46 * dir, 0]; }
  if (/dutch/.test(cam)) { o.dutch = 5 * (s.n % 2 ? 1 : -1); o.dutchTo = -o.dutch / 2; }
  if (/shake/.test(cam)) o.hand = 4;
  if (/follow/.test(cam) && o.type !== 'follow' && o.type !== 'low') o.follow = true;
  if (SLOWMO[s.n]) o.slow = SLOWMO[s.n];
  if (/crash/.test(ty) || /crash-zoom/.test(cam)) o.crash = { at: t + 0.5, dur: 0.16, k: 1.3 };
  if (s.n === 224) o.tr = { type: 'fade', dur: 0.2 };
  if (s.n === 220 || s.n === 219) o.tr = Object.assign({ type: 'fade', dur: 0.2 }, o.tr && o.tr.type === 'whip' ? {} : {});
  const prev = s.n > 1 ? sceneOf(s.n - 1) : null, sn = sceneOf(s.n);
  if (s.n === 1 || sn !== prev) o.scene = sn;
  tl.shots.push(o);
}

// ---------------------------------------------------------------- helpers for events (script time ts -> real)
const ts = (n) => byN[n].ts, rt = (n) => RT[n];
const flash = (t0, dur, amp, color) => tl.flash.push({ t0, dur, amp, color: color || '#ffffff' });
const shake = (t0, dur, amp) => tl.shake.push({ t0, dur, amp });
const fxr = (type, t0, o) => { const f = Object.assign({ type, t0 }, o); tl.fx.push(f); FXe.push({ type, t0, dur: f.dur }); return f; };
const BEAM_A = (t0, dur, o) => fxr('beam', t0, Object.assign({ x: MOUTH[0], y: MOUTH[1], x2: HANDT[0] + 60, y2: HANDT[1], w: 110, color: '#a040ff', charge: 0.3, grow: 0.12, dur }, o));
const BEAM_T = (t0, dur, o) => fxr('beam', t0, Object.assign({ x: 1000, y: 690, x2: 540, y2: 770, w: 80, color: '#cfeaff', charge: 0.3, grow: 0.12, dur }, o));
const CHG_A = (t0, dur) => fxr('beam', t0, { x: MOUTH[0], y: MOUTH[1], x2: MOUTH[0] + 20, y2: MOUTH[1] + 5, w: 130, color: '#a040ff', charge: Math.min(1.8, dur), grow: 0.05, dur, hit: false });
const CHG_T = (t0, dur) => fxr('beam', t0, { x: 1040, y: 720, x2: 1050, y2: 722, w: 70, color: '#cfeaff', charge: Math.min(1.5, dur), grow: 0.05, dur, hit: false });
const SLASH = (t0, dir, color, o) => fxr('slash', t0, Object.assign(dir < 0 ? { x: 1000, y: 800, x2: 560, y2: 760 } : { x: 600, y: 760, x2: 1040, y2: 820 }, { r: 240, color: color || '#bfe6ff', fly: 0.3 }, o));
const ORBS_A = (t0, n, color) => fxr('orbs', t0, { x: MOUTH[0], y: MOUTH[1], x2: HANDT[0], y2: HANDT[1] + 60, n: n || 5, color: color || '#9a5aff', arc: 260, r: 34 });
const ORBS_T = (t0, n) => fxr('orbs', t0, { x: HANDT[0], y: HANDT[1], x2: 540, y2: 800, n: n || 4, color: '#9fd8ff', arc: 220, r: 30 });
const CLASH = (t0, dur, o) => fxr('beam-clash', t0, Object.assign({ x: MOUTH[0], y: MOUTH[1], x2: HANDT[0] + 60, y2: HANDT[1], colorL: '#a040ff', colorR: '#9fd8ff', w: 115, amp: 0.1, freq: 5.2, dur }, o));
const GLINT = (t0, actor, at, color, r, dur) => fxr('glint', t0, { actor, at, color, r: r || 150, dur: dur || 0.6 });
const HITS = [];
const IMP = (t) => { tl.invert.push([t, t + 0.07]); flash(t + 0.07, 0.3, 1, '#ffffff'); shake(t, 1.3, 34); BASS.push(t); };

// ---------------------------------------------------------------- HOOK (0-3 s, real seconds; frames from the fight)
tl.actors.apep.vis = []; tl.actors.thor.vis = [];
fxr('pillar', 0.0, { x: TX0 + 190, y: FY, w: 170, h: 1800, color: '#bfe6ff', dur: 0.9 }); shake(0.02, 0.6, 14); flash(0.02, 0.18, 0.8, '#e8f6ff');
fxr('glint', 1.0, { actor: 'apep', at: 'eye', color: '#c090ff', r: 190, dur: 0.6 });
fxr('beam-clash', 1.6, { dur: 1.35, x: 660, y: 340, x2: 1060, y2: 700, colorL: '#a040ff', colorR: '#9fd8ff', w: 110, amp: 0.1, freq: 5.5 }); shake(1.7, 0.8, 16);
tl.text.push({ t0: 2.0, t1: 2.95, text: 'WHO SURVIVES?', x: 540, y: 400, size: 120, color: '#f2f0ea', anim: 'slam', shadow: '#7a2ac8', shadowDx: 8, shadowDy: 10 });
tl.glitch.push([2.45, 3.0]); flash(2.62, 0.14, 0.85, '#ffffff');
tl.cues.push({ actor: 'apep', action: 'hypno-gaze', t0: 0, t1: 2.95, params: { x: AX, y: FY, scale: AS, flip: 1, pose: { eyeGlow: 1.8 } } });
tl.cues.push({ actor: 'thor', action: 'belt-power', t0: 0, t1: 2.95, params: { x: TX0, y: FY, scale: TS, flip: -1, aura: [1, 1.6], pose: { eyeGlow: 2.2 } } });

// ---------------------------------------------------------------- actor visibility (shot windows -> real time)
const W = (a, b) => [RT[a], RE(b)];
tl.actors.apep.vis = [[0, 2.95], W(16, 71), W(80, 86), W(93, 195)];
tl.actors.thor.vis = [[0, 2.95], W(18, 71), W(80, 213)];
tl.actors.sea.vis = [W(FB2[0], FB2[1])];
{ const ks = [...KIDSH].sort((a, b) => a - b), wins = []; for (const n of ks) { const w = [RT[n], RE(n)]; if (wins.length && Math.abs(wins[wins.length - 1][1] - w[0]) < 0.01) wins[wins.length - 1][1] = w[1]; else wins.push(w); } tl.actors.kid.vis = wins; }
delete tl.actors.apepB; delete tl.actors.apepF;

// ---------------------------------------------------------------- actor cues from [ANIM]
const AMAP = {
  apep: { rise: ['roar', {}], roar: ['roar', {}], strike: ['strike', { reach: 560, rear2: 0.4 }], 'hypno-gaze': ['hypno-gaze', {}], recoil: ['recoil', {}], talk: ['talk', { voice: 'apep' }], sink: ['sink', { clipY: FY + 1 }], regrow: ['hurt', {}], beam: ['strike', { reach: 300, rear2: 0.5 }], strain: ['roar', { pose: { jaw: 0.6 } }], 'eye-open': ['hypno-gaze', {}], 'coil-squeeze': ['hypno-gaze', {}] },
  thor: { 'land-hero': ['land-hero', {}], block: ['block', {}], 'throw-hammer': ['throw-hammer', {}], 'catch-hammer': ['catch-hammer', {}], 'lightning-call': ['lightning-call', {}], 'belt-power': ['belt-power', { aura: [1, 1.7] }], stagger: ['recoil', {}], 'stagger-back': ['recoil', {}], 'stagger-venom': ['stagger-venom', {}], kneel: ['kneel', {}], talk: ['talk', { voice: 'thor' }], walk: ['walk', { speed: 0.9 }], run: ['run', { speed: 2.4 }], strangled: ['strangled', {}], strain: ['lightning-call', {}], rise: ['idle', {}], 'idle-hurt': ['idle', { pose: { head: 8, bodyRot: 5, venom: 0.5 } }] },
};
const apepRange = (n) => (n >= 16 && n < 72) || (n >= 80 && n < 87) || (n >= 93 && n < 196), thorRange = (n) => (n >= 18 && n < 72) || (n >= 80 && n < 214);
for (const s of sc) {
  if (s.n <= 3) continue;
  const ani = s.extra.split('[FX]')[0];
  for (const who of ['apep', 'thor']) {
    if (who === 'apep' ? !apepRange(s.n) : !thorRange(s.n)) continue;
    const re = new RegExp(who === 'apep' ? 'Apep[^.`]{0,24}`([a-z-]+)`' : 'Thor[^.`]{0,24}`([a-z-]+)`', 'i'); const m = re.exec(ani);
    const row = m && AMAP[who][m[1].toLowerCase()];
    let action = row ? row[0] : (who === 'apep' ? 'hypno-gaze' : 'idle'), params = row ? Object.assign({}, row[1]) : {};
    if (who === 'thor' && !m) { const m2 = /`(block|throw-hammer|catch-hammer|lightning-call|kneel|walk|run|talk)`/.exec(ani); if (m2 && AMAP.thor[m2[1]]) { action = AMAP.thor[m2[1]][0]; params = Object.assign({}, AMAP.thor[m2[1]][1]); } }
    if (who === 'apep' && s.n === 16) { action = 'rise-from-sand'; params = { x: [AX, AX], y: [FY, FY], scale: AS, flip: 1, clipY: FY + 1, pose: Object.assign({ eyeGlow: 1.6 }, APOSE) }; }
    tl.cues.push({ actor: who, action, t0: RT[s.n], t1: Math.max(RE(s.n), RT[s.n] + 0.3), params });
  }
}
// kid: the run-out (own shot #30), hiding-place cutaways have no child body
tl.cues.push({ actor: 'kid', action: 'idle-scared', t0: RT[28], t1: RT[29], params: { x: [1180, 1180], y: 1180, scale: 0.8, flip: 1 } });
tl.cues.push({ actor: 'kid', action: 'scared-back', t0: RT[29], t1: RT[30], params: { x: [1180, 1260], y: [1180, 1190], flip: 1 } });
tl.cues.push({ actor: 'kid', action: 'run', t0: RT[30], t1: RT[30] + 1.3, params: { x: [1480, 2300], y: [1190, 1190], scale: 0.8, flip: 1, speed: 2.6 } });
tl.cues.push({ actor: 'kid', action: 'talk', t0: RT[211], t1: RE(211), params: { voice: 'kid', x: [SPX - 40, SPX - 40], y: [1262, 1262], scale: 0.9, flip: 1, z: 5 } });
// sea serpent (FB-2)
tl.cues.push({ actor: 'sea', action: 'rise-from-sand', t0: RT[88], t1: RT[90], params: { x: [-300, -300], y: [1120, 1120], scale: 2.3, flip: 1, clipY: 1121, pose: { girth: 0.7, len: 1.3, lam: 800, rearK: 0.7, eyeGlow: 0.6, hood: 0.15 } } });
tl.cues.push({ actor: 'sea', action: 'strike', t0: RT[90], t1: RT[92], params: { reach: 520, rear2: 0.4 } });
tl.cues.push({ actor: 'sea', action: 'sink', t0: RT[92], t1: RE(92), params: { clipY: 1121 } });

// ---------------------------------------------------------------- generic fx from [FX] / [UI] text
const COL = (txt) => (/violet|purple|dark/.test(txt) ? '#c090ff' : /blue|electric/.test(txt) ? '#9ae0ff' : /gold|golden/.test(txt) ? '#ffd870' : /red/.test(txt) ? '#ff6a58' : '#c8d8ff');
for (const s of sc) {
  if (s.n <= 3) continue;
  const f = fxText(s).toLowerCase(), t = RT[s.n], n = s.n, subj = subjOf(s);
  if (/violent shake/.test(f)) shake(t, 1.0, 30); else if (/small shake/.test(f)) shake(t, 0.5, 8); else if (/shake low/.test(f)) shake(t, 1.2, 8); else if (/shake/.test(f) || /shake/.test(s.cam.toLowerCase())) shake(t, 0.6, 14);
  if (/flash white then black/.test(f)) { flash(t, 0.2, 1); tl.black.push([t + 0.35, t + 0.95, 0.6]); } else if (/flash white/.test(f)) flash(t, 0.2, 1); else if (/\bflash\b/.test(f)) flash(t, 0.14, 0.8, '#e8f6ff');
  if (/impact ring|\bimpact\b/.test(f) && !/impact frame/.test(f)) fxr('impact', t + 0.05, { x: 1130, y: 900, dur: 0.6, n: 16, r: 260 });
  if (/sparks?\b/.test(f)) fxr('sparks', t + 0.1, { x: 1100, y: 900, n: 18, color: '#ffd89a' });
  if (/\bdust\b|debris|rubble/.test(f)) fxr('dust', t + 0.1, { x: 1000, y: FY, n: 14, r: 120 });
  if (/\bsmoke\b|\bsteam\b/.test(f)) fxr('smoke', t + 0.1, { x: 1060, y: 1000, n: 6, spread: 60 });
  if (/ring ripple|water ripples|\bsplash\b|\bspray\b/.test(f)) fxr('ripple', t + 0.1, { x: 900, y: FY, dur: 1.0, r: 240 });
  if (/`glint`/.test(fxText(s)) && !(n >= FB1[0] && n <= FB1[1]) && (subj === 'apep' || subj === 'thor') && (subj === 'apep' ? apepRange(n) : thorRange(n))) {
    const at = /\b(hand|fist|gauntlet)\b/.test(s.desc.toLowerCase()) ? 'hand' : /belt/.test(s.desc.toLowerCase()) ? 'body' : 'eye';
    GLINT(t + 0.1, subj, subj === 'apep' && at !== 'eye' ? 'eye' : at, COL(f.split('`glint`')[1] ? f.split('`glint`')[1].slice(0, 14) : ''), subj === 'apep' ? 170 : 130, 0.6);
  }
}

// ---------------------------------------------------------------- the power chains (explicit)
const E = (n, k) => (RT[n] + (k || 0));
fxr('beam', E(12, 0.1), { x: 790, y: 470, x2: 1170, y2: 1090, w: 90, color: '#b070ff', charge: 0.2, dur: Math.min(1.4, RE(12) - RT[12]), grow: 0.1 }); flash(E(12, 0.5), 0.18, 0.7, '#e0c8ff'); shake(E(12, 0.5), 0.8, 18);   // mini-flash: Apep hits Ra's boat
flash(E(15, 0.05), 0.12, 0.9, '#ffffff'); shake(E(15, 0.05), 0.4, 12);                                                                                                                           // the cord snaps
fxr('pillar', E(16, 0.1), { x: 700, y: FY, w: 260, h: 1800, color: '#7a3aff', dur: 0.7 }); shake(E(16, 0.1), 1.2, 26); flash(E(16, 0.1), 0.2, 0.7, '#c8a8ff');                                     // Apep rises (dark pillar)
fxr('impact', E(23, 0.1), { x: 1130, y: 900, dur: 1.0, n: 26, r: 340 }); flash(E(23, 0.1), 0.2, 1, '#e8f6ff'); shake(E(23, 0.1), 0.9, 26);                                                          // Thor catches the fangs (P4)
SLASH(E(46, 0.2), -1, '#bfe6ff'); shake(E(47, 0.1), 0.6, 18);                                                                                                                                      // P1 Mjolnir hurled LEFT
SLASH(E(58, 0.2), -1, '#bfe6ff', { r: 260, fly: 0.5 });                                                                                                                                            // speed ramp: hammer wheels around the coils
BEAM_T(E(65, 0.1), 1.0, { x: 1130, y: -200, x2: 700, y2: 800, w: 100 }); flash(E(65, 0.5), 0.16, 0.9, '#e8f6ff'); shake(E(65, 0.5), 0.5, 20);                                                          // P2 lightning bolt
fxr('pillar', E(74, 0.1), { x: 700, y: 1120, w: 220, h: 1500, color: '#7a3aff', dur: 0.7 });                                                                                                     // FB-1: Apep rises in Duat
BEAM_A(E(75, 0.1), 1.0, { x: 790, y: 470, x2: 1170, y2: 1090, w: 90, color: '#b070ff', charge: 0.2 }); flash(E(75, 0.5), 0.14, 0.8, '#ffe8b0'); shake(E(75, 0.5), 0.6, 16);                         // FB-1: beam hits Ra's boat
SLASH(E(76, 0.15), -1, '#f0d890', { r: 200, fly: 0.2 }); SLASH(E(77, 0.15), -1, '#ffe27a', { r: 220, fly: 0.25 });                                                                                // FB-1: Set's spear, Mau's claws
fxr('orbs', E(82, 0.4), { x: MOUTH[0], y: MOUTH[1], x2: MOUTH[0] + 20, y2: MOUTH[1] + 10, n: 6, color: '#9a5aff', arc: 30, r: 26 });                                                            // A3 gathering
ORBS_A(E(83, 0.1), 5); flash(E(84, 0.05), 0.16, 0.9, '#c8a8ff'); shake(E(84, 0.05), 1.0, 30);                                                                                                       // A3 orbs hit, Thor thrown
SLASH(E(91, 0.15), -1, '#cfeaff', { r: 230 }); flash(E(91, 0.4), 0.14, 0.8, '#ffffff'); shake(E(91, 0.4), 0.6, 18);                                                                              // FB-2: hammer on the sea serpent
ORBS_T(E(94, 0.1), 5); BEAM_T(E(95, 0.1), 1.2, { color: '#9fd8ff', w: 110 }); shake(E(95, 0.3), 0.8, 18);                                                                                       // P2 chain lightning
SLASH(E(99, 0.15), 1, '#c090ff', { r: 230 });                                                                                                                                                      // coil sweep
CHG_A(E(104, 0.2), 1.6); CHG_T(E(105, 0.2), 1.6);                                                                                                                                                 // beam-clash 1 charge
CLASH(E(106, 0.0), RE(110) - RT[106]); shake(E(106, 0.0), 0.9, 26); shake(E(107, 0), 3.0, 18);                                                                                                  // beam-clash 1 (draw)
IMP(E(111, 0.5)); fxr('pillar', E(111, 0.6), { x: AX + 800, y: FY, w: 300, h: 1850, color: '#ffffff', dur: 1.0 }); fxr('impact', E(111, 0.6), { x: 640, y: 340, dur: 1.0, n: 26, r: 380 });    // Impact Frame + bass drop
ORBS_A(E(128, 0.3), 3, '#7affc0');                                                                                                                                                                 // venom/green orbs (story)
ORBS_A(E(148, 0.1), 1);                                                                                                                                                                           // the stray blast
fxr('pillar', E(158, 0.1), { x: TEND + 190, y: FY, w: 190, h: 1850, color: '#bfe6ff', dur: 1.0 }); flash(E(158, 0.1), 0.22, 1, '#e8f6ff'); shake(E(158, 0.1), 1.3, 30); fxr('dust', E(158, 0.2), { x: TEND, y: FY - 10, n: 30, r: 160 }); fxr('ripple', E(158, 0.15), { x: TEND, y: FY, dur: 1.0, r: 360 });   // P3 belt awakening (hook frame)
SLASH(E(164, 0.15), -1, '#bfe6ff', { r: 260 });                                                                                                                                                    // the hammer splits a coil
CHG_A(E(173, 0.2), 2.0); CHG_A(E(175, 0.1), 1.8);                                                                                                                                                  // Apep charges again
CLASH(E(176, 0.0), RE(178) - RT[176], { win: 'L', winAt: Math.max(0.5, (RE(178) - RT[176]) * 0.6) }); shake(E(176, 0), 0.9, 26); shake(E(177, 0), 1.4, 28); HITS.push(E(176, 0));                       // beam-clash 2 (Apep pushes)
CHG_A(E(184, 0.2), 1.8);
CLASH(E(191, 0.0), RE(193) - RT[191], { win: 'R', winAt: (RE(193) - RT[191]) * 0.55, colorR: '#ffb0a0' }); shake(E(191, 0.0), 0.9, 26);                                                             // beam-clash 3 (the red cord turns it)
IMP(E(193, 0.6)); fxr('pillar', E(193, 0.7), { x: AX + 800, y: FY, w: 320, h: 1850, color: '#ffb0a0', dur: 1.2 }); fxr('impact', E(193, 0.7), { x: 640, y: 340, dur: 1.0, n: 26, r: 380 });          // Impact Frame + bass drop + speed ramp
flash(E(194, 0.5), 0.2, 1, '#ffffff'); shake(E(194, 0.5), 0.9, 28); tl.tints.push({ t0: RT[194], t1: RT[198], a: 0.22, color: '#7a1218', fadeIn: 0.4, fadeOut: 1.4 });                             // crash-zoom on the eye, seal
tl.tints.push({ t0: RT[196], t1: RT[205], a: 0.2, color: '#6a7a98', fadeIn: 2.0, fadeOut: 2.0 });                                                                                                  // the storm thins
fxr('pillar', E(206, 0.1), { x: SPX + 40, y: 1262, w: 110, h: 1300, color: '#bfe6ff', dur: 1.4 }); flash(E(206, 0.1), 0.2, 0.6, '#e8f6ff'); shake(E(206, 0.1), 0.9, 8); fxr('ripple', E(206, 0.2), { x: SPX + 40, y: 1262, dur: 1.2, r: 260 });   // P6 soft pillar (revival)
fxr('sparks', E(207, 0.2), { x: SPX - 60, y: 1240, n: 14, color: '#ffe9a0' });
// ---- terrain: coils rise with Apep (#16) and fill the battlefield (first `serpent-coils` shot), sink at the seal (#194-#196)
{ const first = sc.find((s) => /serpent-coils/.test(s.extra) && s.n > 16); const sink = sc.find((s) => /`rise` reversed/.test(s.extra) && s.n > 190);
  tl.tracks.rise = [{ t0: 0, t1: 0.01, v: 0 }, { t0: RT[16], t1: RT[16] + 1.6, v: 0.3, ease: 'out' }, { t0: RT[first.n], t1: RT[first.n] + 1.8, v: 1, ease: 'out' }, { t0: RT[sink.n], t1: RT[sink.n] + 2.6, v: 0, ease: 'inOut' }];
  tl.tracks.cf = [{ t0: 0, t1: 0.01, v: 0 }, { t0: RT[16], t1: RT[16] + 1.8, v: 1, ease: 'out' }, { t0: RT[sink.n], t1: RT[sink.n] + 2.6, v: 0, ease: 'inOut' }]; }

// ---------------------------------------------------------------- look: cinema, embers, flashback filters, stinger
tl.cinema.push([RT[22], RT[213]]);
tl.embers.push([STORY, RT[213], '#8ab4ff'], [RT[213], D, '#ffd8a0']);
tl.filters.push({ t0: RT[71] + 0.3, t1: RT[80], css: 'sepia(0.85) saturate(1.5) brightness(1.08) contrast(1.05)', grain: true });      // FB-1: pale gold
tl.filters.push({ t0: RT[86] + 0.3, t1: RT[93], css: 'saturate(0.3) hue-rotate(-14deg) brightness(1.06) contrast(0.95)', grain: true });   // FB-2: cold grey
tl.filters.push({ t0: RT[11], t1: RT[13], css: 'sepia(0.7) saturate(1.4) brightness(1.06)', grain: true });                               // opening mini-flash (gold)
tl.tints.push({ t0: RT[219], t1: RT[223], a: 0.12, color: '#0a0818', fadeIn: 2.0, fadeOut: 1.0 });
tl.text.push({ t0: RT[223] + 0.9, t1: D - 0.2, text: 'IS IT REALLY SEALED?', x: 540, y: 1560, size: 84, color: '#d8c0ff', anim: 'blink', shadow: '#000' });
tl.tints.push({ t0: D - 1.7, t1: D, a: 1, color: '#000000', fadeIn: 1.5, fadeOut: 0.01 });

// ---------------------------------------------------------------- audio cue sheet for make_music.py (real seconds)
const find = (sub) => allU.find((u) => u.text.toLowerCase().startsWith(sub));
const cues = {
  duration: D, story: STORY,
  chapters: [0, RT[22], RT[45], RT[80], RT[115], RT[149], RT[170], RT[200]],
  bassDrops: BASS, hits: [RT[16] + 0.1, RT[23] + 0.1, RT[158] + 0.1, ...HITS],
  musicCut: RT[219] - 0.15, hold: RT[222], whisper: find('the cord never holds').t0,
  fx: FXe.filter((e) => ['beam', 'beam-clash', 'orbs', 'slash', 'pillar'].includes(e.type)),
  shakes: tl.shake.filter((s) => s.amp >= 24).map((s) => s.t0), whips: tl.shots.filter((s) => s.tr && s.tr.type === 'whip').map((s) => s.t),
  cordSnap: RT[15] + 0.05, fb1: [RT[71] + 0.3, RT[80]], fb2: [RT[86] + 0.3, RT[93]], dim: [RT[115], RT[117]], quiet: [RT[144], RT[158]], awaken: RT[158], dawn: RT[214], soft: RT[206],
};
fs.writeFileSync(path.join(AUDIO, 'cues.json'), JSON.stringify(cues, null, 1));

// ---------------------------------------------------------------- finish
tl.shots.sort((a, b) => a.t - b.t);
tl.shake.sort((a, b) => a.t0 - b.t0);
tl.cues.sort((a, b) => a.t0 - b.t0);
const outPath = path.join(HERE, 'timeline-v3.json');
fs.writeFileSync(outPath, JSON.stringify(tl));
const mins = tl.shots.map((s, i) => (i + 1 < tl.shots.length ? tl.shots[i + 1].t : D) - s.t);
const odd = mins.map((m, i) => [i + 1, m]).filter(([i, m]) => m < 0.7 || m > 3.6).map(([i, m]) => `#${i}:${m.toFixed(2)}s`);
console.log(`Wrote ${outPath}: duration=${D.toFixed(2)}s, shots=${tl.shots.length}, cues=${tl.cues.length}, fx=${tl.fx.length}, shot len min/avg/max=${Math.min(...mins).toFixed(2)}/${(D / mins.length).toFixed(2)}/${Math.max(...mins).toFixed(2)}`);
console.log('odd shot lengths (<0.7 or >3.6 s): ' + (odd.join(' ') || 'none'));
