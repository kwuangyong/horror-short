#!/usr/bin/env node
// Quick rig verification sheet: Sköll (idle, howl-summon, devour, beam-breath) & Apollo (idle, bow-draw, lyre-play, plague-draw)
const fs = require('fs'), path = require('path');
const tl = {
  fps: 30, duration: 8.0,
  domains: {
    ironwood: { sky: ['#14050c', '#3c0c16'], glow: '#ff3a22', floor: ['#150b10', '#090407'], motif: 'spires', rock: '#1e121a', sigil: '#ff3824', motes: '#ff6e38', mist: '#3a0e16', horizon: 900 },
    olympus: { sky: ['#1b152a', '#6b471e'], glow: '#ffe484', floor: ['#362d26', '#181310'], motif: 'columns', rock: '#d6ccb8', sigil: '#ffd966', motes: '#fff2b0', mist: '#5a4324', horizon: 900 },
  },
  actors: {
    skoll: { kind: 'skoll', x: 500, y: 1180, scale: 1.35, flip: 1, z: 5, rim: '#ff4830', aura: { colors: ['#7a0814', '#ff3a22', '#ffaa44'], r: 290, h: 240, motes: true } },
    apollo: { kind: 'apollo', x: 540, y: 1220, scale: 1.0, flip: 1, z: 5, rim: '#ffe888', aura: { colors: ['#ff9d2e', '#ffe478', '#ffffff'], r: 220, h: 240, motes: true } },
  },
  cues: [
    { actor: 'skoll', action: 'idle', t0: 0, t1: 1, params: {} },
    { actor: 'skoll', action: 'howl-summon', t0: 1, t1: 2, params: {} },
    { actor: 'skoll', action: 'devour', t0: 2, t1: 3, params: {} },
    { actor: 'skoll', action: 'beam-breath', t0: 3, t1: 4, params: {} },
    { actor: 'apollo', action: 'idle', t0: 4, t1: 5, params: {} },
    { actor: 'apollo', action: 'bow-draw', t0: 5, t1: 6, params: {} },
    { actor: 'apollo', action: 'lyre-play', t0: 6, t1: 7, params: {} },
    { actor: 'apollo', action: 'plague-draw', t0: 7, t1: 8, params: {} },
  ],
  shots: [
    { t: 0, type: 'wide', scene: 'domain-ironwood', cx: 540, cy: 920, zoom: 0.9, push: 1.02 },
    { t: 1, type: 'low', actor: 'skoll', scene: 'domain-ironwood', zoom: 0.95, push: 1.02 },
    { t: 2, type: 'cu', actor: 'skoll', scene: 'domain-ironwood', zoom: 1.1, push: 1.02 },
    { t: 3, type: 'wide', scene: 'domain-ironwood', cx: 540, cy: 920, zoom: 0.95, push: 1.02 },
    { t: 4, type: 'wide', scene: 'domain-olympus', cx: 540, cy: 920, zoom: 1.1, push: 1.02 },
    { t: 5, type: 'low', actor: 'apollo', scene: 'domain-olympus', zoom: 1.15, push: 1.02 },
    { t: 6, type: 'cu', actor: 'apollo', scene: 'domain-olympus', zoom: 1.35, push: 1.02 },
    { t: 7, type: 'wide', scene: 'domain-olympus', cx: 540, cy: 920, zoom: 1.15, push: 1.02 },
  ],
};
tl.actors.skoll.vis = [[0, 4]];
tl.actors.apollo.vis = [[4, 8]];
fs.writeFileSync(path.join(__dirname, 'rigs_test.json'), JSON.stringify(tl, null, 2));
console.log('Wrote rigs_test.json');
