# Animated rental previews

The shop TV and the website share [one Canvas 2D renderer](../web/cinema/trailers.js). Each of the first eight rentals has its own 24-second trailer. The remaining rentals get five animated shots built around the [catalog](catalog.md) record. Every first-edition preview has a custom opening line and an illustrated prop.

## Paint a frame

This example uses imports relative to the repository root. The player passes in `tvContext`, the 2D context for its screen.

```js
import { drawTrailer, duration } from './web/cinema/trailers.js'
import { catalog } from './content/catalog.mjs'

function paintScreen(ctx, id, seconds) {
  drawTrailer(ctx, catalog[id], seconds, 320, 240)
}

paintScreen(tvContext, 0, 12.49)          // Car meets dinosaur
paintScreen(tvContext, 0, duration - 2.5) // Title card
```

Pass elapsed **seconds** directly from the player. The renderer wraps forward and backward at `duration` (24 seconds). It rounds to the nearest microsecond after wrapping and treats a nonfinite clock as zero. Every frame is independent. Scrub by setting the clock, pause by keeping it fixed, and skip frames whenever the display is busy. **21.5 seconds** gives a settled title card for every rental.

The frame fills the local rectangle from `(0, 0)` to `(width, height)`. Dimensions default to 640 × 480. Use a 4:3 rectangle such as 480 × 360 or 320 × 240 to preserve proportions. Nonpositive or nonfinite sizes do nothing. The renderer honors the current transform and clip, saves and restores drawing state, and replaces the current path. Finish any pending path before calling it.

The host supplies a modern 2D context with `roundRect` and paints any CRT overlay afterward. It also owns playback, texture uploads and sound. The module needs no DOM, image files, runtime packages or network access. For matching typography, load Barlow Condensed 900 and 700, Barlow 700, Space Mono 700 and Press Start 2P 400 before the first draw. System fallbacks also work. Repaint a paused frame if the fonts finish loading later.

On the [shop TV](../web/game/electronics.js), the transport label occupies roughly `(25, 25)` through `(251, 77)` in 640 × 480 stage coordinates. Keep essential words and facial expressions clear of this corner.

## Cue sheet

All times below are seconds from the start of a loop. Use the title column for the cut into the end card.

| ID | Rental | Visual beats | Title |
| ---: | --- | --- | ---: |
| 0 | Jurassic Parking | Chase at 6.75, stomp at 12.49, ticket at 14.80 | 19.15 |
| 1 | Dial-Up Disaster | Typing at 3.50, upload at 7.30, phone at 10.25, handset lifts at 11.23, Earth saved at 15.75 | 19.30 |
| 2 | The Last Rewind | News at 3.40, rewind button at 10.89, new headline at 12.65, live feed at 15.78 | 19.60 |
| 3 | Mall Cop: Maximum Security | Train at 6.85, pursuit at 10.30, jump at 13.20, Jail Express at 15.95 | 19.54 |
| 4 | My Dad Is a Robot | Switch sparks at 2.06, stuck in the door at 6.07, dad joke at 12.91, dance at 16.32 | 19.72 |
| 5 | Blood Circuit | Heist at 3.40, bicycle chase at 9.60, barrier starts opening at 15.84, escape at 16.52 | 19.96 |
| 6 | Grand Theft Shopping Cart | Race at 3.50, floor buffer at 7.86, fountain jump at 11.97, style points at 14.31, discount at 16.08 | 19.62 |
| 7 | Y2K: The Final Countdown | Phone at 5.60, formula at 12.29, Enter key impact at 16.06, midnight at 17.00 | 19.90 |
| 8+ | Shelf previews | Opening line at 0, first story beat at 3.45, insert at 9.55, cast at 15.60 | 19.50 |

## Add a rental or a shot

New catalog entries work automatically. Keep the numeric ID stable. The [preview director](../web/cinema/preview.js) chooses the genre palette, splits the pitch at a natural pause and gives games a controller in the credits. Unknown genres use Adventure. For a little more character, add an optional `[propName, openingLine]` pair to [hooks.js](../web/cinema/hooks.js), keyed by ID. For example, the mystery rental in the catalog guide could use `384: ['letter', 'Next week came by mail.']`.

The `illustrators` map in [props.js](../web/cinema/props.js) lists the available artwork. Draw a new prop around the origin inside a roughly 200 × 200 box. [sets.js](../web/cinema/sets.js) supplies the genre backgrounds and inserts. Register an individual first story shot in `counterShots` in [counter.js](../web/cinema/counter.js) to replace that background. Leave the lower 110 stage units clear for two lines of captions.

For a full trailer, add a sibling module and register its exported draw function by ID in `reels` in [trailers.js](../web/cinema/trailers.js). Use the next unused catalog ID directly, for example `reels[384] = postmark`. The [drawing helpers](../web/cinema/ink.js) include a shot sequencer.

```js
import { sequence } from './ink.js'

// Define each shot as a function of (p, t, u, item).
const cuts = [[4, arrival], [9, clue], [15, pursuit], [19, payoff], [24, title]]
export const postmark = (p, time, item) => sequence(p, time, cuts, item)
```

Each pair holds an exclusive end time and a draw function. Put the pairs in increasing order and end at 24. In a shot, `t` is the local time in seconds and `u` is the fraction of the shot elapsed. Start with an opaque background such as `p.wash('#091a3b', '#cb5242')`. Draw in 640 × 480 coordinates with `p` or its native context `p.c`. In line and polygon paths, use flat x and y pairs for straight segments, nested arrays of four numbers for quadratic curves and six for cubics. Use `noise(integerSeed)` for repeatable variation. Derive motion from time so a seek never needs the previous frame.

## Check the result

Run `node --test tests/trailers.test.mjs` from the repository root with the development dependencies installed. The [tests](../tests/trailers.test.mjs) render into memory, check seeks, motion, opacity, transforms, clipping and title cards, and compare preview captions and billing with the catalog. When adding a full trailer, include its ID in the featured checks and skip the shelf-specific copy assertions for that ID. Review the smallest display with the host's scanlines enabled, especially during fast camera moves and at caption changes.
