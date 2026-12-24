// Entries are ordered. The schema generator compiles story rules into Blood.
// Each set has three physical panels, numbered left to right from zero.
export const cursed = [
  {
    title:'The Fourth Wall', id:2, answer:2, source:'Return slot',
    request:'I dropped this off tomorrow. Can you check the last five seconds?',
    discovery:'There is no barcode. The return stamp is dated next Friday.',
    tracking:'CAMERA 01  /  I CAN SEE THE BACK OF YOUR EYES',
    puzzle:'The monitors blink together. Touch the eye that keeps looking.',
    choices:['Left eye','Middle eye','Right eye'],
    solved:'One eye stays open. Something is recording over the security feed.'
  },
  {
    title:'Level P4', id:0, answer:0, source:'New releases',
    request:'Someone parked under the store. This building has no basement.',
    discovery:'An extra copy slides out of the display. There is wet asphalt inside the case.',
    tracking:'CAMERA 02  /  YOUR CAR IS STILL DOWN HERE',
    puzzle:'Only one ticket machine has escaped the claws. Find the face without scratches.',
    choices:['Left machine','Middle machine','Right machine'],
    solved:'The barrier rises. The road ends in the back of the arcade cabinet.'
  },
  {
    title:'Blood Circuit', id:5, answer:1, source:'Arcade coin box',
    request:'The machine has been taking quarters all night. It owes you a memory.',
    discovery:'A tape falls into the coin tray. The spools are warm.',
    tracking:'CAMERA 03  /  DO NOT GIVE IT ANOTHER HEARTBEAT',
    puzzle:'Follow the dead channel. Press the switch with no light.',
    choices:['Left circuit','Middle circuit','Right circuit'],
    solved:'The machine stops. In the quiet you hear yourself counting down from ten.'
  }
]
