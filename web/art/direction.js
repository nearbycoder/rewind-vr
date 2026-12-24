// location • lead illustration • optional lettering • optional title position.
// The stock numbers are stable. Preserve the story pairings across new releases.
export const directions = {
  // Counter staff picks
  8:'snow sisters book top', 9:'lab fangs blade bottom',
  10:'roof tennis varsity top', 11:'port pigeon bubble bottom',
  12:'booth exit noir bottom', 13:'stage tuba marquee top',
  14:'sea sock storybook bottom', 15:'storm tornado archive bottom',
  16:'flood speedboat turbo top', 17:'orbit suitcase foil bottom',
  18:'desert train pulp top', 19:'poster hound bubble top',
  20:'locker locker dread bottom', 21:'stairs stairs blade top',
  22:'snow ice romance bottom', 23:'wood compass jive top',
  24:'field ant expedition top', 25:'isle beacon storybook top',
  26:'rink skater archive top', 27:'stage funeral cabaret bottom',
  28:'orbit coin orbit top', 29:'neon bus varsity bottom',
  30:'tiles cake bubble top', 31:'storm umbrella book top',

  // Action
  32:'port ship', 44:'port boxer', 56:'wood parachute', 68:'port forklift',
  80:'roof bell', 92:'stadium racer', 104:'canyon horse', 116:'deep diver',
  128:'street racer', 140:'summit cable', 152:'neon detective', 164:'peaks train',
  176:'road stuntmen', 188:'street mason', 200:'city plane', 212:'stage violin',
  224:'city zipline', 236:'neon ambulance', 248:'desert armored', 260:'farm gunslinger',
  272:'sea speedboat', 284:'city passport', 296:'bridge reverse', 308:'roof ladder',
  320:'poster boxer', 332:'cliffs climber', 344:'sea ship', 356:'roof zipline',
  368:'city demolition',

  // Comedy
  33:'stage tux', 45:'cafe chefs', 57:'aisle flamingo', 69:'poster comic',
  81:'circus dentures', 93:'cafe mannequin', 105:'stadium runner', 117:'stage mask',
  129:'tiles calendar', 141:'cafe waffle', 153:'tiles bowling', 165:'street tuba',
  177:'poster twins', 189:'aisle pipes', 201:'tiles phone', 213:'port captain',
  225:'town cottage', 237:'stage groom', 249:'street board', 261:'stage baton',
  273:'town key', 285:'cafe phone', 297:'poster record', 309:'town mask',
  321:'road matinee', 333:'lab computer', 345:'cafe coupon', 357:'street groom',
  369:'field mallet',

  // Horror
  34:'moon suit', 46:'sea kraken', 58:'grave flower', 70:'aisle fangs',
  82:'street tooth', 94:'sea gull', 106:'hall ghost', 118:'hall candle',
  130:'neon record', 142:'locker hook', 154:'grave mask', 166:'stairs phantom',
  178:'snow candle', 190:'neon vacancy', 202:'aisle ghost', 214:'poster claw blade bottom',
  226:'wood chimes', 238:'grave phone', 250:'moon moth', 262:'moon boxcar',
  274:'hall suture', 286:'grave haunted', 298:'town milk', 310:'grave phantom',
  322:'lab computer', 334:'moon haunted', 346:'grave coffin', 358:'neon pictures',
  370:'stage plaster',

  // Family
  35:'field duck', 47:'farm flower', 59:'tiles mouse', 71:'town jar',
  83:'peaks goose', 95:'sea teacup', 107:'wood bandits', 119:'circus ferris',
  131:'poster soup', 143:'field runner', 155:'wood comet', 167:'snow bear',
  179:'field jump', 191:'town dragon', 203:'farm cottage', 215:'poster fish',
  227:'isle gator', 239:'town castle', 251:'field rabbit', 263:'deep captain',
  275:'poster crayon', 287:'storm boots', 299:'town kite', 311:'stars fairy',
  323:'farm hamster', 335:'snow stickers', 347:'cafe spud', 359:'field snail',
  371:'street giraffe',

  // Science fiction
  36:'lunar dish', 48:'lunar droid', 60:'lab meter', 72:'stars radio',
  84:'nebula rocket', 96:'lab doubles', 108:'lunar flower', 120:'storm television',
  132:'stars skull', 144:'grid saucer', 156:'town moon', 168:'orbit saucer',
  180:'city memory', 192:'stars blink', 204:'canyon echo', 216:'grid watch',
  228:'orbit face', 240:'lunar mercury', 252:'grid bullet', 264:'stars mars',
  276:'sea saucer', 288:'grid halves', 300:'city minute', 312:'orbit satellite',
  324:'lab relay', 336:'stars eye', 348:'nebula cottage', 360:'grid dish',
  372:'roof portal',

  // Drama
  37:'aisle tailor', 49:'cafe chair', 61:'road raven', 73:'stage keyboard',
  85:'field flower', 97:'port sail', 109:'neon lovers', 121:'stage film',
  133:'road dandelion', 145:'snow man', 157:'cafe man', 169:'farm woman',
  181:'road boxer', 193:'town newspaper', 205:'city candle', 217:'cafe teacup',
  229:'stage clown', 241:'field water', 253:'aisle tape', 265:'street letter',
  277:'hall boots', 289:'field baseball', 301:'sea ticket', 313:'city glass',
  325:'stage woman', 337:'town cottage', 349:'road chair', 361:'aisle waltz',
  373:'stage record', 380:'city platform',

  // Mystery
  38:'aisle key', 50:'grave widow', 62:'field golf', 74:'snow frost',
  86:'street flower', 98:'hall detective', 110:'sea beacon', 122:'poster cake',
  134:'hall keyhole', 146:'stage tux', 158:'stadium detective', 170:'aisle parrot',
  182:'locker key', 194:'neon tape', 206:'canyon gunslinger', 218:'hall key',
  230:'flood coin', 242:'street umbrella', 254:'stage moviecam', 266:'field letter',
  278:'cafe spyglass', 290:'lab phone', 302:'town bells', 314:'stage camera',
  326:'street face', 338:'lab interview', 350:'isle hourglass', 362:'stairs detective',
  374:'city moviecam',

  // Documentary
  39:'street bakery', 51:'neon neon', 63:'field beetle', 75:'road woman',
  87:'isle radio', 99:'aisle crane', 111:'lab watch', 123:'sea ferry',
  135:'circus tightrope', 147:'canyon comic', 159:'farm easel', 171:'town clock',
  183:'aisle microphone', 195:'road crayon', 207:'stairs lost', 219:'peaks microphone',
  231:'port fish', 243:'farm tree', 255:'stage film', 267:'stadium grounds',
  279:'summit library', 291:'neon microphone', 303:'city racer', 315:'snow jar',
  327:'street horse', 339:'deep crab', 351:'poster phone', 363:'neon camera',
  375:'moon bat', 381:'sea pier',

  // Adventure
  40:'isle moth', 52:'desert hourglass', 64:'peaks falcon', 76:'isle compass',
  88:'sea whale', 100:'peaks ladder', 112:'canyon paperplane', 124:'cliffs crown',
  136:'summit goat', 148:'deep post', 160:'sea gator', 172:'deep sail',
  184:'desert mule', 196:'peaks crown', 208:'snow key', 220:'desert horse',
  232:'sea kite', 244:'deep helmet', 256:'peaks ship', 268:'cliffs crane',
  280:'isle whale', 292:'canyon bridge', 304:'desert beetle', 316:'cliffs sail',
  328:'port compass', 340:'wood turtle', 352:'cliffs bridge', 364:'storm ship',
  376:'isle sail',

  // Sports
  41:'wood baseball', 53:'snow penguin', 65:'stadium jump', 77:'deep swimmer',
  89:'court soccer', 101:'farm jump', 113:'desert baseball', 125:'sea regatta',
  137:'poster referee', 149:'summit ski', 161:'neon nightcrew', 173:'canyon bike',
  185:'stadium rugby', 197:'stage dance', 209:'stadium pitch', 221:'field spear',
  233:'stadium cycle', 245:'roof hoops', 257:'field boots', 269:'rink hockey',
  281:'stadium boxer', 293:'tiles tennis', 305:'neon golf', 317:'field runner',
  329:'street skater', 341:'court barbell', 353:'sea swimmer', 365:'field cricket',
  377:'stadium runner', 382:'rink curling',

  // Arcade
  42:'poster pickle', 54:'roof owl', 66:'tiles candy', 78:'stars taxi',
  90:'deep surfer', 102:'circus popcorn', 114:'roof raccoon', 126:'roof drill',
  138:'poster camera', 150:'aisle mummy', 162:'sea crab', 174:'farm banjo',
  186:'grid mouse', 198:'isle toast', 210:'tiles racer', 222:'peaks jump',
  234:'roof bat', 246:'tiles duck', 258:'city pizza', 270:'poster wallaby',
  282:'orbit lasso', 294:'tiles sandwich', 306:'stage coffin', 318:'neon trolley',
  330:'poster tuba', 342:'lab pinball', 354:'isle pelican', 366:'city wreck',
  378:'orbit teacup',

  // Strategy
  43:'farm turnip', 55:'town transit', 67:'moon castle', 79:'field bee',
  91:'port harbor', 103:'field maze', 115:'summit snow', 127:'aisle shop',
  139:'sea ship', 151:'tiles clockwork', 163:'stage crown', 175:'aisle soldier',
  187:'desert water', 199:'town newspaper', 211:'wood castle', 223:'storm cloud',
  235:'hall letter', 247:'road lion', 259:'street phantom', 271:'lunar coin',
  283:'farm knight', 295:'city signalbox', 307:'port crab', 319:'stage conductor',
  331:'snow globe', 343:'wood ramparts', 355:'sea captain', 367:'stage hourglass',
  379:'canyon castle', 383:'stars planet',
}

// Unassigned stock gets a plausible first proof until an illustrator adds a
// direction above. These choices do not consume the scene's random stream.
const themes = [
  [/\b(lighthouse|beacon)\b/i, 'sea beacon'],
  [/\b(trains?|express|railway|boxcar)\b/i, 'peaks train'],
  [/\b(rocket|orbit|planets?|saturn)\b/i, 'orbit rocket'],
  [/\b(boats?|sails?|voyage)\b/i, 'isle sail'],
  [/\b(robots?|androids?)\b/i, 'lab droid'],
  [/\b(raceway|racecar|rally|speedway)\b/i, 'road racer'],
  [/\b(ghosts?|phantom|haunted)\b/i, 'grave ghost'],
  [/\b(fangs?|vampires?)\b/i, 'moon fangs'],
  [/\b(radio|broadcast)\b/i, 'neon radio'],
  [/\b(clock|hours?|time)\b/i, 'city clock'],
  [/\b(film|cinema|movies?)\b/i, 'stage moviecam'],
  [/\b(castle|kingdom)\b/i, 'peaks castle'],
  [/\b(forest|woods)\b/i, 'wood tree'],
  [/\b(bird|wings?|flight)\b/i, 'cliffs falcon'],
  [/\b(baseball|inning|ballpark)\b/i, 'stadium baseball'],
]

const proofs = {
  Action: ['road racer', 'city heroine', 'port boxer'],
  Comedy: ['stage comic', 'tiles cake', 'cafe tux'],
  Horror: ['moon claw', 'grave haunted', 'hall ghost'],
  Family: ['town kite', 'field hound', 'poster rabbit'],
  'Sci-Fi': ['grid portal', 'orbit astronaut', 'lunar saucer'],
  Drama: ['cafe woman', 'road man', 'field flower'],
  Mystery: ['street detective', 'hall keyhole', 'moon widow'],
  Documentary: ['town moviecam', 'field bee', 'sea pier'],
  Adventure: ['cliffs bridge', 'isle compass', 'peaks climber'],
  Sports: ['stadium runner', 'rink hockey', 'canyon bike'],
  Arcade: ['roof cycle', 'orbit pinball', 'tiles popcorn'],
  Strategy: ['farm castle', 'poster maze', 'wood knight'],
}

export function directionFor(item) {
  if (Object.hasOwn(directions,item.id)) return directions[item.id]
  for (const [pattern, direction] of themes) if (pattern.test(item.title)) return direction
  const pool = proofs[item.genre] || (item.kind === 'game' ? proofs.Arcade : proofs.Adventure)
  let seed = item.id
  for (const ch of item.title) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619)
  return pool[(seed >>> 0) % pool.length]
}
