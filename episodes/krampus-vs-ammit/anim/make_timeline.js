// Episode #009 KRAMPUS vs AMMIT - timeline. All cuts/cues keyed to audio-anim/words.json + sections.json + cues.json (RAW seconds, no remap).
//   node episodes/krampus-vs-ammit/anim/make_timeline.js   -> anim/timeline.json
// Opening via tools/anim/episode_kit.js opening(); kid flee via kidFlee(); power chains follow the script's POWERS USED table.
const fs = require('fs'), path = require('path');
const kit = require('../../../tools/anim/episode_kit');
const AD = path.join(__dirname, '../audio-anim');
const words = JSON.parse(fs.readFileSync(path.join(AD, 'words.json'), 'utf8')), SEC = JSON.parse(fs.readFileSync(path.join(AD, 'sections.json'), 'utf8')).sentences, CUE = JSON.parse(fs.readFileSync(path.join(AD, 'cues.json'), 'utf8'));
const norm = (w) => String(w).toLowerCase().replace(/[^a-z0-9']/g, '');
const W = (w, near) => { const c = words.filter((x) => norm(x.word) === norm(w)); if (!c.length) throw new Error('no word ' + w); return (near === undefined ? c[0] : c.reduce((a, b) => (Math.abs(b.start - near) < Math.abs(a.start - near) ? b : a))).start; };
const SE = (p) => SEC.find((x) => x.text.startsWith(p));
const DUR = 133.6;
const tl = { fps: 30, duration: DUR, holeX: 130, sides: { left: 'krampus', right: 'ammit' }, camInit: { cx: 540, cy: 960, zoom: 1 }, tracks: {}, scenes: [], cues: [], shots: [], shake: [], flash: [], fx: [], text: [], glitch: [], cinema: [], embers: [], props: [], tints: [], black: [], freeze: [], slow: [], invert: [] };
const spk = (name) => words.filter((w) => w.speaker === name).map((w) => [w.start, w.end]);
tl.voices = { krampus: { words: spk('krampus') }, ammit: { words: spk('ammit') }, kid: { words: spk('kid') } };
const A = (actor, action, t0, t1, params) => tl.cues.push({ actor, action, t0, t1, params: params || {} });
const S = (t, type, o) => { tl.shots.push(Object.assign({ t, type }, o || {})); };
const TR = (name, t0, t1, v, ease) => (tl.tracks[name] = tl.tracks[name] || []).push({ t0, t1, v, ease });
const SH = (t0, dur, amp) => tl.shake.push({ t0, dur, amp });
const FL = (t0, dur, amp, color) => tl.flash.push({ t0, dur, amp, color });
const FX = (type, t0, o) => tl.fx.push(Object.assign({ type, t0 }, o));
const TX = (t0, t1, text, x, y, size, o) => tl.text.push(Object.assign({ t0, t1, text, x, y, size, color: '#f2f0ea', anim: 'fade' }, o || {}));
const CI = (a, b) => tl.cinema.push([a, b]), EM = (a, b, c) => tl.embers.push([a, b, c]);
const INV = (t) => tl.invert.push([t, t + 0.1]);
const whip = (dir, dur) => ({ tr: { type: 'whip', dur: dur || 0.2, dir } });
// ---------------------------------------------------------------- domains
tl.domains = {
  krampus: { sky: ['#03050c', '#2c0a12'], glow: '#ff3a2a', floor: ['#1c2a3c', '#060a14'], motif: 'icecave', rock: '#14263a', sigil: '#ff3a2a', motes: '#ffb090', mist: '#5a2a30', horizon: 960 },
  ammit: { sky: ['#041428', '#0e3a52'], glow: '#ffd070', floor: ['#18404e', '#050f18'], motif: 'columns', rock: '#1c4a5a', sigil: '#ffd070', motes: '#fff0b0', mist: '#4a9aa8', horizon: 960 },
  village: { sky: ['#040918', '#1c2b58'], glow: '#6a8cff', floor: ['#3a4a7a', '#10162e'], motif: 'alpine', motes: '#e8f0ff', mist: '#6a7ab0', horizon: 960 },
  room: { sky: ['#1a1228', '#34223c'], glow: '#ffc870', floor: ['#4a2e1e', '#140c08'], motif: 'none', motes: '#ffe0a0', mist: '#3a3050', horizon: 1040 },
};
// ---------------------------------------------------------------- layout (world px). K = Krampus (LEFT), A = Ammit (RIGHT)
const FY = 1100, KS = 0.95, AS = 0.72, FOUNT = 1000, KH = 110, AB = 860, SLED = 1450;
const TOWER = 640;
const sc = SE('On December fifth, a kid'), STORY = 19.4;
const LOCKL = CUE.lockL, LOCKR = CUE.lockR, MI = [4.5, SE('Were you good').end], GI = [11.9, SE('Your heart is heavy').end];
tl.actors = {
  krampus: { kind: 'krampus', x: 540, y: FY, scale: KS, flip: 1, z: 2, aura: { colors: ['#3a0a1c', '#a81c34', '#ff6a4a'], r: 250, h: 260 }, rim: '#ff5a3a', rimPx: 6 },
  ammit: { kind: 'ammit', x: 640, y: FY, scale: AS, flip: -1, z: 2, aura: { colors: ['#2a50b8', '#ffd070', '#fff6c8'], r: 330, h: 190 }, rim: '#ffe39a', rimPx: 7 },
  kid: { kind: 'kid', x: 560, y: FY + 10, scale: 0.8, flip: -1, z: 1 },
};
tl.actors.krampus.vis = [[0, 3.0], [MI[0] - 0.05, MI[1] + 0.12], [25.6, 103.7]];
tl.actors.ammit.vis = [[0, 3.0], [GI[0] - 0.05, GI[1] + 0.12], [34.7, 113.75]];
kit.hideDuring(tl, 'kid', [[23.75, 49.7], [103.9, 113.75]]);
// ================================================================ PROPS
const sh = (shapes, track) => shapes.map((s) => Object.assign({}, s, track ? { track } : {}));
const HOUSEX = [-120, 140, 400, 860, 1120, 1380, 1640, 1900];
function houseShapes(w, h, i) {
  const o = [{ k: 'poly', pts: [[-w / 2, 0], [w / 2, 0], [w / 2, -h], [-w / 2, -h]], fill: '#241b30' }, { k: 'poly', pts: [[-w / 2, 0], [-w / 2 + 16, 0], [-w / 2 + 16, -h], [-w / 2, -h]], fill: '#3a2c48', op: 0.6 },
    { k: 'poly', pts: [[-w / 2 - 14, -h + 8], [0, -h - w * 0.42], [w / 2 + 14, -h + 8]], fill: '#120f1e' }, { k: 'poly', pts: [[-w / 2 - 14, -h + 8], [0, -h - w * 0.42], [w / 2 + 14, -h + 8], [w / 2 + 2, -h - 6], [0, -h - w * 0.42 + 22], [-w / 2 - 2, -h - 6]], fill: '#cdd9f0', op: 0.92 },
    { k: 'poly', pts: [[w * 0.28, -h - 10], [w * 0.28 + 34, -h - 10], [w * 0.28 + 34, -h - 90], [w * 0.28, -h - 90]], fill: '#1a1424' }];
  for (const wx of [-w * 0.24, w * 0.24]) { const wy = -h * 0.55;
    o.push({ k: 'poly', pts: [[wx - 28, wy - 34], [wx + 28, wy - 34], [wx + 28, wy + 34], [wx - 28, wy + 34]], fill: '#171120' });
    o.push({ k: 'glow', cx: wx, cy: wy, r: 110, color: '#ffb850', op: 0.5, track: 'lan' + i }); o.push({ k: 'poly', pts: [[wx - 24, wy - 30], [wx + 24, wy - 30], [wx + 24, wy + 30], [wx - 24, wy + 30]], fill: '#ffcf7a', track: 'lan' + i });
    o.push({ k: 'poly', pts: [[wx - 2, wy - 30], [wx + 2, wy - 30], [wx + 2, wy + 30], [wx - 2, wy + 30]], fill: '#4a3020', track: 'lan' + i }); o.push({ k: 'poly', pts: [[wx - 24, wy - 2], [wx + 24, wy - 2], [wx + 24, wy + 2], [wx - 24, wy + 2]], fill: '#4a3020', track: 'lan' + i });
    o.push({ k: 'poly', pts: [[wx - 28, wy + 34], [wx - 28, wy - 10], [wx - 14, wy + 4], [wx - 4, wy - 20], [wx + 6, wy + 8], [wx + 18, wy - 14], [wx + 28, wy + 4], [wx + 28, wy + 34]], fill: '#dff0ff', op: 0.85, track: 'frost' }); }
  o.push({ k: 'poly', pts: [[-18, 0], [18, 0], [18, -70], [-18, -70]], fill: '#120c18' });   // door
  o.push({ k: 'poly', pts: [[w / 2 - 22, -82], [w / 2 - 18, -82], [w / 2 - 18, -120], [w / 2 - 22, -120]], fill: '#2a2030' });
  o.push({ k: 'glow', cx: w / 2 - 8, cy: -100, r: 70, color: '#ffb040', op: 0.9, track: 'lan' + i }); o.push({ k: 'ell', cx: w / 2 - 8, cy: -100, rx: 9, ry: 12, fill: '#ffe090', track: 'lan' + i });
  return o;
}
HOUSEX.forEach((x, i) => tl.props.push({ type: 'shape', x, y: 1010 + (i % 2) * 12, scale: 0.95 + (i % 3) * 0.08, z: 0.1 + i * 0.001, scene: 'domain-village', shapes: houseShapes(210 + (i % 3) * 36, 190 + (i * 37 % 70), i) }));
// kid's window (house 2): kid silhouette + swinging bell shadow (21.6-25.7), palm silhouette at 115
tl.props.push({ type: 'shape', x: HOUSEX[2] - 0.24 * 246, y: 1022 - 0, scale: 1.0, z: 0.12, scene: 'domain-village', shapes: [] });
const KW = { x: HOUSEX[2] + 0.24 * 246 * 1.01, y: 1022 - 0.55 * 190 * 1.01 };
tl.props.push({ type: 'shape', x: HOUSEX[2] + 0.24 * 246, y: 1022 - 0.55 * 190, scale: 1.0, z: 0.13, scene: 'domain-village', shapes: [
  { k: 'poly', pts: [[-30, 30], [-30, 2], [-14, -4], [-4, -22], [8, -22], [14, -6], [30, 4], [30, 30]], fill: '#2a1626', track: 'kidSil' },
  { k: 'glow', cx: 0, cy: 4, r: 70, color: '#ffe8a0', op: 0.95, track: 'palm' }, { k: 'ell', cx: 0, cy: -4, rx: 10, ry: 14, fill: '#fff6c8', track: 'palm' }] });
tl.props.push({ type: 'shape', x: HOUSEX[2] + 0.24 * 246, y: 1022 - 0.55 * 190 - 36, scale: 1.0, z: 0.14, scene: 'domain-village', rotTrack: 'bellSw', shapes: [
  { k: 'poly', pts: [[-2, 0], [2, 0], [2, 26], [-2, 26]], fill: '#120c18', track: 'bellS' }, { k: 'poly', pts: [[-14, 26], [14, 26], [20, 54], [-20, 54]], fill: '#120c18', track: 'bellS' }, { k: 'ell', cx: 0, cy: 56, rx: 20, ry: 6, fill: '#120c18', track: 'bellS' }] });
// villagers' window (house 3): silhouettes recoil, curtain shuts
{ const wx = HOUSEX[3] + 0.24 * 246 * 1.04, wy = 1034 - 0.55 * (190 + 37 * 3 % 70) * 1.04; tl.props.push({ type: 'shape', x: wx, y: wy, scale: 1.04, z: 0.13, scene: 'domain-village', shapes: [
  { k: 'ell', cx: -8, cy: 6, rx: 11, ry: 13, fill: '#1c1020', track: 'villA', tyTrack: 'vill', tyK: 30 }, { k: 'poly', pts: [[-26, 34], [-24, 16], [-8, 14], [8, 16], [10, 34]], fill: '#1c1020', track: 'villA', tyTrack: 'vill', tyK: 30 },
  { k: 'ell', cx: 14, cy: 12, rx: 9, ry: 11, fill: '#1c1020', track: 'villA', tyTrack: 'vill', tyK: 30 },
  { k: 'poly', pts: [[-28, -34], [28, -34], [28, 34], [-28, 34]], fill: '#2a1a30', track: 'curt' }] }); }
// church tower (clock + belfry)
tl.props.push({ type: 'shape', x: TOWER, y: 1016, scale: 1, z: 0.05, scene: 'domain-village', shapes: [
  { k: 'poly', pts: [[-110, 0], [110, 0], [100, -640], [-100, -640]], fill: '#262a44' }, { k: 'poly', pts: [[-110, 0], [-86, 0], [-78, -640], [-100, -640]], fill: '#3a4064', op: 0.55 },
  { k: 'poly', pts: [[-130, -630], [0, -900], [130, -630]], fill: '#161830' }, { k: 'poly', pts: [[-130, -630], [0, -900], [130, -630], [118, -632], [0, -870], [-118, -632]], fill: '#cdd9f0', op: 0.85 }, { k: 'poly', pts: [[-3, -900], [3, -900], [3, -960], [-3, -960]], fill: '#8a90a8' },
  { k: 'poly', pts: [[-40, -560], [40, -560], [40, -440], [-40, -440]], fill: '#0e0f1e' }, { k: 'glow', cx: 0, cy: -500, r: 130, color: '#ffc870', op: 0.5, track: 'bellLit' }, { k: 'poly', pts: [[-34, -554], [34, -554], [34, -446], [-34, -446]], fill: '#ffcf7a', track: 'bellLit' },
  { k: 'ell', cx: 0, cy: -380, rx: 78, ry: 78, fill: '#0e0f1e' }, { k: 'ell', cx: 0, cy: -380, rx: 70, ry: 70, fill: '#e8e0c0' }, { k: 'glow', cx: 0, cy: -380, r: 150, color: '#ffe8a0', op: 0.4, track: 'clockGlow' }] });
for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; tl.props.push({ type: 'shape', x: TOWER, y: 1016 - 380, scale: 1, z: 0.055, scene: 'domain-village', shapes: [{ k: 'poly', pts: [[Math.sin(a) * 56 - 3, -Math.cos(a) * 56], [Math.sin(a) * 56 + 3, -Math.cos(a) * 56], [Math.sin(a) * 64 + 3, -Math.cos(a) * 64], [Math.sin(a) * 64 - 3, -Math.cos(a) * 64]], fill: '#2a2430' }] }); }
tl.props.push({ type: 'shape', x: TOWER, y: 1016 - 380, scale: 1, z: 0.056, scene: 'domain-village', rotTrack: 'clockM', shapes: [{ k: 'poly', pts: [[-3, 8], [3, 8], [2, -54], [-2, -54]], fill: '#1a1620' }] });
tl.props.push({ type: 'shape', x: TOWER, y: 1016 - 380, scale: 1, z: 0.057, scene: 'domain-village', rotTrack: 'clockH', shapes: [{ k: 'poly', pts: [[-4, 6], [4, 6], [3, -36], [-3, -36]], fill: '#1a1620' }, { k: 'ell', cx: 0, cy: 0, rx: 6, ry: 6, fill: '#1a1620' }] });
tl.props.push({ type: 'shape', x: TOWER, y: 1016 - 500, scale: 1, z: 0.058, scene: 'domain-village', rotTrack: 'bellRot', shapes: [{ k: 'poly', pts: [[-6, -30], [6, -30], [22, -10], [44, 34], [-44, 34], [-22, -10]], fill: '#e0b046', track: 'bellT' }, { k: 'poly', pts: [[-6, -30], [-2, -30], [-24, 34], [-44, 34], [-22, -10]], fill: '#fff0a0', op: 0.5, track: 'bellT' }, { k: 'ell', cx: 0, cy: 38, rx: 46, ry: 8, fill: '#a87a20', track: 'bellT' }, { k: 'ell', cx: 0, cy: 46, rx: 10, ry: 10, fill: '#5a4010', track: 'bellT' }] });
// Christmas tree (lights on lan3), ornaments scatter on 'orn'
{ const T = [{ k: 'poly', pts: [[-16, 0], [16, 0], [16, -60], [-16, -60]], fill: '#2a1a14' }];
  [[0, -50, 170, 150], [0, -150, 140, 130], [0, -240, 110, 120], [0, -320, 76, 110]].forEach(([x, y, w, h], i) => { T.push({ k: 'poly', pts: [[x - w, y], [x, y - h], [x + w, y]], fill: i % 2 ? '#0e2a22' : '#12342a' }); T.push({ k: 'poly', pts: [[x - w, y], [x, y - h], [x + w * 0.1, y], [x - w * 0.5, y - 14]], fill: '#cdd9f0', op: 0.35 }); });
  T.push({ k: 'glow', cx: 0, cy: -440, r: 80, color: '#ffe080', op: 0.9, track: 'lan3' }, { k: 'poly', pts: [[0, -470], [10, -444], [34, -440], [14, -424], [20, -398], [0, -414], [-20, -398], [-14, -424], [-34, -440], [-10, -444]], fill: '#ffe080', track: 'lan3' });
  for (let i = 0; i < 16; i++) { const lvl = i % 4, a = (i * 2.4) % 6.28, x = Math.sin(a) * (130 - lvl * 30) * (0.3 + 0.7 * ((i * 7) % 5) / 4), y = -90 - lvl * 85 - ((i * 13) % 40); const col = ['#ff4a4a', '#ffd040', '#4aa8ff', '#ff8af0'][i % 4]; T.push({ k: 'glow', cx: x, cy: y, r: 26, color: col, op: 0.9, track: 'lan3' }); T.push({ k: 'ell', cx: x, cy: y, rx: 7, ry: 7, fill: col, track: 'lan3', tyTrack: i % 3 === 0 ? 'orn' : undefined, tyK: 150 + (i % 5) * 20 }); }
  tl.props.push({ type: 'shape', x: 70, y: 1040, scale: 1.1, z: 0.3, scene: 'domain-village', shapes: T }); }
// frozen fountain (basin, ice column, gold cracks / light, burst shards) - Ammit rises from it
tl.props.push({ type: 'shape', x: FOUNT, y: 1100, scale: 1, z: 0.4, scene: 'domain-village', shapes: [
  { k: 'ell', cx: 0, cy: 18, rx: 380, ry: 64, fill: '#2a3250' }, { k: 'ell', cx: 0, cy: 8, rx: 372, ry: 58, fill: '#6a7aa0' }, { k: 'ell', cx: 0, cy: 0, rx: 330, ry: 46, fill: '#a8c8e8' }, { k: 'ell', cx: -40, cy: -4, rx: 200, ry: 20, fill: '#dff2ff', op: 0.45 },
  { k: 'poly', pts: [[-40, -4], [40, -4], [28, -150], [10, -240], [-4, -290], [-14, -200], [-30, -150]], fill: '#cfeaff', op: 0.9 }, { k: 'poly', pts: [[-40, -4], [-10, -4], [-6, -180], [-14, -200], [-30, -150]], fill: '#ffffff', op: 0.5 },
  { k: 'glow', cx: 0, cy: 0, r: 460, color: '#ffd070', op: 0.9, track: 'fglow' }, { k: 'poly', pts: [[-300, 8], [-180, -10], [-120, 14], [-40, -6], [20, 10], [100, -8], [180, 14], [300, 0]], fill: 'none', stroke: '#ffe08a', sw: 7, track: 'fcrack' },
  { k: 'poly', pts: [[0, 0], [60, -40], [110, -10], [190, -36]], fill: 'none', stroke: '#ffe08a', sw: 6, track: 'fcrack' }, { k: 'poly', pts: [[0, 0], [-70, -30], [-140, -6], [-230, -34]], fill: 'none', stroke: '#ffe08a', sw: 6, track: 'fcrack' },
  { k: 'poly', pts: [[-20, -4], [20, -4], [8, -400], [-8, -400]], fill: '#fff6c8', op: 0.55, track: 'fray' }] });
for (let i = 0; i < 10; i++) { const a = -0.9 + i * 0.2, d = 60 + (i * 53 % 120); tl.props.push({ type: 'shape', x: FOUNT + Math.sin(a) * 160, y: 1090, scale: 1, z: 2.7, scene: 'domain-village', shapes: [{ k: 'poly', pts: [[-16, 0], [16, 0], [4, -50 - (i % 4) * 14]], fill: '#bfe4ff', op: 0.9, track: 'fburstA', txTrack: 'fburst', txK: Math.sin(a) * 420, tyTrack: 'fburst', tyK: -d * 2.2 }] }); }
// overturned sled + kid's flashlight (rolls and dies at 81.9-82.8)
tl.props.push({ type: 'shape', x: SLED, y: 1112, scale: 1.1, z: 1.5, scene: 'domain-village', shapes: [
  { k: 'ell', cx: 0, cy: 4, rx: 150, ry: 18, fill: '#000', op: 0.35 }, { k: 'poly', pts: [[-120, 0], [120, 0], [100, -60], [-100, -90]], fill: '#4a3424' }, { k: 'poly', pts: [[-120, 0], [-100, -90], [-90, -86], [-108, 0]], fill: '#6a4c32', op: 0.7 },
  { k: 'poly', pts: [[-100, -70], [100, -40], [100, -34], [-100, -64]], fill: '#2a1c14' }, { k: 'poly', pts: [[-100, -50], [100, -20], [100, -14], [-100, -44]], fill: '#2a1c14' }, { k: 'poly', pts: [[-130, -96], [-70, -128], [-60, -120], [-120, -88]], fill: '#8a8a9c' }, { k: 'poly', pts: [[130, -60], [70, -118], [64, -110], [120, -52]], fill: '#8a8a9c' },
  { k: 'poly', pts: [[-130, -96], [-20, -140], [90, -118]], fill: 'none', stroke: '#9a9aae', sw: 8 }, { k: 'poly', pts: [[-160, 6], [-100, -16], [-40, 6]], fill: '#cdd9f0', op: 0.7 }, { k: 'poly', pts: [[60, 8], [120, -22], [190, 8]], fill: '#cdd9f0', op: 0.7 }] });
{ const FLS = [{ k: 'poly', pts: [[560, -22], [66, -26], [66, 26], [560, 110]], fill: '#fff0aa', op: 0.3, track: 'fl', flick: 0.4 }, { k: 'glow', cx: 70, cy: 0, r: 150, color: '#ffe9a0', op: 0.9, track: 'fl', flick: 0.5 },
    { k: 'poly', pts: [[-44, -12], [44, -12], [44, 12], [-44, 12]], fill: '#8a94b8' }, { k: 'poly', pts: [[32, -20], [66, -28], [66, 28], [32, 20]], fill: '#cdd6ee' }, { k: 'poly', pts: [[-14, -12], [0, -12], [0, 12], [-14, 12]], fill: '#c4121f' }, { k: 'ell', cx: 66, cy: 0, rx: 7, ry: 24, fill: '#fff6c8', track: 'fl' }];
  tl.props.push({ type: 'shape', x: 1370, y: 1116, scale: 1, z: 1.6, scene: 'domain-village', xTrack: 'flx', rotTrack: 'flrot', vis: [[81.5, 104.2]], shapes: FLS }); }
// rising terrain (story): iron-black spires + thorn fence, track 'rise'; the thorn fence shatters on 'thorn'
[[760, 1,  -7, 0.95], [1010, 1.1, 6, 0.9], [1240, 0.9, -5, 0.85]].forEach(([x, s, tilt, h], i) => tl.props.push({ type: 'spire', x, y: 1085, scale: s, z: 0.5 + i * 0.01, scene: 'domain-village', track: 'rise', rock: '#15101c', color: '#ff5a2a', h: 760 * h, w: 230, tilt, seed: 3 + i * 5 }));
{ const TH = []; for (let i = 0; i < 26; i++) { const x = -420 + i * 36 + ((i * 17) % 14), h = 150 + ((i * 53) % 140), lean = ((i * 29) % 60) - 30; TH.push({ k: 'poly', pts: [[x - 12, 0], [x + lean * 0.4, -h * 0.55], [x + lean, -h], [x + 14 + lean * 0.4, -h * 0.5], [x + 12, 0]], fill: i % 2 ? '#2a1c24' : '#171018', track: 'thornA', syTrack: 'thorn', pivot: [x, 0] }); TH.push({ k: 'poly', pts: [[x - 2, -4], [x + lean * 0.4 - 1, -h * 0.5], [x + lean, -h + 6]], fill: 'none', stroke: '#ff7a3a', sw: 3, track: 'thornA', syTrack: 'thorn', pivot: [x, 0] }); }
  for (let i = 0; i < 7; i++) { const x = -380 + i * 130; TH.push({ k: 'poly', pts: [[x, 0], [x + 30, -90], [x + 70, -40], [x + 110, -120], [x + 130, 0]], fill: 'none', stroke: '#3a2a34', sw: 10, track: 'thornA', syTrack: 'thorn', pivot: [x, 0] }); }
  tl.props.push({ type: 'shape', x: 870, y: 1118, scale: 1, z: 1.9, scene: 'domain-village', shapes: TH });
  tl.props.push({ type: 'shape', x: 700, y: 1060, scale: 1, z: 0.45, scene: 'domain-village', shapes: TH.slice(0, 40).map((s) => Object.assign({}, s, { fill: s.fill === 'none' ? 'none' : '#0e0a12' })) }); }
// window burst frame (#17): broken frame + shards fly toward camera
{ const SHD = [], r = (i) => ((i * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 14; i++) { const a = r(i) * 6.28, x0 = (r(i + 3) - 0.5) * 220, y0 = (r(i + 5) - 0.5) * 300; SHD.push({ k: 'poly', pts: [[x0, y0], [x0 + 30 + r(i) * 30, y0 + 10], [x0 + 10, y0 + 40 + r(i + 1) * 30]], fill: i % 2 ? '#cfe8ff' : '#ffffff', op: 0.9, track: 'wbA', txTrack: 'wb', txK: Math.cos(a) * 500, tyTrack: 'wb', tyK: Math.sin(a) * 380 + 120 }); }
  tl.props.push({ type: 'shape', x: 400, y: 800, scale: 1.7, z: 4, scene: 'domain-village', shapes: [
    { k: 'poly', pts: [[-170, -230], [170, -230], [170, 230], [-170, 230], [-170, -230], [-130, -190], [-130, 190], [130, 190], [130, -190], [-130, -190]], fill: '#3a2a20', track: 'wbF' }, { k: 'poly', pts: [[-6, -190], [6, -190], [6, 190], [-6, 190]], fill: '#3a2a20', track: 'wbF' }, { k: 'poly', pts: [[-130, -4], [130, -4], [130, 6], [-130, 6]], fill: '#3a2a20', track: 'wbF' },
    { k: 'poly', pts: [[-130, -190], [-6, -190], [-6, -4], [-130, -4]], fill: '#bfe0ff', op: 0.3, track: 'wbG' }, { k: 'poly', pts: [[6, 6], [130, 6], [130, 190], [6, 190]], fill: '#bfe0ff', op: 0.3, track: 'wbG' }, { k: 'glow', cx: 0, cy: 0, r: 330, color: '#ffb050', op: 0.6, track: 'wbG' }].concat(SHD) }); }
// ---------------------------------------------------------------- bedroom (domain-room)
tl.props.push({ type: 'shape', x: 560, y: 1100, scale: 1, z: 0.3, scene: 'domain-room', shapes: [
  { k: 'ell', cx: 0, cy: 6, rx: 420, ry: 30, fill: '#000', op: 0.4 }, { k: 'poly', pts: [[-380, 0], [-380, -250], [-340, -250], [-340, -40], [340, -40], [340, -150], [380, -150], [380, 0]], fill: '#5a3a24' }, { k: 'poly', pts: [[-340, -40], [340, -40], [340, -90], [-340, -90]], fill: '#e8dcc8' },
  { k: 'poly', pts: [[-80, -90], [340, -90], [340, -130], [-80, -120]], fill: '#4a62a8' }, { k: 'poly', pts: [[-80, -100], [340, -100], [340, -108], [-80, -106]], fill: '#8aa0e0' }, { k: 'ell', cx: -270, cy: -118, rx: 78, ry: 30, fill: '#f4efe4' }] });
tl.props.push({ type: 'shape', x: 160, y: 700, scale: 1, z: 0.2, scene: 'domain-room', shapes: [
  { k: 'poly', pts: [[-110, -170], [110, -170], [110, 170], [-110, 170]], fill: '#0a0f26' }, { k: 'glow', cx: 20, cy: -40, r: 240, color: '#a8c0ff', op: 0.45 }, { k: 'ell', cx: 30, cy: -60, rx: 36, ry: 36, fill: '#f4f0dc' }, { k: 'ell', cx: 44, cy: -68, rx: 32, ry: 32, fill: '#0a0f26' },
  { k: 'poly', pts: [[-110, -170], [-30, -170], [-60, 170], [-110, 170]], fill: '#7a2a3a' }, { k: 'poly', pts: [[110, -170], [30, -170], [60, 170], [110, 170]], fill: '#7a2a3a' }, { k: 'poly', pts: [[-4, -170], [4, -170], [4, 170], [-4, 170]], fill: '#1a1a2a' }, { k: 'poly', pts: [[-110, 0], [110, 0], [110, 8], [-110, 8]], fill: '#1a1a2a' }] });
tl.props.push({ type: 'shape', x: 160, y: 600, scale: 1, z: 0.21, scene: 'domain-room', rotTrack: 'bellSw', shapes: [{ k: 'poly', pts: [[-3, 0], [3, 0], [3, 40], [-3, 40]], fill: '#07080f', track: 'bellS' }, { k: 'poly', pts: [[-24, 40], [24, 40], [36, 94], [-36, 94]], fill: '#07080f', track: 'bellS' }, { k: 'ell', cx: 0, cy: 96, rx: 36, ry: 9, fill: '#07080f', track: 'bellS' }, { k: 'ell', cx: 0, cy: 108, rx: 9, ry: 9, fill: '#07080f', track: 'bellS' }] });
tl.props.push({ type: 'shape', x: 900, y: 1040, scale: 1, z: 0.1, scene: 'domain-room', shapes: [{ k: 'poly', pts: [[-90, 0], [90, 0], [90, -380], [-90, -380]], fill: '#2a1a28' }, { k: 'poly', pts: [[-70, 0], [70, 0], [70, -360], [-70, -360]], fill: '#321f30' }, { k: 'ell', cx: 30, cy: -180, rx: 8, ry: 8, fill: '#d4a840' }] });
// ---------------------------------------------------------------- Hall of Two Truths (domain-ammit): Nile at night + gold scale on a stand
tl.props.push({ type: 'shape', x: 540, y: 1000, scale: 1, z: 0.04, scene: 'domain-ammit', shapes: [{ k: 'poly', pts: [[-900, 0], [1900, 0], [1900, 70], [-900, 70]], fill: '#0a2a3e' }, { k: 'poly', pts: [[-900, 0], [1900, 0], [1900, 14], [-900, 14]], fill: '#2a7a96', op: 0.6 }, { k: 'ell', cx: 250, cy: 34, rx: 130, ry: 12, fill: '#fff0b0', op: 0.35 }, { k: 'ell', cx: 250, cy: 34, rx: 60, ry: 6, fill: '#ffffff', op: 0.4 }, { k: 'ell', cx: 800, cy: 50, rx: 90, ry: 8, fill: '#ffd070', op: 0.25 }] });
tl.props.push({ type: 'shape', x: 760, y: 650, scale: 1, z: 0.03, scene: 'domain-ammit', shapes: [{ k: 'glow', cx: 0, cy: 0, r: 320, color: '#cfe8ff', op: 0.4 }, { k: 'ell', cx: 0, cy: 0, rx: 70, ry: 70, fill: '#fff6dc' }] });
tl.props.push({ type: 'maat-scale', x: 1010, y: 580, scale: 0.78, z: 0.6, scene: 'domain-ammit', track: 'hallScale', stand: 420, tiltTrack: 'hallTilt', feather: true });
TR('hallScale', 0, 0.01, 1); TR('hallTilt', 0, 0.01, 0);
// golden scale of Ma'at in the village sky
tl.props.push({ type: 'maat-scale', x: 700, y: 250, scale: 1.45, z: 0.9, scene: 'domain-village', track: 'scale', tiltTrack: 'scaleTilt', feather: true, kidTrack: 'heartKid', krTrack: 'heartKr' });
// mountain slope with many pairs of red eyes (cliffhanger, K7: Krampuslauf)
const EYES = []; { const N = 46; for (let i = 0; i < N; i++) { const u = i / (N - 1), x = 930 - 760 * Math.pow(u, 0.95) + 56 * Math.sin(i * 1.7), y = 330 + 560 * Math.pow(u, 0.9) + 14 * Math.sin(i * 2.3), s = 0.6 + u * 1.2, g = Math.min(7, Math.floor(i / 6.6)), tr = 'ey' + g;
  EYES.push({ k: 'glow', cx: x, cy: y, r: 30 * s + 8, color: '#ff2a1a', op: 0.85, track: tr, flick: 0.2 }); EYES.push({ k: 'ell', cx: x - 9 * s, cy: y, rx: 6.5 * s, ry: 3.4 * s, fill: '#ff5a3a', track: tr }); EYES.push({ k: 'ell', cx: x + 9 * s, cy: y, rx: 6.5 * s, ry: 3.4 * s, fill: '#ff5a3a', track: tr });
  EYES.push({ k: 'poly', pts: [[x - 18 * s, y - 8 * s], [x - 30 * s, y - 40 * s], [x - 10 * s, y - 14 * s]], fill: '#0a0610', track: tr }); EYES.push({ k: 'poly', pts: [[x + 18 * s, y - 8 * s], [x + 30 * s, y - 40 * s], [x + 10 * s, y - 14 * s]], fill: '#0a0610', track: tr });
  if (i % 3 === 0) EYES.push({ k: 'ell', cx: x + 22 * s, cy: y + 40 * s, rx: 4 * s, ry: 4 * s, fill: '#e0b046', track: tr, tyTrack: 'bellJ', tyK: 6 * s }); } }
tl.props.push({ type: 'shape', x: 0, y: 0, scale: 1, z: 0.07, scene: 'domain-village', shapes: EYES });
{ const u = 7 / 45, ex = 930 - 760 * Math.pow(u, 0.95) + 56 * Math.sin(7 * 1.7), ey = 330 + 560 * Math.pow(u, 0.9) + 14 * Math.sin(7 * 2.3); tl.__bigEye = [ex, ey];
  tl.props.push({ type: 'shape', x: ex, y: ey + 4, scale: 1, z: 0.075, scene: 'domain-village', shapes: [{ k: 'poly', pts: [[-6, 14], [6, 14], [10, 60], [0, 90], [-10, 60]], fill: '#e8284a', track: 'lick', syTrack: 'lick', pivot: [0, 10] }] }); }
// ================================================================ TRACKS
const T0 = (n, v) => TR(n, 0, 0.01, v);
for (let i = 0; i < 8; i++) { T0('lan' + i, 1); TR('lan' + i, 31.2 + i * 0.2, 31.2 + i * 0.2 + 0.15, 0); TR('lan' + i, 114.2 + i * 0.18, 114.2 + i * 0.18 + 0.2, 1); TR('lan' + i, 118.3 + i * 0.2, 118.3 + i * 0.2 + 0.15, 0); }
T0('frost', 0); TR('frost', 118.4, 120.8, 1, 'out'); T0('palm', 0); TR('palm', 114.9, 115.4, 1); TR('palm', 118.35, 118.5, 0); T0('kidSil', 1); T0('bellS', 0); TR('bellS', 22.0, 22.1, 1); TR('bellS', 25.8, 25.9, 0);
T0('bellSw', 0); for (let t = 22.0, k = 0; t < 25.8; t += 0.3, k++) TR('bellSw', t, t + 0.3, k % 2 ? -16 : 16, 'inOut');
T0('curt', 0); TR('curt', 37.5, 37.8, 1); TR('curt', 114.0, 114.3, 0); T0('vill', 0); TR('vill', 36.7, 37.0, 1, 'out'); T0('villA', 1);
T0('wb', 0); TR('wb', 25.7, 26.5, 1, 'out'); T0('wbA', 0); TR('wbA', 25.69, 25.7, 1); TR('wbA', 26.2, 26.7, 0); T0('wbF', 0); TR('wbF', 25.69, 25.7, 1); T0('wbG', 0); TR('wbG', 25.7, 25.75, 1); T0('lan0', 1);
TR('wbF', 26.9, 27.0, 0); TR('wbG', 26.9, 27.0, 0);
T0('fcrack', 0); TR('fcrack', 33.3, 34.7, 1, 'in'); T0('fglow', 0); TR('fglow', 33.4, 34.8, 0.6); TR('fglow', 34.8, 35.0, 1); TR('fglow', 35.0, 36.5, 0.18, 'out'); TR('fglow', 111.0, 111.6, 0.6); TR('fglow', 113.5, 114.5, 0, 'out'); T0('fray', 0); TR('fray', 34.7, 34.9, 1); TR('fray', 36.2, 37.0, 0);
T0('fburst', 0); TR('fburst', 34.78, 35.5, 1, 'out'); T0('fburstA', 0); TR('fburstA', 34.77, 34.78, 1); TR('fburstA', 35.4, 36.0, 0);
T0('orn', 0); TR('orn', 58.0, 58.9, 1, 'in'); T0('rise', 0); TR('rise', 61.5, 62.4, 1, 'out'); TR('rise', 66.2, 66.7, 0, 'in'); T0('thorn', 0); T0('thornA', 1); TR('thorn', 61.5, 62.5, 1, 'out'); TR('thorn', 66.2, 66.45, 0, 'in');
// clock: 11:40 -> 11:50 -> 11:56 -> 11:57 -> 12:00
T0('clockM', 240); TR('clockM', 19.4, 62.9, 300, 'lin'); TR('clockM', 62.9, 78.5, 336, 'lin'); TR('clockM', 78.5, 82.8, 342, 'lin'); TR('clockM', 116.7, 118.0, 360, 'inOut'); T0('clockH', 350); TR('clockH', 82.8, 118.0, 354, 'lin'); TR('clockH', 116.7, 118.0, 360, 'inOut');
T0('clockGlow', 0); TR('clockGlow', 116.6, 118.0, 1); TR('clockGlow', 118.3, 119.0, 0); T0('bellLit', 1); TR('bellLit', 118.3, 118.6, 0);
T0('bellT', 0); TR('bellT', 117.0, 117.1, 1); T0('bellRot', 0); TR('bellRot', 117.5, 117.9, -14, 'inOut'); TR('bellRot', 117.9, 118.15, 14, 'inOut'); TR('bellRot', 118.15, 119.2, 0, 'out'); TR('bellT', 120.0, 120.1, 0);
TR('flx', 0, 0.01, 1370); TR('flx', 81.9, 82.8, 1260, 'out'); TR('flrot', 0, 0.01, 0); TR('flrot', 81.9, 82.8, -520, 'out'); TR('fl', 0, 0.01, 0); TR('fl', 81.5, 81.6, 1);
{ for (let t = 81.6, k = 0; t < 82.6; t += 0.12, k++) TR('fl', t, t + 0.05, k % 3 === 0 ? 0.2 : 1); TR('fl', 82.6, 82.9, 0.5); TR('fl', 82.9, 83.0, 0); }
// scale of Ma'at: unfolds at "scale of Ma'at rose", kid's heart light, Krampus' heart heavy, pan slams, fades after the devour
T0('scale', 0); TR('scale', 86.3, 87.1, 1, 'out'); TR('scale', 101.0, 102.8, 0, 'inOut'); T0('scaleTilt', 0); TR('scaleTilt', 89.9, 90.9, -0.55, 'inOut'); TR('scaleTilt', 92.6, 93.6, 0, 'inOut'); TR('scaleTilt', 95.1, 96.0, 0.35, 'inOut'); TR('scaleTilt', 96.3, 96.9, 1.0, 'in');
T0('heartKid', 0); TR('heartKid', 89.8, 90.3, 1); TR('heartKid', 92.3, 92.5, 0); T0('heartKr', 0); TR('heartKr', 94.9, 95.4, 1); TR('heartKr', 99.3, 99.5, 0);
T0('ey0', 0); T0('ey1', 0); for (let g = 0; g < 8; g++) { T0('ey' + g, 0); }
TR('ey0', 119.9, 120.3, 1); TR('ey1', 121.0, 121.4, 1); [2, 3, 4, 5, 6, 7].forEach((g, k) => TR('ey' + g, 122.0 + k * 0.45, 122.4 + k * 0.45, 1)); TR('ey0', 131.0, 133.0, 0.2); T0('bellJ', 0); for (let t = 119.9, k = 0; t < 133; t += 0.35, k++) TR('bellJ', t, t + 0.35, k % 2 ? -1 : 1, 'inOut');
T0('lick', 0); TR('lick', 126.8, 127.1, 1, 'out'); TR('lick', 127.9, 128.3, 0, 'in'); TR('lick', 128.8, 129.2, 1, 'out'); TR('lick', 129.6, 130.0, 0, 'in');
// ================================================================ 0 HOOK: the jaw-bind (real frame from #49-50), no narration
// positions: Krampus KH, Ammit AB; chain from K hand to Ammit's muzzle, bound
A('krampus', 'chain-bind', -0.8, 1.6, { x: [KH + 60, KH + 60], pose: { chain: 0 } }); A('krampus', 'chain-bind', 1.6, 3.0, { blend: 0.3, pose: { chain: 0 } });
A('ammit', 'chain-bound', -0.5, 3.0, { x: [AB, AB] });
S(0, 'cu', { scene: 'domain-village', actor: 'ammit', fill: 0.95, push: 1.14, pan: [-20, 6], hand: 3, dx: -40 });
FX('chain', -1.2, { dur: 4.4, mode: 'bind', fly: 0.4, from: { actor: 'krampus', marker: 'hand' }, to: { actor: 'ammit', marker: 'muzzle' }, loops: 3, pitch: 40, rx: 14, ry: 42 });
FX('glint', 0.3, { actor: 'ammit', at: 'eye', color: '#ffe39a', r: 120, dur: 0.6 }); FX('sparks', 0.1, { x: AB - 260, y: 840, n: 22, color: '#ffb050' }); SH(0.05, 0.7, 7);
S(1.0, 'ecu', { actor: 'ammit', at: 'eye', zoom: 2.6, push: 1.18, pan: [14, -8], hand: 3 }); FX('glint', 1.1, { actor: 'ammit', at: 'eye', color: '#ffe39a', r: 150, dur: 0.6 }); FX('sparks', 1.05, { x: AB - 240, y: 860, n: 26, color: '#ffd070' }); SH(1.0, 0.8, 9);
S(2.0, 'low', { x: 520, zoom: 0.78, ground: 0.8, push: 1.12, pan: [30, 16], dutch: -3 });
// ================================================================ 1 SPLIT-ROLL + 2 INTROS via the kit
const T = kit.opening(tl, { hookEnd: 3.0, hookText: 2.0, lockL: LOCKL, monsterIntro: MI, lockR: LOCKR, guardianIntro: GI, story: STORY,
  monster: { kind: 'krampus', label: 'KRAMPUS', sub: 'ALPINE CHRISTMAS DEMON', title: 'ALPINE CHRISTMAS DEMON', domain: 'krampus', color: '#ff5a3a', glow: '#6a1018', card: { fx: -30, fy: 290, fscale: 0.6, idle: 'idle' }, pillar: { x: 960, y: 1130, w: 140 } },
  guardian: { kind: 'ammit', label: 'AMMIT', sub: 'DEVOURER OF HEARTS', title: 'EGYPTIAN DEVOURER OF HEARTS', domain: 'ammit', color: '#ffd070', glow: '#7a5a10', card: { fx: 40, fy: 290, fscale: 0.5, idle: 'idle' }, pillar: { x: 130, y: 1130, w: 150 } } });
// ---- Krampus' ice cave (domain-krampus)
const KX = 560, KY = 1130, KSI = 1.05;
S(3.0, 'wide', { scene: 'domain-krampus', cx: 540, cy: 900, zoom: 1.0, push: 1.05, pan: [10, 0] });
A('krampus', 'stalk', MI[0], 5.0, { x: [KX - 150, KX - 30], y: [KY, KY], scale: KSI, flip: 1 }); A('krampus', 'roar-tongue', 5.0, 5.9, { x: [KX - 30, KX - 30] }); A('krampus', 'talk', 5.9, 9.35, { voice: 'krampus', x: [KX - 30, KX - 30] });
A('krampus', 'chain-throw', 9.35, T.emerge.L[0], { x: [KX - 30, KX - 30] });
A('krampus', 'idle', T.emerge.L[0] + 0.01, 25.5, { x: [110, 110], y: [FY, FY], scale: KS });
S(MI[0], 'low', { scene: 'domain-krampus', actor: 'krampus', dx: 120, zoom: 1.15, ground: 0.86, push: 1.14, pan: [-30, 14] });
S(6.0, 'cu', { actor: 'krampus', fill: 0.78, push: 1.15, pan: [20, -10], dutch: 6, ...whip(-1, 0.22) });
S(7.4, 'ecu', { actor: 'krampus', at: 'eye', zoom: 3.4, push: 1.25, pan: [-15, 4] }); FX('glint', 7.55, { actor: 'krampus', at: 'eye', color: '#ff5a3a', r: 120, dur: 0.6 });
S(9.0, 'wide', { cx: 560, cy: 860, zoom: 0.92, push: 1.14, pan: [0, -20], ...whip(1, 0.2) });
FX('chain', 9.35, { dur: 1.4, mode: 'whirl', from: { actor: 'krampus', marker: 'hand' }, to: { x: 0, y: 0 }, R: 230, up: 120, spin: 20 }); FX('orbs', 9.5, { x: 700, y: 700, x2: 1250, y2: 420, n: 4, color: '#ff7a3a', arc: 200 });
// ---- Ammit's Hall of Two Truths (domain-ammit)
const AX = 640, AY = 1130, ASI = 0.9;
A('ammit', 'rise', GI[0], 12.55, { x: [AX, AX], y: [AY, AY], scale: ASI, flip: -1 }); A('ammit', 'talk', 12.55, 15.6, { voice: 'ammit', x: [AX, AX] }); A('ammit', 'summon-scale', 15.6, T.emerge.R[0], { x: [AX, AX] });
A('ammit', 'sit-guard', T.emerge.R[0] + 0.01, 34.6, { x: [FOUNT, FOUNT], y: [FY, FY], scale: AS, flip: -1 });
S(GI[0], 'low', { scene: 'domain-ammit', actor: 'ammit', dx: -150, zoom: 1.0, ground: 0.86, push: 1.14, pan: [30, 14] });
S(13.5, 'cu', { actor: 'ammit', fill: 0.85, push: 1.15, pan: [-22, -10], dutch: -5, ...whip(1, 0.22) });
S(15.0, 'ecu', { actor: 'ammit', at: 'eye', zoom: 2.8, push: 1.25, pan: [16, 4] }); FX('glint', 15.1, { actor: 'ammit', at: 'eye', color: '#ffd070', r: 130, dur: 0.6 });
S(16.3, 'wide', { cx: 700, cy: 800, zoom: 0.9, push: 1.14, pan: [0, -20], ...whip(-1, 0.2) });
TR('hallTilt', 16.3, 17.0, 0.4, 'inOut'); FX('orbs', 16.4, { x: 960, y: 560, x2: 400, y2: 300, n: 4, color: '#ffe39a', arc: 220 });
// placeholder wide shots under the split-roll instances (as in the reference episode)
S(T.emerge.L[0], 'wide', { scene: 'domain-krampus', cx: 560, cy: 900, zoom: 1.0, push: 1.05, pan: [8, 0] });
S(T.emerge.R[0], 'wide', { scene: 'domain-ammit', cx: 560, cy: 900, zoom: 1.0, push: 1.05, pan: [-8, 0] });
// ================================================================ 2 STORY on ONE battlefield (domain-village)
// ---- #15 village at night (clock 11:40), #15b the lit window
S(STORY, 'wide', { scene: 'domain-village', cx: 640, cy: 760, zoom: 0.92, push: 1.1, pan: [30, -10] }); CI(STORY, 21.4); EM(STORY, 49.7, '#e8f0ff');
S(21.6, 'insert', { cx: KW.x, cy: KW.y + 40, zoom: 2.4, push: 1.16, pan: [10, -8] });
// ---- #16 kid in bed, bells (domain-room)
S(23.75, 'reaction', { scene: 'domain-room', actor: 'kid', fill: 0.55, dy: -20, push: 1.14, pan: [-16, 4], hand: 2 });
A('kid', 'sleep', 23.75, 24.1, { x: [560, 560], y: [1100, 1100], scale: 1.05, flip: -1, z: 1 }); A('kid', 'bed-wake', 24.1, 25.0, {}); A('kid', 'idle-scared', 25.0, 25.7, {});
FX('glint', 24.2, { x: 160, y: 760, color: '#ff4a3a', r: 100, dur: 0.6 }); FX('sparks', 24.1, { x: 170, y: 700, n: 8, color: '#ffe090' });
// ---- #17 Krampus bursts through the window (shards toward the camera)
A('krampus', 'appear', 25.65, 26.7, { x: [400, 400], y: [FY, FY], scale: KS, flip: 1 }); A('krampus', 'stalk', 26.7, 29.2, { x: [400, 440], pose: { aN: [78, 60] } });
S(25.7, 'low', { scene: 'domain-village', actor: 'krampus', dx: 60, zoom: 1.0, ground: 0.84, push: 1.16, pan: [-24, 10], dutch: -6 });
FL(25.7, 0.15, 0.9, '#ffe9c0'); SH(25.7, 0.8, 22); FX('slash', 25.75, { x: 400, y: 800, x2: 560, y2: 1000, r: 160, color: '#bfe8ff', hit: false });
A('kid', 'gasp', 25.7, 27.2, { x: [430, 430], y: [FY + 14, FY + 14], scale: 0.8, flip: -1, z: 0.9 });
// ---- #18 Krampus drags the kid by the scarf across the square (follow, chase)
S(27.2, 'follow', { actor: 'krampus', dx: 90, dy: -240, zoom: 1.0, push: 1.12, pan: [50, 0], tr: { type: 'whip', dur: 0.18, dir: 1 } });
A('kid', 'walk', 27.2, 29.2, { x: [260, 320], y: [FY + 14, FY + 14], scale: 0.8, flip: 1, z: 0.9, speed: 1.6 });
// ---- #19 the list; #19b lanterns die (lights-out sweep)
A('krampus', 'hold-list', 29.2, 30.9, { x: [440, 440] }); A('krampus', 'roar-tongue', 30.9, 32.4, { x: [440, 440] }); A('krampus', 'idle', 32.4, 35.0, { x: [440, 440] });
A('kid', 'cower', 29.2, 40.6, { x: [620, 620], y: [FY + 14, FY + 14], scale: 0.8, flip: -1, z: 0.9 });
S(29.2, 'wide', { cx: 560, cy: 760, zoom: 0.9, push: 1.12, pan: [20, -10], dutch: 3 }); FX('glint', 29.9, { actor: 'krampus', at: 'hand', color: '#ffd070', r: 130, dur: 0.6 });
S(30.9, 'low', { x: 600, zoom: 0.75, ground: 0.84, push: 1.14, pan: [60, -10], tr: { type: 'whip', dur: 0.2, dir: 1 } }); CI(29.2, 35.0);
tl.props.push({ type: 'shape', x: 0, y: 900, scale: 1, z: 2.5, scene: 'domain-village', shapes: [{ k: 'poly', pts: [[-1200, -600], [-300, -600], [-100, 700], [-1200, 700]], fill: '#02030a', op: 0.5, txTrack: 'sweep', txK: 1 }] });
T0('sweep', -400); TR('sweep', 31.1, 33.0, 2800, 'inOut');
tl.tints.push({ t0: 31.1, t1: 33.0, a: 0.14, color: '#02040c', fadeIn: 0.4, fadeOut: 0.8 });
// ---- #20 fountain cracks (gold light), #21 Ammit rises
S(33.1, 'low', { x: FOUNT, zoom: 0.8, ground: 0.84, push: 1.14, pan: [-20, 10], dutch: 8, dutchTo: 3 }); SH(33.4, 1.4, 6); FX('glint', 34.0, { x: FOUNT, y: 1090, color: '#ffe08a', r: 150, dur: 0.7 }); FX('sparks', 33.9, { x: FOUNT, y: 1090, n: 14, color: '#ffe08a' });
A('ammit', 'rise', 34.75, 36.1, { x: [FOUNT, FOUNT], y: [FY + 14, FY + 14], scale: AS, flip: -1, clipY: FY + 6 }); A('ammit', 'roar', 36.1, 37.0, {}); A('ammit', 'sit-guard', 37.0, 40.6, {});
S(34.8, 'wide', { cx: 760, cy: 700, zoom: 0.82, push: 1.12, pan: [-30, -20] }); FX('pillar', 34.78, { x: FOUNT - 60, y: 1100, w: 200, color: '#ffd070', dur: 0.75 }); SH(34.8, 0.9, 20); FL(34.8, 0.18, 0.9, '#fff6c8');
FX('soil', 34.9, { x: FOUNT, y: 1090, n: 18 }); FX('dust', 34.85, { x: FOUNT, y: 1090, n: 18, r: 120 });
A('krampus', 'stagger', 35.0, 37.0, { x: [440, KH], pose: { aN: [20, 40] } }); A('krampus', 'idle', 37.0, 44.9, { x: [KH, KH], pose: { brow: 0.8 } });
// ---- #22 villagers scream (A6)
S(36.7, 'insert', { cx: HOUSEX[3] + 0.24 * 246 * 1.04, cy: 1034 - 0.55 * (190 + 37 * 3 % 70) * 1.04, zoom: 2.6, push: 1.14, pan: [-8, 4] }); SH(36.8, 0.6, 10); CI(35.0, 49.7);
S(38.3, 'wide', { cx: 700, cy: 740, zoom: 0.86, push: 1.1, pan: [30, -8], whip: 0 });
FX('glint', 39.0, { actor: 'ammit', at: 'eye', color: '#ffd070', r: 130, dur: 0.6 });
// ---- #23 Ammit's weakness plant: the feather glyph
S(40.5, 'cu', { actor: 'ammit', fill: 0.85, push: 1.14, pan: [-20, 10], dutch: -4 });
FX('glint', 41.0, { actor: 'ammit', at: 'eye', color: '#ffd070', r: 120, dur: 0.6 });
S(42.3, 'ecu', { actor: 'ammit', at: 'glyph', zoom: 2.4, push: 1.2, pan: [10, -6] }); FX('glint', 42.5, { actor: 'ammit', at: 'glyph', color: '#fff0b0', r: 150, dur: 0.7 });
A('kid', 'scared-back', 40.6, 42.0, { x: [620, 800], y: [FY + 14, FY + 14], flip: -1, z: 0.9 }); A('kid', 'cower', 42.0, 46.9, { x: [800, 800], flip: -1, z: 0.9 });
A('ammit', 'crouch', 42.6, 44.8, {});
// ---- #24 chain at the kid -> #25 Ammit blocks
A('krampus', 'chain-throw', 44.9, 46.4, { x: [KH, KH] }); A('krampus', 'recoil', 46.9, 48.1, { x: [KH, KH - 20] }); A('krampus', 'stalk', 48.1, 51.5, { x: [KH - 20, KH + 40], pose: { aN: [40, 40] } });
S(44.9, 'versus', { a: 'krampus', b: 'ammit', cy: 780, zoom: 0.78, push: 1.1, pan: [50, 0], hand: 3 });
FX('chain', 45.55, { dur: 1.3, mode: 'throw', fly: 0.32, from: { actor: 'krampus', marker: 'hand' }, to: { x: 760, y: 880 }, sag: 80 }); FX('slash', 45.6, { x: 330, y: 860, x2: 760, y2: 900, r: 120, color: '#aab2c8', hit: false });
A('ammit', 'pounce', 46.85, 47.7, { x: [FOUNT, AB] }); A('ammit', 'block', 47.7, 49.6, { x: [AB, AB] });
S(46.9, 'wide', { cx: 620, cy: 780, zoom: 0.92, push: 0.94, pan: [-20, 0], ...whip(1, 0.2) }); FX('impact', 47.55, { x: 740, y: 840, r: 200 }); FL(47.5, 0.14, 0.9); SH(47.5, 0.5, 22); FX('sparks', 47.55, { x: 740, y: 850, n: 22, color: '#ffd070' });
// ---- #26 the kid runs out of frame (kidFlee), then hidden for the whole 1v1
kit.kidFlee(tl, { actor: 'kid', t: 48.2, x0: 790, x1: 1900, y: FY + 10, scale: 0.8, dur: 1.4 });
S(49.6, 'wide', { cx: 760, cy: 760, zoom: 0.74, push: 1.1, pan: [-30, -8] });                                                   // #27 face-off, the sled far right
A('ammit', 'crouch', 49.6, 51.5, { x: [AB, AB] });
// ---- K1 chain (#28-30): charge whirl, release, wraps the foreleg
S(51.5, 'cu', { actor: 'krampus', fill: 0.85, push: 1.16, pan: [-20, 8], hand: 4 }); FX('glint', 52.0, { actor: 'krampus', at: 'eye', color: '#ff5a3a', r: 120, dur: 0.6 });
A('krampus', 'chain-throw', 51.5, 53.6, { x: [KH + 40, KH + 40] }); FX('chain', 51.6, { dur: 1.8, mode: 'whirl', from: { actor: 'krampus', marker: 'hand' }, to: { x: 0, y: 0 }, R: 240, up: 120, spin: 22 }); FX('sparks', 52.2, { x: 330, y: 720, n: 22, color: '#ffb050' });
S(53.3, 'versus', { a: 'krampus', b: 'ammit', cy: 780, zoom: 0.8, push: 1.1, pan: [60, 0], dutch: 4, ...whip(1, 0.2) });
FX('chain', 53.6, { dur: 1.6, mode: 'throw', fly: 0.3, from: { actor: 'krampus', marker: 'hand' }, to: { actor: 'ammit', marker: 'body' }, sag: 60 }); FX('orbs', 53.65, { x: 340, y: 760, x2: 640, y2: 900, n: 5, color: '#e0b046', arc: 140, r: 16 }); FX('slash', 53.7, { x: 330, y: 780, x2: 640, y2: 900, r: 120, color: '#c8d0e8', hit: false });
S(54.9, 'wide', { cx: 560, cy: 780, zoom: 0.9, push: 0.95, pan: [-40, 0] }); A('ammit', 'recoil', 54.9, 55.9, { x: [AB, AB + 90] }); FL(54.95, 0.14, 0.8); SH(54.95, 0.7, 18); FX('dust', 55.0, { x: AB, y: 1100, n: 16, r: 100 });
A('krampus', 'recoil', 54.9, 56.0, { x: [KH + 40, KH + 40] });
// ---- P3 lion: crouch, pounce, jaws crush the chain
S(55.9, 'low', { actor: 'ammit', dx: -160, zoom: 0.9, ground: 0.84, push: 1.14, pan: [-20, 10] }); FX('glint', 56.3, { actor: 'ammit', at: 'eye', color: '#ffd070', r: 120, dur: 0.6 });
A('ammit', 'crouch', 55.9, 57.45, { x: [AB + 90, AB + 90] }); A('ammit', 'pounce', 57.45, 58.7, { x: [AB + 90, AB - 30] }); A('ammit', 'jaw-snap', 58.7, 59.8, { x: [AB - 30, AB - 30] });
S(57.4, 'versus', { a: 'krampus', b: 'ammit', cy: 780, zoom: 0.82, push: 1.08, pan: [-60, 0], ...whip(-1, 0.18) }); FX('slash', 57.7, { x: 760, y: 780, x2: 360, y2: 860, r: 200, color: '#ffd070', flipV: true }); FX('sparks', 58.4, { x: 420, y: 840, n: 28, color: '#d0d8f0' }); FL(58.4, 0.12, 0.8); SH(58.4, 0.5, 16);
S(58.9, 'wide', { cx: 380, cy: 760, zoom: 0.86, push: 0.94, pan: [-30, 0] }); A('krampus', 'stagger', 58.9, 59.9, { x: [KH + 40, 30] }); SH(58.95, 0.8, 18); FX('dust', 59.0, { x: 80, y: 1100, n: 14, r: 100 });
// ---- K2 birch rod: lash, thorn fence + iron roots (terrain rises on the SAME square)
A('krampus', 'whip', 59.9, 61.4, { x: [30, 30] }); S(59.8, 'cu', { actor: 'krampus', fill: 0.9, push: 1.15, pan: [20, -6], hand: 3 }); FX('glint', 60.4, { actor: 'krampus', at: 'hand', color: '#ff7a3a', r: 100, dur: 0.6 });
S(60.8, 'versus', { a: 'krampus', b: 'ammit', cy: 780, zoom: 0.8, push: 1.1, pan: [60, 0], ...whip(1, 0.18) }); FX('slash', 61.0, { x: 330, y: 700, x2: 700, y2: 900, r: 180, color: '#c8a070', hit: true }); A('ammit', 'recoil', 61.15, 62.0, { x: [AB - 30, AB - 30] }); FL(61.15, 0.12, 0.8); SH(61.15, 0.5, 14);
S(61.5, 'low', { actor: 'ammit', dx: -200, zoom: 0.8, ground: 0.86, push: 1.12, pan: [-20, 14], dutch: -7, dutchTo: -2, ...whip(1, 0.2) }); SH(61.5, 1.6, 20); FX('soil', 61.6, { x: 800, y: 1100, n: 28 }); FX('dust', 61.7, { x: 950, y: 1100, n: 22, r: 120 }); FX('sparks', 61.8, { x: 880, y: 1080, n: 20, color: '#ff7a3a' });
S(62.9, 'wide', { cx: 580, cy: 700, zoom: 0.8, push: 1.08, pan: [20, -10] }); A('krampus', 'idle', 61.4, 66.3, { x: [30, 30] }); A('ammit', 'crouch', 62.0, 63.6, { x: [AB - 30, AB - 30] });
// ---- P3 hippo: rear, stomp, shockwave shatters the thorns
A('ammit', 'rear', 63.6, 65.3, { x: [AB - 30, AB - 30] }); A('ammit', 'stomp', 65.3, 66.4, {}); A('ammit', 'sit-guard', 66.6, 67.9, {});
S(63.5, 'low', { actor: 'ammit', dx: -160, zoom: 0.82, ground: 0.86, push: 1.14, pan: [-20, 16] }); FX('glint', 64.3, { actor: 'ammit', at: 'eye', color: '#ffd070', r: 110, dur: 0.6 });
S(65.3, 'insert', { cx: 840, cy: 1090, zoom: 2.2, push: 1.2, pan: [-20, -10], hand: 6 }); FX('impact', 65.85, { x: 840, y: 1095, r: 260 }); FL(65.8, 0.14, 1); SH(65.8, 1.0, 30);
S(66.3, 'wide', { cx: 520, cy: 760, zoom: 0.88, push: 0.94, pan: [-30, 0], ...whip(-1, 0.2) }); FX('slash', 66.4, { x: 840, y: 1060, x2: 100, y2: 1000, r: 260, color: '#dff2ff', flipV: true, hit: false }); FX('sparks', 66.4, { x: 700, y: 1000, n: 34, color: '#dff2ff' }); FX('dust', 66.5, { x: 600, y: 1100, n: 24, r: 160 }); A('krampus', 'stagger', 66.3, 67.8, { x: [30, 30] });
// ---- K4 horns: charge-ready, ram, tongue, coal beam
A('krampus', 'charge-ready', 67.9, 69.2, { x: [30, 30] }); A('krampus', 'charge', 69.2, 70.0, { x: [30, 270] }); A('krampus', 'recoil', 70.0, 70.9, { x: [270, KH] });
S(67.9, 'low', { actor: 'krampus', dx: 120, zoom: 1.0, ground: 0.86, push: 1.14, pan: [-30, 16] }); FX('glint', 68.4, { actor: 'krampus', at: 'eye', color: '#ff5a3a', r: 120, dur: 0.6 });
A('ammit', 'stagger', 69.9, 71.2, { x: [AB - 30, AB + 90] });
S(69.2, 'versus', { a: 'krampus', b: 'ammit', cy: 760, zoom: 0.85, push: 1.1, pan: [50, 0], hand: 4, ...whip(1, 0.18) }); FX('sparks', 69.95, { x: 640, y: 820, n: 28, color: '#ffb050' }); FL(69.95, 0.14, 0.9); SH(69.95, 0.7, 24); FX('impact', 70.0, { x: 660, y: 830, r: 190 });
A('krampus', 'roar-tongue', 70.9, 71.0, { x: [KH, KH] });
S(70.1, 'ecu', { actor: 'krampus', at: 'mouth', zoom: 2.4, push: 1.16, pan: [8, -6] }); FX('glint', 70.5, { actor: 'krampus', at: 'mouth', color: '#ff7a3a', r: 140, dur: 0.6 });
A('krampus', 'coal-breath', 70.1, 74.7, { x: [KH, KH] });
S(71.0, 'versus', { a: 'krampus', b: 'ammit', cy: 780, zoom: 0.95, push: 1.1, pan: [40, 0], dutch: -5, dutchTo: 2, ...whip(1, 0.18) });
FX('beam', 71.0, { x: 330, y: 690, x2: 640, y2: 850, w: 56, color: '#ff5a2a', charge: 0.5, dur: 1.2, r: 120 }); SH(71.5, 0.6, 12);
A('ammit', 'stagger', 71.2, 72.1, { x: [AB + 90, AB + 90] });
// ---- P4 Duat fire (story) + beam clash, Krampus wins
S(72.1, 'low', { actor: 'ammit', dx: -170, zoom: 0.82, ground: 0.86, push: 1.14, pan: [-20, 12] }); A('ammit', 'roar', 72.1, 73.0, { x: [AB + 90, AB + 90] }); A('ammit', 'fire-cast', 73.0, 75.0, { x: [AB + 90, AB + 90] });
FX('pillar', 72.4, { x: AB + 90, y: 1100, w: 230, color: '#ff9a3a', dur: 0.9 }); SH(72.3, 0.8, 18); FL(72.4, 0.15, 0.9, '#ffd8a0');
S(73.7, 'versus', { a: 'krampus', b: 'ammit', cy: 760, zoom: 0.9, maxZoom: 1.0, push: 1.12, pan: [0, -10], dutch: 3, dutchTo: -3, hand: 5 });
FX('beam-clash', 73.75, { dur: 2.0, x: 330, y: 690, x2: 660, y2: 830, colorL: '#ff5a2a', colorR: '#ffd070', w: 64, win: 'L', winAt: 0.9 }); SH(74.5, 1.2, 28); INV(CUE.beam_clash_impact_46 - 0.04); FL(CUE.beam_clash_impact_46 + 0.06, 0.18, 1, '#ffffff');
S(74.75, 'cu', { actor: 'ammit', fill: 0.85, push: 1.12, pan: [-20, 8], hand: 4 }); FX('sparks', 74.8, { x: 560, y: 820, n: 30, color: '#ffd070' }); FX('glint', 74.9, { actor: 'ammit', at: 'eye', color: '#ffe0a0', r: 130, dur: 0.6 });
A('krampus', 'roar-tongue', 74.7, 75.7, { x: [KH, KH] });
S(75.7, 'wide', { cx: 700, cy: 740, zoom: 0.84, push: 1.1, pan: [30, -10], ...whip(1, 0.2) }); A('ammit', 'stagger', 75.0, 76.4, { x: [AB + 90, FOUNT] }); SH(75.1, 0.9, 24); FX('smoke', 75.3, { x: 560, y: 900, n: 16, spread: 260, dark: true }); FX('sparks', 75.2, { x: 900, y: 1040, n: 24, color: '#dff2ff' });
A('krampus', 'stalk', 75.7, 76.4, { x: [KH, 300] });
// ---- K1 chain bind (hook callback): the jaws are bound
S(76.5, 'versus', { a: 'krampus', b: 'ammit', cy: 780, zoom: 0.8, push: 1.1, pan: [50, 0], ...whip(1, 0.18) }); A('krampus', 'chain-bind', 76.45, 77.5, { x: [300, 300], pose: { chain: 0 } }); A('krampus', 'idle', 77.5, 79.4, { x: [300, 300], pose: { chain: 0, brow: 1 } });
FX('chain', 76.55, { dur: 1.9, mode: 'bind', fly: 0.36, from: { actor: 'krampus', marker: 'hand' }, to: { actor: 'ammit', marker: 'muzzle' }, loops: 3, pitch: 40, rx: 14, ry: 42 }); FX('slash', 76.6, { x: 340, y: 760, x2: 720, y2: 880, r: 110, color: '#c8d0e8', hit: false });
A('ammit', 'chain-bound', 76.4, 88.3, { x: [FOUNT, FOUNT] });
S(77.4, 'cu', { actor: 'ammit', fill: 0.95, push: 1.14, pan: [-16, 6], hand: 3 }); FX('sparks', 77.5, { x: FOUNT - 280, y: 850, n: 22, color: '#ffd070' }); SH(77.45, 0.7, 12); FL(77.4, 0.12, 0.7);
S(78.5, 'wide', { cx: 680, cy: 740, zoom: 0.86, push: 1.1, pan: [20, -10] }); FX('glint', 78.9, { actor: 'ammit', at: 'eye', color: '#ffe39a', r: 120, dur: 0.6 });
FX('chain', 78.4, { dur: 19.3, mode: 'taut', from: { x: 640, y: 1100 }, to: { actor: 'ammit', marker: 'muzzle' } });
// ---- K3 sack: Krampus turns his back, goes to the sled, flashlight dies
S(79.4, 'versus', { a: 'krampus', b: 'ammit', cy: 780, zoom: 0.9, push: 1.1, pan: [60, 0], ...whip(1, 0.2) }); A('krampus', 'stalk', 79.4, 80.8, { x: [300, 560], pose: { chain: 0 } });
A('krampus', 'sack-grab', 80.8, 82.4, { x: [1330, 1330], pose: { chain: 0 } }); A('krampus', 'idle', 82.4, 82.8, { x: [1330, 1330], pose: { chain: 0, sackHeld: 1, sackBeam: 1, aN: [-14, -8] } });
S(80.8, 'cu', { actor: 'krampus', fill: 0.85, dx: 60, push: 1.14, pan: [-16, 6], hand: 4 }); SH(81.0, 0.8, 10); FX('glint', 81.9, { actor: 'krampus', at: 'hand', color: '#ffffff', r: 120, dur: 0.6 });
S(81.9, 'insert', { cx: 1330, cy: 1060, zoom: 2.2, push: 1.14, pan: [-22, -4] }); FL(82.75, 0.2, 0.9, '#ffffff'); tl.black.push([82.9, 83.0, 1]); SH(82.0, 0.6, 10);
A('krampus', 'drag', 82.8, 86.3, { x: [1330, 330], pose: { chain: 0 } });
S(82.8, 'wide', { cx: 1000, cy: 740, zoom: 0.78, push: 1.08, pan: [-320, -8] }); CI(79.4, 104.0);
// ---- P2 scale of Ma'at, "Weigh the heart", kid's heart light, sack torn open
S(84.5, 'low', { actor: 'ammit', dx: -170, zoom: 0.84, ground: 0.86, push: 1.14, pan: [-20, 12] }); A('ammit', 'summon-scale', 84.5, 88.3, { x: [FOUNT, FOUNT], bound: 1 }); FX('glint', 85.2, { actor: 'ammit', at: 'eye', color: '#ffe39a', r: 140, dur: 0.6 });
S(86.3, 'wide', { cx: 700, cy: 560, zoom: 0.68, push: 1.1, pan: [0, 40], ...whip(1, 0.2) }); FX('pillar', 86.3, { x: 700, y: 1100, w: 260, color: '#ffd070', dur: 1.0 }); SH(86.3, 1.0, 20); FX('orbs', 86.5, { x: 700, y: 400, x2: 400, y2: 800, n: 5, color: '#ffe39a', arc: 200, r: 22 }); FL(86.3, 0.2, 0.9, '#fff6c8');
S(88.3, 'cu', { actor: 'ammit', fill: 0.95, push: 1.12, pan: [-14, 6] }); FX('glint', 88.7, { actor: 'ammit', at: 'eye', color: '#ffe39a', r: 130, dur: 0.6 }); A('ammit', 'talk', 88.3, 89.7, { x: [FOUNT, FOUNT], voice: 'ammit', bound: 1 });
A('ammit', 'chain-bound', 89.7, 97.5, { x: [FOUNT, FOUNT] });
S(89.7, 'insert', { cx: 1100, cy: 640, zoom: 2.0, push: 1.15, pan: [-30, 10] }); FX('orbs', 90.0, { x: 1100, y: 560, x2: 1100, y2: 480, n: 4, color: '#fff6c8', arc: 90, r: 18 }); FX('glint', 90.2, { x: 1105, y: 615, color: '#ffffff', r: 140, dur: 0.7 });
S(91.0, 'versus', { a: 'krampus', b: 'ammit', cy: 700, zoom: 0.76, push: 1.1, pan: [-40, 0], ...whip(-1, 0.2) }); FX('beam', 91.1, { x: 700, y: 330, x2: 380, y2: 960, w: 70, color: '#ffe39a', charge: 0.3, dur: 1.0, r: 140 }); SH(91.8, 0.6, 14);
A('krampus', 'idle', 86.3, 91.0, { x: [330, 330], pose: { chain: 0, sackHeld: 1, aN: [-14, -8], eyeGlow: 1.8 } }); A('krampus', 'stagger', 91.0, 92.2, { x: [330, 330], pose: { chain: 0, sackHeld: 1, sackBeam: 1 } });
S(92.2, 'cu', { actor: 'krampus', fill: 1.0, dx: 100, dy: 260, push: 1.12, pan: [10, -14], hand: 4 }); FL(92.2, 0.16, 1, '#fff6c8'); SH(92.2, 0.8, 24); FX('orbs', 92.3, { x: 380, y: 880, x2: 700, y2: 420, n: 6, color: '#ffe39a', arc: 160, r: 20 }); FX('sparks', 92.25, { x: 380, y: 900, n: 28, color: '#ffe39a' });
A('krampus', 'recoil', 92.2, 93.3, { x: [330, 300], pose: { chain: 0 } });
// ---- P5: the scale weighs the accuser too (story): his heart is heavy
S(93.3, 'wide', { cx: 560, cy: 640, zoom: 0.78, push: 1.1, pan: [20, -10] }); A('krampus', 'stagger', 93.3, 94.9, { x: [300, 330], pose: { chain: 0 } }); FX('beam', 93.4, { x: 700, y: 330, x2: 420, y2: 800, w: 60, color: '#ffe39a', charge: 0.2, dur: 3.4, r: 120, hit: false });
A('krampus', 'heart-ripped', 94.9, 97.2, { x: [330, 330], pose: { chain: 0 } });
S(94.9, 'ecu', { actor: 'krampus', at: 'heart', zoom: 2.6, push: 1.16, pan: [8, -6] }); FX('glint', 95.2, { actor: 'krampus', at: 'heart', color: '#ff4a3a', r: 160, dur: 0.7 }); FX('sparks', 95.3, { x: 380, y: 740, n: 16, color: '#ff5a2a' });
S(96.3, 'wide', { cx: 700, cy: 560, zoom: 0.7, push: 1.14, pan: [0, 30], ...whip(-1, 0.2) }); INV(CUE.impact_64 - 0.04); FL(CUE.impact_64 + 0.05, 0.2, 1, '#ffffff'); SH(CUE.impact_64, 1.0, 32); FX('impact', CUE.impact_64 + 0.02, { x: 820, y: 700, r: 260 }); FX('slash', 97.0, { x: 700, y: 1100, x2: 200, y2: 1080, r: 240, color: '#dff2ff', hit: false });
tl.tints.push({ t0: 96.3, t1: 97.3, a: 0.16, color: '#a01010', fadeIn: 0.4, fadeOut: 0.3 });
// ---- P1 verdict: chain bursts, Ammit leaps LEFT, speed ramp, slow-mo devour (climax), crash-zoom, impact frames
A('ammit', 'pounce', 97.5, 99.3, { x: [FOUNT, 850] }); A('ammit', 'devour', 99.3, 100.4, { x: [850, 850] }); A('ammit', 'sit-guard', 100.45, 104.3, { x: [850, 850] });
S(97.2, 'versus', { a: 'krampus', b: 'ammit', cy: 740, zoom: 0.8, push: 1.14, pan: [-60, 0], ...whip(-1, 0.18) }); tl.slow.push({ t0: 97.5, t1: 99.3, rate: 1.4 });
FX('orbs', 97.7, { x: 760, y: 840, x2: 900, y2: 700, n: 8, color: '#ffd070', arc: 120, r: 14 }); FX('sparks', 97.7, { x: 745, y: 860, n: 40, color: '#ffe39a' }); FL(97.7, 0.16, 0.9, '#fff6c8'); FX('slash', 98.2, { x: 1000, y: 900, x2: 420, y2: 760, r: 220, color: '#ffd070', flipV: true });
S(99.25, 'versus', { a: 'krampus', b: 'ammit', cy: 720, zoom: 1.0, push: 1.14, pan: [-30, 0], dutch: 3, dutchTo: -3, slow: 0.3, crash: { at: 100.2, dur: 0.1, k: 1.35 } });
A('krampus', 'heart-ripped', 99.25, 100.7, { x: [330, 330], pose: { chain: 0 } }); FX('beam', 99.35, { x: 600, y: 790, x2: 520, y2: 720, w: 40, color: '#ffd070', charge: 0.1, dur: 0.8, hit: false }); FX('pillar', 99.5, { x: 440, y: 1100, w: 220, color: '#ff9a3a', dur: 0.8 });
S(100.4, 'ecu', { actor: 'ammit', at: 'eye', zoom: 2.6, push: 1.2, pan: [-8, 4], crash: { at: 100.45, dur: 0.1, k: 1.3 } }); INV(CUE.impact_67 - 0.04); FX('glint', 100.5, { actor: 'ammit', at: 'eye', color: '#ffffff', r: 190, dur: 0.5 }); FL(CUE.impact_67 + 0.04, 0.2, 1, '#ffffff'); SH(100.45, 0.9, 28);
// ---- Krampus crumbles into ash, bells fall silent
A('krampus', 'defeat', 100.7, 103.7, { x: [330, 330], pose: { chain: 0 } });
S(100.9, 'wide', { cx: 520, cy: 740, zoom: 0.84, push: 1.1, pan: [30, -10], whip: 0 }); FX('smoke', 101.1, { x: 340, y: 900, n: 18, spread: 200, dark: true }); FX('sparks', 101.2, { x: 340, y: 800, n: 30, color: '#ff5a3a' }); EM(100.9, 104.3, '#9a98a8');
S(102.7, 'low', { x: 330, zoom: 0.9, ground: 0.88, push: 1.1, pan: [20, 10] }); FX('orbs', 102.8, { x: 330, y: 820, x2: 340, y2: 1090, n: 4, color: '#e0b046', arc: 80, r: 12 });
// ---- kid steps out of the hiding spot, palm mark (B6), Ammit: go home... they are many
A('kid', 'peek', 103.95, 105.0, { x: [1400, 1400], y: [FY + 6, FY + 6], scale: 0.8, flip: -1, z: 0.6 }); A('kid', 'idle-scared', 105.0, 107.3, { x: [1400, 1330], y: [FY + 10, FY + 10], z: 0.9 });
S(104.3, 'insert', { cx: 1380, cy: 940, zoom: 1.8, push: 1.14, pan: [-30, 0] }); CI(104.3, 112.7);
S(105.7, 'ecu', { actor: 'kid', at: 'hand', zoom: 3.2, push: 1.2, pan: [10, -6] }); FX('glint', 106.2, { actor: 'kid', at: 'hand', color: '#ffe39a', r: 130, dur: 0.8 });
A('ammit', 'walk', 104.3, 107.3, { x: [850, FOUNT] });
S(107.3, 'wide', { cx: 1050, cy: 780, zoom: 0.8, push: 1.08, pan: [-30, -6] }); A('kid', 'walk', 107.3, 108.3, { x: [1330, 1280], flip: -1 }); EM(104.3, 113.7, '#ffe8b0');
A('ammit', 'sit-guard', 107.3, 108.3, { x: [FOUNT, FOUNT] });
S(108.3, 'cu', { actor: 'ammit', fill: 0.9, push: 1.12, pan: [-14, 6] }); A('ammit', 'talk', 108.3, 112.6, { x: [FOUNT, FOUNT], voice: 'ammit' }); FX('glint', 109.0, { actor: 'ammit', at: 'eye', color: '#ffd070', r: 120, dur: 0.6 }); FX('glint', 111.5, { actor: 'ammit', at: 'eye', color: '#ffe0a0', r: 140, dur: 0.6 });
S(110.5, 'ecu', { actor: 'ammit', at: 'mouth', zoom: 2.2, push: 1.18, pan: [6, -4] });
S(112.6, 'reaction', { actor: 'kid', fill: 0.62, push: 1.14, pan: [10, 0], hand: 2 }); A('kid', 'talk', 112.6, 113.7, { x: [1280, 1280], voice: 'kid', flip: -1 });
A('ammit', 'sink', 111.6, 113.6, { x: [FOUNT, FOUNT], clipY: FY + 6 });
S(113.6, 'low', { x: FOUNT, zoom: 0.8, ground: 0.84, push: 1.12, pan: [-20, 10] }); FX('sparks', 113.9, { x: FOUNT, y: 1080, n: 18, color: '#ffe08a' });
// ---- false calm: lanterns relit; midnight bell; silence; red eyes (K7)
S(114.9, 'wide', { cx: 640, cy: 760, zoom: 0.92, push: 1.1, pan: [20, -10] }); EM(113.6, 118.3, '#e8f0ff'); tl.tints.push({ t0: 114.2, t1: 116.4, a: 0.1, color: '#ffb050', fadeIn: 0.8, fadeOut: 0.8 });
S(116.7, 'insert', { cx: TOWER, cy: 636, zoom: 3.4, push: 1.1, pan: [0, -190] }); SH(118.1, 0.8, 20); FL(118.1, 0.2, 0.8, '#fff0c0'); FX('glint', 118.1, { x: TOWER, y: 520, color: '#ffe8a0', r: 200, dur: 0.6 });
S(118.2, 'low', { x: 640, zoom: 0.8, ground: 0.8, push: 1.14, pan: [0, 20], tr: { type: 'dip', dur: 0.25 } }); tl.tints.push({ t0: 118.2, t1: 133.6, a: 0.28, color: '#02030a', fadeIn: 1.2, fadeOut: 0.1 }); EM(118.3, 133.0, '#cfe0ff'); CI(118.2, 133.6);
S(120.0, 'wide', { cx: 560, cy: 640, zoom: 0.85, push: 1.1, pan: [30, -30] }); FX('glint', 120.3, { x: 930, y: 330, color: '#ff3a2a', r: 120, dur: 0.6 }); FX('glint', 121.3, { x: 880, y: 360, color: '#ff3a2a', r: 120, dur: 0.6 });
S(121.6, 'wide', { cx: 540, cy: 700, zoom: 0.8, push: 0.5, pan: [0, -80], pushEase: 'out', hand: 1 });
S(126.2, 'insert', { cx: tl.__bigEye[0], cy: tl.__bigEye[1] + 20, zoom: 3.2, push: 1.2, pan: [0, 6] }); FX('glint', 126.3, { x: tl.__bigEye[0], y: tl.__bigEye[1], color: '#ff3a2a', r: 160, dur: 0.7 });
S(129.4, 'wide', { cx: 500, cy: 640, zoom: 0.7, push: 0.8, pan: [0, -20] });
TX(129.8, 133.4, 'HOW MANY ARE COMING?', 540, 1330, 66, { anim: 'blink', color: '#ff5a4a', shadow: '#000' });
S(131.4, 'wide', { cx: 500, cy: 620, zoom: 0.62, push: 0.9, pan: [0, 0] }); tl.tints.push({ t0: 131.0, t1: 133.6, a: 0.9, color: '#000000', fadeIn: 2.0, fadeOut: 0.05 });
// ---- idle holders: Krampus/Ammit/kid always have a defined pose (cues sorted)
tl.cues.sort((a, b) => a.t0 - b.t0); tl.shake.sort((a, b) => a.t0 - b.t0); tl.shots.sort((a, b) => a.t - b.t);
tl.captionCuts = T.cuts;
fs.writeFileSync(path.join(__dirname, 'timeline.json'), JSON.stringify(tl));
fs.writeFileSync(path.join(__dirname, 'cuts.txt'), T.cuts.map((x) => x.toFixed(2)).join(','));
console.log('wrote timeline.json', tl.shots.length, 'shots,', tl.cues.length, 'cues, duration', DUR, 'cuts', T.cuts.map((x) => +x.toFixed(2)));
