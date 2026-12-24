# The regulars

The shop has twelve kinds of visit and thirteen people. The pair at the counter shares one customer ID. Each person has a silhouette, a hand pose and a detail that tells a story even when the counter hides most of their clothes.

## Calling the cast

Create one `Cast` during setup and keep it with the world that owns its entities. Call `pose` once per frame, including frames when the counter is empty.

```blood
let cast = Cast.new(mut w)
let feet = math.Vec3.new(-0.1, 0.0, -1.35)
cast.pose(mut w, who, feet, f.head.pos, f.time, talking, mood)
```

Both positions are in world metres. The resting direction is +Z. Supply the player's world-space eye position and absolute time in seconds. Pass `-1` for an empty counter. Other IDs outside the public range also hide the cast. Mood ranges from grumpy (`-1`) through each regular's resting expression (`0`) to delighted (`1`).

At the standard desk height, use the floor anchor in the example. When the desk rises, place the customer slightly farther back to keep sleeves and fingertips clear. For the shop's vertical desk offset in metres, use `-1.35 - std.f32.clamp(desk, 0.0, 0.11)` as the anchor's Z coordinate. Leave Y on the floor.

`Cast.new(mut w, 3)` makes room for three visits at once. Pass a stage from 0 to 2 as the next argument to `pose`, then a `Walk` with a heading, a stride that grows by π with each step, and a gait from 0 (standing) to 1. [visitors.blood](../game/visitors.blood) does this for the shop.

The hands, cards and tapes are costume pieces. They never intercept selection rays, modify stock or trigger gameplay. The caller owns the customer interaction zone, dialogue and timing. Speech animates the mouth, brows, nods and gestures. The couple takes turns talking and looking at each other.

`Walk` also takes reactions, each from 0 to 1: `cheer` hops with both hands up, `nod` and `shake` move the head, and `wave` lifts a hand. `Visitors.feel` in `visitors.blood` starts them when a pick is right, a pick is wrong or somebody says goodbye.

## What happens to them

Each regular has a story in [content/stories.js](../content/stories.js), told one page a visit. A page is a pair of lines: one on the way in, one on the way out. `word` is the gossip in between. It shows up on the notepad and in the closing report, so there is something to look forward to next Friday.

On visit number `giftAt` they leave a keepsake. It lands on the counter, then goes on the shelf behind it for good. The models are in `keepsake` in [game/delight.blood](../game/delight.blood). Pages, gossip and keepsakes all follow from the visit count that every save already holds, so old saves pick up their stories where they are.

[tests/regulars.test.mjs](../tests/regulars.test.mjs) checks that each line fits its bubble and that nobody repeats themselves.

## Who turns up

The numbers below come from an isolated Blood XR frame with all parts in view. Draws count the cast's instanced mesh and material groups. Triangle counts are per view.

| ID | Customer and identifying details | Instances | Draws | Triangles |
| --- | --- | ---: | ---: | ---: |
| 0 | The anxious horror fan clutches a membership card. Freckles dot his cheeks and a little ghost peeks over the strap of his backwards cap. | 132 | 7 | 16,456 |
| 1 | The tired parent grips a takeaway coffee and a bag strap. Gold hoops frame heavy eyelids beneath a curly bun and pink scrunchie. | 141 | 8 | 18,116 |
| 2 | The cinephile holds a repertory ticket and considers a reply under a tilted beret, round frames and a pencil moustache. | 119 | 8 | 15,164 |
| 3 | The habitual nonrewinder shrugs over a cassette with one full reel. A pager hangs from a bright shell jacket. | 118 | 8 | 14,988 |
| 4 | The weekend gamer rocks a two-button controller beneath oversized headphones, a boom mic and purple spikes. | 141 | 8 | 17,282 |
| 5 | The customer who remembers only a cover color fans out five swatches. Crossed barrettes and diamond earrings match the chips. | 133 | 7 | 16,548 |
| 6 | The documentary buff points to connections on a spiral pad. A tiny flying saucer sits above the bill of a field cap. | 146 | 8 | 19,012 |
| 7 | The bickering pair, one in a coral blazer and the other in a striped rugby shirt, exchange glances and open-palmed objections. | 205 | 7 | 27,484 |
| 8 | The collector wears pearls and teal glasses and holds a gilt reel case in white gloves. | 130 | 8 | 15,704 |
| 9 | The years-late customer peers over low reading glasses and offers a folded receipt and a few coins. | 125 | 8 | 16,232 |
| 10 | The stranger wears a broad plum hat and a raised trench collar, presenting a letter with a wax seal. | 103 | 8 | 13,244 |
| 11 | The night owl wears a moon-patch knit cap over two braids and nurses a soda through a bent straw. | 145 | 7 | 18,628 |

## Implementation notes

- `Cast.new` builds nine static primitive meshes, three opaque materials and a pool of 205 unpickable world entities for each stage. Packed per-instance color lets different outfits share draws. The module leaves the world's lighting, rig and other objects alone and loads no textures or audio.
- `actor_style` holds each palette and proportions. The construction helpers use millimetres, RGB hex colors and degrees in roll, yaw, pitch order. `anchor` selects a joint and an optional local transform for subsequent parts.
- `actor_pose` evaluates joint transforms on the stack. Standing, the shoes stay planted while the trousers follow the moving jacket hem. Walking, both legs swing from the hip and the leading foot lifts. Each arm bends toward its hand target. A two-handed prop and its grip points use one transform so they stay together as the object tips.
- `actor_expression` handles gaze, blinks, brows and speech. The eyes use layered painted ovals with a dark lash that remains when the lids close. The second partner has internal model index 12. Customer 7 places the two floor anchors 0.27 m to either side of the supplied position.
- Only a change of customer reassigns meshes, tints and visibility. The regular pose path updates positions, rotations and scales in the existing pool.

Run `blood test game -k regulars` to check the draw and triangle limits, warm-frame heap allocations, selection rays, anchor translation, blinks, mood changes, dialogue turns and hiding the second partner. The tests live alongside the implementation in [regulars.blood](../game/regulars.blood).
