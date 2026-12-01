# Setting Spec · `domain-christmas-church` (Christmas Midnight Mass)

**Target**: `tools/anim/stage.js` (implemented by Carbon-2)
**Canvas**: `W = 1080`, `H = 1920`, `GROUND = 880` (extend horizontal bounds `x = -600..1700` to cover camera shake, whip pans, and `180°` mirror).
**Actor Clearances** (`make_timeline.js`):
- `dullahan` (LEFT): `x = 300, y = 1240, scale = 1.30`
- `grim` (RIGHT): `x = 770, y = 1310, scale = 1.08`
- `kid` (MID-RIGHT): `x = 640, y = 1360, scale = 0.82`

---

## 1. Layer Stack & `stage.js` Integration

Register three new layers in `buildArena()` / `buildChristmasChurch()` and `PAR`, and wire `SCN_VIS['domain-christmas-church']` **after** `G.SAKUGA.buildDomains()` (line ~875) so `sakuga.js` does not overwrite it:

| Layer Key | `PAR` | Z-Order | Contents |
|---|---|---|---|
| `xmasSky` | `0.15` | Behind `xmasChurch` | Midnight winter sky gradient, twinkling stars, silver full moon + halo, distant snow clouds |
| `xmasChurch` | `1.00` | Before `actors` | Snow ground plane (`y >= 880`), distant snowy pines, Gothic stone church, stained-glass windows, iron gate + wreaths, decorated Christmas tree, right-side snowy tombstones, courtyard candles |
| `xmasFg` | `1.15` | After `actors` & `fx` | Drifting foreground snowflakes (`data-snow`) + subtle bottom snowbank mist |

```js
SCN_VIS['domain-christmas-church'] = ['xmasSky', 'xmasChurch', 'actors', 'fx', 'xmasFg'];
```

---

## 2. Gradient & Glow `<defs>` (add in `buildDefs()`)

- `gXmasSky` (`linearGradient`, vertical): `0 -> #060b16`, `0.55 -> #121f38`, `1 -> #1d3050`
- `gXmasSnow` (`linearGradient`, vertical): `0 -> #c8daf2`, `0.12 -> #8da4c8`, `0.45 -> #24324d`, `1 -> #0a0f1c`
- `gStainedGlass` (`radialGradient`): `0 -> #fff4c2 (0.95)`, `0.45 -> #ffc84a (0.85)`, `0.85 -> #d96b1c (0.65)`, `1 -> #5a2214 (0.9)`
- `gCandleGlow` (`radialGradient`): `0 -> #ffe999 (0.85)`, `0.4 -> #ffb838 (0.35)`, `1 -> #ffb838 (0)`
- `gTreeGlow` (`radialGradient`): `0 -> #ffe070 (0.55)`, `0.5 -> #ff9e2c (0.18)`, `1 -> #ff9e2c (0)`

---

## 3. Exact Visual Layers & Coordinates

### A. `xmasSky` (`PAR = 0.15`)
1. **Sky Backdrop**: `<rect x="-600" y="-400" width="2300" height="1360" fill="url(#gXmasSky)"/>`
2. **Stars**: 90 circles (`r = 0.8..2.2`, `fill = #e4eeff`, `x = -400..1500`, `y = -100..680`), tagged `data-tw` for twinkle `opacity = 0.3 + 0.5 * sin(t * 1.4 + tw)`.
3. **Full Moon**: Halo `<circle cx="860" cy="240" r="210" fill="url(#gMoon)"/>` + disc `<circle cx="860" cy="240" r="76" fill="#eef2e6"/>` + 3 subtle crater circles (`#d8ddd0`).

### B. `xmasChurch` (`PAR = 1.00`)

#### 1) Snow-Covered Ground & Distant Pines
- **Ground Plane**: `<rect x="-600" y="880" width="2300" height="1200" fill="url(#gXmasSnow)"/>`
- **Snowy Ridge / Horizon Drift**: Smooth undulating `<path>` along `y = 880..915` across `x = -600..1700` filled `#dbe8fa` (top highlight) and `#9ab2d4` (shadow contour).
- **Distant Snow-Dusted Pines**: Flanking edges only (`x = -450..-40` and `x = 1120..1580`, base `y = 900`, height `240..420`), dark pine `#0e1a2b` with white snow caps `#d8e6f8` on upper tier edges.

#### 2) Ancient Gothic Stone Church (`x = 170..790`, base `y = 920`)
Keep centered-left so the main spire frames the sky and the portal sits behind the battle center:
- **Main Nave Facade**: `<rect x="210" y="500" width="540" height="420" fill="#252c42"/>` with stone ashlar block seams (`#181e30`, `opacity: 0.55`) and left-edge moonlight rim (`x = 210, width = 10, fill = #52638a`).
- **Central Gable & Pitched Roof**:
  - Stone gable `<polygon points="190,500 480,310 770,500" fill="#2c344e"/>`
  - Thick snow blanket on roof slopes: `<polygon points="180,500 480,298 780,500 760,514 480,322 200,514" fill="#e2eeff"/>`
- **Tall Gothic Bell Tower & Spire** (left-center `cx = 480`):
  - Tower shaft: `<rect x="415" y="210" width="130" height="290" fill="#20263b"/>`
  - Louvered belfry arch: `x = 450..510, y = 240..320`, `#0d111d`, containing a subtle golden bell silhouette (`#c99a38`).
  - Pointed spire: `<polygon points="402,210 558,210 480,55" fill="#171c2c"/>` with snow highlight along right/left edge (`#d8e6f8`, `opacity: 0.75`) and stone cross finial at `(480, 32..60)`.
- **Side Buttresses**: Left (`x = 195..225, y = 510..920`) and Right (`x = 735..765, y = 510..920`), stepped stone (`#1c2235`) topped with snow caps (`#dce9fb`).
- **Arched Gothic Wooden Portal**:
  - Stone arch frame: `M420 920 L420 740 A60 75 0 0 1 540 740 L540 920 Z` (`fill = #171c2b`, outline `#465375`).
  - Heavy oak double doors (`x = 432..528, y = 735..920`, `#2a1c18`) with warm golden light spilling from the bottom threshold (`<ellipse cx="480" cy="924" rx="110" ry="18" fill="url(#gCandleGlow)" opacity="0.65"/>`).
  - Stone steps: 2 wide steps at `y = 920..944`, `x = 390..570`, `#3a435e` with snow edges at left/right corners.

#### 3) Warm Golden Stained-Glass Windows
- **Rose Window** (above portal, `cx = 480, cy = 435, r = 54`):
  - Outer stone tracery ring (`stroke = #171c2b, stroke-width = 8`), filled `url(#gStainedGlass)`.
  - 8 radial stone spokes + inner quatrefoil ring (`#171c2b`, `stroke-width = 3.5`).
  - Soft outer bloom `<circle cx="480" cy="435" r="135" fill="url(#gTreeGlow)" opacity="0.7" data-pulse="0"/>`.
- **Two Tall Lancet Windows** (flanking portal at `cx = 305` and `cx = 655`, `y = 570..810`, width `72`):
  - Path: `M{cx-36} 810 L{cx-36} 635 Q{cx} 565 {cx+36} 635 L{cx+36} 810 Z`, filled `url(#gStainedGlass)`.
  - Gothic lead mullions: vertical center bar + 2 horizontal transoms + pointed arch tracery (`#181d2e`, `stroke-width = 4`).
  - Warm light projection on snow below each window: `<polygon points="{cx-36},810 {cx+36},810 {cx+90},980 {cx-90},980" fill="#ffcf5c" opacity="0.12"/>`.

#### 4) Wrought-Iron Perimeter Gate & Christmas Wreaths (`y = 900..995`)
- **Stone Gate Pillars** flanking central entrance: `x = 365` and `x = 595`, `y = 875..995` (`width = 36, height = 120`, `#2e364f`, snow cap `height = 12` `#e6f0ff` on top).
- **Wrought-Iron Fence Wings**:
  - Left wing: `x = -400..365`, Right wing: `x = 631..1500` (leaving central walkway `x = 401..595` open for Midnight Mass / combat flow).
  - Horizontal rails at `y = 915` and `y = 980` (`stroke = #111522, stroke-width = 5`).
  - Vertical spear pickets every `28px` (`y = 895..995`, `#111522`, spear tips `y = 883..895`).
- **Christmas Wreaths** hung across the iron fence & pillars:
  - Positions: `x = 120, 250, 383` (left) and `x = 613, 750, 890` (right), `cy = 942`.
  - Each wreath (`<g>`): outer evergreen ring (`r = 22, stroke = #1a4d2e, stroke-width = 12`), inner highlight ring (`stroke = #2b7546, stroke-width = 4, stroke-dasharray = "8 6"`), 6 red holly berries (`r = 3, fill = #d91e2a`), and a crimson ribbon bow at the bottom (`#c4121f`) with two trailing tails.

#### 5) Glowing Decorated Christmas Tree (`cx = 645, base y = 985`)
Positioned in the open mid-ground between the church right wall and the graveyard—clearly visible above `kid` (`x = 640, y = 1360`) and `grim` (`x = 770, y = 1310`):
- **Tree Trunk**: `<rect x="633" y="950" width="24" height="38" fill="#3a241c"/>`
- **4 Layered Pine Tiers** (`y = 740..960`, max half-width `88` at base tapering to `28` at top):
  - Dark pine base (`#123824`) + lighter evergreen front (`#1c5234`) + snow dusting along branch tips (`#dce9fb`, `opacity: 0.65`).
- **Warm Tree Halo**: `<circle cx="645" cy="850" r="190" fill="url(#gTreeGlow)" opacity="0.65" data-pulse="2"/>`
- **Golden Star Topper** (`cx = 645, cy = 724`): 5-point star (`rOuter = 20, rInner = 8, fill = #ffe066`) + glow (`r = 44, fill = url(#gCandleGlow)`).
- **Ornaments & Fairy Lights**:
  - 10 baubles (`r = 5.5`) alternating `#e02430` (crimson) and `#ffd24a` (gold).
  - 14 twinkling fairy-light dots (`r = 3.2, fill = #fff2a8`, tagged `data-twinkle`) pulsing in `updateChristmasChurch(t)`.

#### 6) Snowy Graveyard Tombstones on the Right (`x = 830..1180, y = 955..1065`)
Placed cleanly on the right flank behind `grim` (`x = 770, y = 1310`):
- **5 Weathered Stone Tombstones & Celtic Crosses** (reuse/extend `tombShape` style in `#343d58` / `#4a5474`):
  1. `(x=850, y=990, w=68, h=110, tilt=-5)` — arched headstone
  2. `(x=935, y=1020, w=58, h=95, tilt=4)` — Celtic cross stone
  3. `(x=1015, y=975, w=76, h=130, tilt=-3)` — tall Gothic tablet
  4. `(x=1095, y=1030, w=64, h=100, tilt=6)` — rounded headstone
  5. `(x=1175, y=995, w=70, h=115, tilt=-4)` — off-edge framing stone
- **Snow Caps**: On every tombstone top, add a thick curved snow cap (`#e4effe`, thickness `10..14px`) + base snow drift ellipse (`rx = w * 0.75, ry = 10, fill = #cfe0f5`).

#### 7) Flickering Golden Candles
Place **10 candles** across church steps, path, and right-side graves:
- **Church Steps**: `(415, 938)`, `(436, 942)`, `(524, 942)`, `(545, 938)`
- **Courtyard Path / Tree Base**: `(340, 1028)`, `(575, 1018)`, `(715, 1018)`, `(745, 1032)`
- **Graveyard (Right)**: `(885, 1022)`, `(972, 1038)`
- **Each Candle (`<g>` at `(x, y)`)**:
  - Glow: `<circle cx="0" cy="-24" r="46" fill="url(#gCandleGlow)" data-cglow="i"/>`
  - Wax pillar: `<rect x="-4" y="-20" width="8" height="20" rx="2" fill="#f3ead2"/>`
  - Flame: `<polygon points="-3.5,-21 0,-34 3.5,-21 0,-18" fill="#ffe885" data-cflame="i"/>`

---

### C. `xmasFg` (`PAR = 1.15`, above `actors` & `fx`)
- **Falling Snow**: 42 circles (`r = 2..5.5`, `fill = #eef5ff`, `opacity = 0.4..0.85`), each storing `{ x0, y0, vy: 55..120, vx: -18..18, ph }`.
- **Foreground Snowbank Mist**: `<ellipse cx="540" cy="1890" rx="950" ry="120" fill="#dbe8fa" opacity="0.12"/>`

---

## 4. Per-Frame Animation (`updateChristmasChurch(t, sc)`)

Call inside `updateScene(t, cam, shk, ta)` when `sc === 'domain-christmas-church'`:
1. **Stars & Tree Fairy Lights**: `opacity = 0.35 + 0.55 * Math.sin(t * 2.6 + i * 1.7)`
2. **Stained-Glass & Tree Bloom (`[data-pulse]`)**: `opacity = 0.55 + 0.25 * Math.sin(t * 2.1 + idx)`
3. **Candle Flicker (`[data-cflame]`, `[data-cglow]`)**:
   - `flick = 0.85 + 0.15 * Math.sin(t * 19 + i * 3.1) * Math.sin(t * 7.3 + i)`
   - Scale flame `scale(${f2(0.9 + 0.15 * flick)} ${f2(flick)})` around `(0, -20)` and set glow `opacity = f2(0.75 * flick)`.
4. **Falling Snow (`xmasFg`)**:
   - `y = ((s.y0 + t * s.vy) % 2100) - 100`
   - `x = ((s.x0 + t * s.vx + 28 * Math.sin(t * 1.3 + s.ph)) % 1480) - 200`
