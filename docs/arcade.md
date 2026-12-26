# Arcade cartridges

The cabinet plays four original games. Each round starts immediately, lasts up to 60 seconds and awards 25 bonus points for each remaining second rounded up on a win. The host owns the selector, controller mapping, sound, high scores and replay.

## Playing a round

In a headset, grab a cabinet stick and steer it by hand. Tap a button or pull the trigger for action. Let go and walk away to quit. On the counter console, use the left thumbstick and either trigger. With tracked hands, pinch and move your left hand to steer and pinch your right hand for action. The purple button ejects the cartridge. After a break or reload, the red button starts a fresh round with the same cartridge. Completed high scores stay on the device.

On a flat screen, use the arrows or WASD and Space, or use the direction buttons and ACTION. Escape closes the player.

| Cartridge | Goal | Controls and scoring |
| --- | --- | --- |
| Grand Theft Shopping Cart | Bank 12 items at the getaway van along the north wall. | Steer in four directions or diagonally. Drive over sparkling tapes and patio sets. Carry up to three items. Hold action to boost through security. |
| Midnight Drop | Reach the night drop 3,660 meters away before the clock expires. | Tap left or right to change lanes. Hold to cross two lanes. Tap action to jump striped rails. Steer around red trucks, even during a jump. Mint tapes boost speed and build a score multiplier. |
| Butter or Bust! | Sell six tubs with six kernels each. | Move left and right under the falling snacks. Candy counts double. Hold action to raise the lid, then release it to catch food. Blocking burnt popcorn earns 75 points. Taking a direct hit spills up to two kernels from the open tub. |
| Splice Shift | Repair five tapes by linking the left reel to the right. | Move the mint cursor with the four directions. Tap action to rotate a guide clockwise. The gold ribbon shows the live path. After a few seconds without a turn, a sparkle suggests a tile. Any complete connection works. |

In **Grand Theft Shopping Cart**, bank a full cart for 150 extra points. A patio set is worth three times as much as a tape at the van. A hit returns the last item to its original spot. Each item only awards its pickup points once. Let the boost gauge refill or make a delivery to recharge it immediately.

Two shortcuts are worth finding. Drive north over the ramp beside the pretzel stand for a jump and a stunt bonus. Stop beside the fountain mime with at least 50 points and press action to pay him. He stops security for six seconds, once per round.

## Host integration

Import [the registry](../web/arcade/games.js) as an ES module. The exported `games` array contains `id`, `title` and `instructions` for each selector entry. Save high scores under the stable string ID. Use the array index when starting a game. An invalid index selects the shopping cart.

```js
import { createGame, games } from './arcade/games.js'

const index = 0
const selected = games[index]
const round = createGame(index, 1998)

function drawFrame(ctx, dtSeconds, buttons) {
  round.step(dtSeconds, buttons)
  round.draw(ctx, 640, 480)
  const event = round.cue
  round.cue = ''
  return { id: selected.id, event, score: round.score, over: round.over, won: round.won }
}
```

- Pass elapsed **seconds** and the current Boolean values of `left`, `right`, `up`, `down` and `action`. Missing buttons are released. Send held states every frame and release an action before the next tap. Consume the selector press before handing controls to a new game.
- For event-driven inputs, call `round.tap(name)` on each new press so even taps shorter than a host frame register. Pass the held state to `step` as usual. Call `round.release()` when the window loses focus to clear held and pending inputs.
- The [cartridge clock](../web/arcade/cartridge.js) advances at 60 fixed ticks per second. It buffers short presses between ticks and handles batched updates. To pause, stop calling `step` and resume with a fresh time delta. The default seed is 1. Passing the same numeric seed and inputs reproduces a round.
- Draw to a Canvas 2D texture at 320 × 240 or the default 640 × 480. The cartridge clips to its 4:3 viewport and restores the host transform and drawing settings. It needs no DOM, asset fetch, engine bindings or audio API. Load Press Start 2P at weight 400, Space Mono at 700 and Barlow Condensed at 900 in the host for the intended type.
- `score` is an integer. `over` and `won` are Booleans. Once `over` is true, stepping freezes. Store the result once and construct a fresh instance for replay.
- `cue` is a single optional event string. Read it after stepping, then clear it to `''`. The latest event wins if multiple events occur between reads. The cartridges use `move`, `action`, `coin`, `hit`, `bonus`, `win` and `lose`.

## Adding a game

1. Add a module under [web/arcade](../web/arcade/). Extend `Cartridge` and supply a stable ID, a short title and instructions that fit the selector.
2. Store all mutable state on the new instance. Advance the simulation in `update(keys)`. Each key holds 0 when released, 1 on a new press and the number of ticks since the press while held. Use `repeat(keys.left)` for discrete selection, `keys.left > 0` for continuous motion and `keys.action === 1` for a single tap. Use `this.random()` for seeded variation. Call `this.finish(true)` when the objective is met. The base class handles timeout.
3. Paint the full logical 320 × 240 frame in `paint(ctx)`. Drawing must leave game state and the random stream untouched. [The drawing helpers](../web/arcade/ink.js) include pixel stamps, text, a score and timer strip, and popups. Reserve the first 19 rows for the strip. Check that important information is readable at 1× and that hazards differ by shape as well as color.
4. Import your class into [games.js](../web/arcade/games.js) and append it to `cartridges`. Preserve existing IDs and order.
5. Add a winning controller and a test for the core mechanic in [arcade.test.mjs](../tests/arcade.test.mjs). The registry-wide tests automatically exercise both texture sizes, repeated draws, frame timing and idle losses.

This small example shows the module structure. A player must move the marker into the target and tap action.

```js
import { Cartridge, clamp, dt } from './cartridge.js'
import { gold, hud, ink, mint, rect } from './ink.js'

export class CuePoint extends Cartridge {
  static info = {
    id: 'cue-point',
    title: 'Cue Point',
    instructions: 'Move left or right into the gold zone and tap action.',
  }

  constructor(seed) {
    super(seed)
    this.x = 160
    this.target = this.random() < 0.5 ? 60 : 260
  }

  update(keys) {
    const direction = Number(keys.right > 0) - Number(keys.left > 0)
    this.x = clamp(this.x + direction * 90 * dt, 4, 316)
    if (keys.action === 1 && Math.abs(this.x - this.target) <= 10) {
      this.score += 100
      this.finish(true)
    }
  }

  paint(ctx) {
    rect(ctx, 0, 0, 320, 240, ink)
    rect(ctx, this.target - 10, 100, 21, 40, gold)
    rect(ctx, this.x - 3, 96, 7, 48, mint)
    hud(ctx, this, 'CUE POINT', mint)
  }
}
```

Run `node --test tests/arcade.test.mjs` from the project root after installing the project dependencies. The tests use `@napi-rs/canvas` and the bundled font packages. They exercise the cartridges without opening a browser, writing images or building the store.
