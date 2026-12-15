#!/usr/bin/env node
// fx16.js: render transparent FX PNG sequences (960x540 logical scale 0.5) per shot from a plan.
//   node tools/anim/fx16.js --plan fxplan.json --out DIR [--workers 4] [--only 3,109] [--scale 0.5]
// plan: {fps:30, shots:[{n, frames, fx:[{k,...}]}]}  -> DIR/NNN/0001.png ...
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
(async () => {
  const plan = JSON.parse(fs.readFileSync(arg('plan'), 'utf8')), out = path.resolve(arg('out')), workers = +arg('workers', 4), sc = +arg('scale', 0.5), fps = plan.fps || 30;
  const only = arg('only', null) ? new Set(arg('only').split(',').map(Number)) : null;
  const shots = plan.shots.filter((s) => s.fx && s.fx.length && (!only || only.has(s.n)));
  const jobs = []; for (const s of shots) { fs.mkdirSync(`${out}/${String(s.n).padStart(3, '0')}`, { recursive: true }); for (let i = 0; i < s.frames; i++) jobs.push({ s, i }); }
  const keyOf = (s) => JSON.stringify([s.frames, s.fx, sc]);
  const todo = jobs.filter(({ s }) => { const kf = `${out}/${String(s.n).padStart(3, '0')}/.key`; return !(fs.existsSync(kf) && fs.readFileSync(kf, 'utf8') === keyOf(s)); });
  console.log(`fx shots ${shots.length}, frames to render ${todo.length}`);
  const browser = await chromium.launch(); let done = 0;
  const run = async (w) => {
    const ctx = await browser.newContext({ viewport: { width: Math.round(1920 * sc), height: Math.round(1080 * sc) }, deviceScaleFactor: 1 }), page = await ctx.newPage();
    page.on('pageerror', (e) => console.error('PAGE', e.message)); page.on('console', (m) => m.type() === 'error' && console.error('CON', m.text()));
    await page.goto('file://' + path.join(__dirname, 'fx16.html')); await page.evaluate((s) => window.setScale(s), sc);
    for (let j = w; j < todo.length; j += workers) { const { s, i } = todo[j]; await page.evaluate(([f, t, d]) => window.drawFx(f, t, d), [s.fx, i / fps, s.frames / fps]);
      await page.screenshot({ path: `${out}/${String(s.n).padStart(3, '0')}/${String(i + 1).padStart(4, '0')}.png`, omitBackground: true }); if (++done % 300 === 0) console.log('  fx frames', done, '/', todo.length); }
    await ctx.close();
  };
  await Promise.all(Array.from({ length: Math.min(workers, todo.length) }, (_, w) => run(w)));
  await browser.close(); for (const s of shots) fs.writeFileSync(`${out}/${String(s.n).padStart(3, '0')}/.key`, keyOf(s)); console.log('fx done');
})();
