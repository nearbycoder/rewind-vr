import assert from "node:assert/strict";
import test from "node:test";
import { catalog, colors, genres } from "../content/catalog.mjs";

const expectedSize = 384;
const firstEdition = catalog.slice(0, 384);
const movieRatings = ["G", "PG", "PG-13", "R"];
const gameRatings = ["E", "T", "M"];

function words(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

test("the catalog has stable array indices and ordered genre and color keys", () => {
  assert.deepEqual(genres, [
    "Action", "Comedy", "Horror", "Family", "Sci-Fi", "Drama",
    "Mystery", "Documentary", "Adventure", "Sports", "Arcade", "Strategy",
  ]);
  assert.deepEqual(colors, ["Blue", "Red", "Gold", "Green", "Purple", "Black", "Pink", "Orange"]);
  assert.equal(catalog.length, expectedSize);
  assert.deepEqual(catalog.map(item => item.id), Array.from({ length: expectedSize }, (_, i) => i));
});

test("the counter display keeps its titles, box colors and opening stock", () => {
  assert.deepEqual(catalog.slice(0, 8).map(item => [item.title, item.color, item.kind]), [
    ["Jurassic Parking", "Gold", "movie"],
    ["Dial-Up Disaster", "Blue", "movie"],
    ["The Last Rewind", "Purple", "movie"],
    ["Mall Cop: Maximum Security", "Red", "movie"],
    ["My Dad Is a Robot", "Green", "movie"],
    ["Blood Circuit", "Pink", "movie"],
    ["Grand Theft Shopping Cart", "Orange", "game"],
    ["Y2K: The Final Countdown", "Black", "movie"],
  ]);
  assert.match(catalog[0].description, /dinosaur.*suburban mall/i);
  assert.match(catalog[1].description, /hacker.*56kbps/i);
  assert.match(catalog[2].description, /cursed VHS.*tomorrow/i);
  assert.match(catalog[6].description, /open-world mall/i);
  assert.match(catalog[7].description, /save humanity.*spreadsheet/i);
  const display = catalog.slice(0, 32);
  assert.ok(display.every(item => item.released < "1998-01-01"));
  assert.equal(display.filter(item => item.kind === "game").length, 8);
  assert.equal(new Set(display.map(item => item.genre)).size, genres.length);
});

test("all records have valid metadata, dates, cast lists and playable lengths", () => {
  for (const item of catalog) {
    const label = `#${item.id} ${item.title}`;
    assert.ok(genres.includes(item.genre), label);
    assert.ok(colors.includes(item.color), label);
    assert.ok(["movie", "game"].includes(item.kind), label);
    const ratings = item.kind === "movie" ? movieRatings : gameRatings;
    assert.ok(ratings.includes(item.rating), `${label} has an incompatible rating`);
    assert.ok(Number.isInteger(item.year) && item.year >= 1981 && item.year <= 2012, label);
    assert.match(item.released, /^\d{4}-\d{2}-\d{2}$/, label);
    const date = new Date(item.released);
    assert.equal(date.getUTCFullYear(), item.year, label);
    assert.equal(date.toISOString().slice(0, 10), item.released, label);
    if (item.id >= 32) assert.equal(date.getUTCDay(), item.kind === "game" ? 2 : 5, label);
    assert.ok(Number.isInteger(item.popularity) && item.popularity >= 1 && item.popularity <= 100, label);
    assert.equal(typeof item.rare, "boolean", label);
    assert.ok(Number.isInteger(item.length) && item.length > 0, label);
    if (item.kind === "game") assert.ok(item.length >= 8 && item.length <= 60, label);
    else assert.ok(item.length >= 60 && item.length <= 150, label);
    assert.ok(Array.isArray(item.cast) && [2, 3].includes(item.cast.length), label);
    assert.equal(new Set(item.cast).size, item.cast.length, label);
    for (const name of item.cast) assert.match(name, /^\S+(?: \S+)+$/, label);
  }
});

test("pitches, clues and staff notes are distinct, readable and specific to their rentals", () => {
  for (const key of ["title", "description", "hint", "staff"]) {
    const seen = new Map();
    for (const item of catalog) {
      const value = item[key];
      const label = `#${item.id} ${key}`;
      assert.equal(typeof value, "string", label);
      assert.equal(value.trim(), value, label);
      assert.doesNotMatch(value, /[\r\n\t]/, label);
      const normalized = words(value);
      assert.ok(normalized, label);
      assert.ok(!seen.has(normalized), `${label} duplicates #${seen.get(normalized)}`);
      seen.set(normalized, item.id);
    }
  }
  for (const { id, title, hint, staff, description } of catalog) {
    const label = `#${id} ${title}`;
    assert.ok(!` ${words(hint)} `.includes(` ${words(title)} `), `${label} gives away its title`);
    assert.match(description, /[.!?]$/, label);
    assert.ok(description.match(/[.!?](?=\s|$)/g).length <= 2, `${label} needs a shorter pitch`);
    assert.ok(staff.length <= 130, label);
    assert.match(staff, /\b(?:I|me|my|mine|we|us|our|ours)\b/i, `${label} needs a first-person note`);
  }
  // Catch templates that change only the object or proper name late in a sentence.
  for (const key of ["description", "hint", "staff"]) {
    const openings = catalog.map(item => words(item[key]).split(" ").slice(0, 4).join(" "));
    assert.ok(new Set(openings).size > catalog.length * 0.92, `Too many repeated ${key} openings`);
  }
});

test("actors mentioned by staff are credited on the rental", () => {
  const actors = new Set(catalog.flatMap(item => item.cast));
  for (const { title, cast, staff } of catalog) {
    for (const actor of actors) {
      if (staff.includes(actor)) assert.ok(cast.includes(actor), `${title} lost its credit for ${actor}`);
    }
  }
});

test("each complete generated shipment contains one rare copy and one cover of each color", () => {
  for (let start = 32; start + 8 <= catalog.length; start += 8) {
    const group = catalog.slice(start, start + 8);
    assert.equal(group.filter(item => item.rare).length, 1, `Shipment starting at #${start}`);
    assert.deepEqual(new Set(group.map(item => item.color)), new Set(colors), `Shipment starting at #${start}`);
  }
});

test("the first edition mixes genres, games, scarce rentals, cover colors and returning actors", () => {
  const games = firstEdition.filter(item => item.kind === "game");
  assert.equal(games.length, 96);
  assert.equal(firstEdition.filter(item => item.rare).length, 48);
  assert.equal(new Set(firstEdition.map(item => item.rating)).size, movieRatings.length + gameRatings.length);
  for (const genre of genres) {
    const shelf = firstEdition.filter(item => item.genre === genre);
    assert.equal(shelf.length, 32, genre);
    assert.ok(shelf.some(item => item.kind === "game"), genre);
    assert.ok(shelf.some(item => item.rare), genre);
    assert.equal(new Set(shelf.map(item => item.color)).size, colors.length, genre);
  }
  for (const color of colors) assert.equal(firstEdition.filter(item => item.color === color).length, 48, color);
  const castLists = firstEdition.map(item => [...item.cast].sort().join("|"));
  assert.equal(new Set(castLists).size, firstEdition.length);
  assert.ok(new Set(firstEdition.flatMap(item => item.cast)).size >= 100);
  assert.ok(new Set(firstEdition.map(item => item.popularity)).size >= 90);
});

test("the early store has a broad selection and both formats keep arriving through 2012", () => {
  const early = firstEdition.filter(item => item.year < 1989);
  assert.ok(early.length >= 120);
  assert.ok(early.filter(item => item.kind === "game").length >= 30);
  assert.ok(early.filter(item => item.genre === "Family").length >= 10);
  assert.ok(early.filter(item => item.rare).length >= 12);
  assert.ok(early.some(item => item.kind === "game" && item.rare));
  assert.ok(early.some(item => item.genre === "Family" && item.rare));
  assert.equal(new Set(early.map(item => item.genre)).size, genres.length);
  assert.ok(firstEdition.filter(item => item.year <= 1999).length >= 300);
  for (let year = 1981; year <= 2012; year++) {
    const releases = firstEdition.filter(item => item.year === year);
    assert.ok(releases.length >= 5, `Too few releases in ${year}`);
    assert.ok(releases.some(item => item.kind === "movie"), `No movie in ${year}`);
    assert.ok(releases.some(item => item.kind === "game"), `No game in ${year}`);
  }
});

test("re-evaluating the generator produces identical records", async () => {
  const { catalog: rebuilt } = await import("../content/catalog.mjs?second-build");
  assert.notEqual(catalog, rebuilt);
  assert.deepEqual(catalog, rebuilt);
});
