import { Mode, Incident } from './contract.js'

// Each entry is a save slot. A community campaign can use any ruleset with a new id and economy.
export const campaigns = [
  { id:'career', name:'Career', mode:Mode.CAREER, year:1998, cash:9200, copies:18,
    line:'The keys are yours. Keep the lights on through 2012.', goal:'Balance the books through 2012. A respected shop with a thriving event or a boutique becomes a neighborhood landmark.' },
  { id:'rush', name:'Friday Night Rush', mode:Mode.RUSH, year:1998, cash:9000, copies:96,
    line:'Three minutes. A very long line.', goal:'Serve as many people as you can before the three-minute bell. Chain perfect rentals and add concessions for a reputation boost.' },
  { id:'sandbox', name:'Sandbox', mode:Mode.SANDBOX, year:2012, cash:999999, copies:1536,
    line:'Every case, every upgrade, unlimited funds.', goal:'Arrange the shelves, change the décor, hold a premiere or run the counter. No finish line.' },
  { id:'last', name:'The Last Video Store', mode:Mode.LAST, year:2005, cash:8500, copies:38,
    line:'It’s 2005. A little red envelope just ate your lunch.', goal:'Survive eight years of rival mail service, downloads and streaming. Diversify before the foot traffic dries up.' },
  { id:'collector', name:'VHS Collector', mode:Mode.COLLECTOR, year:1995, cash:13500, copies:15, nights:10,
    line:'Ten Fridays to find eight rare editions.', goal:'Search the return bin, read the distributor’s list and negotiate for hard-to-find jackets. Own eight rarities at closing.' },
  { id:'arcade', name:'Retro Arcade', mode:Mode.ARCADE, year:1998, cash:0, copies:96,
    line:'Four cabinets on free play. Nobody needs a quarter.', goal:'Set a high score on every cartridge. Scores stay on this device.' },
  { id:'challenge', name:'Recommendation Challenge', mode:Mode.CHALLENGE, year:2012, cash:0, copies:1536,
    line:'Ten increasingly questionable recollections.', goal:'Match ten clues in a row. Each question costs 15 points. One guess per customer.' },
  { id:'midnight', name:'Midnight Shift', mode:Mode.MIDNIGHT, year:1998, cash:5900, copies:24, nights:4, quota:5, cashGoal:9500,
    line:'Four late shifts. Get through the storm.', goal:'Bring the lights back, serve the night owls and finish with $95 by the fourth close.' },
  { id:'nightmare', name:'Analog Nightmare', mode:Mode.NIGHTMARE, year:1998, cash:0, copies:24,
    line:'Optional horror. Three tapes with no catalog number.', goal:'Investigate the unknown returns. Watch, rewind and step through each tape. Decide what to do with the final recording.' },
  { id:'asmr', name:'ASMR', mode:Mode.ASMR, year:1998, cash:0, copies:1536,
    line:'Just the rain, the reels and a stack of returns.', goal:'Inspect, clean, rewind and file at your own pace. No customers, timers or bills.' },
  { id:'daily', name:'Daily Rental', mode:Mode.DAILY, year:1998, cash:8200, copies:22, nights:1, quota:7,
    line:'A new counter challenge every day, shared worldwide.', goal:'Complete today’s assignment in seven visits. One seed for the whole UTC day.' },
]
export const byId = id => campaigns.find(c => c.id === id) ?? campaigns[0]
export function dailySeed(now = new Date()) {
  return Number(now.toISOString().slice(0, 10).replaceAll('-', ''))
}
export function configuration(campaign, options = {}) {
  const {mode, cash, copies, nights=99, quota=0, rent=0, cashGoal=0} = campaign
  const year = mode === Mode.CAREER ? options.year ?? campaign.year : campaign.year
  const events = campaign.events ?? Object.values(Incident).filter(i => i !== Incident.FOOTAGE)
  const seed = mode === Mode.DAILY ? dailySeed(options.date) : options.seed ?? Math.floor(Math.random()*2147483645)+1
  return Int32Array.of(mode, year, seed, cash, copies, events.reduce((bits,id)=>bits|(1<<id),0), nights, quota, rent, cashGoal)
}

export function era(year) {
  if (year < 1992) return ['The VHS era','Tape decks are finally cheap enough for the living room. A good wall of family titles pays the rent.']
  if (year < 1997) return ['The game boom','Every kid on the block has a controller. Cartridges cost more, but tournaments fill the aisles.']
  if (year < 2002) return ['The DVD revolution','The silver discs have arrived. Get a player now or wait for wholesale prices to drop in 2001.']
  if (year < 2008) return ['Digital disruption','ParcelPal slipped a return envelope under the door. Mail rentals and staff picks keep customers close.']
  return ['The last video store','StreamSpring is everywhere. Offer rare editions, a local tournament and a reason to leave the couch.']
}
