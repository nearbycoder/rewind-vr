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

## Add to the store

Titles, covers, arcade games and whole campaigns are plain JavaScript. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

[How it works](docs/architecture.md) · [Campaigns, layouts, events and tapes](docs/campaigns.md) · [Catalog](docs/catalog.md) · [Covers](docs/covers.md) · [Previews](docs/trailers.md) · [Regulars](docs/regulars.md) · [Arcade cartridges](docs/arcade.md) · [Sound library](docs/sound.md) · [Native builds](docs/native.md) · [Engine provenance](vendor/blood-xr/README.md)

## Headset status

The game is playable in WebXR browsers. Controllers, hand tracking and seated play are tested with emulated Quest 3 and Android XR devices. It has not been measured on a physical headset yet, so the 90 FPS target is unconfirmed. If you try it, please [tell us how it went](https://github.com/nearbycoder/rewind-vr/issues/new/choose).

## License

[MIT](LICENSE). The engine and fonts retain their respective licenses. The original stories, art and games are fictional.
