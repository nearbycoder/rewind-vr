import { counterPicks } from "./titles/counter.mjs";
import action from "./titles/action.mjs";
import comedy from "./titles/comedy.mjs";
import horror from "./titles/horror.mjs";
import family from "./titles/family.mjs";
import sciFi from "./titles/sci-fi.mjs";
import drama from "./titles/drama.mjs";
import mystery from "./titles/mystery.mjs";
import documentary from "./titles/documentary.mjs";
import adventure from "./titles/adventure.mjs";
import sports from "./titles/sports.mjs";
import arcade from "./titles/arcade.mjs";
import strategy from "./titles/strategy.mjs";

const shelves = {
  Action: action, Comedy: comedy, Horror: horror, Family: family, "Sci-Fi": sciFi,
  Drama: drama, Mystery: mystery, Documentary: documentary, Adventure: adventure,
  Sports: sports, Arcade: arcade, Strategy: strategy,
};

export const genres = Object.keys(shelves);
export const colors = ["Blue", "Red", "Gold", "Green", "Purple", "Black", "Pink", "Orange"];

const gameRatings = new Set(["E", "T", "M"]);
const movieMinutes = {
  Family: [72, 101], Documentary: [66, 105], Horror: [77, 110], Comedy: [83, 112],
  Drama: [94, 142], Adventure: [95, 138], "Sci-Fi": [89, 139],
};

// A repertory company for the whole store, including voice talent and documentary hosts.
// Keep names in billing-pool order. A few familiar faces also appear on the counter.
const company = [
  "Nell Veylan", "Omar Bellweather", "Kit Orro", "Pia Northam",
  "Dev Sarangi", "Lou Pasko", "Bess Calderby", "Artie Valez",
  "Vic Braddocke", "Ruthie Kwak", "Jesper Holl", "Hal Bickforde",
  "Mina Tavik", "Jo Pepin", "Sora Venn", "Mack Sutterly",
  "Ari Nwelo", "Rico Nettle", "Fay Okoroji", "Gus Marden",
  "Enid Fallowe", "Patric Lune", "Willa Gorse", "Della Winnick",
  "Leon Abrell", "Cleo Ferrow", "Len Mirovic", "Juno Parkes",
  "Mae Seldin", "Ronit Brill", "Moss Everby", "Lenora Iveson",
  "Dax Orell", "Basil Tegra", "Kenzo Noriya", "Ida Quell",
  "Tobin Yardley", "Asha Naviri", "Javi Saldero", "Etta Plumridge",
  "Zeke Darrowby", "Vera Tamber", "Ivo Halvik", "Luz Cadario",
  "Saul Briganti", "Mara Odellin", "Remy Cortois", "Thea Jaskin",
  "Bunty Swayle", "Dom Kerrick", "Marisol Nevesa", "Ty Vickersham",
  "Lars Hemnell", "Connie Hanwell", "Walt Niblo", "Emi Kazehara",
  "Leila Zafran", "Seth Mullery", "Cal Favreau", "Tess Gowrie",
  "Yuri Milenko", "Adele Trevan", "Vik Aruval", "Gwen Fennick",
  "Fritz Nellman", "Inga Wolfen", "Neve Salgado", "Zola Bannick",
  "Dorian Veel", "Inez Sobrino", "Tariq Mendel", "Naomi Pikeley",
  "Elio Viberti", "Rae Mowatt", "Hugo Tiernan", "Betta Vallo",
  "Mo Dembala", "Birdie Slauson", "Harlan Forth", "Kiki Bruun",
  "Merritt Claydon", "Samira Habbel", "Bertie Parlow", "Lorna Cidell",
  "Reed Talmor", "Meera Dastin", "Cyrus Torvik", "Eve Killoran",
  "Lyle Coppin", "Zadie Tuller", "Nico Wexler", "Joy Pereyda",
  "Roscoe Medlin", "Greta Opalny", "Tomas Ravelin", "Nadia Kessie",
  "Rupert Oakeson", "Goldie Nayar", "Ira Altonby", "Miko Sawara",
  "Beau Ashcombe", "Anais Dulacq", "Jem Vondel", "Lottie Marven",
  "Paz Olvera", "Hank Craymer", "Selma Dorrick", "Virgil Mossby",
  "Kay Solenn", "Tunde Akinlo", "Dorie Loxton", "Silvio Cantar",
  "Mavis Urquell", "Gil Rennick", "Val Fenneran", "Frankie Duvern",
  "Abe Wrobel", "Coral Bletchley", "Remi Tassin", "Dulcie Marron",
  "Eli Akande", "Mayumi Katochi", "Alma Ristow", "Monty Cedros",
  "Iris Brisett", "Finn Barlowe", "Romy Temmin", "Ned Clatterby",
];

// Named draws keep unrelated details stable when a row moves or a new field is added.
function draw(id, label, size) {
  let value = id + 1;
  for (const letter of label) {
    value = Math.imul(value ^ letter.charCodeAt(0), 16777619);
    value ^= value >>> 13;
  }
  return (value >>> 0) % size;
}

function sample(id, label, pool, count) {
  const available = pool.slice();
  return Array.from({ length: count }, (_, i) => {
    const index = draw(id, label + i, available.length);
    return available.splice(index, 1)[0];
  });
}

function releaseDate(id, year, game) {
  const date = new Date(Date.UTC(year, 0, 1));
  const weekday = game ? 2 : 5; // Tuesdays for games, Fridays for movies.
  const offset = (7 + weekday - date.getUTCDay()) % 7;
  date.setUTCDate(1 + offset + 7 * draw(id, "week", 52));
  return date.toISOString().slice(0, 10);
}

function duration(id, genre, game) {
  if (game) return 8 + draw(id, "levels", 53);
  const [shortest, longest] = movieMinutes[genre] ?? [87, 129];
  return shortest + draw(id, "minutes", longest - shortest + 1);
}

function makeEntry(source) {
  const { id, title, genre, rating, description, hint, staff } = source;
  const game = gameRatings.has(rating);
  const year = source.year ?? Number(source.released.slice(0, 4));
  // Each generated shipment contains one scarce rental and one of each color.
  const shipment = Math.floor(id / colors.length);
  const slot = id % colors.length;
  return {
    id, title, kind: game ? "game" : "movie", genre, year,
    released: source.released ?? releaseDate(id, year, game),
    rating,
    cast: source.cast ?? sample(id, "players", company, 2 + draw(id, "parts", 2)),
    description,
    popularity: source.popularity ?? 1 + draw(id, "rentals", 100),
    rare: source.rare ?? (slot === draw(shipment, "limited edition", colors.length)),
    color: source.color ?? sample(shipment, "sleeve", colors, colors.length)[slot],
    hint, staff,
    length: source.length ?? duration(id, genre, game),
  };
}

const titles = [...counterPicks];
for (const [genre, rows] of Object.entries(shelves)) {
  for (const [id, year, rating, title, description, hint, staff] of rows) {
    titles.push({ id, year, rating, title, genre, description, hint, staff });
  }
}
export const catalog = titles.sort((a, b) => a.id - b.id).map(makeEntry);
