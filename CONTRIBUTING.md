# Contributing

New tapes, regulars, cartridges and whole campaigns are welcome. Small fixes are too.

## Set up

You need Node 24, Clang and LLD with `wasm-ld`. Chrome is needed for the browser tests.

```sh
tools/install-blood.sh
export PATH="$HOME/.blood/bin:$PATH"
npm ci
blood pkg fetch
npm run build
npm start
```

Open the address it prints. After editing, run `npm run build` again and reload.

## Pick something to add

| I want to add | Start here | Needs Blood? |
| --- | --- | --- |
| A movie or video game | [Catalog](docs/catalog.md) | No |
| Cover artwork | [Covers](docs/covers.md) | No |
| An animated preview | [Previews](docs/trailers.md) | No |
| An arcade game | [Arcade](docs/arcade.md) | No |
| A campaign | [Campaigns](docs/campaigns.md#add-a-campaign) | No |
| A store layout | [Layouts](docs/campaigns.md#change-the-store-layout) | Generated |
| Words for a regular | [content/people.js](content/people.js) | No |
| A new character model | [Regulars](docs/regulars.md) | Yes |
| A random event | [Incidents](docs/campaigns.md#add-an-incident) | Yes |
| A cursed tape | [Tapes](docs/campaigns.md#change-the-cursed-tapes) | For new sets |
| Retro equipment | [Equipment](docs/campaigns.md#add-a-piece-of-equipment) | Yes |
| A sound | [Sound](docs/sound.md) | No |

[How the shop fits together](docs/architecture.md) explains the code.

## Keep it original

Everything on the shelves is invented. Don’t use real films, games, actors, studios, logos, store chains or samples, and don’t trace existing artwork. Parody of a genre is fine. A renamed copy of one movie isn’t. Only submit work you made and can release under the [MIT license](LICENSE). Say so in the pull request if you used a generator.

Horror stays in Analog Nightmare. The other modes should be safe for someone who only wants to file tapes in the rain.

## Make it comfortable

- Every action needs a button that works from a seat. Physical gestures are an extra.
- Don’t move the player’s view without their input.
- Tell things apart by shape or words as well as color.
- Text in the headset should be readable at arm’s length.

## Before you open a pull request

```sh
npm run test:blood
npm run build
npm test
npm run test:e2e
```

Add a test for new rules. Include a screenshot for anything visible. If you tried it in a headset, say which one. That is especially useful, because the automated tests can only emulate them.

Please be kind in reviews and issues.
