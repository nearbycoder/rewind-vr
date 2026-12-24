# Rental catalog

[The catalog module](../content/catalog.mjs) exports `catalog`, `genres` and `colors` as plain arrays. It runs without dependencies, network access, a build step or a random seed. Every title, pitch, customer clue and staff note is written for a particular rental. The actors, including game voices and documentary hosts, are fictional.

IDs are permanent. Use `catalog[id]` for a lookup. Filter or sort a copy for a display, since changing the order of the shared array breaks those lookups. The genre and color lists also have a fixed order for consumers that use numeric indices.

The first 384 rentals include 288 movies and 96 games. Each genre has 32 entries and each cover color appears 48 times. There are 137 releases by the end of 1988, including 35 games, 13 Family titles and 19 rare copies. Both formats get new releases every year from 1981 through 2012.

## Add a rental

1. Find the next unused ID at the end of `catalog`. The first addition is 384. Leave existing IDs alone, even when replacing a typo or moving a row.
2. Open the matching genre file in [content/titles](../content/titles/). For example, add the following row inside the array in [mystery.mjs](../content/titles/mystery.mjs) for a mystery movie.
3. Set `expectedSize` in [the catalog tests](../tests/catalog.test.mjs) to the new total. Keep the first-edition checks scoped to the original 384 records.
4. From the repository root, run `node --test tests/catalog.test.mjs`. Rebuild any generated game data or covers that use the catalog before shipping.

```js
[384, 1993, "PG", "The Postmark on a Peach",
  "A fruit seller notices a postmark on every peach in a stolen shipment. One stamp is dated next week.",
  "Somebody mailed the fruit without a box. The grocer takes a magnifying glass to the fuzzy part.",
  "I thought the fruit was a gag until the detective asked for a scale."],
```

The seven columns are ID, year, rating, title, description, hint and staff note. The file determines the genre. Choose a year from 1981 through 2012 and a rating from the appropriate row.

| Shop ratings | Resulting kind | Meaning of `length` |
| --- | --- | --- |
| G, PG, PG-13, R | `movie` | Minutes |
| E, T, M | `game` | Levels |

Keep the pitch to one or two sentences. Give the customer one vivid detail they half remember, such as a prop, a sound or a way to lose a level. Check that the detail points to this rental without saying its title. Write a first-person staff opinion of at most 130 characters. A clerk can dislike the ending, love a minor character or have a story about a disastrous two-player session.

## What the generator supplies

[The first 32 counter picks](../content/titles/counter.mjs) have hand-selected dates, cast lists, popularity scores, scarcity, colors and lengths. The rest use the row's ID and a separate label for each generated choice. Reordering rows or editing dialogue leaves unrelated metadata intact.

- `released` is a UTC calendar date in `YYYY-MM-DD` form. Generated movies open on Fridays and games arrive on Tuesdays.
- `cast` lists two or three distinct members of a recurring company. Changing the size or order of the company can recast existing titles. Check the staff notes that mention performers by name if you change the roster.
- `popularity` is an integer from 1 to 100. Movie lengths vary by genre. Game lengths range from 8 to 60 levels.
- Starting at ID 32, each batch of eight consecutive IDs has one `rare` copy and a shuffled set of eight `color` values. An incomplete batch can be filled later without changing its existing entries.

Treat the generator labels and the order of the cover palette as part of the published data. Changing either can alter existing rentals even when their IDs stay the same.
