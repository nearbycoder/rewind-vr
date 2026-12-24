// Positions [x,y,z,yawDegrees] use metres. Customer looks along +Z. The clerk starts at the origin.
export const layout = {
  racks: [
    // columns × rows, offset in the catalog, header index
    { pose:[-2.66,0,-4.7,0], columns:14, rows:4, first:0, label:7, island:true },
    { pose:[2.66,0,-4.7,0], columns:14, rows:4, first:56, label:8, island:true },
    { pose:[-2.66,0,-7.1,0], columns:14, rows:4, first:112, label:3, island:true },
    { pose:[2.66,0,-7.1,0], columns:14, rows:4, first:168, label:4, island:true },
    { pose:[-5.7,0,-2.2,90], columns:15, rows:6, first:224, label:1 },
    { pose:[-5.7,0,-5.63,90], columns:15, rows:6, first:314, label:2 },
    { pose:[5.7,0,-6.36,-90], columns:15, rows:6, first:404, label:5 },
    { pose:[-5.7,0,1.18,90], columns:15, rows:6, first:494, label:6 }
  ],
  stations: [
    {name:'Checkout',pose:[0,0,0.53,0],pitch:-16},
    {name:'New releases',pose:[-2.65,0,-2.74,0],pitch:-12},
    {name:'Game aisle',pose:[2.65,0,-2.74,0],pitch:-12},
    {name:'Arcade',pose:[3.85,0,0.76,-90],pitch:-9},
    {name:'Concessions',pose:[3.66,0,-2.04,-90],pitch:-7},
    {name:'Return bin',pose:[-1.38,0,0.57,0],pitch:-20},
    {name:'Movie wall',pose:[-4.24,0,-2.12,90],pitch:-9},
    {name:'Front door',pose:[0,0,-8.69,180],pitch:-6},
    {name:'Staff picks',pose:[1.4,0,0.61,0],pitch:-18},
    {name:'Screening room',pose:[4.07,0,-8.52,-90],pitch:-6},
    {name:'Back office',pose:[0.95,0,1.8,180],pitch:-14}
  ]
}
