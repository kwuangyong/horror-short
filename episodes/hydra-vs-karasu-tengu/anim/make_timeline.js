// Episode #010 HYDRA vs KARASU-TENGU - timeline. EVERY time below is in real audio seconds (sections.json / words.json); nothing is remapped.
//   node episodes/hydra-vs-karasu-tengu/anim/make_timeline.js   -> anim/timeline.json
const fs = require('fs'), path = require('path');
const kit = require('../../../tools/anim/episode_kit');
const AU = path.join(__dirname, '../audio-anim');
const words = JSON.parse(fs.readFileSync(path.join(AU, 'words.json'), 'utf8'));
const SEC = JSON.parse(fs.readFileSync(path.join(AU, 'sections.json'), 'utf8')).sentences;
const norm = (w) => String(w).toLowerCase().replace(/[^a-z0-9']/g, '');
const W = (w, near) => { const c = words.filter((x) => norm(x.word) === norm(w)); if (!c.length) throw new Error('no word ' + w); return (near === undefined ? c[0] : c.reduce((a, b) => (Math.abs(b.start - near) < Math.abs(a.start - near) ? b : a))).start; };
const SE = (p) => { const s = SEC.find((x) => x.text.startsWith(p)); if (!s) throw new Error('no sentence ' + p); return s; };
const DUR = 147.6;
const tl = { fps: 30, duration: DUR, holeX: 130, sides: { left: 'hydra', right: 'tengu' }, camInit: { cx: 540, cy: 960, zoom: 1 }, tracks: {}, scenes: [], cues: [], shots: [], shake: [], flash: [], fx: [], text: [], glitch: [], cinema: [], embers: [], props: [], tints: [], black: [], freeze: [], slow: [], impact: [] };
const spk = (...n) => words.filter((w) => n.includes(w.speaker)).map((w) => [w.start, w.end]);
tl.voices = { hydra: { words: spk('hydra', 'hydra_whisper') }, tengu: { words: spk('tengu', 'tengu_hoarse') }, kid: { words: spk('kid') } };
const A = (actor, action, t0, t1, params) => tl.cues.push({ actor, action, t0, t1, params: params || {} });
const S = (t, type, o) => { tl.shots.push(Object.assign({ t, type }, o || {})); };
const TR = (name, t0, t1, v, ease) => (tl.tracks[name] = tl.tracks[name] || []).push({ t0, t1, v, ease });
const SH = (t0, dur, amp) => tl.shake.push({ t0, dur, amp });
const FL = (t0, dur, amp, color) => tl.flash.push({ t0, dur, amp, color });
const FX = (type, t0, o) => tl.fx.push(Object.assign({ type, t0 }, o));
const TX = (t0, t1, text, x, y, size, o) => tl.text.push(Object.assign({ t0, t1, text, x, y, size, color: '#f2f0ea', anim: 'fade' }, o || {}));
const CI = (a, b) => tl.cinema.push([a, b]), EM = (a, b, c) => tl.embers.push([a, b, c]);
const whip = (dir, dur) => ({ tr: { type: 'whip', dur: dur || 0.2, dir } });
const R9 = [1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0], R12 = [1, 1, 1, 1, 1, 1, 1, 1, 1, 0.92, 0.92, 0.92], R_STUMP = [1, 1, 1, 1, 1, 1, 1, 1, 1, 0.16, 0.16, 0.16];
const CUT_TW = [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1];
// ---------------------------------------------------------------- layout (world px)
const WL = 1130, HX = 260, HS = 0.6;            // marsh waterline, Hydra core x, scale (necks ~600 px, body = terrain)
const TX0 = 880, TS = 0.85, BEAM_Y = 706, ROOF = [1390, 905];   // Tengu rest x, scale, torii top-beam y, shrine roof ridge
const KB = [1700, 1165], KROCK = [1650, 1075];   // kid path start, hiding rocks
// ---------------------------------------------------------------- domains
tl.domains = {
  hydra: { sky: ['#04120c', '#16402c'], glow: '#6aff5a', floor: ['#12341f', '#030a06'], motif: 'none', mist: '#7a3e9a', motes: '#a6ff4a', horizon: 950, sigil: null },
  tengu: { sky: ['#05081a', '#2c3c70'], glow: '#cfeaff', floor: ['#1a2038', '#05060e'], motif: 'spires', rock: '#04050c', mist: '#8aa0d8', motes: '#e8f6ff', horizon: 950, sigil: null },
  marsh: { sky: ['#1c1034', '#e0704a'], glow: '#ff9a6a', floor: ['#1e3e30', '#040a08'], motif: 'none', mist: '#8a5ab0', motes: '#ffc890', horizon: 1000, sigil: null },
  well: { sky: ['#6aa0d0', '#ffe2b4'], glow: '#fff0c0', floor: ['#7a9a52', '#2c3c1c'], motif: 'none', mist: '#e8f0d8', motes: '#ffffff', horizon: 980, sigil: null },
  welld: { sky: ['#1c1034', '#e0704a'], glow: '#ff9a6a', floor: ['#4a4a30', '#0a0a08'], motif: 'none', mist: '#8a5ab0', motes: '#ffc890', horizon: 980, sigil: null },
};
// ---------------------------------------------------------------- actors
const HAURA = { colors: ['#2a1a4a', '#6ad04a', '#d8ff9a'], r: 340, h: 260 }, TAURA = { colors: ['#1a4a8a', '#7ad0ff', '#ffffff'], r: 250, h: 230 };
tl.actors = {
  hydra: { kind: 'hydra', x: HX, y: WL, scale: HS, flip: 1, z: 2, aura: HAURA, rim: '#a6ff4a', rimPx: 7 },
  hydraF: { kind: 'hydra', x: 560, y: 1230, scale: 0.5, flip: 1, z: 2, rim: '#a6ff4a', rimPx: 6 },
  tengu: { kind: 'karasu-tengu', x: TX0, y: 1100, scale: TS, flip: -1, z: 2, aura: TAURA, rim: '#9fd8ff', rimPx: 8 },
  kid: { kind: 'kid', x: KB[0], y: KB[1], scale: 0.75, flip: -1, z: 3 },
  kid2: { kind: 'kid', variant: 'curly', x: 130, y: 1070, scale: 0.55, flip: 1, z: 1 },
  kid3: { kind: 'kid', variant: 'braids', x: 1010, y: 1060, scale: 0.5, flip: -1, z: 1 },
  vElder: { kind: 'villager', variant: 'elder', x: 1500, y: 1100, scale: 0.5, flip: -1, z: 1 },
  vWoman: { kind: 'villager', variant: 'woman', x: 1300, y: 1125, scale: 0.55, flip: 1, z: 1 },
  vFarmer: { kind: 'villager', variant: 'farmer', x: 80, y: 1075, scale: 0.55, flip: 1, z: 1 },
  vChild: { kind: 'villager', variant: 'child', x: 900, y: 1070, scale: 0.5, flip: -1, z: 1 },
  vTorch: { kind: 'villager', variant: 'torch', x: 700, y: 1080, scale: 0.55, flip: 1, z: 1 },
};
// ================================================================ opening (kit)
const T = kit.opening(tl, {
  hookEnd: 3.0, hookText: 2.0, lockL: 4.1, monsterIntro: [4.4, 10.55], lockR: 11.04, guardianIntro: [11.4, 20.64], story: 21.94,
  monster: { kind: 'hydra', label: 'HYDRA', sub: 'LERNAEAN WATER-SERPENT', title: 'LERNAEAN WATER-SERPENT · GREEK', domain: 'hydra', color: '#8aff5a', glow: '#2a6a2a', card: { fx: 0, fy: 270, fscale: 0.2, idle: 'idle' }, pillar: { x: 760, y: 1150 } },
  guardian: { kind: 'karasu-tengu', label: 'KARASU-TENGU', sub: 'CROW-BEAKED SPIRIT', title: 'CROW-BEAKED SPIRIT OF KURAMA · JAPANESE', domain: 'tengu', color: '#9fd8ff', glow: '#1a3a8a', card: { fx: 0, fy: 280, fscale: 0.4 }, pillar: { x: 330, y: 1120 } },
});
const STORY = T.story, [E2a] = T.emerge.L, [E3a, E3b] = T.emerge.R, D2 = T.dive.R;
// ---------------------------------------------------------------- visibility
tl.actors.hydra.vis = [[0, 3.0], [4.4, T.emerge.L[1] + 0.1], [36.9, 129.9]];
tl.actors.hydraF.vis = [[140.2, 147.7]];
tl.actors.tengu.vis = [[0, 3.0], [D2[1], E3b + 0.1], [STORY, 49.4], [51.9, 129.6]];
kit.hideDuring(tl, 'kid', [[STORY, 58.2], [113.9, 115.6], [122.2, 124.3], [129.9, 140.3]]);
tl.actors.kid2.vis = [[134.73, 140.3]]; tl.actors.kid3.vis = [[134.73, 140.3]];
tl.actors.vElder.vis = [[STORY, 31.2], [134.73, 140.3]]; tl.actors.vWoman.vis = [[STORY, 36.0], [134.73, 140.3]]; tl.actors.vFarmer.vis = [[134.73, 140.3]]; tl.actors.vChild.vis = [[134.73, 140.3]]; tl.actors.vTorch.vis = [[25.5, 28.2]];
// ---------------------------------------------------------------- props
const poly = (pts, fill, o) => Object.assign({ k: 'poly', pts, fill }, o || {});
const ell = (cx, cy, rx, ry, fill, o) => Object.assign({ k: 'ell', cx, cy, rx, ry, fill }, o || {});
const glow = (cx, cy, r, color, op, o) => Object.assign({ k: 'glow', cx, cy, r, color, op }, o || {});
const P = (o) => tl.props.push(Object.assign({ type: 'shape', scale: 1, z: 0.3 }, o));
const COIL = { body: '#0a1a12', body2: '#1c3a28', sheen: '#4a8a58', vein: '#7ac04a', sand: '#10261a', haze: '#5a3a7a', sp: 1 };
const TERR = { body: '#0c1610', body2: '#241a38', sheen: '#6a4a9a', vein: '#a06ae0', sand: '#10261a', haze: '#6a4a8a', sp: 1.2 };
const tree = (x, y, s, sc) => ({ type: 'shape', x, y, scale: s || 1, z: 0.2, scene: 'domain-hydra', shapes: [poly([[-18, 0], [-10, -420], [-4, -430], [-6, -260], [40, -380], [46, -370], [0, -200], [14, 0]], '#05100a'), poly([[-8, -300], [-70, -360], [-80, -350], [-6, -270]], '#05100a'), poly([[-6, -380], [-30, -470], [-22, -474], [0, -400]], '#05100a'), glow(0, -200, 160, '#6aff5a', 0.08)] });
[[-150, 1010, 1.1], [120, 990, 0.8], [940, 1000, 0.9], [1250, 1020, 1.2], [1500, 980, 0.8]].forEach(([x, y, s]) => tl.props.push(tree(x, y, s)));
P({ x: 540, y: 1010, scene: 'domain-hydra', z: 0.1, shapes: [glow(0, 0, 900, '#6aff5a', 0.16), ell(0, 60, 900, 60, '#2aff6a', { op: 0.12 })] });
// -- Tengu summit: moon, cedars, red torii in the clouds
P({ x: 820, y: 360, scene: 'domain-tengu', z: 0.05, shapes: [glow(0, 0, 520, '#cfe0ff', 0.7), ell(0, 0, 130, 130, '#f2f6ff')] });
const cedar = (x, y, s) => ({ type: 'shape', x, y, scale: s, z: 0.2, scene: 'domain-tengu', shapes: [poly([[-16, 0], [-12, -300], [12, -300], [16, 0]], '#04060e'), poly([[-120, -80], [0, -420], [120, -80]], '#04060e'), poly([[-100, -230], [0, -560], [100, -230]], '#04060e'), poly([[-80, -380], [0, -700], [80, -380]], '#04060e'), poly([[-90, -120], [0, -300], [90, -120]], '#0a1226', { op: 0.6 })] });
[[40, 1000, 1.5], [330, 1010, 1.0], [1000, 1005, 1.1], [1240, 1000, 1.6]].forEach(([x, y, s]) => tl.props.push(cedar(x, y, s)));
P({ x: 640, y: 960, scene: 'domain-tengu', z: 0.12, shapes: [ell(0, 0, 700, 90, '#c8d4f0', { op: 0.5 }), ell(-300, -40, 320, 60, '#dce6ff', { op: 0.45 }), ell(280, -30, 380, 70, '#dce6ff', { op: 0.4 })] });
const TOR = (pre, c1, c2) => [poly([[-170, 0], [-170, -430], [-124, -430], [-124, 0]], c1), poly([[124, 0], [124, -430], [170, -430], [170, 0]], c1), poly([[-170, 0], [-170, -430], [-160, -430], [-160, 0]], '#fff', { op: 0.12 }),
  poly([[-230, -332], [230, -332], [230, -372], [-230, -372]], c1), poly([[-290, -436], [290, -436], [320, -500], [-320, -500]], '#1a1014'), poly([[-310, -430], [310, -430], [318, -452], [-318, -452]], c1), poly([[-250, -440], [250, -440], [250, -452], [-250, -452]], c2)];
P({ x: 640, y: 930, scale: 0.55, scene: 'domain-tengu', z: 0.11, shapes: TOR(0, '#a8281e', '#e0502a') });
// -- marsh battlefield (dusk): moon, far village, torii, shrine, rocks, waterline glow
P({ x: 860, y: 330, z: 0.05, scene: 'domain-marsh', shapes: [glow(0, 0, 520, '#e8c8ff', 0.6), ell(0, 0, 120, 120, '#f2e8ff')] });
P({ x: 540, y: 1000, z: 0.08, scene: 'domain-marsh', shapes: [poly([[-900, 0], [-700, -90], [-500, -60], [-250, -130], [0, -70], [300, -150], [560, -80], [900, -120], [1400, -60], [1800, 0]], '#160c20'),
  ...[[-600, -40], [-420, -50], [-160, -70], [120, -40], [380, -80], [700, -40], [1100, -50], [1380, -30]].map(([x, y]) => poly([[x - 12, y], [x + 12, y], [x + 12, y - 20], [x - 12, y - 20]], '#ffcf70', { op: 0.9 }))] });
P({ x: 540, y: 1080, z: 0.12, scene: 'domain-marsh', shapes: [ell(0, 40, 1300, 80, '#7aff9a', { op: 0.07 }), ell(0, 50, 1300, 50, '#9a5ac8', { op: 0.08 })] });
// torii half-sunk (Tengu stands on its top beam), spans x 480..1120
tl.props.push({ type: 'shape', x: 880, y: 1160, scale: 1.0, z: 0.5, scene: 'domain-marsh', shapes: [...TOR(1, '#8a241c', '#c8402a'), ell(-146, 4, 120, 22, '#0a2018', { op: 0.9 }), ell(146, 4, 120, 22, '#0a2018', { op: 0.9 }), ell(0, 20, 340, 28, '#8aff9a', { op: 0.08 })] });
// small anonymous shrine (roof ridge = Tengu perch)
tl.props.push({ type: 'shape', x: ROOF[0], y: 1135, scale: 1, z: 0.5, scene: 'domain-marsh', shapes: [poly([[-130, 0], [-120, -170], [120, -170], [130, 0]], '#2a1a22'), poly([[-30, 0], [-30, -110], [34, -110], [34, 0]], '#0c0610'), poly([[-60, -170], [-60, -184], [60, -184], [60, -170]], '#4a3040'),
  poly([[-220, -168], [-150, -196], [-60, -222], [0, -230], [60, -222], [150, -196], [220, -168], [150, -178], [60, -196], [0, -204], [-60, -196], [-150, -178]], '#1a0e1c'), poly([[-220, -168], [-150, -196], [-60, -222], [0, -230], [0, -216], [-60, -208], [-150, -184]], '#4a3050', { op: 0.7 }), ell(0, 6, 240, 20, '#0a1c14', { op: 0.9 })] });
// far rocks (kid hides here) + reeds
tl.props.push({ type: 'shape', x: KROCK[0], y: 1085, scale: 1, z: 0.45, scene: 'domain-marsh', shapes: [poly([[-200, 0], [-170, -90], [-100, -150], [-30, -120], [20, -190], [110, -130], [180, -80], [220, 0]], '#1a1620'), poly([[-170, -90], [-100, -150], [-90, -140], [-150, -80]], '#fff', { op: 0.07 }), ell(0, 6, 260, 18, '#0a1c14', { op: 0.9 }), ell(-90, -30, 60, 40, '#0c0a10')] });
for (let i = 0; i < 16; i++) { const x = -400 + i * 150; tl.props.push({ type: 'shape', x, y: 1360, scale: 1, z: 3.6, scene: 'domain-marsh', shapes: [poly([[-8, 0], [-3, -260 - (i % 4) * 60], [2, -270 - (i % 3) * 50], [10, 0]], '#05100a'), poly([[18, 0], [28, -200 - (i % 5) * 40], [32, -200], [30, 0]], '#05100a')] }); }
// -- colossal Hydra body = terrain (far / mid / near coil arcs). track 'cf' = far ridges, 'rise' = body, 'terr' = violet terrain closing the space
tl.props.push(
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 0.1, scene: 'domain-marsh', track: 'cf', ...COIL, arcs: [{ x0: -1300, x1: -560, y: 1030, h: 560, w: 180, d: 0.7, ph: 1.0 }, { x0: -60, x1: 600, y: 1026, h: 620, w: 200, d: 0.72, ph: 2.1, delay: 0.1 }, { x0: 1000, x1: 1700, y: 1030, h: 540, w: 190, d: 0.7, ph: 3.4, delay: 0.2 }, { x0: 1800, x1: 2500, y: 1030, h: 600, w: 200, d: 0.72, ph: 5.0, delay: 0.3 }] },
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 0.4, scene: 'domain-marsh', track: 'rise', ...COIL, arcs: [{ x0: -1100, x1: -150, y: 1150, h: 640, w: 250, d: 0.3, ph: 0.5 }, { x0: 100, x1: 420, y: 1170, h: 300, w: 200, d: 0.25, ph: 2.2, delay: 0.12 }] },
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 3.7, scene: 'domain-marsh', track: 'rise', ...COIL, arcs: [{ x0: -1800, x1: -1000, y: 1390, h: 440, w: 320, d: 0, ph: 1.4 }] },
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 0.55, scene: 'domain-marsh', track: 'terr', ...TERR, arcs: [{ x0: 360, x1: 700, y: 1170, h: 300, w: 200, d: 0.15, ph: 0.6 }, { x0: 880, x1: 1260, y: 1175, h: 340, w: 210, d: 0.15, ph: 1.9, delay: 0.2 }, { x0: 560, x1: 1020, y: 1200, h: 220, w: 160, d: 0.1, ph: 3.3, delay: 0.35 }] },
  { type: 'serpent-coils', x: 0, y: 0, scale: 1, z: 0.4, scene: 'domain-hydra', track: 'cH', ...COIL, arcs: [{ x0: -900, x1: -200, y: 1050, h: 540, w: 230, d: 0.45, ph: 0.6 }, { x0: 700, x1: 1500, y: 1050, h: 520, w: 240, d: 0.4, ph: 2.3, delay: 0.1 }] });
// dusk kid-path wisps / dead fish / withering grass / feather (omens #19 #20) near x 1000
P({ x: 1010, y: 1140, z: 0.6, scene: 'domain-marsh', shapes: [ell(0, 0, 300, 26, '#7aff9a', { op: 0.16 }), ell(-120, 4, 34, 12, '#d8e0d0'), ell(40, 14, 40, 13, '#c8d4c8'), ell(150, -2, 30, 10, '#d0dcd0'),
  poly([[-30, 0], [40, -40], [80, -20], [10, 8]], '#05060a', { track: 'featA' }), poly([[-30, 0], [40, -40], [80, -20], [10, 8]], '#6a3a1c', { track: 'featB' }),
  ...[0, 1, 2, 3, 4].map((i) => ell(-160 + i * 80, -10 - (i % 2) * 6, 12 + (i % 3) * 3, 10, '#a6ff9a', { op: 0.35, track: 'bub', flick: 0.5 }))] });
P({ x: 1250, y: 1160, z: 0.62, scene: 'domain-marsh', shapes: [...[...Array(14)].map((_, i) => poly([[-170 + i * 26, 0], [-176 + i * 26 + (i % 3) * 6, -70 - (i % 4) * 14], [-160 + i * 26, 0]], '#4a8a2a', { track: 'grassG' })), ...[...Array(14)].map((_, i) => poly([[-170 + i * 26, 0], [-186 + i * 26, -50 - (i % 4) * 10], [-160 + i * 26, 0]], '#7a5a2a', { track: 'grassB' }))] });
// big bubble + the eye breaking the surface (#22 #23)
P({ x: 380, y: 1138, z: 0.7, scene: 'domain-marsh', shapes: [ell(0, 0, 220, 20, '#7aff9a', { op: 0.12, track: 'bubA' }), ell(0, -30, 70, 70, 'none', { stroke: '#b8ffd0', sw: 5, op: 0.9, track: 'bubA', syTrack: 'bubS', sxTrack: 'bubS', pivot: [0, 0] }), ell(-18, -50, 14, 20, '#ffffff', { op: 0.7, track: 'bubA', syTrack: 'bubS', sxTrack: 'bubS', pivot: [0, 0] })] });
P({ x: 330, y: 1132, z: 0.7, scene: 'domain-marsh', shapes: [glow(0, -10, 150, '#6aff5a', 0.8, { track: 'eyeA' }), poly([[-90, 8], [-50, -22], [0, -34], [50, -22], [90, 8], [0, 18]], '#10361f', { track: 'eyeA' }), poly([[-60, 0], [0, -26], [60, 0], [0, 12]], '#c8ff4a', { track: 'eyeA' }), ell(0, -6, 10, 22, '#05100a', { track: 'eyeA' }), ell(260, -4, 56, 14, '#05100a', { track: 'eyeA' })] });
// bait: scarred head slumps on the water (#65), floating fan (#67-74)
P({ x: 330, y: 1136, z: 0.7, scene: 'domain-marsh', shapes: [ell(10, 8, 250, 26, '#0a2a16', { op: 0.5, track: 'bait' }), poly([[-90, 0], [-60, -70], [30, -90], [120, -50], [140, 0], [40, 14]], '#2a6238', { track: 'bait' }), poly([[-70, -40], [-24, -88], [4, -84], [-40, -20]], '#7a3e9a', { track: 'bait' }), poly([[40, -60], [100, -44], [110, -26], [50, -34]], '#c8d8b0', { track: 'bait' }), ell(40, -50, 12, 8, '#d8ff4a', { op: 0.9, track: 'bait', flick: 0.4 }), poly([[60, -20], [96, -6], [110, -18], [70, -30]], '#fff', { op: 0.9, track: 'bait' }), glow(0, -40, 140, '#6aff5a', 0.4, { track: 'bait' })] });
P({ x: 640, y: 1140, z: 0.7, scene: 'domain-marsh', txTrack: 'fanX', shapes: [ell(0, 4, 90, 14, '#0a2a16', { op: 0.5, track: 'fanF' }), ...[...Array(7)].map((_, i) => poly([[-6, 0], [-60 + i * 20, -50 - (i % 2) * 16], [-44 + i * 20, -56 - (i % 2) * 16], [6, 0]], i % 2 ? '#1a1c30' : '#262a48', { track: 'fanF' })), ell(0, 2, 12, 9, '#78583c', { track: 'fanF' })] });
// -- village well (dusk plant #17 and sunrise ending #78-82)
const WELL = (sc, morning) => { const S0 = { x: 540, y: 1180, z: 0.5, scene: sc };
  P(Object.assign({}, S0, { z: 0.1, y: 990, shapes: [poly([[-900, 0], [-600, -60], [-300, -40], [100, -80], [500, -50], [900, -70], [1500, 0]], morning ? '#8aa070' : '#1e1424'), ...[[-500, -140], [-120, -170], [380, -150], [820, -130]].flatMap(([x, y]) => [poly([[x - 120, 60], [x - 110, y], [x + 110, y], [x + 120, 60]], morning ? '#c8b090' : '#2a1c30'), poly([[x - 150, y + 8], [x, y - 90], [x + 150, y + 8]], morning ? '#8a4a3a' : '#160c1c'), poly([[x - 30, y + 30], [x + 20, y + 30], [x + 20, y + 80], [x - 30, y + 80]], morning ? '#fff0b0' : '#ffcf70', { op: morning ? 0.4 : 0.95 })])] }));
  if (morning) P(Object.assign({}, S0, { z: 0.05, x: 760, y: 380, shapes: [glow(0, 0, 420, '#fff0b0', 0.6), ell(0, 0, 120, 120, '#fffbe0')] }));
  P(Object.assign({}, S0, { z: 0.6, y: 1130, shapes: [ell(0, 24, 330, 36, '#000', { op: 0.3 }), poly([[-230, 0], [-240, -170], [240, -170], [230, 0]], morning ? '#b8b0a0' : '#5a5260'), poly([[-230, 0], [-240, -170], [-190, -170], [-190, 0]], '#fff', { op: 0.12 }), ...[-170, -90, -10, 70, 150].map((x, i) => poly([[x, -170 - 0], [x + 70, -170], [x + 70, -122], [x, -122]], i % 2 ? '#a8a090' : '#c0b8a8', { op: 0.5 })),
    ell(0, -172, 232, 46, morning ? '#8a8272' : '#3a3440'), ell(0, -172, 190, 34, '#04080c'), ell(0, -170, 190, 34, '#143a2c', { op: morning ? 0.8 : 0.5 }),
    poly([[-190, -170], [-200, -420], [-170, -420], [-160, -170]], '#5a3a22'), poly([[190, -170], [200, -420], [170, -420], [160, -170]], '#5a3a22'), poly([[-220, -420], [0, -520], [220, -420], [200, -404], [0, -496], [-200, -404]], '#3a2418'),
    poly([[-3, -500], [3, -500], [3, -300], [-3, -300]], '#c8b080'), poly([[-30, -300], [30, -300], [24, -250], [-24, -250]], '#6a4a2a')] }));
  P(Object.assign({}, S0, { z: 0.62, y: 1130, shapes: [ell(0, -172, 150, 24, 'none', { stroke: '#8ae0c0', sw: 5, op: 0.9, track: 'ringR', syTrack: 'ringS', sxTrack: 'ringS', pivot: [0, -172] }), ell(0, -172, 100, 16, 'none', { stroke: '#8ae0c0', sw: 4, op: 0.9, track: 'ringR2', syTrack: 'ringS2', sxTrack: 'ringS2', pivot: [0, -172] })] }));
  if (morning) { P(Object.assign({}, S0, { z: 0.64, x: 580, y: 1130, shapes: [poly([[170, -170], [200, -214], [226, -190], [200, -160]], '#05060a'), poly([[196, -214], [232, -260], [222, -206]], '#05060a')] }));
    P(Object.assign({}, S0, { z: 0.63, y: 1130, shapes: [...[-110, -78, -46, -14, 18, 50, 82, 114].flatMap((x, i) => [ell(x, -172 - (i % 2) * 6, 6, 5, '#7aff4a', { track: 'eyes', flick: 0.5 }), glow(x, -172, 22, '#6aff5a', 0.8, { track: 'eyes' })])] })); }
  P(Object.assign({}, S0, { z: 0.7, y: 1190, x: 540, shapes: [...[...Array(26)].map((_, i) => poly([[-380 + i * 30, 0], [-390 + i * 30, -60 - (i % 4) * 12], [-366 + i * 30, 0]], morning ? '#6aa03a' : '#4a6a2a', { track: 'grassG' })), ...[...Array(26)].map((_, i) => poly([[-380 + i * 30, 0], [-396 + i * 30, -44 - (i % 4) * 10], [-364 + i * 30, 0]], '#8a6a2a', { track: 'grassB' }))] })); };
WELL('domain-welld', false); WELL('domain-well', true);
// ---------------------------------------------------------------- tracks
TR('rise', 0, 0.01, 0); TR('rise', 36.9, 38.4, 1, 'out'); TR('rise', 128.8, 130.4, 0, 'inOut');
TR('cf', 0, 0.01, 0); TR('cf', 37.0, 38.4, 1, 'out'); TR('cf', 128.8, 130.4, 0, 'inOut');
TR('terr', 0, 0.01, 0); TR('terr', 72.3, 73.7, 1, 'out'); TR('terr', 128.8, 130.4, 0, 'inOut');
TR('cH', 0, 0.01, 0); TR('cH', 5.0, 6.4, 1, 'out'); TR('cH', 10.9, 10.95, 0);
TR('featA', 0, 0.01, 1); TR('featA', 31.6, 33.0, 0); TR('featB', 0, 0.01, 0); TR('featB', 31.6, 33.0, 1); TR('featB', 33.2, 34.0, 0);
TR('bub', 0, 0.01, 0); TR('bub', 31.2, 31.5, 1); TR('bub', 33.4, 34.0, 0);
TR('grassG', 0, 0.01, 1); TR('grassG', 32.2, 33.8, 0); TR('grassB', 0, 0.01, 0); TR('grassB', 32.2, 33.8, 1);
TR('grassG', 134.7, 134.71, 1); TR('grassG', 138.0, 139.6, 0); TR('grassB', 134.7, 134.71, 0); TR('grassB', 138.0, 139.6, 1);
TR('bubA', 0, 0.01, 0); TR('bubA', 34.3, 34.5, 1); TR('bubA', 36.3, 36.4, 0); TR('bubS', 0, 0.01, 0.4); TR('bubS', 34.4, 36.3, 1.5, 'in');
TR('eyeA', 0, 0.01, 0); TR('eyeA', 36.3, 36.5, 1); TR('eyeA', 36.9, 37.0, 0);
TR('bait', 0, 0.01, 0); TR('bait', 101.0, 101.3, 1); TR('bait', 104.3, 104.6, 0);
TR('fanF', 0, 0.01, 0); TR('fanF', 108.3, 108.6, 1); TR('fanX', 0, 0.01, 0); TR('fanX', 108.4, 120, 90, 'out');
TR('ringR', 0, 0.01, 0); TR('ringR', 137.6, 137.65, 1); TR('ringS', 137.6, 139.6, 0.15, 'in'); TR('ringS', 0, 0.01, 1.4); TR('ringR2', 0, 0.01, 0); TR('ringR2', 137.9, 137.95, 1); TR('ringS2', 0, 0.01, 1.4); TR('ringS2', 137.9, 139.8, 0.15, 'in');
TR('eyes', 0, 0.01, 0); TR('eyes', 139.0, 140.2, 1, 'inOut');
// ================================================================ HOOK 0-3 (real frame from the fight: poison orbs ring Tengu)
A('tengu', 'hover-brace', 0, 3.0, { x: [790, 780], y: [1120, 1120], flip: -1, scale: 0.9 });
A('hydra', 'sway-necks', 0, 3.0, { x: HX, y: WL, scale: 0.7, pose: { rise: R9, hrot: [-8, -8, -8, -8, -8, -8, -8, -8, -8, 0, 0, 0] } });
S(0, 'cu', { scene: 'domain-marsh', actor: 'tengu', fill: 0.6, dy: 60, push: 1.14, pan: [-24, 10], hand: 3 });
FX('orbs', 0.0, { x: 250, y: 880, x2: 740, y2: 760, n: 5, color: '#7aff5a', arc: 220, r: 30, stagger: 0.16 }); FX('glint', 0.3, { actor: 'tengu', at: 'eye', color: '#ffb84a', r: 130, dur: 0.6 });
S(1.0, 'ecu', { actor: 'tengu', at: 'eye', zoom: 2.4, push: 1.2, pan: [18, -10], hand: 3 }); FX('glint', 1.1, { actor: 'tengu', at: 'eye', color: '#7aff5a', r: 110, dur: 0.6 }); SH(1.0, 0.8, 8);
S(2.0, 'low', { actor: 'hydra', dx: 200, zoom: 0.8, ground: 0.9, push: 1.12, pan: [20, 22], dutch: -4 });
FX('orbs', 1.9, { x: 220, y: 1000, x2: 640, y2: 600, n: 4, color: '#7aff5a', arc: 260, r: 34, stagger: 0.12 });
// ================================================================ SPLIT-ROLL + 2 intros
S(3.0, 'wide', { scene: 'domain-hydra', cx: 540, cy: 900, zoom: 1.0, push: 1.05, pan: [10, 0] });
// ---- Hydra's Lerna marsh (4.4 - 10.55)
const HIX = 420, HIY = 1150, HIS = 0.9;
A('hydra', 'rise-from-water', 4.4, 5.9, { x: [HIX, HIX], y: [HIY, HIY], scale: HIS, flip: 1, clipY: HIY + 1, pose: { rise: R9 } });
A('hydra', 'talk', 5.9, 8.1, { voice: 'hydra', pose: { rise: R9 } }); A('hydra', 'talk', 8.1, T.emerge.L[1] + 0.1, { voice: 'hydra', pose: { rise: R9 } });
S(4.4, 'low', { scene: 'domain-hydra', actor: 'hydra', dx: 140, zoom: 0.55, ground: 0.9, push: 1.14, pan: [-20, 16] });
S(5.9, 'cu', { actor: 'hydra', fill: 0.62, dx: 40, push: 1.16, pan: [24, -12], dutch: 6 });
S(7.3, 'ecu', { actor: 'hydra', at: 'eye', zoom: 3.2, push: 1.25, pan: [-16, 6], ...whip(-1, 0.2) }); FX('glint', 7.45, { actor: 'hydra', at: 'eye', color: '#8aff5a', r: 170, dur: 0.6 });
S(8.7, 'wide', { cx: 460, cy: 760, zoom: 0.7, push: 1.14, pan: [0, -20] });
FX('orbs', 8.8, { x: 280, y: 760, x2: 900, y2: 520, n: 4, color: '#7aff5a', arc: 200 });
S(E2a, 'wide', { cx: 560, cy: 900, zoom: 1.0, push: 1.05, pan: [8, 0] });
// ---- Karasu-tengu's Kurama summit (11.4 - 20.64)
const TIX = 690, TIY = 1120, TIS = 1.0;
A('tengu', 'land-hero', D2[1], D2[1] + 1.3, { x: [TIX, TIX], y: [TIY, TIY], scale: TIS, flip: -1 });
A('tengu', 'talk', 12.7, 14.25, { voice: 'tengu' }); A('tengu', 'talk', 14.45, 16.97, { voice: 'tengu' }); A('tengu', 'fan-sweep', 17.1, 18.5, {}); A('tengu', 'talk', 18.95, 20.7, { voice: 'tengu', pose: { eyeGlow: 2.2 } });
S(D2[1], 'low', { scene: 'domain-tengu', actor: 'tengu', zoom: 1.05, ground: 0.88, push: 1.14, pan: [30, 14] });
S(13.0, 'cu', { actor: 'tengu', fill: 0.62, push: 1.15, pan: [-22, -10], dutch: -5 });
S(14.9, 'ecu', { actor: 'tengu', at: 'eye', zoom: 4.2, push: 1.25, pan: [16, 4], ...whip(1, 0.2) }); FX('glint', 15.05, { actor: 'tengu', at: 'eye', color: '#ffb84a', r: 120, dur: 0.6 });

S(17.17, 'wide', { cx: 580, cy: 900, zoom: 0.92, push: 1.14, pan: [0, -24] });
FX('gust', 17.45, { x: TIX + 80, y: 800, x2: -300, y2: 640, r: 200, color: '#7ad0ff', color2: '#e8f4ff', fcolor: '#12141e', feathers: 18 }); FL(17.5, 0.1, 0.6, '#e8f6ff'); SH(17.5, 0.5, 10);
S(19.0, 'low', { actor: 'tengu', dx: -60, zoom: 0.95, ground: 0.9, push: 1.12, pan: [30, -10], dutch: 4 }); FX('swarm', 19.0, { x: TIX + 200, y: 700, x2: TIX - 500, y2: 600, n: 30, kind: 'mist', color: '#bfd8ff', dur: 1.6 });
S(E3a, 'wide', { cx: 580, cy: 900, zoom: 1.0, push: 1.05, pan: [-8, 0] });
// ================================================================ STORY on ONE battlefield (marsh)
const t = (p, off) => SE(p).start + (off || 0);
// ---------- kid + Tengu perch cues
A('kid', 'walk', STORY, 31.2, { x: [KB[0], 1130], y: [KB[1], 1160], scale: [0.7, 0.78], flip: -1, speed: 0.85 });
A('kid', 'idle-scared', 31.2, 36.9, { x: [1130, 1130] }); A('kid', 'gasp', 37.4, 38.4, {}); A('kid', 'idle-scared', 38.4, 45.2, {});
A('kid', 'scared-back', 45.2, 46.2, { x: [1130, 1060], y: [1160, 1165], z: 1 }); A('kid', 'cower', 49.29, 55.9, { z: 1 });
A('tengu', 'perch-idle', STORY, 49.4, { x: [ROOF[0], ROOF[0]], y: [ROOF[1], ROOF[1]], scale: TS, flip: -1 });
// ---- Act 1
S(STORY, 'establish', { scene: 'domain-marsh', cx: 960, cy: 880, zoom: 0.62, push: 1.1, pan: [30, -12] });                         // 15 village, marsh, roof silhouette
S(23.5, 'high', { actor: 'kid', zoom: 1.2, sy: 0.74, push: 1.1, pan: [-30, 12] });                                                    // 16 top-down: kid + lantern
S(25.53, 'insert', { scene: 'domain-welld', cx: 540, cy: 1000, zoom: 1.4, push: 1.12, pan: [20, -10] });                              // 17 the village well (plant)
S(28.25, 'low', { scene: 'domain-marsh', actor: 'tengu', dx: -60, zoom: 1.0, ground: 0.6, push: 1.12, pan: [26, -10] });              // 18 Tengu on the roof (ground-level)
// 18b head turns, scanning the water
S(31.16, 'insert', { cx: 1010, cy: 1110, zoom: 1.9, push: 1.14, pan: [-30, 4] }); FX('ripple', 31.3, { x: 1000, y: 1140, n: 3, r: 90 }); // 19 dead fish, feather melts
S(32.6, 'insert', { cx: 1250, cy: 1120, zoom: 1.6, push: 1.12, pan: [26, -4] }); FX('swarm', 32.6, { x: 1050, y: 1120, x2: 1500, y2: 1060, n: 30, kind: 'mist', color: '#c8e0d0', dur: 1.8 }); SH(32.7, 0.6, 5);   // 20 grass withers
S(33.7, 'reaction', { actor: 'kid', fill: 0.62, push: 1.14, pan: [14, 0] });                                                          // 21 kid's face
S(34.26, 'insert', { cx: 390, cy: 1090, zoom: 2.0, push: 1.1, pan: [0, -8] });                                                        // 22 still water, bubble swells (music out)
S(35.9, 'ecu', { cx: 330, cy: 1120, zoom: 2.8, push: 1.2, pan: [0, -6], ...whip(1, 0.2) }); FX('glint', 36.3, { x: 330, y: 1120, color: '#8aff5a', r: 120, dur: 0.5 });   // 23 one eye breaks the surface
// ---- Hydra rises (#24-25)
A('hydra', 'rise-from-water', 36.9, 38.9, { x: [HX, HX], y: [WL, WL], scale: HS, flip: 1, clipY: WL + 1, pose: { rise: R9 } });
A('hydra', 'sway-necks', 38.9, 43.26, { pose: { rise: R9 } });
S(36.9, 'crane', { x: 380, cy0: 1250, cy1: 560, z0: 1.15, z1: 0.8, sy0: 0.8, sy1: 1, push: 1.05, pan: [10, -10] });                   // 24 crane up: necks rise
FX('shockwave', 37.0, { x: HX, y: WL, r: 800, color: '#7aff9a' }); FX('soil', 37.0, { x: HX, y: WL, n: 40 }); SH(36.9, 1.8, 26); FL(36.95, 0.2, 0.8, '#d8ffd0'); FX('swarm', 37.2, { x: HX, y: WL - 40, x2: HX + 100, y2: WL - 400, n: 36, kind: 'mist', color: '#7aff9a', dur: 1.8 });
// 24b necks stand
S(39.87, 'wide', { cx: 520, cy: 600, zoom: 0.55, push: 1.14, pan: [30, -20] }); SH(39.9, 0.8, 8);                                       // 25 epic wide: body = hills
S(41.5, 'reaction', { actor: 'kid', bgActor: 'hydra', side: 'right', fill: 0.62, rack: { bg: 3, fg: 0 }, push: 1.16, pan: [-10, -4] });                                                        // 25b kid freezes
// ---- FW1: 0.3 s of silence then the eye + jaws slam against the lens
A('hydra', 'fw-lunge', 43.26, 45.6, { pose: { rise: R9 } });
S(43.26, 'fw', { actor: 'hydra', fill: 0.3, push: 1.22, fw: true, breath: 0.7, fog: true, crack: 1, crackAt: 0.5, crackX: 560, crackY: 880, drops: true, dx: 30, dy: 0, ...whip(1, 0.12) });
FL(43.3, 0.18, 1, '#ffffff'); SH(43.3, 0.7, 28); FL(45.3, 0.12, 0.9, '#ffffff');
// ---- beat 4: the kid sees nine pairs of eyes
S(45.5, 'pov', { speed: 0, sweep: 160, cone: 0.24, dark: 0.9, aimX: -40, hand: 4 });                                                   // 27 kid's POV (forest pov engine, lantern cone)
// nine pairs of eyes in the kid's POV (#27): screen-space glowing text, staggered
[[250,700],[470,560],[700,640],[860,780],[360,900],[600,820],[780,980],[200,1000],[520,1060]].forEach(([x,y],i)=>TX(45.7+i*0.12,47.0,'\u25CF  \u25CF',x,y,34+(i%3)*8,{anim:'fade',color:'#9aff4a',glow:'#6aff5a',shadow:'#2aff6a'}));
S(47.0, 'ots', { side: 'right', cx: 620, cy: 780, zoom: 0.95, push: 1.12, pan: [-24, 0], rack: { fg: 9 } });                         // 28 over the kid's shoulder
A('hydra', 'strike', 46.9, 48.4, { heads: [4, 3, 5], reach: 860, pose: { rise: R9 } });
S(48.3, 'povMonster', { target: 'kid', zoom: 1.7, push: 1.08, pan: [-10, 10], vig: 0.85, tint: 0.2 });                                 // 29 monster's POV down on the kid
S(49.29, 'reaction', { actor: 'kid', bgActor: 'hydra', side: 'right', fill: 0.66, rack: { bg: 3, fg: 0 }, push: 1.14, pan: [8, 0], dutch: 4 });                                                 // 30 lantern dropped
// ---- beat 5: guardian descends (crane down + cloud tear), lands on the roof, dives, blocks
S(50.5, 'crane', { x: 900, cy0: 120, cy1: 900, z0: 0.62, z1: 0.8, sy0: 0.9, sy1: 1, dir: 'down', push: 1.04, pan: [10, 0], ...whip(-1, 0.15) });   // 31
FX('speed', 50.7, { x: 1100, y: 300, n: 18, r: 600 }); FX('swarm', 50.8, { x: 1800, y: -200, x2: 1100, y2: 900, n: 36, kind: 'mist', color: '#d8e0ff', dur: 1.2 }); FL(51.6, 0.15, 0.8, '#d8e0ff'); SH(51.7, 0.4, 10);
A('tengu', 'land-hero', 52.05, 53.3, { x: [ROOF[0], ROOF[0]], y: [ROOF[1], ROOF[1]], scale: TS, flip: -1 });
S(52.05, 'low', { actor: 'tengu', dx: -40, zoom: 0.8, ground: 0.9, push: 1.14, pan: [-26, 10] });                                       // 32 lands on the roof
FX('gust', 52.3, { x: ROOF[0], y: ROOF[1], r: 260, color: '#9fdcff', color2: '#ffffff', fcolor: '#12141e' }); FX('shockwave', 52.35, { x: ROOF[0], y: 1135, r: 600, color: '#9fdcff' }); SH(52.3, 0.7, 20); FL(52.3, 0.12, 0.8, '#e8f6ff');
A('tengu', 'dive-block', 53.45, 54.7, { x: [ROOF[0], 780], y: [ROOF[1], 1110], sheathed: true, flip: -1, ease: 'in' });
S(53.45, 'follow', { actor: 'tengu', dx: -80, dy: -80, zoom: 1.0, push: 1.12, pan: [-60, 20], ...whip(-1, 0.15) });                     // 33 FPV dive
FX('speed', 53.6, { x: 900, y: 900, n: 14, r: 500 });
A('hydra', 'strike', 55.0, 56.4, { heads: [4, 3, 5, 1], reach: 840, pose: { rise: R9 } });
A('tengu', 'block', 55.46, 56.8, { sheathed: true, x: [780, 780], y: [1110, 1110] });
S(55.2, 'wide', { cx: 560, cy: 800, zoom: 0.78, push: 1.1, pan: [-26, 0], ...whip(-1, 0.15) });                                          // 34 steel meets fangs
FX('impact', 55.5, { x: 640, y: 860, r: 240 }); FL(55.5, 0.14, 0.9); SH(55.5, 0.5, 24); FX('sparks', 55.5, { x: 640, y: 860, n: 30, color: '#e8f0ff' }); FX('shockwave', 55.52, { x: 700, y: 1120, r: 520, color: '#c8f0ff' });
kit.kidFlee(tl, { actor: 'kid', t: 56.9, x0: 1060, x1: 2300, y: 1150, scale: 0.78, dur: 1.2 });                                           // 35 own shot: kid runs out of frame right
A('tengu', 'idle', 56.8, 59.2, { x: [780, TX0], y: [1110, 1110], pose: { draw: 0 } });
A('hydra', 'sway-necks', 56.4, 61.7, { pose: { rise: R9 } });
S(58.04, 'wide', { cx: 560, cy: 720, zoom: 0.66, push: 1.1, pan: [30, -8], ...whip(1, 0.2) });                                          // 36 face-off established
// ---- Beat 1: Tengu dominates (sword combo)
A('tengu', 'draw-sword', 59.2, 60.3, { x: [TX0, TX0] });
S(59.2, 'behind', { fg: { actor: 'tengu', side: 'right' }, bg: { actor: 'hydra', focusAt: 'head', scale: 0.75, heads: true }, push: 1.1, pan: [20, 0] });                                         // 37 over Tengu's shoulder, necks left
S(60.3, 'cu', { actor: 'tengu', fill: 0.9, dx: 80, dy: 40, push: 1.16, pan: [-20, -6] }); FX('glint', 60.4, { actor: 'tengu', at: 'blade', color: '#ffffff', r: 100, dur: 0.5 });   // 38 blade out
A('tengu', 'melee-combo', 60.75, 62.05, { x: [TX0, 700], y: [1100, 1090], ease: 'out' }); A('tengu', 'idle', 62.05, 62.8, { x: [700, 880], y: [1090, 1100], arc: 80, pose: { draw: 1, blade: 1 } });
S(60.7, 'versus', { a: 'hydra', b: 'tengu', cy: 760, zoom: 0.75, push: 1.1, pan: [-40, 0], ...whip(-1, 0.18) });                       // 39 dash + 3 slashes
FX('melee-combo', 60.95, { x: 640, y: 780, x2: 420, y2: 740, n: 3, r: 220, color: '#e8eef8', color2: '#14141c', hitColor: '#ffffff', stagger: 0.18 }); FX('slash', 61.05, { x: 660, y: 700, x2: 360, y2: 800, r: 200, color: '#dfe6f4' }); SH(61.0, 0.9, 14);
A('hydra', 'recoil', 61.8, 62.9, { cut: [1, 5, 8], pose: { rise: R9 } });
S(61.94, 'cu', { actor: 'hydra', bgActor: 'tengu', side: 'left', fill: 0.7, rack: { bg: 3, fg: 0 }, push: 1.14, pan: [18, 14] }); FL(61.9, 0.12, 0.8, '#d8ffc0'); SH(61.94, 0.5, 18); FX('soil', 62.0, { x: 360, y: 880, n: 24 });   // 40 necks fall
A('hydra', 'regrow', 62.95, 64.5, { stumps: [1, 5, 8], pose: { rise: R9 } });
S(63.15, 'wide', { cx: 460, cy: 760, zoom: 0.72, push: 1.1, pan: [24, -10] });                                                           // 41 regrow doubled
FX('transform', 63.3, { mode: 'regrow', x: 250, y: 780, r: 200, h: 320, color: '#4a8a3a', color2: '#46382a', dur: 1.3 }); FX('transform', 63.45, { mode: 'regrow', x: 380, y: 760, r: 200, h: 320, color: '#4a8a3a', color2: '#46382a', dur: 1.3 }); FX('swarm', 63.3, { x: 300, y: 1100, x2: 380, y2: 700, n: 24, kind: 'mist', color: '#6a8a3a', dur: 1.4 });
// ---- Fire-fan chain (orange + wind blue)
A('hydra', 'sway-necks', 64.5, 66.5, { pose: { rise: R12 } });
A('tengu', 'fan-sweep', 65.35, 66.65, { x: [TX0, TX0], pose: { draw: 0 } });
S(64.65, 'layer', { fg: { actor: 'tengu', side: 'right', fill: 0.7, at: 'eye' }, bg: { actor: 'hydra', focusAt: 'body', scale: 0.6, heads: 7 }, rack: { bg: 4, fg: 0 }, push: 1.12, pan: [-20, 6] });                                  // 42 water-level: fan raised
FX('swarm', 64.9, { x: 780, y: 1080, x2: 740, y2: 760, n: 18, kind: 'ember', color: '#ff8a2a', dur: 1.0 });
S(65.7, 'cu', { actor: 'tengu', fill: 0.95, dx: 0, dy: 20, push: 1.14, pan: [-26, -6] }); FX('gust', 66.0, { x: 720, y: 800, x2: 280, y2: 800, r: 200, color: '#7ad0ff', color2: '#ff8a2a', fcolor: '#12141e', feathers: 8 });   // 43 fan sweep
S(66.45, 'versus', { a: 'hydra', b: 'tengu', cy: 780, zoom: 0.72, push: 1.1, pan: [30, -6], ...whip(-1, 0.18) });                     // 44 wind-fire licks the stumps
FX('swarm', 66.5, { x: 680, y: 840, x2: 250, y2: 780, n: 46, kind: 'ember', color: '#ff7a1a', color2: '#ffd070', dur: 1.4, spread: 160 }); SH(66.7, 0.6, 12);
A('hydra', 'recoil', 66.7, 67.7, { cut: [9, 10, 11], pose: { rise: R12 } }); A('hydra', 'sway-necks', 67.7, 72.3, { pose: { rise: R_STUMP, cut: CUT_TW } });
S(67.3, 'ecu', { actor: 'hydra', at: 'body', zoom: 2.4, push: 1.2, pan: [14, -8] }); FX('swarm', 67.4, { x: 330, y: 900, x2: 330, y2: 600, n: 20, kind: 'mist', color: '#9a9a9a', dur: 1.3 }); FX('glint', 67.5, { x: 300, y: 920, color: '#ff9a3a', r: 100, dur: 0.5 });   // 45 burnt stump
A('tengu', 'talk', 68.14, 70.01, { voice: 'tengu' }); A('tengu', 'talk', 70.33, 72.2, { voice: 'tengu' });
S(68.14, 'cu', { actor: 'tengu', bgActor: 'hydra', side: 'right', fill: 0.7, rack: { bg: 4, fg: 0 }, push: 1.14, pan: [-20, -8], dutch: 5 });                                                      // 46 "Nine mouths."
S(70.33, 'low', { actor: 'tengu', dx: -60, zoom: 1.1, ground: 0.9, push: 1.12, pan: [20, -6], dutch: -5 });                              // 46b "One blade."
// ---- Beat 2: terrain, afterimage, immortal head, poison
A('hydra', 'coil-rise', 72.3, 74.2, { reach: 560, pose: { rise: R_STUMP, cut: CUT_TW } });
S(72.44, 'low', { actor: 'hydra', dx: 380, zoom: 0.85, ground: 0.9, push: 1.12, pan: [-26, 20], dutch: 8 });                             // 47 terrain erupts under the torii
FX('shockwave', 72.5, { x: 640, y: 1150, r: 760, color: '#8a4fd0' }); FX('soil', 72.5, { x: 640, y: 1160, n: 40 }); SH(72.4, 1.5, 24); FX('swarm', 72.6, { x: 500, y: 1130, x2: 900, y2: 900, n: 36, kind: 'mist', color: '#9a6ac8', dur: 1.8 });
S(73.7, 'wide', { cx: 520, cy: 640, zoom: 0.6, push: 1.1, pan: [24, -16] });                                                             // 48 hills of coils close the space
A('tengu', 'afterimage', 74.3, 75.5, { x: [TX0, TX0] });
S(74.3, 'layer', { fg: { actor: 'tengu', side: 'right', fill: 0.7, at: 'eye' }, bg: { actor: 'hydra', focusAt: 'head', scale: 0.7, heads: true }, rack: { bg: 4, fg: 0 }, push: 1.1, pan: [30, 0], ...whip(-1, 0.18) });                                         // 49 afterimage
FX('transform', 74.6, { mode: 'ghost', actor: 'tengu', offs: [-210, 210], tint: 'white', color: '#e8452a', color2: '#ffffff', dur: 1.2 }); FX('chain', 74.7, { x: 420, y: 760, x2: 640, y2: 780, w: 40, color: '#14261a', color2: '#8a3aa0', arc: 240, hit: false });
A('tengu', 'melee-combo', 75.6, 76.9, { x: [TX0, 720], y: [1100, 1090], pose: { draw: 1 } }); A('tengu', 'idle', 76.9, 78.5, { x: [720, 880], y: [1090, 1100], arc: 70, pose: { draw: 1 } });
A('hydra', 'recoil', 76.3, 77.3, { cut: [0, 2, 3, 6, 7, 1], pose: { rise: R12 } }); A('hydra', 'regrow', 77.3, 78.7, { stumps: [1, 5, 8], pose: { rise: R9 } });
S(75.5, 'orbit', { actor: 'tengu', at: 'body', radius: 380, deg: 360, zoom: 1.0, push: 1.04, pan: [0, -10], dur: 2.8 });               // 50 orbit around the slashing Tengu
FX('slash', 76.0, { x: 660, y: 680, x2: 380, y2: 780, r: 210, color: '#dfe6f4' }); FX('melee-combo', 76.2, { x: 660, y: 760, x2: 420, y2: 720, n: 3, r: 210, color: '#e8eef8', color2: '#14141c', hitColor: '#fff' }); FX('swarm', 77.0, { x: 720, y: 820, x2: 300, y2: 760, n: 22, kind: 'ember', color: '#ff8a2a', dur: 1.2 });
A('tengu', 'strike', 78.7, 80.0, { x: [880, 720], y: [1100, 1090], pose: { draw: 1 } }); A('hydra', 'stay', 78.7, 80.3, { pose: { rise: R9 } });
S(78.55, 'cu', { actor: 'hydra', bgActor: 'tengu', side: 'left', fill: 0.8, rack: { bg: 3, fg: 0 }, push: 1.14, pan: [-20, 0] }); FX('impact', 79.5, { x: 460, y: 790, r: 150 }); FX('sparks', 79.5, { x: 460, y: 790, n: 26, color: '#ffffff' }); FL(79.5, 0.12, 0.9); SH(79.5, 0.5, 18);   // 51 sword rings off the middle head
A('hydra', 'slam', 80.3, 81.9, { reach: 460, pose: { rise: R9 } });
A('tengu', 'hurt', 80.95, 82.1, { x: [720, 980], y: [1090, 1100], arc: 120, pose: { draw: 1 } }); A('tengu', 'idle', 82.1, 85.5, { x: [980, TX0], y: [1100, 1100], pose: { draw: 1 } });
S(80.2, 'low', { actor: 'hydra', dx: 340, zoom: 0.78, ground: 0.9, push: 1.12, pan: [-30, 10], dutch: -6 });                                // 52 slam
FX('pillar', 80.95, { x: 640, y: 1150, w: 220, color: '#8a8a98', dur: 0.8 }); FX('shockwave', 81.0, { x: 560, y: 1150, r: 820, color: '#4a2a7a' }); SH(80.95, 1.0, 26); FL(81.0, 0.12, 0.7, '#b8a8e8');
A('hydra', 'talk', 82.28, 85.5, { voice: 'hydra', pose: { rise: R9 } });
S(82.28, 'ecu', { actor: 'hydra', at: 'mouth', zoom: 2.2, push: 1.18, pan: [10, -6] }); FX('drool', 82.5, { x: 400, y: 800, n: 8 });         // 53 "Cut more. Grow more."
S(84.0, 'low', { actor: 'hydra', dx: 150, zoom: 1.0, ground: 0.9, push: 1.1, pan: [-16, 12], dutch: 5 });                                 // 53b grin
S(85.63, 'insert', { actor: 'tengu', cx: 660, cy: 780, zoom: 1.7, push: 1.14, pan: [20, -6] }); FX('glint', 86.0, { x: 660, y: 790, color: '#7aff5a', r: 90, dur: 0.5 }); FX('swarm', 86.2, { x: 660, y: 800, x2: 700, y2: 560, n: 16, kind: 'mist', color: '#8a7a50', dur: 1.2 });   // 54 poison on the fan
// ---- Breath 1
A('tengu', 'idle-scared-held', 86.0, 90.5, { x: [TX0, TX0], scorch: 0.8 });
S(87.6, 'cu', { actor: 'tengu', fill: 0.85, push: 1.1, pan: [-10, -6], hand: 2 });                                                        // 55 BREATH 1
// ---- Beat 3: Hydra adapts
A('tengu', 'fan-sweep', 90.55, 91.9, { x: [TX0, TX0], pose: { fanScorch: 0.6 } });
A('hydra', 'submerge', 91.5, 93.1, { x: [HX, HX], clipY: WL + 1, pose: { rise: R9 } });
S(90.5, 'behind', { fg: { actor: 'tengu', side: 'right' }, bg: { actor: 'hydra', focusAt: 'head', scale: 0.7, heads: true }, push: 1.1, pan: [20, 0] });                                         // 56 over Tengu: fire again, necks dive
FX('gust', 91.0, { x: 720, y: 820, x2: 260, y2: 820, r: 200, color: '#7ad0ff', color2: '#ff8a2a', fcolor: '#12141e', feathers: 8 }); FX('swarm', 91.1, { x: 700, y: 860, x2: 250, y2: 860, n: 40, kind: 'ember', color: '#ff7a1a', dur: 1.4 });
S(92.0, 'low', { x: 520, actor: 'hydra', zoom: 1.0, ground: 0.95, push: 1.1, pan: [-26, 6] }); FX('swarm', 92.2, { x: 420, y: 1130, x2: 520, y2: 1000, n: 20, kind: 'mist', color: '#cfd8d0', dur: 1.4 }); FX('ripple', 92.4, { x: 420, y: 1140, n: 3, r: 160 });   // 57 flames die, ripples
A('hydra', 'rise-from-water', 92.9, 94.2, { x: [HX, HX], y: [WL, WL], clipY: WL + 1, scale: HS, pose: { rise: R9 } });
S(92.9, 'ecu', { actor: 'hydra', at: 'eye', zoom: 2.6, push: 1.2, pan: [10, -10] }); FX('glint', 93.3, { actor: 'hydra', at: 'eye', color: '#8aff5a', r: 130, dur: 0.5 });   // 58 eye surfaces
A('hydra', 'sway-necks', 94.2, 101.0, { pose: { rise: R9 } });
S(93.81, 'low', { x: 330, actor: 'hydra', dx: 120, zoom: 1.1, ground: 0.92, push: 1.12, pan: [20, 14] });                                 // 59 worm's-eye orbs form
FX('orbs', 94.3, { x: 300, y: 1000, x2: 780, y2: 760, n: 5, color: '#7aff5a', arc: 260, r: 34, stagger: 0.22, fly: 0.7 });
S(95.1, 'versus', { a: 'hydra', b: 'tengu', cy: 780, zoom: 0.72, push: 1.1, pan: [30, -8], ...whip(1, 0.18) });                          // 60 orbs arc across
A('tengu', 'dodge-air', 95.5, 98.0, { x: [TX0, 880], y: [1120, 1120], pose: { draw: 1 } });
S(96.0, 'high', { actor: 'tengu', zoom: 1.1, sy: 0.74, push: 1.1, pan: [20, 14] });                                                       // 61 top-down: ringed by orbs
A('tengu', 'hurt-wing', 97.85, 99.2, { x: [880, 880], y: [1120, 1120] });
S(97.5, 'layer', { fg: { actor: 'tengu', side: 'right', fill: 0.75, at: 'eye' }, bg: { actor: 'hydra', focusAt: 'head', scale: 0.7, heads: 5 }, rack: { bg: 5, fg: 0 }, push: 1.14, pan: [-18, 6] }); FL(97.9, 0.15, 0.9, '#9aff8a'); SH(97.9, 0.6, 20); FX('sparks', 97.9, { x: 700, y: 860, n: 24, color: '#9aff8a' }); FX('swarm', 98.0, { x: 700, y: 860, x2: 720, y2: 700, n: 14, kind: 'mist', color: '#2a2a2a', dur: 1.0 });   // 62 orb bursts on the wing
A('tengu', 'kneel', 99.2, 101.0, { x: [880, 880], y: [1120, BEAM_Y], arc: -80, ease: 'out' });
S(98.6, 'wide', { cx: 620, cy: 740, zoom: 0.7, push: 1.1, pan: [-26, -6] });                                                              // 63 tumbles onto the torii beam, kneels
A('tengu', 'rise-from-kneel', 100.15, 101.5, { x: [880, 880], y: [BEAM_Y, BEAM_Y] });
S(99.6, 'cu', { actor: 'tengu', bgActor: 'hydra', side: 'right', fill: 0.9, rack: { bg: 5, fg: 0 }, push: 1.1, pan: [8, -6] });                                                           // 64 BREATH 2
// ---- Bait
A('hydra', 'hurt', 101.3, 102.5, { pose: { rise: R9 } }); A('hydra', 'submerge', 102.5, 104.0, { x: [HX, HX], clipY: WL + 1, pose: { rise: R9 } });
S(101.01, 'high', { x: 330, y: 1136, zoom: 1.1, sy: 0.74, push: 1.1, pan: [10, 12] });                                                  // 65 bait head on the water
FX('ripple', 101.4, { x: 340, y: 1140, n: 3, r: 150 });
S(102.5, 'insert', { cx: 350, cy: 1090, zoom: 2.0, push: 1.14, pan: [16, -6] }); FX('glint', 102.9, { x: 370, y: 1086, color: '#d8ff4a', r: 70, dur: 0.5 });   // 65b the "dying" eye
A('tengu', 'dive-low', 104.43, 106.1, { x: [880, 700], y: [BEAM_Y, 1040], dist: 160, pose: { draw: 1 } });
S(104.43, 'follow', { actor: 'tengu', dx: -60, dy: -100, zoom: 0.95, push: 1.14, pan: [-60, 20], ...whip(-1, 0.15) }); FX('speed', 104.6, { x: 760, y: 900, n: 14, r: 480 });   // 66 FPV dive
FX('ripple', 106.0, { x: 700, y: 1130, n: 4, r: 200 });         // 66b skims the water
A('tengu', 'wing-numb', 107.3, 109.0, { x: [700, 700], y: [1040, 1070] });
S(107.47, 'layer', { fg: { actor: 'tengu', side: 'right', fill: 0.7, at: 'eye' }, bg: { actor: 'hydra', focusAt: 'body', scale: 0.6, heads: 6, dy: -40 }, rack: { bg: 5, fg: 0 }, vignette: 0.7, push: 1.18, pan: [-12, 6] }); FX('glint', 107.8, { x: 640, y: 940, color: '#8aff5a', r: 100, dur: 0.5 }); FX('ripple', 108.2, { x: 700, y: 1130, n: 3, r: 160 });   // 67 wings stiffen, fan slips
A('hydra', 'rise-from-water', 108.7, 110.0, { x: [HX, HX], y: [WL, WL], clipY: WL + 1, scale: HS, pose: { rise: R9 } });
S(109.0, 'behind', { fg: { actor: 'hydra', side: 'left' }, bg: { actor: 'tengu', focusAt: 'head', scale: 0.9 }, push: 1.1, pan: [26, 0] });                                            // 68 over Hydra's shoulder: head snaps up (Tengu in the distance, right)
A('tengu', 'idle', 109.0, 110.9, { x: [700, 700], y: [1070, 1070], pose: { draw: 1, numb: 0.9, fanDrop: 1, wA: -138, wB: 70, spread: 0.25, bodyY: 40 } });
// ---- Finale
A('hydra', 'coil-grab', 110.6, 112.5, { reach: 560, pose: { rise: R9 } }); A('hydra', 'grip', 112.5, 119.5, { reach: 560, pose: { rise: R9 } });
A('tengu', 'wing-numb', 111.0, 112.4, { x: [700, 700], y: [1070, 1110], pose: { draw: 1 } }); A('tengu', 'wing-numb', 112.4, 120.0, { x: [700, 700], y: [1110, 1110], clipY: 1190, pose: { draw: 1 } });
S(110.93, 'wide', { cx: 500, cy: 800, zoom: 0.72, push: 1.1, pan: [30, -10] });                                                          // 69 coils burst and drag him
FX('chain', 111.1, { x: 380, y: 1100, x2: 640, y2: 1080, w: 42, color: '#16261c', color2: '#8a3aa0', arc: 200, hold: 0.6, hit: true }); FX('chain', 111.3, { x: 330, y: 1120, x2: 600, y2: 1060, w: 30, color: '#16261c', color2: '#8a3aa0', arc: -140, hold: 0.5 }); FX('shockwave', 111.15, { x: 560, y: 1140, r: 520, color: '#8a4fd0' }); SH(111.1, 1.0, 20);
// 69b pulled under, face
A('kid', 'peek', 113.94, 115.6, { x: [KROCK[0] - 40, KROCK[0] - 40], y: [1070, 1070], scale: 0.6, flip: -1, z: 0.6 });
S(113.94, 'insert', { cx: KROCK[0] - 150, cy: 1030, zoom: 1.7, push: 1.12, pan: [26, -4] }); FX('swarm', 113.9, { x: 1100, y: 1080, x2: 1700, y2: 1030, n: 22, kind: 'mist', color: '#7acf9a', dur: 1.8, spread: 120 });   // 70 mist creeps to the rocks
S(115.6, 'low', { actor: 'tengu', dx: -120, zoom: 0.95, ground: 0.92, push: 1.1, pan: [26, 6], dutch: 4 });                              // 70b pinned at the waist
A('tengu', 'snap-sword', 117.42, 119.0, { x: [700, 700], y: [1110, 1110], clipY: 1190, pose: { draw: 1 } });
S(117.42, 'cu', { actor: 'tengu', fill: 0.9, dx: 60, dy: 60, push: 1.14, pan: [-16, -6] }); FX('sparks', 118.0, { x: 560, y: 960, n: 30, color: '#ffe0a0' }); SH(118.0, 0.5, 14);   // 71 snaps the blade
FX('ripple', 119.5, { x: 560, y: 1130, n: 3, r: 120 });   // 71b shards sink
// ---- the last gust: slow-mo ramp + Impact Frame + Bass drop 121.46 + crash-zoom
A('tengu', 'last-gust', 120.25, 122.7, { x: [700, 700], y: [1110, 1110], clipY: 1190, pose: { draw: 1 } });
A('hydra', 'grip', 119.5, 124.0, { reach: 560, pose: { rise: R9 } });
S(120.25, 'versus', { a: 'hydra', b: 'tengu', cy: 820, zoom: 0.72, ramp: [1.5, 0.3, 2], crash: { at: 121.46, dur: 0.12, k: 1.5 }, impact: { at: 121.46, dur: 0.12, mode: 'bw' }, push: 1.12, pan: [-30, -8], dutch: -3, dutchTo: 3, hand: 4 });   // 72
tl.impact.push({ t0: 121.46, dur: 0.12, mode: 'bw' }, { t0: 121.62, dur: 0.1, mode: 'invert' });
SH(121.46, 1.2, 34);
FX('gust', 121.5, { x: 640, y: 960, x2: 1700, y2: 900, r: 320, color: '#9fdcff', color2: '#ffffff', fcolor: '#ffffff', feathers: 30, streaks: 14, dur: 1.5 }); FX('swarm', 121.7, { x: 1000, y: 1060, x2: 2000, y2: 1000, n: 40, kind: 'mist', color: '#cfe8ff', dur: 1.4 });
A('kid', 'scared-back', 122.4, 123.4, { x: [KROCK[0] - 40, 1480], y: [1070, 1150], arc: 160, scale: 0.7, z: 3, flip: -1 }); A('kid', 'idle-scared', 123.4, 124.4, {});
S(122.4, 'insert', { cx: 1560, cy: 1040, zoom: 1.4, push: 1.1, pan: [-30, 10], ...whip(1, 0.2) }); FX('gust', 122.6, { x: 1560, y: 1120, r: 200, color: '#ffffff', color2: '#9fdcff', fcolor: '#12141e', feathers: 14 });   // 73 the kid is lifted and set down on the path
// ---- Aftermath + FW2
A('tengu', 'talk-fw', 124.2, 127.0, { voice: 'tengu', x: [700, 700], y: [1110, 1110], clipY: 1190, flip: -1 });
S(124.2, 'fw', { actor: 'tengu', fill: 1.35, push: 1.08, fw: true, fog: false, drops: false, dx: -70, dy: 20, pan: [0, 8], tr: { type: 'fade', dur: 0.3 } }); FX('glint', 124.55, { actor: 'tengu', at: 'eye', color: '#ffe0a0', r: 80, dur: 0.8 }); FL(126.8, 0.2, 0.8, '#ffffff');
A('tengu', 'kneel', 127.08, 129.5, { x: [700, 700], y: [1110, 1400], clipY: 1190, ease: 'in' }); A('hydra', 'sway-necks', 124.0, 128.0, { pose: { rise: R9 } }); A('hydra', 'submerge', 128.0, 129.8, { x: [HX, HX], clipY: WL + 1, pose: { rise: R9 } });
S(127.08, 'crane', { x: 620, cy0: 1000, cy1: 340, z0: 1.2, z1: 0.65, sy0: 0.9, sy1: 1, push: 1.04, pan: [0, -10], tr: { type: 'fade', dur: 0.3 } });   // 75 crane up: the marsh closes
FX('gust', 127.6, { x: 620, y: 1130, r: 300, color: '#9fdcff', color2: '#ffffff', fcolor: '#12141e', feathers: 22 }); FX('ripple', 127.8, { x: 620, y: 1135, n: 5, r: 260 }); FX('ripple', 128.6, { x: 640, y: 1135, n: 4, r: 360 }); FX('swarm', 128.4, { x: 400, y: 1100, x2: 600, y2: 700, n: 30, kind: 'mist', color: '#9a7ac0', dur: 1.8 });
A('kid', 'talk', 129.9, 131.6, { voice: 'kid', x: [1470, 1470], y: [1160, 1160], scale: 0.75, flip: -1 });
S(129.9, 'cu', { scene: 'domain-marsh', actor: 'kid', fill: 0.66, push: 1.12, pan: [10, -4] });                                           // 76 kid whispers
A('kid', 'walk', 131.67, 134.7, { x: [1470, 1900], y: [1160, 1190], scale: [0.75, 0.6], flip: 1, speed: 0.8 });
S(131.5, 'wide', { cx: 1560, cy: 960, zoom: 0.8, push: 1.1, pan: [60, 0] });                                                              // 77 takes the feather, walks home
P({ x: 1420, y: 1150, z: 0.7, scene: 'domain-marsh', vis: [[0, 132.0]], shapes: [poly([[-30, 0], [40, -40], [80, -20], [10, 8]], '#05060a')] });
// ---- Ending C4
A('kid', 'idle-scared', 134.73, 137.6, { x: [610, 610], y: [1160, 1160], scale: 0.8, flip: -1 }); A('kid', 'look-up', 137.6, 140.3, {});
A('kid2', 'walk', 134.73, 140.3, { x: [130, 700], y: [1070, 1070], scale: 0.55, flip: 1, speed: 0.7 }); A('kid3', 'walk', 134.73, 140.3, { x: [1010, 340], y: [1060, 1060], scale: 0.5, flip: -1, speed: 0.7 });
A('vElder', 'walk', STORY, 31.2, { x: [1500, 1650], y: [1100, 1100], scale: 0.5, flip: 1, speed: 0.5 }); A('vWoman', 'walk', STORY, 36.0, { x: [1450, 1360], y: [1125, 1125], scale: 0.55, flip: -1, speed: 0.5 }); A('vTorch', 'walk', 25.5, 28.2, { x: [360, 780], y: [1175, 1175], scale: 0.75, flip: 1, speed: 0.7 });
A('vFarmer', 'walk', 134.73, 140.3, { x: [100, 430], y: [1070, 1070], scale: 0.5, flip: 1, speed: 0.6 }); A('vElder', 'walk', 134.73, 140.3, { x: [1000, 820], y: [1085, 1085], scale: 0.5, flip: -1, speed: 0.5 }); A('vChild', 'walk', 134.73, 140.3, { x: [900, 770], y: [1060, 1060], scale: 0.45, flip: -1, speed: 0.6 }); A('vWoman', 'walk', 134.73, 140.3, { x: [1100, 940], y: [1100, 1100], scale: 0.55, flip: -1, speed: 0.5 });
S(134.73, 'wide', { scene: 'domain-well', cx: 540, cy: 860, zoom: 0.9, push: 1.12, pan: [0, 14] });                                          // 78 false calm: sunrise, well, feather
S(137.63, 'insert', { cx: 540, cy: 1000, zoom: 1.6, push: 1.16, pan: [0, 16] }); SH(137.63, 0.3, 5);                                         // 79 grass browns, ring ripples inward
S(139.0, 'ecu', { cx: 540, cy: 960, zoom: 2.6, push: 1.2, pan: [0, 6] }); FX('glint', 139.4, { x: 540, y: 955, color: '#7aff4a', r: 160, dur: 0.8 });   // 80 nine pairs of eyes
A('hydraF', 'rise-from-water', 140.25, 142.0, { x: [540, 540], y: [1215, 1215], scale: 0.5, clipY: 1216, pose: { rise: R9, sink: 0.7 } });
A('hydraF', 'fw-lunge', 142.0, 147.7, { clipY: 1216, pose: { rise: R9, sink: 0.62 } });
S(140.25, 'fw', { actor: 'hydraF', fill: 0.4, push: 1.1, fw: true, fog: true, breath: 0.5, crack: 0, drops: true, dx: 0, dy: 40, pan: [0, 6] });     // 81 FW4: the head breaks the water at the lens
FL(140.3, 0.15, 0.6, '#9aff7a'); SH(140.3, 0.4, 8);
S(145.2, 'ecu', { actor: 'hydraF', at: 'eye', zoom: 1.6, push: 1.22, pan: [0, 0] }); FX('glint', 145.4, { actor: 'hydraF', at: 'eye', color: '#8aff5a', r: 160, dur: 1.2 });   // 82 slow dolly into the green eye
TX(145.7, 147.4, 'WOULD YOU LET IT IN?', 540, 1330, 78, { anim: 'blink', color: '#b8ff9a', shadow: '#000' });
tl.tints.push({ t0: 146.6, t1: DUR, a: 1, color: '#000000', fadeIn: 0.9 });
// ---------------------------------------------------------------- overlays
CI(STORY, 125.0); CI(127.0, 134.6); EM(STORY, 52.0, '#ffb04a'); EM(52.0, 128.5, '#a6ff7a'); EM(129.9, 134.7, '#ffd8a0'); CI(134.73, 145.0);
tl.shots.sort((a, b) => a.t - b.t); tl.shake.sort((a, b) => a.t0 - b.t0); tl.cues.sort((a, b) => a.t0 - b.t0);
fs.writeFileSync(path.join(__dirname, 'timeline.json'), JSON.stringify(tl));
console.log('wrote timeline.json', tl.shots.length, 'shots,', tl.cues.length, 'cues, duration', DUR, 'cuts', T.cuts.map((x) => +x.toFixed(2)).join(','));
