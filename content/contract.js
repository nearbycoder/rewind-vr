// The browser and Blood use the same ABI. Append fields and bump the version when changing saves.
export const schemaVersion = 4
export const ids = list => Object.freeze(Object.fromEntries(list.split(/\s+/).map((key, i) => [key, i])))
export const Mode = ids('CAREER RUSH SANDBOX LAST COLLECTOR ARCADE CHALLENGE MIDNIGHT NIGHTMARE ASMR DAILY')
export const Status = ids('ABSENT SHELF RENTED BIN MISPLACED MISSING STOLEN')
export const Phase = ids('REQUEST APPROVED RETURN RECEIPT CLOSED FINISHED')
export const End = ids('NONE BANKRUPT SURVIVED LANDMARK SCORE VICTORY DEFEAT SOLVED')
export const Media = ids('VHS GAME DVD')
export const Hand = ids('CLOSED OPEN OUTSIDE REWINDER PLAYER CONSOLE')
export const Stock = ids('CANDY SODA POPCORN SHIRT FIGURE')
export const Upgrade = ids('LOYALTY NEON DECK STAFF EXPAND BRANCH DVD MAIL BOUTIQUE GAMES KIOSK INSURANCE')
export const Incident = ids('QUIET PREMIERE SWITCH TORN JAM CRASH COINS BOYCOTT FIND BLACKOUT PANIC FOOTAGE')
export const Action = ids(`
NONE PICK OPEN_CASE REMOVE INSPECT REPAIR LOAD REWIND EJECT PLAY PAUSE PACK CLOSE_CASE SHELVE
ASK VERIFY WAIVE CARD SCAN SELL CHARGE NEXT DENY SORT DISPLAY QUOTE HAGGLE BUY PRICE LATE INVEST
RESUPPLY HOST TRACK END BEGIN RESOLVE POP GUM PHONE CONNECT POWER CAMERA FIND WATCH WORLD
ARCADE_RESULT DECORATE PUT_DOWN DECLINE CHOOSE SCORE_GAME ADJUST SKIP STORE_VISIT SCRUB RECORD PARK
`.trim())
export const Spot = ids(`
NOTHING CUSTOMER CASE RETURN SCANNER REGISTER CARD DECK VCR TV PC PHONE MODEM SECURITY KIT
CANDY SODA POPCORN GUM ARCADE CONSOLE DVD CD MERCH SHELF DISPLAY BUTTON EJECT PLAY REWIND
DRAWER RECEIPT POWER AISLE STAIR CLUE EXIT HAND TAPE BOX MENU XR_KEY SHELF_SLOT KEEPSAKE
`.trim())
export const Note = ids(`
OK PICKED OPENED REMOVED CHECKED FIXED LOADED WINDING EJECTED PLAYING PAUSED PACKED SEALED FILED
ASKED VERIFIED WAIVED MEMBER SCANNED SOLD PAID ARRIVED REFUSED SORTED FEATURED QUOTED DEAL BOUGHT
PRICED CHANGED UPGRADED STOCKED EVENT TRACKED CLOSED BEGUN RESOLVED POPPED GUMBALL CALLED ONLINE
POWER CAMERA FOUND WATCHED WORLD HIGH_SCORE DECORATED DOWN DECLINED CORRECT GAME SET SKIPPED
NO_ITEM BAD_STEP BAD_FORMAT BROKEN NEED_REWIND NOT_CHECKED WRONG_BIN UNDERAGE NO_MATCH PRICEY
NEED_CARD NEED_SCAN NO_CASH OUT_OF_STOCK DUPLICATE NEED_YEAR NEED_UPGRADE CANT_NOW FULL
UNKNOWN WRONG_ANSWER NO_POWER NEED_ID BAD_CODE ALREADY SEARCHING NOT_DUE OVERWRITE NEED_SERVICE
REWOUND STOPPED LATE NOT_INTERESTED HAGGLE_LOST NEED_MORE UNAVAILABLE WON WRONG_WORLD PARKED
`.trim())
// What the clerk's hands did in a headset. The scene reports a deed, the host turns it into an action.
export const Deed = ids(`
NONE TAKE LID OUT CHECK FIX LOAD KEY PACK SHELVE SCAN CARD LOOK HAND_BACK SNACK PAY GIVE PARK
DISPLAY DEVICE PRESS PUT_BACK MENU CUE TICK ENTER
`.trim())
// Controls that only exist in a headset. ROW is the first line of the notepad.
export const Key = ids('NONE BELL SIGN TOTAL NO_SALE VOID STICK FIRE ROW')
// Things the clerk can carry. The first ten are cases.
export const Item = ids('CASE C1 C2 C3 C4 C5 C6 C7 C8 C9 TAPE CARD CASH SLIP PENCIL SWAB SNACK')
export const Cue = ids('PICKUP PUTDOWN CLICK TEAR CARD COINS BELL RUB SNAP')
export const groups = { D:Deed, K:Key, I:Item, C:Cue, M:Mode, S:Status, P:Phase, END:End, F:Media, H:Hand, SN:Stock, U:Upgrade, EV:Incident, A:Action, Z:Spot, N:Note }

// Data words use signed integers. Money is in cents. Timers use tenths of a second.
export const fields = {
  Title: 'year kind genre color rating popularity rare rank',
  Ledger: `mode year day cash earnings expenses lifetime rep served tonight missed guest target phase ending seed
  price late upgrades promo staffpick event incident resolved quota shift_time guest_time attempts
  selected hand checked repair motor playing card scanned verified hints basket snacks due waived qid qprice
  qformat haggled deal tracker theme power online machine butter candy soda popcorn shirt figure
  correct streak best score goal daily trophy spooky watched realm clue ending_choice
  return_id wrong_case prev_income prev_cost last_total last_fee last_extra last_title last_guest last_grade
  opening appeal visitors loss highscore location orders sorted service requests bonus loyalty
  special eventmask unlocked spent reel_count report_count night_limit quota_mod start_year tickets
  customer_style custom_goal rent_mod previous announcement`,
  Tape: 'status format damage position shelf due borrower rents rarity worn acquired fee',
  Member: 'active visits points debt liked',
}
for (const key of Object.keys(fields)) fields[key] = fields[key].trim().split(/\s+/)
export const patrons = 12
// The visit on which a regular leaves something for the shelf behind the counter.
export const giftAt = 3
export const timeLimit = 240
export const forSale = [145,195,255,1500,2300]
export const wholesale = [50,70,35,700,1100]
export const upgradePrices = [1500,2450,2900,3600,4900,9500,4800,4200,6400,2550,3250,1950]
export const upgradeYears = [1988,1988,1988,1988,1988,1993,1997,1999,2004,1988,1994,1988]
