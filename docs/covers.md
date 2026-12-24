# Illustrating the rental shelves

`web/art/covers.js` exports `drawCover(ctx, item, width = 360, height = 540)`. It paints one full-bleed front at the current origin and returns synchronously. Supply a normal Canvas 2D context and a record from `content/catalog.mjs`. The art modules use no DOM, image files, network access or third-party code.

The drawing uses a 360 × 540 coordinate system. Keep the destination at 2:3 to preserve the illustration’s proportions. Translate the context to draw into a cell. The renderer intersects its clip with the caller’s clip and restores drawing state on exit. Like other Canvas path operations, it clears the current path. Use normal source-over compositing at full opacity for an opaque texture. The case, spine and exterior edges belong to the game.

Register Barlow Condensed 700 and 900, Barlow 700 and Space Mono 700 before painting. The build’s `loadFonts()` handles this in Node. Some titles also use Georgia, Times New Roman or the system serif. Use the same fonts and Canvas implementation for pixel-identical proofs across machines.

## Proof a set of covers

Run this from the repository root after installing the project dependencies. Change the stock numbers to compare nearby items, a single color group or several treatments of a subject.

```sh
node --input-type=module <<'JS'
import { catalog } from './content/catalog.mjs'
import { drawCover } from './web/art/covers.js'
import { loadFonts, save, sheets } from './tools/paint.mjs'

loadFonts()
const ids = [0, 1, 2, 3, 4, 5, 6, 7]
const proof = sheets(360, 540, 4, 2, (ctx, i, w, h) => {
  drawCover(ctx, catalog[ids[i]], w, h)
})
save(proof, '/tmp/rewind-covers.png')
JS
```

Inspect both a large print and a 128 × 192 shelf tile. At shelf size the title, dominant color and central silhouette should still distinguish the rental from its neighbors. At full size, check the billing, prop labels, tiny figures and halftone details.

## Choose the art direction

IDs 0–7 have individual compositions and custom lettering. The ordered `premieres` array in `covers.js` links each stock number to its painter. If a lead title changes, update its lettering in that painter too. Cast, rating, format and year come from the live item through `billing()` in `press.js`.

For all later stock, choose a row in `direction.js`. The row gives the setting and the subject, followed by an optional lettering style and optional title position. For example, `18: 'desert train pulp top'` puts the train in the salt flats and the title above it. A row like `44: 'port boxer'` leaves style, tilt and placement to the seeded genre choices in `lettering.js`. Assign by stable ID and check the story, customer hint and staff note before choosing a prop.

A new ID without a row gets a temporary proof from title keywords or a genre pool. The catalog test requires an explicit row for each released item. A misspelled setting, subject or type style reports the affected cover during rendering.

## Draw a subject

1. Add a painter to the closest subject module, such as `vehicles.js`, `portraits.js` or `feathers.js`. Add its name to that module’s exported object. If it needs a new module, merge its object into `subjects` in `catalog.js`.
2. Draw within a 360 × 360 stage, centered near (180, 165). The compositor moves the entire stage down by 137 units for a top title and by one unit for a bottom title. Keep important details away from the first and last 30 units where the title or billing may overlap. Scenery can bleed past the stage.
3. Choose the setting from `backdrop()` in `places.js`. To add one, extend its switch and paint over the full sky. Leave room for the subject’s silhouette.
4. Select the name in `direction.js`, render a proof and run `node --test tests/covers.test.mjs tests/catalog.test.mjs`.

The painter receives the drawing helpers, the item’s inks and the selected subject name. This small example could go in a module’s exported registry under the name `pennant`.

```js
function pennant(a, p) {
  a.group(158, 169, -.12, () => {
    a.line(p.ink, 10, -63, 145, -63, -131)
    a.shape(p.base, 'M-63 -118 Q-9 -142 40 -99 L137 -77 34 -39 -63 -34Z', p.ink, 5)
    a.star(p.paper, 1, -86, 32)
    a.flare(p.spot, -63, -131, 13)
  })
}
```

`ink.js` supplies filled shapes, outlines, linear and radial gradients, clipping, transforms, halftone dots, flares and fitted type. The path shorthand supports absolute M, L, Q, C and Z commands. Extra coordinate pairs following M draw straight segments. Use `group()`, `clip()` and `fade()` for local state. Use `a.rand()`, `a.between(lo, hi)` and `a.pick(values)` for repeatable details. Scene variation, print wear, accent colors and typography have separate seeded streams. Keep clocks and ambient randomness out of the painters.

## Keep the color clue and type readable

The eight palettes are Blue, Red, Gold, Green, Purple, Black, Pink and Orange. `inks(item)` returns `ink`, `dark`, `mid`, `base`, `lit`, `paper` and `spot`. Keep the main image and title field in the assigned hue. Reserve the contrasting spot ink for highlights. Black covers depend on a large dark, low-chroma field. If a rare item has its title at the top, keep the upper right of the illustration clear for the foil seal. Bottom titles put the seal near the lower right of the scene.

`wrapTitle()` balances up to three complete lines. `titleLine()` provides the lettering styles and `word()` fits each line to a cap height and width with optional tracking, slant, outlines and depth. The billing includes a controller and player count for games, and a three-stripe studio mark for movies. The tests check the actual painted copy and bounds, repeatability, atlas isolation, opacity, tonal range, distinct prints and dominant shelf colors.

## Regenerate the game textures

`node tools/covers.mjs` rebuilds the individual WebP prints in `dist/covers/` and the shared atlas in `dist/textures/2.webp`. The first eight prints are 720 × 1080 and the rest are 360 × 540. The 4096 × 4096 atlas uses 24 columns and 16 rows of tiles about 171 × 256 in stock-number order. A case within reach is drawn from its individual print instead. See `prints.js`. Its current capacity is 384 rentals. More stock requires coordinating the atlas layout with the renderer.

The programmatic builder reuses existing individual prints by default. After changing artwork, catalog copy or fonts, use the direct command above or call `await covers(outputDirectory, false)` to refresh both the prints and the atlas.
