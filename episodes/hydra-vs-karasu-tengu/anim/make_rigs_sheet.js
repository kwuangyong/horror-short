#!/usr/bin/env node
// Builds anim/rigs-sheet.png : HYDRA + KARASU-TENGU poses (3 power poses + close face each) and a marsh battlefield test.
// usage: node episodes/hydra-vs-karasu-tengu/anim/make_rigs_sheet.js [out.png] [--keep dir]
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../../..'), OUT = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : path.join(__dirname, 'rigs-sheet.png');
const TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'rigs10-'));
const dom = { pose: { sky: ['#101a1c', '#2c3a3a'], glow: '#7ccf5a', floor: ['#1c2a24', '#0a100e'], motif: 'none', horizon: 1900 } };
const base = (o) => Object.assign({ fps: 30, duration: 4, holeX: 130, camInit: { cx: 540, cy: 960, zoom: 1 }, tracks: {}, domains: dom, scenes: [{ t0: 0, s: 'domain-pose' }], actors: {}, cues: [], shots: [{ t: 0, type: 'wide', cx: 540, cy: 960, zoom: 1 }], props: [], fx: [], text: [], voices: { v: { words: [[0, 9]] } } }, o);
// single-actor panel: cues = [{action, at, params}] sampled at t=1 ; kind, x, y, scale, flip
const panel = (kind, x, y, scale, flip, action, at, params, label, clipY, cam) => { const tl = base({ camInit: cam || { cx: 540, cy: 960, zoom: 1 }, shots: [Object.assign({ t: 0, type: 'wide', cx: 540, cy: 960, zoom: 1 }, cam ? { cx: cam.cx, cy: cam.cy, zoom: cam.zoom } : {})] });
  tl.actors.a = { kind, x, y, scale, flip, z: 1, variant: 0, aura: kind === 'hydra' ? { colors: ['#2a1a4a', '#6ad04a', '#d8ff9a'], r: 340, h: 260 } : { colors: ['#1a4a8a', '#7ad0ff', '#ffffff'], r: 260, h: 240 }, rim: kind === 'hydra' ? '#a6ff4a' : '#9fd8ff', rimPx: 6 };
  tl.cues.push({ actor: 'a', action, t0: 1 - at, t1: 3, params: Object.assign({ voice: 'v' }, params || {}, clipY ? { clipY } : {}) });
  tl.text.push({ t0: 0, t1: 4, text: label, x: 540, y: 120, size: 38, color: '#ffe9a0', anim: 'fade' }); return tl; };
const H = (a, at, p, l, cam) => panel('hydra', 420, 1500, 0.52, 1, a, at, p, 'HYDRA: ' + l, null, cam), T = (a, at, p, l, cam) => panel('karasu-tengu', 540, 1500, 0.95, 1, a, at, p, 'TENGU: ' + l, null, cam);
const panels = [
  H('rise-from-water', 0.62, {}, 'rise-from-water (u .5)'), H('strike', 0.22 * 0 + 0.5, { reach: 560 }, 'strike'), H('fw-lunge', 0.7, {}, 'fw-lunge'),
  H('coil-grab', 1.0, {}, 'coil-grab'), H('regrow', 1.3, {}, 'regrow (twins)'), H('idle', 1, {}, 'CLOSE: middle head', { cx: 700, cy: 1000, zoom: 3.2 }),
  T('land-hero', 0.7, {}, 'land-hero (impact)'), T('melee-combo', 0.9, {}, 'melee-combo'), T('fan-sweep', 0.62, {}, 'fan-sweep'),
  T('dodge-air', 1, {}, 'dodge-air'), T('wing-numb', 1.5, {}, 'wing-numb'), T('idle', 1, {}, 'CLOSE: crow face', { cx: 640, cy: 1130, zoom: 3.4 }),
];
// fix hydra timing: strike mid-thrust uses cue t0 so `at` seconds into action
const imgs = [];
panels.forEach((tl, i) => { const f = path.join(TMP, `p${i}.json`); fs.writeFileSync(f, JSON.stringify(tl)); const d = path.join(TMP, `d${i}`); const r = spawnSync('node', [path.join(ROOT, 'tools/anim/render.js'), '--timeline', f, '--dump', '1', '--dump-dir', d, '--scale', '0.5'], { encoding: 'utf8' }); if (r.status || /PAGE ERROR/.test(r.stderr + r.stdout)) { console.error(r.stdout, r.stderr); process.exit(1); } imgs.push(path.join(d, fs.readdirSync(d)[0])); });
if (process.argv.includes('--keep')) { const kd = process.argv[process.argv.indexOf('--keep') + 1]; fs.mkdirSync(kd, { recursive: true }); imgs.forEach((p, i) => fs.copyFileSync(p, path.join(kd, `panel${i}.png`))); }
const py = `from PIL import Image\nimgs=${JSON.stringify(imgs)}\nW,H=540,960\nS=Image.new('RGB',(W*6,H*2),(8,8,16))\nfor i,p in enumerate(imgs):\n    im=Image.open(p).convert('RGB').resize((W,H));S.paste(im,((i%6)*W,(i//6)*H))\nS.save(${JSON.stringify(OUT)});print(S.size)`;
const r2 = spawnSync('python3', ['-c', py], { encoding: 'utf8' }); console.log(r2.stdout, r2.stderr);
