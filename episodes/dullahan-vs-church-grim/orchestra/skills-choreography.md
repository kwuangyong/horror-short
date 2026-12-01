# Skills Choreography · #009 `dullahan-vs-church-grim`

- **Format**: Battle Spin Sakuga v3 (`docs/07`, `docs/08` A2/B6/C3/E5/F, `docs/10`)
- **Stage & 180° Rule**: `domain-christmas-church` (snowy churchyard, stained-glass glow, Christmas tree at gate). **Dullahan** (`dullahan`, LEFT, mounted on galloping black warhorse, empty dark hood, severed olive-grey head held high, serrated human-spine whip) vs **Church Grim** (`grim`, RIGHT, spectral black hound stepping from snowy graveyard in front of Christmas tree).
- **The Kid (`kid`)**: Flees behind the Christmas tree after Grim blocks the opening strike (`vis` hidden during 1v1); surfaces only for the **B6** Christmas gold coin/star toss and aftermath.
- **Motion Invariants**: Zero static frames (`push` + `pushEase` + `pan`/`hand` on every shot); `whip` / `tr:{type:'whip',dir}` follows attack vector (`dir: 1` L→R, `dir: -1` R→L); `wide` establishing beat after every 2–3 close shots.

---

## 1. Camera Angles & Hydrogen Motion Specs Reference

| Camera / Spec | Role in #009 | Hydrogen Syntax |
|---|---|---|
| `ecu` | Severed olive-grey head eyes, Grim silver `glint`, whip teeth, gold coin | `{ type: 'ecu', actor, push: 1.22, pushEase: 'inOut', anchor: { actor, at: 'eye', sx: 540, sy: 820 } }` |
| `low` | Towering warhorse hooves, Grim stepping over snow, `Cóiste Bodhar` spires | `{ type: 'low', actor, push: 1.15, pushEase: 'outCubic', pan: [0, -35], hand: 5 }` |
| `high` | Gate breach trajectory, Midnight Bell shockwave ring, bone-spire eruption | `{ type: 'high', push: 1.12, pushEase: 'in', pan: [0, 40], dutch: -3 }` |
| `ots` | Over Grim's shoulder as whip/beam barrels in; over Dullahan's empty hood | `{ type: 'ots', actor, target, push: 1.16, pushEase: 'out', hand: 4 }` |
| `follow` | Tracking galloping black warhorse & bounding spectral hound | `{ type: 'follow', actor, push: 1.10, pushEase: 'linear', pan: [90, -15], hand: 6 }` |
| `versus` | Full L↔R confrontation, `slash` trades, `beam-clash` climax | `{ type: 'versus', a: 'dullahan', b: 'grim', push: 1.15, pushEase: 'outCubic', slow: 0.45 }` |
| `wide` | Battlefield reset, snow shockwaves, C3 Death Coach reveal | `{ type: 'wide', push: 1.08, pushEase: 'inOut', pan: [-30, 0] }` |
| `whip` | Directional motion-blur cut matching projectile/strike vector | `whip: 0.22, whipDir: 1` or `tr: { type: 'whip', dur: 0.18, dir: 1 }` |
| `anchor` | Match-cut lock on `head`, `eye`, or `body` across cuts | `anchor: { actor: 'dullahan', at: 'head', sx: 360, sy: 680 }` |
| `crash` | Sudden impact zoom + radial speed lines | `crash: { at: tHit, dur: 0.12, k: 1.38 }` |
| `TL.freeze` | 2–4 frame hit-stop on Impact Frame (B/W invert + bass drop) | `TL.freeze.push({ t0: tHit, dur: 0.10 })` |
| `TL.slow` | Speed-ramp bullet time (`0.3x`–`0.5x`) with smooth exponential catch-up | `TL.slow.push({ t0: tSlow, t1: tSlow + 1.1, rate: 0.35 })` |

---

## 2. Dullahan (Monster — LEFT) · 5 Sourced Powers

### D1. Human-Spine Whip *(Hook & Beat 1)*
- **Source**: Irish folklore — whip fashioned from a human spine ([Wikipedia – Dullahan](https://en.wikipedia.org/wiki/Dullahan)).
- **Choreography (4-shot `kit.chain`)**:
  1. **Prep (`follow`)**: Black warhorse gallops L→R across snow; Dullahan raises empty hood and coils serrated spine whip (`push: 1.14, pushEase: 'in', pan: [80, -10], hand: 6`).
  2. **Activate (`ecu`)**: Match-cut on serrated vertebrae snapping taut (`anchor: { actor: 'dullahan', at: 'body', sx: 420, sy: 920 }`, `push: 1.25, pushEase: 'outBack'`, `whip: 0.20, whipDir: 1`).
  3. **Impact (`ots`)**: Over Grim's shoulder as red–bone `slash` tears snow in front of the Christmas tree (`tr: { type: 'whip', dur: 0.16, dir: 1 }`, `TL.freeze: [{ t0, dur: 0.08 }]`, `crash: { at, dur: 0.10, k: 1.32 }`).
  4. **Aftermath (`wide`)**: Snow trench splits down the churchyard; Grim skids right (`push: 1.08, pushEase: 'outCubic'`).

### D2. Unbroken Gate Passage *(Beat 1 Breacher)*
- **Source**: *Gan Ceann* legend — no lock, wall, or iron gate can bar Dullahan ([The Irish Horizon](https://theirishhorizon.com/the-dullahan-headless-horseman/)).
- **Choreography (3-shot `kit.chain`)**:
  1. **Prep (`high`)**: Looking down at the locked wrought-iron churchyard gate dusted with snow (`push: 1.12, pushEase: 'in', dutch: -3`).
  2. **Activate (`follow`)**: Warhorse charges straight through iron bars in crimson `dash` + `glint` (`anchor: { actor: 'dullahan', at: 'body', sx: 380, sy: 960 }`, `push: 1.20, pushEase: 'outCubic'`, `whip: 0.24, whipDir: 1`).
  3. **Impact/Aftermath (`low`)**: Looking up as Dullahan clears the gate intact, locks snapping open behind (`push: 1.16, pushEase: 'out', pan: [0, -30]`).

### D3. All-Seeing Severed Head *(Beat 2 Recon & Barrage)*
- **Source**: Irish folklore — severed head glows like a decaying lantern to track victims through darkness ([Wikipedia – Dullahan](https://en.wikipedia.org/wiki/Dullahan)).
- **Choreography (3-shot `kit.chain`)**:
  1. **Prep (`ecu`)**: Severed olive-grey head held high; sunken eyes flare crimson-gold (`anchor: { actor: 'dullahan', at: 'head', sx: 340, sy: 640 }`, `push: 1.24, pushEase: 'inOut'`).
  2. **Activate (`ots`)**: Over Dullahan's empty dark hood toward Grim & Christmas tree; `orbs` will-o'-the-wisp fireballs launch L→R (`whip: 0.22, whipDir: 1`, `push: 1.14, pushEase: 'out'`).
  3. **Impact (`wide`)**: `orbs` detonate across snowy headstones, forcing Grim to weave (`push: 1.10, pushEase: 'outCubic', hand: 5`).

### D4. Cóiste Bodhar — Bone Death Coach *(Beat 2 Terrain Rise & C3 Cliffhanger)*
- **Source**: Croker, *Fairy Legends* (1834) — death coach built of coffin planks and human bones ([Wikipedia – Dullahan](https://en.wikipedia.org/wiki/Dullahan)).
- **Choreography (3-shot `kit.chain` in battle + C3 reveal)**:
  1. **Prep (`low`)**: Dutch-angle on cracked snowy earth trembling (`dutch: 4, push: 1.15, pushEase: 'in', hand: 7`).
  2. **Activate (`high`)**: `rise` erupts jagged coffin-wood & bone spires across the churchyard (`push: 1.18, pushEase: 'outBack', pan: [0, 35]`).
  3. **Impact (`versus`)**: Battlefield warps as Grim leaps between bone monoliths (`push: 1.12, pushEase: 'inOut'`). *(C3 Cliffhanger: `wide` slow-creep `push: 1.06, pushEase: 'linear'` reveals full `Cóiste Bodhar` + headless riders beyond the iron gate.)*

### D5. Fatal Name Call *(Beat 3 Pressure → Climax Clash)*
- **Source**: Irish folklore — calling a victim's name draws the soul out, countered only by **Gold** ([The Irish Horizon](https://theirishhorizon.com/the-dullahan-headless-horseman/)).
- **Choreography (4-shot `kit.chain`)**:
  1. **Prep (`ecu`)**: Olive-grey mouth gapes wide; dark-red soul-drain aura spirals (`anchor: { actor: 'dullahan', at: 'head', sx: 330, sy: 660 }`, `push: 1.26, pushEase: 'in'`).
  2. **Activate (`versus`)**: Dark-red/bone `beam` fires L→R (`whip: 0.25, whipDir: 1`, `TL.slow: [{ t0, t1, rate: 0.55 }]`).
  3. **Impact (`ots`)**: Grim's fur ripples under soul-pull in front of the Christmas tree (`push: 1.18, pushEase: 'out', hand: 6`).
  4. **Aftermath (`low`)**: Grim digs claws into hallowed snow, refusing to fall (`push: 1.14, pushEase: 'outCubic'`).

---

## 3. Church Grim (Guardian — RIGHT) · 5 Sourced Powers

### G1. Sacred Churchyard Ward *(Opening Block)*
- **Source**: English–Nordic folklore — Church Grim guards consecrated ground against evil ([Wikipedia – Church grim](https://en.wikipedia.org/wiki/Church_grim)).
- **Choreography (3-shot `kit.chain`)**:
  1. **Prep (`low`)**: Spectral black hound steps out from snowy graveyard in front of Christmas tree, silver aura igniting (`push: 1.16, pushEase: 'outCubic', pan: [0, -25]`).
  2. **Activate (`versus`)**: Silver-moonlight `pillar` erupts at the gate threshold, halting Dullahan's charge (`TL.freeze: [{ t0, dur: 0.08 }]`, `crash: { at, dur: 0.11, k: 1.30 }`).
  3. **Aftermath (`wide`)**: `kid` bolts behind the Christmas tree (`kit.kidFlee`); fighters lock eyes across the snow (`push: 1.08, pushEase: 'inOut'`).

### G2. Midnight Bell Toll *(Beat 2 Counter)*
- **Source**: English folklore — Grim tolls the church bell at midnight as a portent and ward ([Wikipedia – Black dog](https://en.wikipedia.org/wiki/Black_dog_(folklore))).
- **Choreography (4-shot `kit.chain`)**:
  1. **Prep (`high`)**: Stained-glass belfry glows warm gold above the snowy yard (`push: 1.12, pushEase: 'in', pan: [0, 30]`).
  2. **Activate (`ecu`)**: Grim howls skyward; silver `glint` flashes in eyes (`anchor: { actor: 'grim', at: 'head', sx: 720, sy: 760 }`, `push: 1.22, pushEase: 'outBack'`).
  3. **Impact (`wide`)**: Concentric silver-gold `orbs` bell-waves ripple R→L, shattering Dullahan's lantern orbs (`whip: 0.20, whipDir: -1`, `push: 1.14, pushEase: 'out'`).
  4. **Aftermath (`ots`)**: Over Dullahan's empty hood as the warhorse rears back (`push: 1.10, pushEase: 'outCubic'`).

### G3. Spectral Hound Claws & Fangs *(Beat 2–3 Close Quarters)*
- **Source**: English folklore — monstrous black dog tearing apart intruders on sacred ground ([Wikipedia – Church grim](https://en.wikipedia.org/wiki/Church_grim)).
- **Choreography (3-shot `kit.chain`)**:
  1. **Prep (`follow`)**: Grim bounds R→L through falling snow, jaws bared (`anchor: { actor: 'grim', at: 'body', sx: 660, sy: 980 }`, `push: 1.18, pushEase: 'in'`, `whip: 0.22, whipDir: -1`).
  2. **Activate (`ecu`)**: Silver-blue `slash` arcs across frame (`tr: { type: 'whip', dur: 0.15, dir: -1 }`, `TL.freeze: [{ t0, dur: 0.07 }]`).
  3. **Impact (`low`)**: Warhorse staggers left under the heavy swipe (`crash: { at, dur: 0.10, k: 1.28 }`, `push: 1.12, pushEase: 'out'`).

### G4. Sacrificial Soul Resilience *(Beat 3 Recovery)*
- **Source**: Foundation sacrifice lore — buried black dog's soul endures eternal duty ([Mythoi – Grim Sacrifices](https://mythoi.substack.com/p/grim-sacrifices)).
- **Choreography (3-shot `kit.chain`)**:
  1. **Prep (`high`)**: Grim pinned to snowy earth by whip recoil & bone spires (`push: 1.14, pushEase: 'in', dutch: 3`).
  2. **Activate (`ecu`)**: Spectral eyes flare bright silver (`glint`), shaking off frost (`anchor: { actor: 'grim', at: 'eye', sx: 700, sy: 800 }`, `push: 1.24, pushEase: 'outBack'`).
  3. **Aftermath (`low`)**: Grim rises towering in front of the glowing Christmas tree (`push: 1.15, pushEase: 'outCubic', pan: [0, -30]`).

### G5. Moonlight Judgment Beam *(Beat 4 Climax — A2 + B6)*
- **Source**: Church Grim hallowed ward + **Gold** weakness of Dullahan triggered by `kid` tossing a Christmas gold coin/star.
- **Choreography (4-shot `kit.chain`)**:
  1. **Prep (`ecu` → `ecu` Match Cut)**: `kid` tosses family gold coin (`push: 1.20, pushEase: 'in'`) → coin glints mid-air (`anchor: { actor: 'grim', at: 'head', sx: 680, sy: 760 }`, `whip: 0.18, whipDir: -1`).
  2. **Activate (`versus`)**: Gold light shatters Dullahan's *Fatal Name Call*; Grim fires silver-gold `beam` into `beam-clash` (`TL.slow: [{ t0: tSlow, t1: tSlow + 1.15, rate: 0.35 }]`, `push: 1.18, pushEase: 'inOut'`).
  3. **Impact (`versus`)**: Peak clash — **Impact Frame** (`TL.freeze: [{ t0: tClimax, dur: 0.12 }]`) + **Bass Drop** + `crash: { at: tClimax + 0.12, dur: 0.14, k: 1.42 }`.
  4. **Aftermath (`wide`)**: Dullahan dissolves into red embers; snow settles around the Christmas tree and victorious Grim (`push: 1.08, pushEase: 'outCubic'`).
