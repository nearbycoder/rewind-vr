# Storefront key art

[The finished painting](../public/images/storefront.png) is an opaque **900 × 400** PNG with a 9∶4 aspect ratio. Display it edge to edge with nearest-neighbor scaling. At 2×, the image fills 1800 × 800 pixels.

The left 387 pixels carry the dark maple canopy and distant shops. Keep title lettering and controls in that area. The storefront begins at x = 390. For a tighter crop, anchor around **(639, 192)**, or **71% across and 48% down**. The roof peaks at (755, 37), and the wet lot occupies the lower quarter. The painting includes droplets on the glass and ripples in the water. The falling rain, title and controls belong to separate layers.

## Regenerate

With the project's Node 22+ dependencies installed, run this command from the repository root.

```sh
node tools/storefront.mjs
```

The [generator](../tools/storefront.mjs) writes only `public/images/storefront.png`. Importing its `storefront()` function also lets a tool render a fresh canvas in memory. It needs no network access or prior game build.

## Paint layers

- [The pixel grid](../tools/storefront/pixels.mjs) rasterizes hard-edged shapes, color ramps and glints. Seeded streams keep the foliage, tapes, surface wear and ripples repeatable.
- [The street](../tools/storefront/street.mjs) establishes the twilight sky, wires and distant strip mall. [The projection](../tools/storefront/perspective.mjs) places the window frames and canopy on two walls sharing an eye line at y = 235.
- [The marquee](../tools/storefront/marquee.mjs) uses custom letter contours, an enamel rewind emblem and a two-reel cassette. [The windows](../tools/storefront/windows.mjs) layer glass and an individually drawn neon sign over [the shop interior](../tools/storefront/interior.mjs).
- The three posters reuse the game's own [cover illustrations](../web/art/covers.js) for *Jurassic Parking*, *Blood Circuit* and *Dial-Up Disaster*. The generator draws them in memory with the local project fonts and downsamples them onto the glass.
- [The pavement](../tools/storefront/pavement.mjs) samples the painted storefront, breaking its reflection into differently lit pools. [The bicycle and return bin](../tools/storefront/details.mjs) and [the coupe](../tools/storefront/coupe.mjs) sit over those reflections. [The lighting pass](../tools/storefront/light.mjs) spreads the brightest colors through the damp air and applies the final color steps.
