# How the shop fits together

One Blood package holds the rules and the 3D world. A thin JavaScript host gives it a screen, sound, storage and an XR session.

```
content/   Plain data: titles, people, campaigns, layout, tapes, shared constants
   │  tools/schema.mjs and tools/layout.mjs generate Blood source
game/      Blood: rental ledger, economy, incidents, hands, the room and its cast
   │  compiled to game.wasm. The same package builds natively for macOS and Android ARM64
web/engine Host: Blood XR frame loop, WebGL2, WebXR input, saves, audio
web/game   Commands, dialogue and menus, shown as HTML or on the office PC
web/arcade, web/cinema, web/art   Canvas games, previews and cover painting
```

## One set of rules

Every input ends in `Store.act(op, x, y)` in [game/transactions.blood](../game/transactions.blood). A mouse click, a controller squeeze, a pinch, a keyboard shortcut and a tape pushed into a deck all send the same command. It returns a `Note` code that says what happened. The page never edits the ledger directly.

The ledger is a flat list of 32-bit integers. [content/contract.js](../content/contract.js) names each field for both languages. A save is that list plus a version number. `Store.read` in [game/bridge.blood](../game/bridge.blood) checks every value before it replaces the live game, so a damaged or edited save is refused.

- Money is in cents. Timers use tenths of a second. There is no floating point in the rules.
- Random draws come from the seed in the ledger. The same seed and commands replay the same shift.
- The clock advances at 10 Hz whatever the display rate.
- Append new fields and constants. If you change or reorder saved fields, raise `schemaVersion`.

## A frame

1. [web/engine/host.js](../web/engine/host.js) writes head, hand and pointer poses into the Blood XR input buffer.
2. `update` in [game/main.blood](../game/main.blood) advances the clock, moves the player, animates the room and finds what the player is pointing at.
3. The host reads the target back through `store_signal`. [web/game/runtime.js](../web/game/runtime.js) turns it into a command.
4. Blood XR draws the instance list. Flat and XR views share it.

## Two hands in a headset

[game/clerk.blood](../game/clerk.blood) runs both hands: what they hold, what they touch and where things land. It never changes the ledger. It reports a `Deed` such as `SCAN`, `OUT` or `PAY`, one a frame, through `store_signal`. `perform` in [web/game/clerk.js](../web/game/clerk.js) turns each one into the action a mouse click would send. `Clerk.supply` then makes the counter agree with the ledger, so a refused action puts the object back.

- To add something to pick up, give it an `Item` number in [content/contract.js](../content/contract.js), a body in `stock_room` and a rule in `let_go`.
- To add a button, push a `Z_BUTTON` zone in `Desk.new` and handle its `Key` in `press`.
- `notepad`, `speech` and `label` in `clerk.js` write the notepad, the customer’s bubble and the line above the hand.
- [tests/e2e/hands.mjs](../tests/e2e/hands.mjs) moves emulated hands in metres, with an arm’s-length limit, and fails if a menu opens during the job.

## Showing a new clerk the job

`Clerk.lesson` in [game/delight.blood](../game/delight.blood) works out the next step from what is on the counter and in the hands, so there is no script to fall out of step. A gold arrow points at the thing and `Clerk.teach` keeps it there until the step is done. The words are in [web/game/lessons.js](../web/game/lessons.js), under the same code numbers. Once a part of the job has been done, its bit is set in `settings.learned` and the arrow only returns after a long pause. Turning off hints turns it off. The horror campaign never shows it.

The same file holds what happens when something goes well: the paper stars, the bulbs over the counter TV that count the streak, and the keepsakes.

## People, light and sound

[game/visitors.blood](../game/visitors.blood) walks customers in from the street or out of the aisles, stands them at the counter and sees them out. One more person browses the shelves. The ledger still decides who is next. In a headset, nothing is laid on the counter until the customer gets there. The flat game never waits for them.

- Routes are short lists of points in `arrive`, `leave` and `browse`. If you move a rack, check them.
- `Room.lamps` in [game/motion.blood](../game/motion.blood) strikes the ceiling tubes row by row when the shop opens. The shader mirrors the same tubes in anything glossy, from their fixed grid in `tubes()` in [shaders.js](../vendor/blood-xr/host/gl/shaders.js). If you move the lights, move the grid.
- Hands and held things rest on the counter and the office desk instead of passing through. `surface` in `clerk.blood` knows only those two tops.
- `store_sense` reports what can be heard and felt: footsteps, door bells, landings, knocks, lights. [web/game/senses.js](../web/game/senses.js) turns it into sound and haptics. Counters only go up, so a slow frame loses nothing.
- [web/engine/sound.js](../web/engine/sound.js) places equipment sounds in the shop with a small room echo. Customer voices, footsteps and knocks are synthesized. [Eva](../web/game/eva.js) pairs recorded lines with captions and [the radio](../web/engine/radio.js) lowers the music under speech. See the [sound library](sound.md) for cues and levels. A new machine needs a line in `spots`.

## Light, rain and dread

There is no shadow pass and no light map. `v_lamps` in [shaders.js](../vendor/blood-xr/host/gl/shaders.js) works out all of the shop's light once per vertex: pools under the ceiling tubes, darker corners and shelf feet, the arcade, the snack bar, the counter screen, the neon and the street. Large flat surfaces are cut into many squares (`Kit.field`, `Kit.strip`) so that the pools have somewhere to land.

- `Room.light` in [game/motion.blood](../game/motion.blood) reuses the engine's single lamp to carry the changing part: the brightness of each row of tubes, lightning, and `dread`. The host sends none of it while the lamp's reach is 0.
- `street()` in the same shader draws the view through the wet window: drops, two lanes of cars, a stuttering sign.
- [web/game/weather.js](../web/game/weather.js) flashes, then plays the thunder later. It is two soft pulses, never a strobe, and gentler when the system asks for reduced motion.
- `Room.watch` in [game/haunting.blood](../game/haunting.blood) puts a figure in the shop on a horror shift only. It arrives out of view, leaves once it has been looked at, and never touches the ledger.
- [web/engine/air.js](../web/engine/air.js) synthesizes the building hum and horror ambience and filters the recorded rain.

## Sharp covers

The shelves share one 4096 × 4096 atlas. A case in the hand needs more than that, so [web/game/prints.js](../web/game/prints.js) keeps the seven covers within reach at full size in textures 25 to 31, uploads at most one a frame, and tells the game which titles they are. `Kit.cover` uses the shelf picture until the print has arrived.

## Keeping it fast

Objects share a few meshes and materials and are drawn as instances. All shelf covers come from one atlas and all hanging posters from one sheet. Screens in the store redraw at reduced rates and only when they are nearby or in use. The security monitor draws a floor plan from positions, so it never renders the room twice. A headset session asks for 90 Hz and lowers its resolution when it can’t keep up.

`play.html?stats` shows frame time, draws, instances and triangles.

## Tests

| Command | What it covers |
| --- | --- |
| `npm run test:blood` | Rules, scene limits and property tests inside Blood |
| `npm test` | The compiled game played through full careers, plus content, covers, previews, arcade games and sound |
| `npm run test:e2e` | The production build in Chrome with mouse, touch and emulated Quest 3 and Android XR headsets |
| `SLOW=1 CI=1 npm run test:e2e` | The same without a graphics card, at the few frames a second a shared build machine manages |
| `PART=1/3 node --test tests/e2e/xr.test.mjs` | A third of the headset tests. The build machines run the three parts side by side |
| `npm run test:native` | The native build matching WebAssembly frame by frame, and Android linking when an NDK is set |

Every push to `main` runs all four and publishes the site only if they pass. See [native builds](native.md) for what remains before an installable headset app.
