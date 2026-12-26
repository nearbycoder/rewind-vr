// The order is shared by the Blood cast, customer preferences and membership ledgers.
// Each regular has a first question, a repeat-visit aside, a return story, and a punch line.
export const people = [
  ['Nico',15,'My dad said it’s fine. He’s outside. In a different town.',
    'I’ve had a birthday since you saw me. Maybe two.',
    'If I say the blood was like that when I got it, is that worse?',
    'I’ll turn the sound down for the screaming parts.'],
  ['Bea',36,'Family night. I need something the twins will sit still for.',
    'The kids voted. Their votes somehow count twice.',
    'Found this in the toy oven. Very convincing grill marks.',
    'That buys me ninety minutes and half a hot pizza.'],
  ['Pascal',41,'I’m here for the original cut. I can hear a reshoot.',
    'I’ve revised my opinion of your last pick. Downward.',
    'I made a list of continuity errors. Both sides.',
    'Interesting. I’ll reserve judgment until I’ve watched it twice.'],
  ['Denny',28,'Something short. My pager’s been going off since lunch.',
    'Still doing that little thing with the tapes?',
    'I left it at the credits so you’d know the ending works.',
    'I’ll rewind this one. You have my word. Again.'],
  ['Zip',19,'My weekend record is in danger. I need my lucky cartridge.',
    'Same thing again. The initials above mine are my little sister’s.',
    'If you blow on it just right you can smell last Friday.',
    'Tell anyone who asks I’m studying urban planning.'],
  ['Lulu',24,'I’m good with faces. On boxes. Mostly just the boxes.',
    'You found the last one. I brought paint chips this time.',
    'It looked a different color in the kitchen. Bad lighting.',
    'Yes! Just like the curtains in my dentist’s office.'],
  ['Sal',49,'Looking for the one the county library refuses to shelve.',
    'I parked around the corner. For your safety.',
    'I taped over the little window. They can see both ways.',
    'I’ll put this in a different bag before I go outside.'],
  ['Val & Wes',32,'“We agreed on a comedy.” “We agreed to keep talking.”',
    '“He picked last time.” “That was your veto, technically.”',
    '“You were going to bring it back.” “We’re here, aren’t we?”',
    '“Great choice.” “We’ll take turns holding the remote.”'],
  ['Inez',62,'First printing, please. I check the little seams on the box.',
    'I brought gloves this time. One pair for you, too.',
    'The cellophane is a reproduction. I couldn’t bear to tell you.',
    'I have a very small spotlight waiting for this.'],
  ['Walter',57,'Did the old owner ever mention a small outstanding account?',
    'I tried calling. My phone book still says this is a florist.',
    'This was behind the radiator three apartments ago.',
    'I’ll mark the due date in ink. And include the year.'],
  ['Marlow',44,'It was never in your computer. I copied the number off a postcard.',
    'The other clerk knew exactly which one I meant.',
    'Ignore the second label. It belongs to another branch.',
    'Keep the slip. You might need to prove I was here.'],
  ['June',26,'I start my shift at three. Need something louder than coffee.',
    'I’m on my lunch break. Yes, the moon is out.',
    'I fell asleep with the menu on. For seven hours.',
    'Perfect. I won’t even need that second soda.']
].map(([name,age,hello,again,returning,bye])=>({name,age,hello,again,returning,bye}))

export const questions=['What happens?','What color was it?','Who was in it?','Which section?']
export const quantity=['candy','soda','popcorn','shirt','figure']
export const products=['Sour Satellites','Cherry Fizz','Hot popcorn','Store T-shirt','Collector figure']
export const pitch=['I’d kill for something sour.','Do you still sell that red soda?','Is that real butter I smell?',
  'Got the shirt in my size?','I’m missing the last little figurine.']
// A miss and a first-try match, in membership file order.
export const reactions=[
  ['Nope. Dad’s got that one.', 'How’d you know? Did Dad call?'],
  ['The twins vetoed that one.', 'First try! Even the twins agree.'],
  ['No, that’s on my B list.', 'Exactly. You know your cuts.'],
  ['Nope. Try one more shelf.', 'Got it before my pager did!'],
  ['Nope. Another credit?', 'You just beat my best time!'],
  ['No, I’d remember that box.', 'You got it from the color!'],
  ['That one’s in every library.', 'Right on the money. Quietly.'],
  ['“No.” “For once we agree.”', '“That’s it!” “We both said it!”'],
  ['No. Different spine.', 'Yes! You’ve got a collector’s eye.'],
  ['No, I returned that one. I think.', 'That’s it! Just as I remember.'],
  ['That’s the other recording.', 'You knew which one. Interesting.'],
  ['I slept through that one.', 'Bingo. You’re wide awake.']
]
