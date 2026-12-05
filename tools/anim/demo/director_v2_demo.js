// director_v2_demo.js - proves every Director v2 fx + shot type (tools/anim/README.md "Director v2 additions"). Silent, 30 s, vry (monster LEFT), grim (guardian RIGHT), kid.
//   node tools/anim/demo/director_v2_demo.js && node tools/anim/render.js --timeline tools/anim/demo/director_v2_demo.json --check
const fs = require('fs'), path = require('path');
const DUR = 30, FY = 1080, MX = 250, GX = 860;
const tl = { fps: 30, duration: DUR, sides: { left: 'mon', right: 'gua' }, tracks: {}, cues: [], shots: [], shake: [], flash: [], fx: [], text: [], glitch: [], cinema: [[0, DUR]], embers: [[0, DUR, '#ffb04a']], props: [], impact: [], ramp: [] };
const A = (actor, action, t0, t1, params) => tl.cues.push({ actor, action, t0, t1, params: params || {} });
const S = (t, type, o) => tl.shots.push(Object.assign({ t, type, scene: t === 0 ? 'domain-field' : undefined }, o || {}));
const SH = (t0, dur, amp) => tl.shake.push({ t0, dur, amp });
const FX = (type, t0, o) => tl.fx.push(Object.assign({ type, t0 }, o));
tl.domains = { field: { sky: ['#06070f', '#24203e'], glow: '#c4121f', floor: ['#1b2140', '#06070f'], motif: 'spires', rock: '#0c0d18', motes: '#ffb04a' } };
tl.actors = {
  mon: { kind: 'vry', x: MX, y: FY, scale: 1, flip: 1, z: 2, aura: { colors: ['#0a5a34', '#3aff9a', '#d8ffe8'], r: 220, h: 230 }, rim: '#3aff9a', rimPx: 6 },
  gua: { kind: 'grim', x: GX, y: FY, scale: 0.95, flip: -1, z: 2, aura: { colors: ['#4a68d8', '#ffe39a', '#ffffff'], r: 240, h: 170 }, rim: '#ffe39a', rimPx: 8 },
  kid: { kind: 'kid', x: 560, y: FY, scale: 0.8, flip: -1, z: 3, vis: [[7.0, 9.4]] },
};
A('mon', 'growl', 0, DUR, { x: [MX, MX] }); A('gua', 'growl', 0, DUR, { x: [GX, GX] }); A('kid', 'cower', 7.0, 9.4, {});
// 0 wide -> establish + gust landing ring + shockwave (summon)
S(0, 'wide', { cx: 540, cy: 900, zoom: 1.0, push: 1.12, pan: [0, -20] });
FX('gust', 0.3, { x: GX, y: FY, r: 170, color: '#9fdcff' }); FX('shockwave', 0.3, { x: GX, y: FY, r: 700 }); SH(0.3, 0.4, 16);
S(2.0, 'low', { actor: 'gua', zoom: 1.5, push: 1.1, pan: [-20, 0], tr: { type: 'whip', dir: 1 } });
FX('summon', 2.0, { x: MX + 120, y: FY, color: '#b48cff', r: 240 });
// melee-combo + gust + swarm
S(3.6, 'wide', { cx: 560, cy: 880, zoom: 1.1, push: 1.1, pan: [-30, 0], tr: { type: 'whip', dir: -1 } });
FX('melee-combo', 3.7, { x: GX - 60, y: FY - 260, x2: MX + 160, y2: FY - 300, n: 4, color: '#e8f4ff', color2: '#14141c' });
FX('gust', 4.2, { x: GX - 100, y: FY - 240, x2: MX + 40, y2: FY - 260, color: '#9fdcff', fcolor: '#15151c' });
S(5.2, 'cu', { actor: 'mon', fill: 0.6, push: 1.15, pan: [10, -10] });
FX('swarm', 5.2, { x: MX + 400, y: FY - 150, x2: MX - 100, y2: FY - 300, n: 40, color: '#ff8a2a', dur: 1.6 });
FX('swarm', 5.5, { x: MX + 500, y: FY - 100, x2: MX, y2: FY - 260, kind: 'mist', color: '#bfe6c8', dur: 1.5 });
// transform ghost + crack + regrow
S(6.8, 'wide', { cx: 540, cy: 900, zoom: 1.0, push: 1.1, pan: [20, 0] });
FX('transform', 6.8, { mode: 'ghost', actor: 'gua', offs: [-200, 200], tint: 'white', color: '#ff4a2a', color2: '#ffffff', dur: 1.2 });
S(8.2, 'low', { actor: 'mon', zoom: 1.4, push: 1.1, pan: [-20, 0], dutch: 8 });
FX('transform', 8.3, { mode: 'crack', x: MX, y: FY - 300, color: '#7aff9a', r: 260 });
FX('transform', 9.4, { mode: 'regrow', x: MX + 40, y: FY - 80, color: '#7aff9a', color2: '#4a3a28', r: 220, h: 340 });
S(9.4, 'wide', { cx: 400, cy: 900, zoom: 1.2, push: 1.1, pan: [10, -20] });
// chain lash
FX('chain', 10.8, { x: MX + 80, y: FY - 380, x2: GX - 80, y2: FY - 260, w: 40, color: '#1d2b24', color2: '#8a4fd0', arc: 280 });
FX('chain', 11.3, { x: MX + 80, y: FY - 100, x2: GX - 60, y2: FY - 60, w: 22, color: '#8a8f9a', color2: '#ffd890', link: true, arc: -160 });
S(10.8, 'ots', { actor: 'mon', side: 'left', cx: 700, cy: 860, zoom: 1.1, push: 1.1, pan: [-30, 0], tr: { type: 'whip', dir: 1 } });
// orbit 360
S(12.8, 'orbit', { actor: 'gua', at: 'body', radius: 360, deg: 360, zoom: 1.5, push: 1.05, pan: [0, -10], dur: 3 });
FX('melee-combo', 13.2, { x: GX - 200, y: FY - 260, x2: GX + 80, y2: FY - 260, n: 3, color: '#ffe39a', color2: '#14141c' });
// crane up / down
S(15.3, 'crane', { x: 540, cy0: 1250, cy1: 480, z0: 1.4, z1: 0.95, sy0: 0.8, sy1: 1, push: 1.0, pan: [0, -10], tr: { type: 'whip', dir: -1 } });
S(17.0, 'crane', { x: 540, dir: 'down', z0: 0.9, z1: 1.5, sy0: 1, sy1: 0.8, push: 1.05, pan: [10, 0] });
// povMonster: looking down at the kid
S(18.8, 'povMonster', { target: 'kid', zoom: 1.7, push: 1.08, pan: [-10, 10], vig: 0.85, tint: 0.2 });
A('kid', 'cower', 18.8, 20.8, {}); tl.actors.kid.vis.push([18.6, 20.9]);
// high top-down
S(20.9, 'high', { actor: 'gua', zoom: 1.4, push: 1.1, pan: [0, 15], tr: { type: 'whip', dir: 1 } });
FX('gust', 21.0, { x: GX, y: FY - 300, r: 200, color: '#ffffff', color2: '#9fdcff', feathers: 10 });
// fw: monster face at the lens, fog + crack
S(22.4, 'fw', { actor: 'mon', fill: 1.9, push: 1.2, fw: true, breath: 0.6, crack: 1, crackAt: 1.1, crackX: 560, crackY: 860, dx: 20, dy: 0, shake: 0 }); SH(23.5, 0.5, 22);
// fw guardian soft
S(24.6, 'fw', { actor: 'gua', fill: 1.5, push: 1.08, fw: true, fog: false, drops: false, pan: [0, 10] });
// impact frame + speed ramp + crash
S(26.2, 'versus', { a: 'mon', b: 'gua', ramp: [1.5, 0.3, 1.5], slow: undefined, crash: { at: 27.2, k: 1.6, dur: 0.12 }, impact: { at: 27.0, dur: 0.12, mode: 'flicker' }, push: 1.1, pan: [0, -10] });
FX('slash', 26.4, { x: GX, y: FY - 300, x2: MX + 80, y2: FY - 300, color: '#fff', r: 240 }); SH(27.0, 0.5, 26); tl.flash.push({ t0: 27.0, dur: 0.2, amp: 0.8 });
S(28.0, 'cu', { actor: 'gua', fill: 0.7, push: 1.1, pan: [0, -10] });
// layered close-ups (30 -> 40 s): hero big in the foreground, giant monster behind; behind-the-shoulder; cu + bgActor
tl.actors.hyd = { kind: 'hydra', x: 300, y: FY, scale: 1, flip: 1, z: 1 }; A('hyd', 'growl', 0, 44, { x: [300, 300] });
tl.actors.ten = { kind: 'karasu-tengu', x: 800, y: FY, scale: 1, flip: -1, z: 2 }; A('ten', 'growl', 0, 44, { x: [800, 800] });
tl.duration = tl.cinema[0][1] = tl.embers[0][1] = 44;
S(30.0, 'layer', { fg: { actor: 'gua', side: 'left', fill: 0.7, dy: 40 }, bg: { actor: 'hyd', focusAt: 'head', scale: 0.8, heads: true }, rack: { bg: 4, fg: 0 }, dutch: -4, push: 1.1, pan: [-20, 0] });
S(32.0, 'behind', { fg: { actor: 'ten', side: 'right' }, bg: { actor: 'mon', focusAt: 'head', scale: 1.0 }, push: 1.08, pan: [10, 0], tr: { type: 'whip', dir: 1 } });
S(34.0, 'layer', { fg: { actor: 'ten', side: 'right', fill: 0.62, at: 'eye' }, bg: { actor: 'hyd', focusAt: 'body', scale: 0.55, heads: 7, dy: -60 }, rack: { bg: 5, fg: 0 }, vignette: 0.8, push: 1.12 });
S(36.0, 'cu', { actor: 'kid', bgActor: 'mon', side: 'left', fill: 0.7, push: 1.1, pan: [0, -10] }); tl.actors.kid.vis.push([35.8, 38.2]); A('kid', 'cower', 36.0, 38.0, {});
S(38.0, 'reaction', { actor: 'gua', bgActor: 'hyd', side: 'right', fill: 0.62, bg: { heads: 4, scale: 0.7 }, push: 1.08, pan: [-10, 5] });
S(40.0, 'wide', { cx: 540, cy: 900, zoom: 1.0, push: 1.1, pan: [0, -10] });
tl.shots = tl.shots.map((s) => { if (s.slow === undefined) delete s.slow; return s; });
fs.writeFileSync(path.join(__dirname, 'director_v2_demo.json'), JSON.stringify(tl)); console.log('wrote director_v2_demo.json', tl.shots.length, 'shots');
