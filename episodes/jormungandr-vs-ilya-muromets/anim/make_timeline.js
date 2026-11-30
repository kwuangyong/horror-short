// Episode #009 JORMUNGANDR vs ILYA MUROMETS. Cuts + cues keyed to audio-anim/words.json + cues.json + sections.json (all times are current audio seconds, no remap).
//   node episodes/jormungandr-vs-ilya-muromets/anim/make_timeline.js   -> anim/timeline.json
const fs = require('fs'), path = require('path');
const kit = require('../../../tools/anim/episode_kit');
const AU = path.join(__dirname, '../audio-anim');
const words = JSON.parse(fs.readFileSync(path.join(AU, 'words.json'), 'utf8'));
const CUE = JSON.parse(fs.readFileSync(path.join(AU, 'cues.json'), 'utf8'));
const SEC = JSON.parse(fs.readFileSync(path.join(AU, 'sections.json'), 'utf8')).sentences, SE = (p) => SEC.find((x) => x.text.startsWith(p));
const norm = (w) => String(w).toLowerCase().replace(/[^a-z0-9']/g, '');
const W = (w, near) => { const c = words.filter((x) => norm(x.word) === norm(w)); if (!c.length) throw new Error('no word ' + w); return (near === undefined ? c[0] : c.reduce((a, b) => (Math.abs(b.start - near) < Math.abs(a.start - near) ? b : a))).start; };
const DUR = 138.0;
const tl = { fps: 30, duration: DUR, holeX: 130, sides: { left: 'jorm', right: 'ilya' }, camInit: { cx: 540, cy: 960, zoom: 1 }, tracks: {}, scenes: [], cues: [], shots: [], shake: [], flash: [], fx: [], text: [], glitch: [], cinema: [], embers: [], props: [], tints: [], black: [], freeze: [], slow: [], invert: [] };
const spk = (name) => words.filter((w) => w.speaker === name).map((w) => [w.start, w.end]);
tl.voices = { jorm: { words: spk('jorm') }, ilya: { words: spk('ilya') }, kid: { words: spk('kid') } };
const A = (actor, action, t0, t1, params) => tl.cues.push({ actor, action, t0, t1, params: params || {} });
const S = (t, type, o) => { o = Object.assign({ push: 1.12, pan: [24, 0] }, o || {}); tl.shots.push(Object.assign({ t, type }, o)); };
const TR = (name, t0, t1, v, ease) => (tl.tracks[name] = tl.tracks[name] || []).push({ t0, t1, v, ease });
const SH = (t0, dur, amp) => tl.shake.push({ t0, dur, amp });
const FL = (t0, dur, amp, color) => tl.flash.push({ t0, dur, amp, color });
const FX = (type, t0, o) => tl.fx.push(Object.assign({ type, t0 }, o));
const whip = (dir, dur) => ({ tr: { type: 'whip', dur: dur || 0.2, dir } });
const IF = (t) => { tl.invert.push([t, t + 0.1]); FL(t - 0.1, 0.1, 1, '#ffffff'); SH(t, 0.7, 30); };   // Impact Frame: white flash then 3 frames of B&W inverted
const VEN = '#3cff7a', GOLD = '#ffcf60', FIRE = '#ff9a30';
// ---------------------------------------------------------------- domains: Midgard sea (Jormungandr), Murom steppe (Ilya), ONE battlefield (frozen black-rock coast), under-ice (ending)
tl.domains = {
  midgard: { sky: ['#01060a', '#0a3a2c'], glow: '#3aff7a', floor: ['#06241e', '#010605'], motif: 'none', rock: '#04100e', sigil: '#3cff7a', motes: '#7affc0', mist: '#2a7a5a', horizon: 950 },
  murom: { sky: ['#2a1038', '#ff9a48'], glow: '#ffb060', floor: ['#6a4a26', '#1c1208'], motif: 'none', motes: '#ffd8a0', mist: '#d8a070', horizon: 960 },
  icecoast: { sky: ['#020718', '#1e3258'], glow: '#bcd8ff', floor: ['#34486c', '#070b18'], motif: 'none', motes: '#e8f4ff', mist: '#7a9ad0', horizon: 1000,
    eclipse: { x: 760, y: 310, r: 175, track: 'moonT', sun: '#eaf2ff', corona: '#bcd0ff', moon: 'rgba(0,0,0,0)', dark: '#020510', skyDarkMax: 0, gDarkMax: 0, rayK: 0.6, coronaR: 2.6, coronaMid: 0.25 } },
  under: { sky: ['#01050c', '#08202c'], glow: '#3aff7a', floor: ['#183a58', '#030a14'], motif: 'none', motes: '#7affc0', mist: '#2a7a8a', horizon: 1000,
    eclipse: { x: 760, y: 310, r: 175, track: 'moonT', sun: '#eaf2ff', corona: '#bcd0ff', moon: 'rgba(0,0,0,0)', dark: '#020510', skyDarkMax: 0, gDarkMax: 0, rayK: 0.6, coronaR: 2.6, coronaMid: 0.25 } },
};
tl.tracks.moonT = [{ t0: 0, t1: 0.01, v: 0 }];
// layout (world px): Jormungandr COLOSSAL (scale 2.8), Ilya ~1/4.5 of its reared height, ground FY
const AX = -560, FY = 1230, AS = 2.8, TS = 0.8, TX0 = 1080, SQ = 1080, TEND = 1260, KX = 1560, BOATX = 2160, PX = 1400;
const WRAPX = (SQ - AX) / AS;
const JPOSE = { girth: 0.78, len: 1.5, lam: 900, rearK: 0.72 }, JPOSE_SQ = Object.assign({}, JPOSE, { girth: 0.42 });
const AURA_J = { colors: ['#0a5a30', '#3cff7a', '#e8ffd8'], r: 330, h: 320 };
tl.actors = {
  jorm: { kind: 'jorm', x: AX, y: FY, scale: AS, flip: 1, z: 2, pose: JPOSE, aura: AURA_J, rim: '#7affc0', rimPx: 9 },
  jormB: { kind: 'jorm', x: AX, y: FY, scale: AS, flip: 1, z: 1, pose: JPOSE_SQ, rim: '#7affc0', rimPx: 9 },
  jormF: { kind: 'jorm', x: AX, y: FY, scale: AS, flip: 1, z: 3, pose: JPOSE_SQ, aura: AURA_J, rim: '#7affc0', rimPx: 9 },
  ilya: { kind: 'ilya', x: TX0, y: FY, scale: TS, flip: -1, z: 2, aura: { colors: ['#c44a10', '#ff9a30', '#ffe9a0'], r: 250, h: 240 }, rim: '#ffd890', rimPx: 9 },
  kid: { kind: 'kid', x: KX, y: 1128, scale: 0.72, flip: -1, z: 0.8 },
};
// ---------------------------------------------------------------- key times (from sections.json / words.json / cues.json)
const STORY = SE('A fishing').start;
const gi0 = 10.62, gi1 = SE('Then I shot').end, mi0 = 4.4, mi1 = 9.9;
tl.actors.jorm.vis = [[mi0, mi1 + 0.35], [26.4, 64.8], [70.5, 108.6]];
tl.actors.jormB.vis = [[0, 2.95], [64.8, 70.5]];
tl.actors.jormF.vis = [[0, 2.95], [64.8, 70.5]];
tl.actors.ilya.vis = [[0, 2.95], [gi0 - 0.05, gi1 + 0.45], [30.3, 125.0]];
tl.actors.kid.vis = [[STORY, 35.4], [80.2, 81.6], [85.6, 88.3], [113.5, 131.0]];
// ================================================================ OPENING via episode_kit (hook text/glitch, 3 split-roll instances, plates, pillars <= 0.75 s, VS + CTA)
const T = kit.opening(tl, {
  hookEnd: 3.0, hookText: 2.0, lockL: 4.1, monsterIntro: [mi0, mi1], lockR: CUE.lockR, guardianIntro: [gi0, gi1], story: STORY,
  monster: { kind: 'jorm', label: 'JÖRMUNGANDR', sub: 'NORSE WORLD SERPENT', title: 'NORSE WORLD SERPENT', domain: 'midgard', color: '#6dff9a', glow: '#0a5a30', card: { fx: 10, fy: 255, fscale: 0.4, idle: 'idle-card' }, pillar: { x: 1030, y: 1130 } },
  guardian: { kind: 'ilya', label: 'ILYA MUROMETS', sub: 'RUSSIAN BOGATYR', title: 'RUSSIAN BOGATYR', domain: 'murom', color: '#ffb050', glow: '#7a3a10', card: { fy: 270, fscale: 0.5 }, pillar: { x: 940, y: 1120 } },
});
// ---- props
const COILJ = { body: '#07140f', body2: '#12302a', sheen: '#2a8a5a', vein: '#3cff7a', sand: '#24385a', haze: '#1a4a4a', sp: 1 };
const MIDC = { body: '#06141c', body2: '#0f3a34', sheen: '#2a8a6a', vein: '#3cff7a', sand: '#05161a', haze: '#0b3a3c', sp: 1 };
const rect = (x0, y0, x1, y1, fill, o) => Object.assign({ k: 'poly', pts: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], fill }, o || {});
tl.props.push(
  // ---- COLOSSAL JORMUNGANDR on the ice coast: coil arcs from foreground to horizon (far set 'cf', mid + near 'rise')
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 0.1, scene: 'domain-icecoast', track: 'cf', ...COILJ, arcs: [
    { x0: -1250, x1: -520, y: 1010, h: 560, w: 180, d: 0.7, ph: 1.0 }, { x0: -40, x1: 620, y: 1006, h: 640, w: 200, d: 0.72, ph: 2.1, delay: 0.1 }, { x0: 760, x1: 1420, y: 1008, h: 560, w: 190, d: 0.7, ph: 3.4, delay: 0.2 }, { x0: 1560, x1: 2300, y: 1010, h: 680, w: 200, d: 0.72, ph: 5.0, delay: 0.3 }] },
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 0.4, scene: 'domain-icecoast', track: 'rise', ...COILJ, arcs: [
    { x0: -1150, x1: -380, y: 1140, h: 760, w: 250, d: 0.3, ph: 0.5 }, { x0: 260, x1: 1000, y: 1160, h: 700, w: 240, d: 0.28, ph: 2.2, delay: 0.12 }, { x0: 900, x1: 1760, y: 1150, h: 820, w: 260, d: 0.28, ph: 4.0, delay: 0.25 }] },
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 3.6, scene: 'domain-icecoast', track: 'rise', ...COILJ, arcs: [
    { x0: -1700, x1: -1000, y: 1360, h: 460, w: 330, d: 0, ph: 1.4 }] },
  // Midgard sea: the same serpent filling the black water (intro 1)
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 0.3, scene: 'domain-midgard', track: 'cd', ...MIDC, arcs: [
    { x0: -900, x1: -80, y: 1040, h: 720, w: 250, d: 0.45, ph: 0.6 }, { x0: 560, x1: 1380, y: 1050, h: 800, w: 270, d: 0.4, ph: 2.3, delay: 0.1 }, { x0: -300, x1: 520, y: 1010, h: 520, w: 190, d: 0.7, ph: 4.2, delay: 0.2 }, { x0: 1100, x1: 1900, y: 1010, h: 560, w: 200, d: 0.7, ph: 5.1, delay: 0.3 }] },
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 3.6, scene: 'domain-midgard', track: 'cd', ...MIDC, arcs: [{ x0: -1300, x1: -560, y: 1330, h: 480, w: 330, d: 0, ph: 1.9 }, { x0: 900, x1: 1700, y: 1340, h: 420, w: 320, d: 0, ph: 3.7, delay: 0.15 }] },
  // under-ice (ending): coil body drifting under the ice
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 0.2, scene: 'domain-under', track: 'cu', ...COILJ, haze: '#2a6a7a', body: '#0b2a2a', body2: '#14464a', arcs: [
    { x0: -1000, x1: -100, y: 1120, h: 520, w: 260, d: 0.5, ph: 0.4 }, { x0: 300, x1: 1200, y: 1130, h: 620, w: 280, d: 0.45, ph: 2.0, delay: 0.1 }, { x0: 900, x1: 1900, y: 1125, h: 540, w: 270, d: 0.5, ph: 3.8, delay: 0.2 }] },
  // rising terrain on the battlefield: ice spires + rock (track 'rise': up in the hook, 0 at story start, up at "rose", again at "coils rose like mountains")
  { type: 'spire', x: 360, y: 1215, scale: 1, z: 0.2, scene: 'domain-icecoast', track: 'rise', rock: '#0e1a2c', color: '#7ad8ff', h: 900, w: 260, tilt: -7, seed: 4 },
  { type: 'spire', x: 880, y: 1230, scale: 0.9, z: 0.2, scene: 'domain-icecoast', track: 'rise2', rock: '#0e1a2c', color: '#7ad8ff', h: 700, w: 220, tilt: 8, seed: 6 },
  { type: 'spire', x: 1240, y: 1215, scale: 1, z: 0.2, scene: 'domain-icecoast', track: 'rise2', rock: '#0e1a2c', color: '#7ad8ff', h: 820, w: 240, tilt: -5, seed: 9 },
  // stone pillar from Ilya's arrow (high ground)
  { type: 'monolith', x: PX, y: 1215, scale: 1, z: 0.9, scene: 'domain-icecoast', track: 'pil', rock: '#4a4a56', color: '#ffd890', h: 520, w: 230, tilt: 0, seed: 3 },
  // ice spire carrying the serpent's head (#58)
  { type: 'spire', x: 560, y: 1230, scale: 1, z: 0.3, scene: 'domain-icecoast', track: 'ispire', rock: '#2a4a70', color: '#bfe8ff', h: 980, w: 240, tilt: 3, seed: 12 },
  // shore: huts (kid's hut glows), black rocks, upturned boat
  { type: 'shape', x: KX, y: 1112, scale: 1, z: 0.5, scene: 'domain-icecoast', shapes: [
    rect(-130, -150, 130, 0, '#1c1612'), { k: 'poly', pts: [[-170, -140], [0, -260], [170, -140]], fill: '#2a2018' }, rect(-30, -120, 34, -50, '#ffb860', { op: 0.9 }), { k: 'glow', cx: 0, cy: -85, r: 200, color: '#ffb860', op: 0.45 }] },
  { type: 'shape', x: KX + 300, y: 1112, scale: 0.9, z: 0.5, scene: 'domain-icecoast', shapes: [rect(-120, -140, 120, 0, '#1a1410'), { k: 'poly', pts: [[-160, -130], [0, -240], [160, -130]], fill: '#262018' }, rect(-24, -110, 24, -56, '#ffb860', { op: 0.35 })] },
  { type: 'shape', x: 0, y: 1160, scale: 1, z: 0.45, scene: 'domain-icecoast', shapes: [
    { k: 'poly', pts: [[1330, 0], [1380, -70], [1450, -40], [1540, -86], [1640, -30], [1700, 0]], fill: '#05070c' }, { k: 'poly', pts: [[1900, 0], [1960, -60], [2050, -30], [2120, -70], [2200, -20], [2290, 0]], fill: '#05070c' }, { k: 'poly', pts: [[2290, 0], [2340, -50], [2420, -20], [2480, 0]], fill: '#05070c' }] },
  { type: 'shape', x: BOATX, y: 1135, scale: 1, z: 0.6, scene: 'domain-icecoast', shapes: [
    { k: 'poly', pts: [[-190, 0], [-150, -70], [-60, -108], [60, -108], [150, -70], [190, 0]], fill: '#3a2a1e' }, { k: 'poly', pts: [[-190, 0], [-150, -70], [-120, -66], [-150, 0]], fill: '#4c3a2a' },
    { k: 'poly', pts: [[-60, -108], [60, -108], [70, -92], [-70, -92]], fill: '#241a12' }, { k: 'poly', pts: [[-120, -12], [120, -12], [120, -6], [-120, -6]], fill: '#241a12' }, { k: 'poly', pts: [[-90, -52], [90, -52], [90, -46], [-90, -46]], fill: '#241a12' }] },
  // ice cracks (star under the kid / under the clash)
  { type: 'shape', x: 1180, y: 1180, scale: 1, z: 0.35, scene: 'domain-icecoast', shapes: [
    { k: 'poly', pts: [[-420, 0], [-250, -14], [-90, 6], [0, -4], [140, 12], [320, -10], [470, 4]], fill: 'none', stroke: '#bfe8ff', sw: 7, track: 'cr' }, { k: 'poly', pts: [[0, -4], [-40, 60], [30, 120], [-10, 200]], fill: 'none', stroke: '#bfe8ff', sw: 6, track: 'cr' }, { k: 'poly', pts: [[0, -4], [60, 50], [160, 90], [190, 160]], fill: 'none', stroke: '#bfe8ff', sw: 5, track: 'cr' }, { k: 'glow', cx: 0, cy: 0, r: 220, color: '#7ad8ff', op: 0.5, track: 'cr' }] },
  // horse (Ilya's unnamed horse): crashes down the cliff, stands behind him, kneels at the shriek, bolts away. Faces LEFT.
  { type: 'shape', x: 0, y: 0, scale: 1.0, z: 0.7, scene: 'domain-icecoast', vis: [[31.0, 76.0]], xTrack: 'hx', yTrack: 'hy', shapes: [
    { k: 'poly', pts: [[-20, -250], [130, -250], [160, -190], [140, -130], [-40, -130], [-110, -170]], fill: '#4a3424' }, { k: 'poly', pts: [[-110, -170], [-170, -300], [-130, -360], [-70, -330], [-60, -220]], fill: '#4a3424' }, { k: 'poly', pts: [[-130, -360], [-250, -330], [-250, -290], [-170, -300]], fill: '#4a3424' }, { k: 'poly', pts: [[-150, -358], [-130, -410], [-110, -350]], fill: '#2a1c12' }, { k: 'poly', pts: [[-110, -350], [-60, -330], [-90, -240], [-130, -280]], fill: '#1a120c' },
    { k: 'poly', pts: [[150, -230], [210, -160], [200, -80], [180, -150]], fill: '#1a120c' }, { k: 'ell', cx: -170, cy: -328, rx: 6, ry: 5, fill: '#fff6d8' },
    { k: 'poly', pts: [[-70, -140], [-40, -140], [-46, -10], [-80, -10]], fill: '#2e2018', syTrack: 'hk', pivot: [-55, -140] }, { k: 'poly', pts: [[-20, -140], [10, -140], [4, -10], [-30, -10]], fill: '#3a281a', syTrack: 'hk', pivot: [-10, -140] },
    { k: 'poly', pts: [[90, -140], [124, -140], [118, -10], [84, -10]], fill: '#2e2018', syTrack: 'hk', pivot: [104, -140] }, { k: 'poly', pts: [[40, -140], [72, -140], [66, -10], [34, -10]], fill: '#3a281a', syTrack: 'hk', pivot: [54, -140] }] },
  // Ilya's steel lance (story): attached to his hand while blocking the fangs
  { type: 'shape', x: TX0, y: 960, scale: 1, z: 6, scene: 'domain-icecoast', vis: [[32.0, 34.2]], attach: { actor: 'ilya', marker: 'hand', track: 'lanceT' }, shapes: [
    { k: 'poly', pts: [[-6, 40], [6, 40], [-260, -300], [-272, -292]], fill: '#8a6a44' }, { k: 'poly', pts: [[-250, -312], [-300, -420], [-272, -300]], fill: '#dfe6f0' }, { k: 'poly', pts: [[-250, -312], [-290, -394], [-272, -300]], fill: '#8a94a8' }] },
  // iron hoops (Svyatogor's sword) clamping the serpent's coil
  { type: 'shape', x: 700, y: 1060, scale: 1, z: 2.6, scene: 'domain-icecoast', shapes: [0, 1, 2].flatMap((i) => [{ k: 'ell', cx: 0, cy: -i * 90, rx: 200 - i * 30, ry: 54, fill: 'none', stroke: '#9aa0b0', sw: 16, track: 'hoop' }, { k: 'ell', cx: 0, cy: -i * 90 - 6, rx: 200 - i * 30, ry: 54, fill: 'none', stroke: '#e4e8f0', sw: 4, track: 'hoop' }]) },
  // ice wall shattered by the cap tap (#37)
  { type: 'shape', x: 300, y: 1200, scale: 1, z: 0.35, scene: 'domain-icecoast', shapes: [
    { k: 'poly', pts: [[-160, 0], [-140, -520], [-60, -640], [20, -560], [60, -700], [140, -520], [200, 0]], fill: '#7ac8f0', op: 0.9, track: 'iwall' }, { k: 'poly', pts: [[-100, 0], [-90, -480], [-30, -560], [40, -380], [80, 0]], fill: '#d8f4ff', op: 0.6, track: 'iwall' }, { k: 'glow', cx: 20, cy: -300, r: 360, color: '#bfe8ff', op: 0.55, track: 'iwall' }] },
  // gray cat in the fog + its shadow swelling into a serpent (#41-43)
  { type: 'shape', x: 860, y: 1170, scale: 1, z: 1.2, scene: 'domain-icecoast', vis: [[60.2, 64.8]], shapes: [
    { k: 'glow', cx: 0, cy: -30, r: 200, color: '#1a2a3a', op: 0.7, track: 'cat' },
    { k: 'ell', cx: 0, cy: -34, rx: 46, ry: 26, fill: '#8a8f9a', track: 'cat' }, { k: 'ell', cx: 40, cy: -52, rx: 22, ry: 20, fill: '#8a8f9a', track: 'cat' }, { k: 'poly', pts: [[30, -66], [34, -90], [46, -68]], fill: '#8a8f9a', track: 'cat' }, { k: 'poly', pts: [[48, -66], [58, -88], [60, -62]], fill: '#8a8f9a', track: 'cat' }, { k: 'poly', pts: [[-40, -40], [-90, -70], [-100, -50], [-44, -24]], fill: '#8a8f9a', track: 'cat' },
    { k: 'ell', cx: 50, cy: -54, rx: 4, ry: 4, fill: '#3cff7a', track: 'cat' }, { k: 'ell', cx: 36, cy: -54, rx: 4, ry: 4, fill: '#3cff7a', track: 'cat' },
    { k: 'poly', pts: [[-80, 0], [-30, -14], [60, -14], [150, 0], [60, 10], [-40, 10]], fill: '#000', op: 0.85, track: 'catS', sxTrack: 'catK', syTrack: 'catK', pivot: [0, 0] },
    { k: 'poly', pts: [[60, -10], [130, -150], [170, -230], [210, -150], [180, -10]], fill: '#000', op: 0.95, track: 'catS', sxTrack: 'catK', syTrack: 'catK', pivot: [60, 0] }, { k: 'ell', cx: 170, cy: -200, rx: 12, ry: 8, fill: '#3cff7a', track: 'catS' }] },
  // tsunami wall (#51-56): rises behind the serpent, towers over the huts, splits on the stone
  { type: 'shape', x: 560, y: 1230, scale: 1, z: 0.35, scene: 'domain-icecoast', yTrack: 'tsuY', shapes: [
    { k: 'poly', pts: [[-1500, 0], [-1500, -1500], [-1100, -1560], [-760, -1420], [-380, -1620], [60, -1480], [420, -1640], [800, -1500], [1200, -1560], [1600, -1460], [1900, -1540], [1900, 0]], fill: '#0c3a46' },
    { k: 'poly', pts: [[-1500, -400], [-1500, -1500], [-1100, -1560], [-760, -1420], [-380, -1620], [60, -1480], [420, -1640], [800, -1500], [1200, -1560], [1600, -1460], [1900, -1540], [1900, -400]], fill: '#16626a', op: 0.7 },
    { k: 'poly', pts: [[-1100, -1560], [-1060, -1620], [-980, -1560], [-900, -1620], [-760, -1420]], fill: '#e8fbff' }, { k: 'poly', pts: [[-380, -1620], [-340, -1690], [-260, -1620], [-160, -1680], [60, -1480]], fill: '#e8fbff' }, { k: 'poly', pts: [[420, -1640], [470, -1700], [560, -1640], [650, -1700], [800, -1500]], fill: '#e8fbff' }, { k: 'poly', pts: [[1200, -1560], [1250, -1630], [1340, -1560], [1430, -1620], [1600, -1460]], fill: '#e8fbff' }] },
);
// ---- tracks
TR('rise', 0, 0.01, 1); TR('rise', STORY - 0.05, STORY - 0.03, 0); TR('rise', 26.7, 27.7, 1, 'out'); TR('rise', 108, 109.2, 0, 'inOut');
TR('cf', 0, 0.01, 1); TR('cf', STORY - 0.05, STORY - 0.03, 0); TR('cf', 26.7, 28.4, 1, 'out'); TR('cf', 108, 109.2, 0, 'inOut');
tl.tracks.cd = [{ t0: 0, t1: 0.01, v: 0 }, { t0: 4.45, t1: 5.9, v: 1, ease: 'out' }, { t0: T.emerge.L[0] + 0.3, t1: T.emerge.L[0] + 0.31, v: 0 }];
TR('rise2', 0, 0.01, 0); TR('rise2', 56.9, 58.1, 1, 'out'); TR('rise2', 108, 109.2, 0, 'inOut');
TR('pil', 0, 0.01, 0); TR('pil', 83.35, 83.75, 1, 'out');
TR('ispire', 0, 0.01, 0); TR('ispire', 88.4, 89.2, 1, 'out'); TR('ispire', 91.0, 91.12, 0);
TR('cr', 0, 0.01, 0); TR('cr', 22.9, 25.7, 1, 'in'); TR('cr', 25.8, 26.4, 0); TR('cr', 94.0, 94.4, 1, 'out'); TR('cr', 96.6, 97.0, 0);
TR('hoop', 0, 0.01, 0); TR('hoop', 44.8, 44.95, 1); TR('hoop', 47.2, 47.5, 0);
TR('iwall', 0, 0.01, 0); TR('iwall', 51.8, 52.4, 1, 'out'); TR('iwall', 53.12, 53.14, 0);
TR('cat', 0, 0.01, 0); TR('cat', 60.3, 60.8, 1); TR('cat', 63.4, 63.8, 0); TR('catS', 0, 0.01, 0); TR('catS', 63.2, 63.5, 1); TR('catK', 0, 0.01, 0.2); TR('catK', 63.3, 64.8, 2.6, 'in');
TR('tsuY', 0, 0.01, 5400); TR('tsuY', 77.5, 79.2, 1260, 'out'); TR('tsuY', 84.4, 86.4, 5400, 'in');
TR('lanceT', 0, 0.01, 1);
TR('hx', 0, 0.01, 1930); TR('hy', 0, 0.01, FY - 10); TR('hk', 0, 0.01, 1);
TR('hx', 31.1, 31.2, 1700); TR('hy', 31.1, 31.2, -800); TR('hy', 31.2, 32.0, FY - 10, 'in'); TR('hx', 32.0, 33.0, 1930, 'out'); TR('hk', 73.2, 73.8, 0.3, 'out'); TR('hx', 74.6, 75.9, 2800, 'in'); TR('hk', 74.6, 74.8, 1);
TR('eye', 0, 0.01, 0.02); TR('eye', 131.4, 132.6, 1, 'out'); TR('star', 0, 0.01, 0); TR('star', 131.9, 132.0, 1); TR('star', 132.3, 133.2, 0);
TR('cu', 0, 0.01, 0); TR('cu', 124.9, 126.2, 1, 'out');
// under-ice eye (#81): giant venom-green eye opens under the ice, same screen position as #7's serpent eye
tl.props.push({ type: 'shape', x: 600, y: 1250, scale: 1, z: 0.4, scene: 'domain-under', shapes: [
  { k: 'poly', pts: [[-330, 0], [-150, -26], [0, -34], [150, -26], [330, 0]], fill: '#07202a' }, { k: 'glow', cx: 0, cy: 0, r: 330, color: '#3cff7a', op: 0.85, track: 'eye' },
  { k: 'poly', pts: [[-170, 0], [0, -86], [170, 0], [0, 86]], fill: '#aaff5a', track: 'eye', syTrack: 'eye', pivot: [0, 0] }, { k: 'ell', cx: 0, cy: 0, rx: 18, ry: 82, fill: '#02070a', track: 'eye', syTrack: 'eye', pivot: [0, 0] },
  { k: 'poly', pts: [[0, -260], [18, -22], [0, -4], [-18, -22]], fill: '#ffffff', op: 0.9, track: 'star' }, { k: 'poly', pts: [[-220, 0], [-22, -14], [220, 0], [22, 14]], fill: '#ffffff', op: 0.8, track: 'star' }] });
// ================================================================ 0 HOOK (0-3 s): the crush (real frame from #44-45), no narration
const SQA = { wrapX: WRAPX, wrapY: 40, wrapR: 80, wrapH: 150, coilLift: 320, turns: 1.25, headRot: -5 };
A('jormB', 'coil-squeeze', 0, 2.95, Object.assign({ layer: 1 }, SQA)); A('jormF', 'coil-squeeze', 0, 2.95, Object.assign({ layer: 2 }, SQA));
A('ilya', 'strangled', 0, 2.95, { x: [SQ, SQ], flip: -1, pose: { hammer: 1 } });
S(0, 'cu', { scene: 'domain-icecoast', actor: 'ilya', zoom: 2.2, dy: -90, dx: 60, push: 1.14, pan: [-26, 10], hand: 3 });
FX('glint', 0.25, { actor: 'jormF', at: 'eye', color: '#7dff9a', r: 160, dur: 0.6 });
S(1.0, 'ecu', { actor: 'ilya', at: 'hammer', zoom: 1.7, dx: 110, dy: -120, push: 1.2, pan: [20, -14], hand: 3 });
FX('sparks', 1.05, { x: SQ - 50, y: 640, n: 26, color: '#ffd890' }); SH(1.0, 1.0, 7);
S(2.0, 'low', { actor: 'ilya', dx: -120, zoom: 0.62, ground: 0.8, push: 1.12, pan: [30, 20], dutch: -3 });
// ================================================================ 1 SPLIT-ROLL + 2 intros (shots only; plates/pillars from the kit)
S(3.0, 'wide', { scene: 'domain-midgard', cx: 540, cy: 900, zoom: 1.0, push: 1.05, pan: [10, 0] });
// ---- Jormungandr's Midgard sea (#5-8)
const AIX = 330, AIY = 1130, AIS = 2.1;
A('jorm', 'rise', mi0, 5.7, { x: [AIX, AIX], y: [AIY, AIY], scale: AIS, flip: 1, clipY: AIY + 1 });
A('jorm', 'talk', 5.7, 8.0, { voice: 'jorm' }); A('jorm', 'stare', 8.0, mi1 + 0.35, {});
S(mi0, 'low', { scene: 'domain-midgard', actor: 'jorm', dx: 520, zoom: 0.62, ground: 0.86, push: 1.14, pan: [-30, 16] });
S(5.8, 'cu', { actor: 'jorm', fill: 0.72, push: 1.16, pan: [24, -12], dutch: 6, ...whip(-1) });
S(7.3, 'ecu', { actor: 'jorm', at: 'eye', zoom: 1.7, push: 1.25, pan: [-16, 6] });
FX('glint', 7.45, { actor: 'jorm', at: 'eye', color: VEN, r: 190, dur: 0.6 });
S(8.6, 'wide', { cx: 700, cy: 700, zoom: 0.6, push: 1.14, pan: [0, -26], ...whip(1) });
FX('orbs', 8.7, { x: AIX + 700, y: 560, x2: 1250, y2: 420, n: 4, color: '#7affb0', arc: 200 });
// ---- Ilya's Murom steppe (#10-13): oak, timber hut, bench, warm light
tl.props.push(
  { type: 'shape', x: 160, y: 1130, scale: 1, z: 0.3, scene: 'domain-murom', shapes: [rect(-40, -460, 40, 0, '#2a1a10'), { k: 'ell', cx: 0, cy: -560, rx: 260, ry: 190, fill: '#2a2a14' }, { k: 'ell', cx: -140, cy: -470, rx: 160, ry: 110, fill: '#38381a' }, { k: 'ell', cx: 150, cy: -480, rx: 170, ry: 120, fill: '#242410' }, { k: 'glow', cx: 0, cy: -500, r: 380, color: '#ffa850', op: 0.3 }] },
  { type: 'shape', x: 900, y: 1120, scale: 1, z: 0.3, scene: 'domain-murom', shapes: [rect(-200, -200, 200, 0, '#3a2414'), { k: 'poly', pts: [[-250, -190], [0, -360], [250, -190]], fill: '#2a1a0e' }, rect(-40, -150, 50, -50, '#ffcf80', { op: 0.95 }), { k: 'glow', cx: 0, cy: -100, r: 300, color: '#ffb060', op: 0.5 }, rect(-180, -120, -150, 0, '#2a180c'), rect(150, -120, 180, 0, '#2a180c')] },
  { type: 'shape', x: 640, y: 1125, scale: 1, z: 0.4, scene: 'domain-murom', shapes: [rect(-90, -66, 90, -50, '#5a3a1e'), rect(-76, -50, -58, 0, '#3a2412'), rect(58, -50, 76, 0, '#3a2412')] });
const TIX = 640, TIY = 1120, TIS = 0.86;
A('ilya', 'land-hero', gi0 - 0.05, 11.9, { x: [TIX, TIX], y: [TIY, TIY], scale: TIS, flip: -1 });
A('ilya', 'talk', 11.9, 15.55, { voice: 'ilya' }); A('ilya', 'draw-bow', 15.55, gi1 + 0.4, { pose: {} });
S(gi0, 'low', { scene: 'domain-murom', actor: 'ilya', zoom: 1.25, ground: 0.86, push: 1.14, pan: [30, 14] });
S(12.2, 'cu', { actor: 'ilya', fill: 0.62, push: 1.15, pan: [-22, -10], dutch: -5, ...whip(1) });
S(14.2, 'ecu', { actor: 'ilya', at: 'eye', zoom: 4.4, push: 1.25, pan: [16, 4] });
FX('glint', 14.35, { actor: 'ilya', at: 'eye', color: GOLD, r: 130, dur: 0.6 });
S(15.55, 'wide', { cx: 580, cy: 900, zoom: 0.92, push: 1.14, pan: [0, -24], ...whip(-1) });
FX('orbs', 15.7, { x: TIX - 120, y: 560, x2: -100, y2: 520, n: 4, color: FIRE, arc: 220 });
A('ilya', 'idle', gi1 + 0.45, 30.2, { x: [TX0, TX0], y: [FY, FY], scale: TS, flip: -1 });
// ================================================================ 2 STORY on ONE battlefield (frozen black-rock coast under the full moon)
// kid: hut -> wakes -> walks to the shore -> frozen with fear -> flees right at "ran"
A('kid', 'sleep', STORY, 19.9, { x: [KX, KX], y: [1128, 1128], scale: 0.7, flip: -1 }); A('kid', 'bed-wake', 19.9, 21.0, {}); A('kid', 'idle-scared', 21.0, 22.4, {});
A('kid', 'walk', 22.4, 24.3, { x: [KX, 1380], y: [1128, 1160], scale: [0.7, 0.85], flip: -1 }); A('kid', 'look-up', 24.3, 25.4, {}); A('kid', 'gasp', 25.4, 26.4, {});
A('kid', 'cower', 26.4, 29.0, { z: 1 }); A('kid', 'idle-scared', 29.0, 33.9, { z: 1 });
const fleeEnd = kit.kidFlee(tl, { actor: 'kid', t: 34.0, x0: 1380, x1: 2300, y: 1160, scale: 0.85, dur: 1.3 });
// camera + shots
S(STORY, 'wide', { scene: 'domain-icecoast', cx: 1400, cy: 900, zoom: 0.9, push: 1.1, pan: [30, -10] });                                    // 15 village, boat, moon
S(20.0, 'insert', { cx: KX, cy: 1010, zoom: 2.0, push: 1.14, pan: [-24, 6] }); SH(20.7, 0.5, 6);                                           // 16 kid wakes, whisper rattles the window
S(22.4, 'follow', { actor: 'kid', dx: -40, dy: -190, zoom: 1.5, push: 1.1, pan: [-34, -10] });                                             // 17 kid walks to the ice
S(24.3, 'insert', { cx: 1250, cy: 1150, zoom: 1.7, push: 1.14, pan: [30, 6] }); SH(24.7, 1.0, 8);                                           // 18 cracks race under the feet
S(25.4, 'reaction', { actor: 'kid', fill: 0.62, push: 1.14, pan: [14, 0] });                                                                // 19 kid frozen
// Jormungandr rises (colossal): #20-22
A('jorm', 'rise', 26.6, 27.9, { x: [AX, AX], y: [FY, FY], scale: AS, flip: 1, clipY: FY + 1 });
S(26.6, 'low', { actor: 'jorm', dx: 700, zoom: 0.5, ground: 0.84, push: 1.12, pan: [26, -16] });                                           // 20 coils burst through the ice
FX('pillar', 27.35, { x: AX + 420, y: FY, w: 260, color: VEN, dur: 0.6 }); FX('soil', 27.4, { x: AX + 400, y: FY, n: 30 }); SH(27.35, 1.2, 22); FL(27.35, 0.14, 0.7, '#d8ffe8');
S(28.3, 'wide', { cx: 430, cy: 640, zoom: 0.58, push: 1.1, pan: [30, -10] });                                                               // 21 epic wide: ring to the horizon
A('jorm', 'stare', 27.9, 31.4, {});
S(29.6, 'ecu', { actor: 'jorm', at: 'eye', zoom: 1.5, push: 1.24, pan: [-14, 4] }); FX('glint', 29.7, { actor: 'jorm', at: 'eye', color: VEN, r: 190, dur: 0.6 });   // 22 eye on the kid
// #23 strike, #24 Ilya crashes down the cliff and meets the fangs on his lance
A('jorm', 'strike', 30.4, 31.7, { reach: 700 });
A('ilya', 'idle', 30.3, 31.1, { x: [1130, 1130], y: [-700, -700], scale: TS, flip: -1 });
A('ilya', 'land-hero', 31.1, 32.1, { x: [1130, 1130], y: [-700, FY], scale: TS, flip: -1, ease: 'in', pose: { eyeGlow: 2.0 } });
A('jorm', 'strike', 31.7, 32.9, { reach: 420, rear2: 0.5 });
A('ilya', 'block', 32.1, 33.7, { pose: { eyeGlow: 1.8 } });
S(30.4, 'versus', { a: 'jorm', b: 'ilya', cy: 700, zoom: 0.62, push: 1.12, pan: [60, 0], ...whip(1) });                                    // 23 fangs toward the kid
S(31.8, 'wide', { cx: 1250, cy: 880, zoom: 0.85, push: 1.12, pan: [-36, 0] });                                                              // 24 horse + Ilya crash down
FX('impact', 32.4, { x: 1030, y: 800, r: 220 }); FL(32.4, 0.14, 0.9); SH(32.4, 0.5, 20); FX('dust', 32.2, { x: 1130, y: FY - 10, n: 24, r: 100 });
// #25 kid runs (kit.kidFlee own shot at 34.0)
A('jorm', 'stare', 32.9, 36.1, {}); A('ilya', 'stand-hero', 33.7, 36.1, { x: [1130, TX0] });
// #26-28 drink chain
S(36.1, 'ots', { fg: 'shoulder', side: 'right', cx: 540, cy: 760, zoom: 0.7, rack: { fg: 4, bg: 0 }, push: 1.1, pan: [30, 0] }); tl.cinema.push([30.3, 62.5]);   // 26 face-off, Ilya's hand at the flask
A('ilya', 'stand-hero', 36.1, 38.4, {});
A('ilya', 'drink', 38.4, 40.4, {});
S(38.1, 'cu', { actor: 'ilya', fill: 0.85, push: 1.15, pan: [-18, 6] }); FX('glint', 39.4, { actor: 'ilya', at: 'hand', color: GOLD, r: 90, dur: 0.5 });   // 27 drinks
A('ilya', 'power-up', 40.4, 42.2, {}); S(40.3, 'cu', { actor: 'ilya', fill: 0.95, dy: 80, push: 1.2, pan: [16, 0] });                         // 28 power-up
FX('pillar', 40.9, { x: TX0, y: FY, w: 120, color: GOLD, dur: 0.75 }); FL(40.9, 0.18, 0.9, '#fff0c0'); SH(40.9, 0.6, 16); FX('dust', 40.95, { x: TX0, y: FY - 10, n: 24, r: 90 });
// #29-32 Svyatogor's sword + iron hoops
A('ilya', 'draw-sword', 42.5, 44.0, {}); S(42.6, 'cu', { actor: 'ilya', fill: 0.8, dy: -60, push: 1.18, pan: [-20, -8], hand: 3 }); FX('glint', 43.8, { actor: 'ilya', at: 'hammer', color: '#ffffff', r: 100, dur: 0.5 });
A('ilya', 'slash', 44.0, 45.0, {}); S(44.0, 'versus', { a: 'jorm', b: 'ilya', cy: 640, zoom: 0.7, push: 1.1, pan: [-46, 0], ...whip(-1) });   // 30 slash
FX('slash', 44.2, { x: TX0 - 160, y: 760, x2: 640, y2: 700, r: 260, color: GOLD, flipV: true });
S(45.0, 'cu', { actor: 'jorm', fill: 0.9, dx: -150, dy: 160, push: 1.15, pan: [20, 0] }); FL(45.05, 0.12, 0.8, '#fff0c0'); SH(45.05, 0.5, 14); FX('sparks', 45.1, { x: 700, y: 900, n: 22, color: '#e4e8f0' });   // 31 hoops clamp
A('jorm', 'recoil', 45.9, 47.0, {}); S(46.0, 'cu', { actor: 'jorm', fill: 0.72, push: 1.14, pan: [-18, 8] }); SH(46.0, 0.6, 14);                 // 32 recoils
A('ilya', 'stand-hero', 45.0, 46.8, { pose: { hammer: 1 } });
// #33-35 seize the coil and hurl the serpent skyward (I5)
A('ilya', 'grab', 46.8, 48.0, { pose: { hammer: 0 } }); S(46.8, 'cu', { actor: 'ilya', fill: 0.9, dy: 40, push: 1.2, pan: [16, 0], hand: 3 });          // 33
A('ilya', 'throw', 48.0, 49.4, {}); S(48.2, 'wide', { cx: 700, cy: 840, zoom: 0.85, push: 1.1, pan: [-30, 0] }); FX('impact', 48.3, { x: 760, y: 1160, r: 200 }); SH(48.3, 0.6, 22); TR('cr', 48.3, 48.5, 1); TR('cr', 49.6, 50.2, 0);   // 34 slam
A('jorm', 'thrown', 48.7, 51.0, {}); S(48.9, 'low', { actor: 'jorm', dx: 500, zoom: 0.55, ground: 0.84, push: 1.12, pan: [-20, -26], slow: 0.55 });  // 35 slow-mo throw
tl.slow.push({ t0: 50.1, t1: 50.7, rate: 1.7 }); FX('speed', 50.1, { dur: 0.6 }); SH(49.0, 0.8, 20);
A('ilya', 'stand-hero', 49.4, 50.4, { pose: { hammer: 1 } });
// #36-38 cap tap (I6): IMPACT FRAME + bass drop
A('ilya', 'cap-prep', 50.4, 52.0, {}); S(50.4, 'insert', { cx: TX0 - 20, cy: 760, zoom: 1.9, push: 1.14, pan: [20, -8] });                                   // 36 pulls off the cap
A('ilya', 'cap-strike', 52.1, 53.4, {}); A('jorm', 'stare', 51.0, 53.1, { x: [AX, AX] });
S(52.6, 'cu', { actor: 'jorm', fill: 0.85, dx: -80, push: 1.2, pan: [-16, 4], hand: 4 }); IF(CUE.impact_frame_1); FX('impact', 53.15, { x: 300, y: 800, r: 300 }); FX('sparks', 53.15, { x: 300, y: 800, n: 36, color: '#bfe8ff' });   // 37
A('jorm', 'recoil', 53.1, 54.6, {}); A('ilya', 'stand-hero', 53.5, 56.5, {});
S(54.3, 'cu', { actor: 'jorm', fill: 0.78, push: 1.14, pan: [18, -6] });                                                                    // 38 dazed
// #39-40 the sea answers: ice spires + coil mounds erupt around Ilya (J1)
S(56.6, 'low', { actor: 'ilya', dx: -380, zoom: 0.62, ground: 0.86, push: 1.14, pan: [-30, 14], dutch: -7, dutchTo: -2 });                      // 39
SH(56.9, 1.8, 26); FX('soil', 57.0, { x: 800, y: FY, n: 30 }); FX('dust', 57.05, { x: 1240, y: FY, n: 24, r: 120 }); FX('pillar', 57.8, { x: 900, y: FY, w: 200, color: '#7ad8ff', dur: 0.8 });
A('jorm', 'stare', 54.6, 60.0, {});
S(58.6, 'wide', { cx: 540, cy: 640, zoom: 0.6, push: 1.12, pan: [40, -20] });                                                               // 40 ring closes, moon blocked
// #41-43 gray cat (J4): Ilya hesitates, shadow swells into the serpent
S(60.3, 'insert', { cx: 900, cy: 1060, zoom: 2.0, push: 1.14, pan: [-20, 4] }); FX('orbs', 60.5, { x: 905, y: 1100, x2: 1200, y2: 700, n: 3, color: '#10301a', arc: 160, r: 22 }); FX('glint', 60.8, { x: 905, y: 1116, r: 60, color: VEN, dur: 0.5 }); FX('smoke', 60.4, { x: 880, y: 1160, n: 14, dark: true, spread: 200 });
A('ilya', 'hesitate', 61.9, 64.0, {}); S(62.2, 'cu', { actor: 'ilya', fill: 0.85, push: 1.14, pan: [18, -8] });                                          // 42
S(63.6, 'ecu', { actor: 'ilya', at: 'eye', zoom: 3.0, push: 1.22, pan: [-14, 4], tr: { type: 'dip', dur: 0.12 } }); FL(63.6, 0.15, 0.9, '#d8ffe0'); SH(63.6, 0.5, 14);      // 43 the reveal
// #44-45 crush (hook frame): two jorm layers around Ilya
A('jormB', 'coil-squeeze', 64.8, 70.5, Object.assign({ layer: 1 }, SQA)); A('jormF', 'coil-squeeze', 64.8, 70.5, Object.assign({ layer: 2 }, SQA));
A('ilya', 'strangled', 64.8, 68.8, { x: [SQ, SQ], y: [FY, FY], flip: -1, pose: { hammer: 1 } }); A('ilya', 'strangled', 68.8, 70.5, { pose: { venom: 0.85, hammer: 1 } });
S(64.8, 'wide', { cx: 700, cy: 700, zoom: 0.68, push: 1.12, pan: [50, 0] }); SH(65.0, 0.6, 14);                              // 44 coils lift Ilya
S(66.5, 'cu', { actor: 'ilya', fill: 0.85, push: 1.22, pan: [-20, 8], hand: 3 }); FX('sparks', 66.7, { x: SQ - 50, y: 640, n: 16, color: '#ffd890' });         // 45 strangled
// #46-48 venom (J2): beam from the mouth into the chest, veins crawl, aura dims
S(68.2, 'ecu', { actor: 'jormF', at: 'eye', zoom: 1.5, push: 1.24, pan: [-14, 4] }); FX('glint', 68.3, { actor: 'jormF', at: 'eye', color: VEN, r: 190, dur: 0.6 });   // 46
S(69.1, 'ots', { fg: 'shoulder', side: 'left', cx: 760, cy: 760, zoom: 0.8, rack: { fg: 4, bg: 0 }, push: 1.12, pan: [40, 0], ...whip(1) });                          // 47
FX('beam', 69.13, { x: 700, y: 330, x2: SQ - 20, y2: 700, w: 60, color: VEN, charge: 0.3, dur: 1.1, r: 120 }); SH(69.3, 1.0, 16);
S(70.5, 'cu', { actor: 'ilya', fill: 0.85, push: 1.16, pan: [-18, 6] });                                                                    // 48 veins crawl
A('jorm', 'recoil', 70.5, 71.3, {}); A('jorm', 'stare', 71.3, 77.3, {});
A('ilya', 'stagger-venom', 70.5, 73.1, { x: [SQ, TEND], pose: { venom: 0.9, hammer: 1 } });
A('ilya', 'stand-hero', 73.1, 81.4, { x: [TEND, TEND], pose: { venom: 0.8, eyeGlow: 0.8, hammer: 0 } });
S(73.1, 'wide', { cx: 1500, cy: 900, zoom: 0.8, push: 1.12, pan: [-30, 0] }); SH(73.6, 0.8, 18);                                          // 49 shriek, the horse kneels
S(75.5, 'ecu', { actor: 'jorm', at: 'mouth', zoom: 1.0, push: 1.2, pan: [10, -6] }); A('jorm', 'talk', 75.5, 77.1, { voice: 'jorm' });      // 50 "Thor died the same way."
// #51-53 tsunami (J3, J5)
A('jorm', 'thrash', 77.3, 79.4, {}); S(77.4, 'wide', { cx: 500, cy: 680, zoom: 0.55, push: 1.12, pan: [30, -10] }); FX('pillar', 77.8, { x: 400, y: FY, w: 400, color: '#4ad8e0', dur: 0.9 }); SH(77.4, 1.8, 20);   // 51
A('jorm', 'stare', 79.4, 88.3, {});
S(79.2, 'low', { actor: 'ilya', dx: -300, zoom: 0.5, ground: 0.84, push: 1.12, pan: [20, 20] }); FX('pillar', 79.5, { x: 900, y: FY, w: 500, color: '#4ad8e0', dur: 0.9 }); SH(79.4, 1.6, 26); // 52
A('kid', 'peek', 80.2, 81.6, { x: [BOATX - 40, BOATX - 40], y: [1130, 1130], scale: 0.62, flip: -1, z: 0.4 });
S(80.2, 'insert', { cx: BOATX, cy: 1020, zoom: 1.9, push: 1.12, pan: [-26, -4] }); SH(80.4, 1.0, 10); FX('smoke', 80.3, { x: BOATX, y: 1050, n: 16, spread: 300 });  // 53 cut-back 1
// #54-57 arrow into the rock, stone pillar splits the wave (I2)
A('ilya', 'draw-bow', 81.4, 82.15, {}); S(81.6, 'cu', { actor: 'ilya', fill: 0.9, dx: -60, push: 1.16, pan: [-20, 4] });                         // 54
A('ilya', 'shoot', 82.15, 82.9, {}); S(82.15, 'versus', { a: 'jorm', b: 'ilya', cy: 700, zoom: 0.62, push: 1.12, pan: [50, 0], ...whip(1) });  // 55
FX('beam', 82.16, { x: TEND - 160, y: 690, x2: PX + 60, y2: 1120, w: 28, color: GOLD, charge: 0.05, dur: 0.6, r: 90 });
A('ilya', 'idle', 82.9, 89.4, {}); A('ilya', 'stand-hero', 82.9, 89.4, { pose: { venom: 0.8, eyeGlow: 0.8 } });
S(83.3, 'wide', { cx: 1180, cy: 760, zoom: 0.8, push: 1.12, pan: [-30, -10] }); FX('pillar', 83.4, { x: PX, y: 1215, w: 220, color: '#ffd890', dur: 0.8 }); SH(83.4, 1.2, 26); FX('impact', 83.5, { x: PX, y: 1160, r: 220 }); FX('soil', 83.5, { x: PX, y: 1215, n: 26 });   // 56
A('kid', 'hide', 85.6, 88.3, { x: [BOATX - 40, BOATX - 40], y: [1130, 1130], scale: 0.62, flip: -1, z: 0.4 });
S(85.6, 'insert', { cx: BOATX, cy: 1030, zoom: 1.9, push: 1.12, pan: [26, -4] }); FX('smoke', 85.7, { x: BOATX, y: 1060, n: 10, spread: 260 });      // 57 cut-back 2
// #58-60 ice spire carrying the serpent's head; the arrow breaks it in four (I3)
A('jorm', 'strike', 88.2, 89.4, { reach: 260, rear2: 1.0 }); A('jorm', 'stare', 89.4, 91.0, {});
S(88.3, 'low', { actor: 'jorm', dx: 420, zoom: 0.5, ground: 0.84, push: 1.12, pan: [20, -22] }); SH(88.5, 0.8, 16);                               // 58
A('ilya', 'draw-bow', 89.6, 90.45, { pose: { venom: 0.8 } }); A('ilya', 'shoot', 90.45, 91.2, { pose: { venom: 0.8 } });
S(90.4, 'versus', { a: 'jorm', b: 'ilya', cy: 640, zoom: 0.6, push: 1.1, pan: [-44, -10], ...whip(-1) });                                      // 59
FX('beam', 90.5, { x: TEND - 160, y: 690, x2: 560, y2: 380, w: 26, color: GOLD, charge: 0.05, dur: 0.5, r: 90 });
S(91.0, 'cu', { actor: 'jorm', fill: 0.85, push: 1.2, pan: [10, 0], crash: { at: 91.1, dur: 0.12, k: 1.4 } }); FL(91.0, 0.15, 1, '#ffffff'); SH(91.0, 0.9, 28);                // 60
FX('shatter', 91.0, { x: 560, y: 500 }); FX('dust', 91.2, { x: 560, y: FY - 10, n: 28, r: 140 });
A('jorm', 'recoil', 91.0, 92.1, {});
// #61-62 beam-clash (venom vs fire) stalemate
A('jorm', 'venom-spit', 93.2, 96.8, {}); A('ilya', 'draw-bow', 92.9, 97.0, { pose: { venom: 0.8 } });
S(93.3, 'ots', { fg: 'shoulder', side: 'right', cx: 540, cy: 760, zoom: 0.7, rack: { fg: 4, bg: 0 }, push: 1.12, pan: [30, 0] });                                 // 61 both gather
FX('beam', 93.3, { x: 700, y: 330, x2: 720, y2: 330, w: 100, color: VEN, charge: 0.55, grow: 0.05, dur: 0.6, hit: false }); FX('beam', 93.3, { x: TEND - 160, y: 690, x2: TEND - 180, y2: 690, w: 60, color: GOLD, charge: 0.55, grow: 0.05, dur: 0.6, hit: false });
S(93.85, 'versus', { a: 'jorm', b: 'ilya', cy: 560, zoom: 0.62, push: 1.12, pan: [40, 0], dutch: 3, dutchTo: -3, hand: 5 });                      // 62 clash, tie
FX('beam-clash', 93.85, { dur: 2.9, x: 700, y: 340, x2: TEND - 170, y2: 690, colorL: VEN, colorR: GOLD, w: 100, amp: 0.05 }); SH(93.9, 2.4, 16);
// #63-65 Ilya climbs the stone and waits for the eye (J2 callback / I1 seed)
const PILH = 700;                                                                                                                                  // top of the stone pillar (world y)
A('ilya', 'walk', 97.0, 98.3, { x: [TEND, PX], y: [FY, PILH], scale: TS, flip: -1, pose: { venom: 0.8 } }); A('ilya', 'stand-hero', 98.3, 99.9, { pose: { venom: 0.8, eyeGlow: 1.2 } });
S(96.8, 'wide', { cx: 1250, cy: 760, zoom: 0.8, push: 1.12, pan: [20, -22] });                                                                    // 63
A('jorm', 'stare-up', 98.4, 102.9, {});
S(98.8, 'ecu', { actor: 'jorm', at: 'eye', zoom: 1.5, push: 1.24, pan: [-14, 4] }); FX('glint', 98.9, { actor: 'jorm', at: 'eye', color: VEN, r: 190, dur: 0.6 });   // 64
A('ilya', 'draw-bow', 99.9, 102.95, { pose: { venom: 0.9, eyeGlow: 2 } });
S(99.9, 'ots', { fg: 'shoulder', side: 'right', cx: 640, cy: 700, zoom: 0.7, rack: { fg: 4, bg: 0 }, push: 1.14, pan: [30, -10] });                              // 65
// #66-69 the eye shot
A('ilya', 'shoot', 102.95, 103.8, { pose: { venom: 0.9 } });
S(102.8, 'versus', { a: 'jorm', b: 'ilya', cy: 600, zoom: 0.6, push: 1.12, pan: [20, -40], dutch: -3, dutchTo: 3, hand: 5, slow: 0.35 });          // 66 slow-mo beams cross
FX('beam-clash', 103.0, { dur: 2.2, x: 520, y: 780, x2: PX - 40, y2: PILH + 30, colorL: VEN, colorR: GOLD, w: 90, win: 'R', winAt: 1.4 }); SH(103.1, 2.0, 14);
tl.slow.push({ t0: 104.6, t1: 105.4, rate: 1.8 });
A('jorm', 'recoil', 105.8, 107.0, {});
S(105.4, 'ecu', { actor: 'jorm', at: 'eye', zoom: 1.5, push: 1.24, pan: [10, 0], crash: { at: 105.8, dur: 0.1, k: 1.45 } });                          // 67 match cut from #12: arrow pierces the right eye
FX('glint', 105.85, { actor: 'jorm', at: 'eye', color: '#ffffff', r: 230, dur: 0.5 }); FL(105.8, 0.18, 1, '#ffffff'); SH(105.8, 0.8, 26); FX('shatter', 105.85, { x: 400, y: 500 });
S(106.9, 'wide', { cx: 400, cy: 660, zoom: 0.55, push: 1.14, pan: [30, -14] }); IF(CUE.impact_frame_2); FX('impact', 107.1, { x: 300, y: 560, r: 340 });  // 68 IMPACT FRAME + bass drop
A('jorm', 'sink', 107.4, 109.0, { clipY: FY + 1 });
S(107.9, 'wide', { cx: 460, cy: 760, zoom: 0.6, push: 1.12, pan: [10, 24] }); TR('rise', 108.0, 109.2, 0, 'inOut'); FX('smoke', 108.2, { x: AX + 800, y: 1000, n: 20, spread: 360 });   // 69 sinks, ice seals
TR('tsuY', 107.0, 107.3, 5400);
// #70-77 the quiet shore, venom reached him, the kid, false peace
A('ilya', 'kneel', 108.5, 118.2, { x: [PX, PX], y: [PILH, PILH], pose: { venom: 0.95 }, aura: [1, 0.05] });
S(109.4, 'wide', { scene: 'domain-icecoast', cx: 1150, cy: 800, zoom: 0.8, push: 1.1, pan: [30, -10] });                                         // 70
S(110.7, 'cu', { actor: 'ilya', fill: 0.85, push: 1.12, pan: [-18, 6] });                                                                    // 71 aura fades
S(111.6, 'ecu', { actor: 'ilya', at: 'eye', zoom: 3.2, push: 1.2, pan: [10, 4] }); FX('glint', 111.8, { actor: 'ilya', at: 'eye', color: VEN, r: 120, dur: 0.6 });   // 72
A('kid', 'peek', 113.5, 115.4, { x: [BOATX - 40, BOATX - 40], y: [1130, 1130], scale: 0.62, flip: -1, z: 0.4 });
S(113.5, 'insert', { cx: BOATX, cy: 1030, zoom: 1.9, push: 1.12, pan: [-26, -4] });                                                          // 73 kid peeks
A('kid', 'walk', 115.4, 118.3, { x: [BOATX - 40, 1560], y: [1130, 1160], scale: [0.62, 0.8], flip: -1, z: 1 });
S(115.4, 'wide', { cx: 1650, cy: 900, zoom: 0.9, push: 1.1, pan: [-40, 0] });                                                                  // 74
A('ilya', 'talk', 118.3, 123.0, { voice: 'ilya', x: [PX, PX], y: [PILH, PILH], pose: { venom: 0.95, hammer: 0 } });
S(118.3, 'cu', { actor: 'ilya', fill: 0.85, push: 1.1, pan: [14, 6], dutch: 3 }); S(120.8, 'ecu', { actor: 'ilya', at: 'mouth', zoom: 2.6, push: 1.18, pan: [-10, 0], dutch: -3 });                                                             // 75 hoarse
A('kid', 'talk', 123.0, 124.45, { voice: 'kid', x: [1500, 1500], y: [1160, 1160], scale: 0.8, flip: -1, z: 1 });
S(123.0, 'reaction', { actor: 'kid', fill: 0.62, push: 1.1, pan: [12, 0] });                                                                  // 76 "...Okay."
A('ilya', 'stagger-venom', 123.0, 125.0, { x: [PX, 1480], y: [PILH, FY], scale: TS, flip: -1, pose: { venom: 0.95 } }); A('kid', 'walk', 124.45, 126.2, { x: [1500, 1620], y: [1160, 1160], flip: 1 });
S(124.2, 'wide', { cx: 1450, cy: 900, zoom: 0.95, push: 1.1, pan: [30, 0] });                                                                  // 77 false peace
// #78-81 under the ice: music cuts, the coil slides, the eye opens (match cut from #7)
S(125.0, 'low', { scene: 'domain-under', actor: 'kid', zoom: 0.9, ground: 0.88, push: 1.1, pan: [20, 14] });                                     // 78
A('kid', 'idle-scared', 126.2, 127.2, { x: [1620, 760], y: [1160, 1160], scale: 0.8, flip: -1 });
A('kid', 'look-up', 127.2, 129.3, { x: [760, 760], y: [1160, 1160], scale: 0.8, flip: -1 });
S(127.0, 'ecu', { actor: 'kid', at: 'eye', zoom: 3.4, push: 1.2, pan: [-8, 0] }); FX('glint', 127.1, { actor: 'kid', at: 'eye', color: VEN, r: 100, dur: 1.0 });  // 79
S(129.2, 'wide', { cx: 600, cy: 900, zoom: 0.95, push: 1.14, pan: [0, 20] });                                                                    // 80 coil circles the bay
S(132.0, 'insert', { cx: 600, cy: 1190, zoom: 1.7, push: 1.25, pan: [-20, -10], tr: { type: 'fade', dur: 0.3 } });                              // 81 eye under the ice (hold)
FX('glint', 132.3, { x: 600, y: 1250, r: 160, color: VEN, dur: 0.8 });
tl.text.push({ t0: 134.2, t1: 137.4, text: 'IS IT REALLY DEAD?', x: 540, y: 1330, size: 84, color: '#9dffb8', anim: 'blink', shadow: '#000' });
tl.tints.push({ t0: 136.4, t1: DUR, a: 1, color: '#000000', fadeIn: 0.9 });
// ---- action-wide overlays
tl.cinema.push([STORY + 12.9, 111.0]); tl.embers.push([STORY, 26.6, '#ffe9a0'], [26.6, 108, '#8affc0'], [108, 125, '#cfe8ff'], [125, 137, '#6dff9a']); tl.cinema.push([125, 133]);
tl.shake.sort((a, b) => a.t0 - b.t0); tl.shots.sort((a, b) => a.t - b.t);
fs.writeFileSync(path.join(__dirname, 'timeline.json'), JSON.stringify(tl));
fs.writeFileSync(path.join(__dirname, 'cuts.txt'), T.cuts.map((x) => +x.toFixed(2)).join(','));
console.log('wrote timeline.json', tl.shots.length, 'shots,', tl.cues.length, 'cues, duration', DUR, 'cuts', T.cuts.map((x) => +x.toFixed(2)).join(','), 'STORY', STORY, 'fleeEnd', fleeEnd);
