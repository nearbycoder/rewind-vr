<img src="assets/icon.svg" width="72" height="72" alt="">

# Be Kind, Rewind

[Play now](https://nearbycoder.github.io/rewind-vr/play.html) · [Browse the catalog](https://nearbycoder.github.io/rewind-vr/) · [Tour the store](https://nearbycoder.github.io/rewind-vr/play.html?tour=1)

**Run the last good video store in town.** An open-source retail game built with [Blood](https://blood-lang.org) and [Blood XR](https://github.com/nearbycoder/blood-xr).

The rain is coming down sideways. The return slot is jammed. Someone has just brought back a horror tape in a box marked *Aerobics for Seniors*. The shift is yours.

## Inside the shop

- Run a rental counter through the VHS boom, the arrival of DVD and the decline of physical media.
- Pick movies for neighborhood regulars, scan cases, process returns, fix mechanisms and rewind tapes.
- Browse 384 fictional releases, complete with illustrated covers, hand-written stories, reviews and an original cast.
- Play four original arcade cartridges. Investigate a cursed recording in a completely separate horror campaign.

## Development

The game runs the same compiled Blood simulation in the browser and in the integration tests.

Use Node 24, Blood 0.0.19, Clang and LLD with `wasm-ld`. The [Blood installer](https://github.com/anomalyco/blood/tree/HEAD/tools/install) supports Apple silicon macOS and 64-bit Linux.

```sh
tools/install-blood.sh
export PATH="$HOME/.blood/bin:$PATH"
npm ci
blood pkg fetch
npm run build
npm run test:blood
npm test
npm run test:e2e
npm start
```

The shared contract lives in [content/contract.js](content/contract.js). Regenerate it with `node tools/schema.mjs`. Change the aisle plan in [content/layout.js](content/layout.js), then run `node tools/layout.mjs`.

[Catalog](docs/catalog.md) · [Arcade cartridges](docs/arcade.md) · [Sound library](docs/sound.md) · [Engine provenance](vendor/blood-xr/README.md)

## License

[MIT](LICENSE). The engine and fonts retain their respective licenses. The original stories, art and games are fictional.
