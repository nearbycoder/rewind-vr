# Campaigns, layouts, events and cursed tapes

This guide covers the parts of the shop that change how a whole shift plays. For individual items, see [rentals](catalog.md), [cover art](covers.md), [arcade games](arcade.md), [customers](regulars.md), [previews](trailers.md) and [sounds](sound.md).

## Add a campaign

A campaign is one entry in [content/campaigns.js](../content/campaigns.js). Append it to the `campaigns` array. It appears in the mode menu with its own save slot, on desktop and in the headset, and opens directly at `play.html?mode=your-id`. No Blood code is needed.

```js campaign
{ id:'summer-storm', name:'Summer Storm', mode:Mode.LAST, year:1996, cash:7000, copies:30,
  nights:3, quota:4, rent:-500, cashGoal:7600,
  events:[Incident.BLACKOUT, Incident.TORN, Incident.COINS],
  line:'Three nights on a flickering fuse.', goal:'Finish the third night with $76 in the till.' },
```

| Field | Meaning | Range |
| --- | --- | --- |
| `id` | Permanent save key and URL. Never rename a published ID. | lowercase, digits, hyphens |
| `mode` | Which rule set to use. See below. | `Mode.*` |
| `year` | First year. Later releases are hidden. | 1988 to 2012 |
| `cash` | Opening balance in cents. | 0 to 999999 |
| `copies` | Titles on the shelf at the start. | 10 to 1536 |
| `nights` | Shifts before the ending. | 1 to 100 |
| `quota` | Visits per shift. Leave it out for a quota that grows over time. | 0 to 30 |
| `rent` | Added to nightly overhead in cents. Negative values help the player. | −2000 to 3000 |
| `cashGoal` | Win if the till holds this much on the last night. | 0 to 990000 |
| `events` | Incidents that may be drawn. Leave it out to allow all of them. | `Incident.*` except `QUIET` and `FOOTAGE` |

`Mode.CAREER`, `Mode.LAST` and `Mode.MIDNIGHT` suit most custom campaigns. Career opens with the guided first visit. Last starts with the DVD department and extra floor space. Midnight brings the night owls, opens in a power cut and keeps the same year throughout. In the others, each Friday stands for a year.

Run `npm test`. It checks the ranges above with readable messages, starts every campaign in the compiled game and plays the example on this page to its ending.

## Change the store layout

[content/layout.js](../content/layout.js) holds the racks and the seated viewpoints. Positions are `[x, y, z, yaw in degrees]` in metres. The clerk starts at the origin facing −Z.

1. Edit a rack’s pose, columns or rows. A rack holds at most 160 cases. Set `island:true` for freestanding shelves that need spines on the back.
2. Move the matching station so a seated player can still read the shelf. A station about two metres away works well.
3. Run `node tools/layout.mjs` to regenerate [game/layout.blood](../game/layout.blood). The build fails if you forget.
4. Run `npm test`, then walk the result at `play.html?tour=1`.

`label` ties a rack to its genres in `rack_for` in [game/motion.blood](../game/motion.blood). Keep labels 1 to 8 unless you change both. Each case adds three instances, so check `play.html?stats` before and after a large change.

## Add an incident

1. Append a name to `Incident` in [content/contract.js](../content/contract.js) and run `node tools/schema.mjs`. Never reorder existing names, since saves store the number.
2. In [game/incidents.blood](../game/incidents.blood), set up the problem in `Store.incident` and accept the fix in `Store.resolve`. Widen the range check in `Store.read` in [game/bridge.blood](../game/bridge.blood) and the event mask limit in `Store.start`.
3. Add its title and description to `incidents` in [web/game/dialogue.js](../web/game/dialogue.js) and its choices to `incident` in [web/game/office.js](../web/game/office.js). The desktop and headset panels share those choices.
4. Give the player a way out. An incident must be solvable or ignorable with no money and no upgrades.
5. Add a test in [tests/simulation.test.mjs](../tests/simulation.test.mjs).

To change the era headlines, edit `era` in [content/campaigns.js](../content/campaigns.js). Demand for each format over time lives in `Store.settle` in [game/market.blood](../game/market.blood). The economy test plays every long campaign three ways, so run it after touching a number there.

## Change the cursed tapes

[content/nightmare.js](../content/nightmare.js) holds the three reels. You can change the words, the source movie (`id`) and the correct panel (`answer`, counted from the left starting at 0) without Blood. Run `node tools/schema.mjs` afterwards.

The sets inside the tapes are built by level in [game/afterhours.blood](../game/afterhours.blood). They are created the first time a player steps through and never in other modes. A fourth reel also needs its own set and wider checks on `spooky` and `realm`.

[game/haunting.blood](../game/haunting.blood) controls what changes in the shop between tapes. Its one rule is that nothing moves in view. Use `unseen` for both the old and the new place, and undo everything when the mode isn’t `M_NIGHTMARE`. The figure that watches follows the same rule. `haunt_spot` lists where it may stand, farthest first, two places for each tape.

## Add a piece of equipment

1. Build it from the helpers in [game/fixtures.blood](../game/fixtures.blood). [game/shop.blood](../game/shop.blood) has compact examples such as the modem and the gumball machine.
2. Append a `Spot` to [content/contract.js](../content/contract.js), regenerate the schema and call `r.zone(Z_YOURS, pose, size)`. The zone makes it reachable by mouse, controller ray and pinch.
3. Handle the spot in [web/game/physical.js](../web/game/physical.js). If it changes the ledger, add an `Action` and implement it in `Store.devices`.
4. List it in `deviceList` in [web/game/menu.js](../web/game/menu.js) so a seated player can use it without reaching.
5. Animate moving parts in `Room.animate` and choose a cue from the [sound library](sound.md).
