#!/usr/bin/env node
// Builds episodes/jormungandr-vs-ilya-muromets/preview/rigs-turnaround.png : APEP + THOR poses, desert eclipse domain, coil-squeeze hook test.
// usage: node episodes/jormungandr-vs-ilya-muromets/anim/make_rigs_sheet.js [out.png] [--keep dir]
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../../..'), OUT = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : path.join(ROOT, 'episodes/jormungandr-vs-ilya-muromets/preview/rigs-turnaround.png');
const TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'rigs3-'));
const base = (o) => Object.assign({ fps: 30, duration: 4, holeX: 130, camInit: { cx: 540, cy: 960, zoom: 1 }, tracks: {}, domains: { pose: { sky: ['#171424', '#3c3254'], glow: '#8a78b8', floor: ['#2a2434', '#100c18'], motif: 'none', horizon: 1900 } }, scenes: [{ t0: 0, s: 'domain-pose' }], actors: {}, cues: [], shots: [{ t: 0, type: 'wide', cx: 540, cy: 960, zoom: 1 }], props: [], fx: [], text: [], voices: { v: { words: [[0, 9]] } } }, o);
// items: {kind, a (action), at (seconds into the action), dur, p, x, scale, label}
const grid = (items, cols, cw, ch, y0) => { const tl = base({}); items.forEach((it, i) => { const c = i % cols, r = Math.floor(i / cols), x = cw * c + (it.x === undefined ? cw / 2 : it.x), y = y0 + ch * r, a = 'a' + i; const at = it.at || 0, dur = it.dur || 2;
  tl.actors[a] = { kind: it.kind, x, y, scale: it.scale, flip: it.flip || 1, z: 1, variant: 0 }; tl.cues.push({ actor: a, action: it.a, t0: 1 - at, t1: 1 - at + dur, params: Object.assign({ voice: 'v' }, it.p || {}) });
  tl.text.push({ t0: 0, t1: 4, text: it.label || (it.kind.toUpperCase() + ': ' + it.a), x: cw * c + cw / 2, y: y + 60, size: 28, color: '#ffe9a0', anim: 'fade' }); }); return tl; };
const panels = [];

const jo = (a, at, dur, p, label) => ({ kind: 'jorm', a, at, dur, p, scale: 0.6, x: 650, label });
panels.push([grid([jo('idle', 1.2, 4, {}, 'JORMUNGANDR: idle'), jo('rise', 0.62, 1.2, {}, 'JORMUNGANDR: rise (u .5)'), jo('strike', 0.5, 1.0, { reach: 560 }, 'JORMUNGANDR: strike')], 1, 1080, 600, 520), 0]);
panels.push([grid([jo('stare-up', 1.0, 2.5, {}, 'JORMUNGANDR: stare-up (venom)'), jo('thrash', 0.8, 2, {}, 'JORMUNGANDR: thrash'), jo('thrown', 0.5, 1.2, {}, 'JORMUNGANDR: thrown')], 1, 1080, 600, 520), 0]);
const il = (a, at, dur, p, label) => ({ kind: 'ilya', a, at, dur, p, scale: 0.52, label });
panels.push([grid([il('stand-hero', 1, 3, {}, 'ILYA: stand-hero'), il('drink', 0.7, 1.5, {}, 'ILYA: drink'), il('power-up', 1.0, 2, {}, 'ILYA: power-up'), il('draw-sword', 1.4, 1.8, {}, 'ILYA: draw-sword'), il('slash', 0.5, 1.0, {}, 'ILYA: slash'), il('grab', 1.0, 1.5, {}, 'ILYA: grab')], 2, 540, 600, 560), 0]);
panels.push([grid([il('throw', 0.4, 1.2, {}, 'ILYA: throw (wind-up)'), il('cap-prep', 0.55, 1.3, {}, 'ILYA: cap-prep'), il('cap-strike', 0.5, 1.2, {}, 'ILYA: cap-strike'), il('draw-bow', 1.2, 2.2, {}, 'ILYA: draw-bow'), il('strangled', 1.2, 2.5, {}, 'ILYA: strangled'), il('stagger-venom', 1.4, 3, { }, 'ILYA: stagger-venom')], 2, 540, 600, 560), 0]);
panels.push([grid([il('kneel', 0.8, 2, {}, 'ILYA: kneel'), il('talk', 1, 2, {}, 'ILYA: talk'), il('hesitate', 1, 2, { pose: { hammer: 1 } }, 'ILYA: hesitate (sword)'), il('shoot', 0.05, 1.0, {}, 'ILYA: shoot'), il('land-hero', 0.55, 1.4, {}, 'ILYA: land-hero'), il('walk', 0.4, 2, {}, 'ILYA: walk')], 2, 540, 600, 560), 0]);
const dom = { sea: { sky: ['#02060a', '#0a3a30'], glow: '#3aff7a', floor: ['#06201c', '#010605'], motif: 'spires', rock: '#04100e', horizon: 1000, motes: '#7affc0', mist: '#2a7a5a' } };
const duel = base({ domains: dom, scenes: [{ t0: 0, s: 'domain-sea' }], cinema: [[0, 4]], embers: [[0, 4, '#7affc0']], sides: { left: 'jorm', right: 'ilya' },
  actors: { jorm: { kind: 'jorm', x: -60, y: 1260, scale: 1.0, flip: 1, z: 2, rim: '#7affc0', rimPx: 7, aura: { colors: ['#0a5a30', '#3cff7a', '#e8ffd8'], r: 300, h: 260 } }, ilya: { kind: 'ilya', x: 880, y: 1270, scale: 0.8, flip: -1, z: 2, rim: '#ffd890', rimPx: 7, aura: { colors: ['#c44a10', '#ff9a30', '#ffe9a0'], r: 240, h: 230 } } },
  cues: [{ actor: 'jorm', action: 'stare', t0: -0.5, t1: 3, params: {} }, { actor: 'ilya', action: 'stand-hero', t0: -0.2, t1: 3, params: {} }] });
panels.push([duel, 0]);
const names = ['JORMUNGANDR poses 1', 'JORMUNGANDR poses 2', 'ILYA poses 1', 'ILYA poses 2', 'ILYA poses 3', 'FACE-OFF (Midgard sea tone)'];
const imgs = [];
panels.forEach(([tl, t], i) => { const f = path.join(TMP, `p${i}.json`); fs.writeFileSync(f, JSON.stringify(tl)); const d = path.join(TMP, `d${i}`); const r = spawnSync('node', [path.join(ROOT, 'tools/anim/render.js'), '--timeline', f, '--dump', '1', '--dump-dir', d, '--scale', '1'], { encoding: 'utf8' }); if (r.status || /PAGE ERROR/.test(r.stderr + r.stdout)) { console.error(r.stdout, r.stderr); process.exit(1); } imgs.push(path.join(d, fs.readdirSync(d)[0])); });
if (process.argv.includes('--keep')) { const kd = process.argv[process.argv.indexOf('--keep') + 1]; fs.mkdirSync(kd, { recursive: true }); imgs.forEach((p, i) => fs.copyFileSync(p, path.join(kd, `panel${i}.png`))); }
const py = `from PIL import Image, ImageDraw\nimgs=${JSON.stringify(imgs)}\nnames=${JSON.stringify(names)}\nW,H=648,1152\nS=Image.new('RGB',(W*3,H*2+60),(8,8,16));d=ImageDraw.Draw(S)\nfor i,p in enumerate(imgs):\n    im=Image.open(p).convert('RGB').resize((W,1152));x=(i%3)*W;y=(i//3)*(H+30)+30;S.paste(im,(x,y));d.text((x+8,y-22),names[i],fill=(255,230,150))\nS.save(${JSON.stringify(OUT)});print(S.size)`;
const r2 = spawnSync('python3', ['-c', py], { encoding: 'utf8' }); console.log(r2.stdout, r2.stderr);
