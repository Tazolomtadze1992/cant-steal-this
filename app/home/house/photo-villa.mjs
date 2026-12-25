// The villa photo on the mortgage card: Arthur BAUDRY, unsplash.com/photos/4vioYQ9Nn9Y (Unsplash License).
// The photo has every lamp on. The card shows it cut out along the walls and the garden, with the lamps turned off, and lays the lit rooms back over it one by one.
// All points are pixels of the photo at 1600 wide.
export const WIDTH = 1600, HEIGHT = 1244;
export const SRC = '/assets/home/villa.webp';

// The walls and the terrace, then the gap under the corner of the upper floor
export const HOUSE = 'M88 968V945L238 925 278 912 152 905H118V520L210 480 1141 134 1485 424V488L1441 491V664L1487 677V729L1397 731V897L1515 903V944L1235 984 1185 993 890 1017 684 1033ZM1297 737V899L1385 897V733Z';

// Glass that goes dark when nobody is home
export const GLASS = [
  '378,540 601,488 601,641 378,672', '943,393 1118,352 1118,568 943,592', '1118,352 1298,448 1298,612 1118,568',
  '636,718 1003,688 1003,913 634,900', '1024,688 1254,728 1254,898 1024,912',
];

// What the house stands on: the lawn, the low wall and the path down to the card's edge, and the hedge behind the corner
export const GROUND = 'M400 900H1600V1244H400ZM1290 783H1600V910H1290Z';
// The hedge behind the corner, on both sides of the post
export const HEDGE = ['1290,783 1379,783 1379,899 1290,901', '1398,783 1600,783 1600,898 1515,905 1398,899'];
export const GREEN = ['882,1022 882,958 905,944 990,938 1080,934 1150,940 1186,952 1186,985 1231,984 1231,936 1262,927 1330,921 1369,927 1369,962 1515,944 1562,920 1600,903 1600,1122 735,1023', '400,1140 560,1148 760,1200 1010,1244 400,1244'];
// The trees behind it, without the evening sky between the leaves
export const TREES = 'M1441 380H1600V790H1290V733H1397L1487 729V677L1441 664Z';
// The garden lamps are off too: a piece of hedge without a lamp covers each one
export const LAMPS = [
  { id: 'front', cx: 1118, cy: 970, rx: 74, ry: 34, dx: 122, dy: 0 }, { id: 'back', cx: 1455, cy: 868, rx: 56, ry: 34, dx: 0, dy: 62 },
  { id: 'far', cx: 1556, cy: 878, rx: 56, ry: 30, dx: 0, dy: 62 }, { id: 'wall', cx: 1376, cy: 948, rx: 16, ry: 18, dx: 40, dy: 0 },
];

// The two ceilings outside: light runs along them softly and stops at their edges
export const CEILINGS = 'M260 516L1141 240 1445 478 1362 432 1298 442 1118 346 603 484 378 536ZM152 742L1140 644 1487 728 1300 738 1254 727 1012 683 625 718 393 738Z';

// A room (`glass`) and the part of the ceiling its lamps reach (`glow`). `at` is where the room is, for the order they light up.
export const ROOMS = [
  { id: 'corner-front', at: [1030, 470], glass: '936,394 1118,346 1118,570 936,597', glow: '850,300 1141,220 1190,280 1160,380 936,420' },
  { id: 'corner-side', at: [1210, 510], glass: '1118,346 1298,442 1362,430 1362,634 1118,570', glow: '1100,220 1460,460 1450,490 1290,460 1080,370' },
  { id: 'curtain', at: [770, 520], glass: '603,482 936,394 936,597 603,640', glow: '540,400 960,270 960,410 560,510' },
  { id: 'upper-left', at: [450, 590], glass: '260,516 378,536 603,484 603,640 260,690', glow: '230,500 640,380 640,490 370,560' },
  { id: 'living-front', at: [820, 800], glass: '620,716 1012,683 1012,915 620,902', glow: '570,670 1160,620 1060,710 600,740' },
  { id: 'living-side', at: [1130, 800], glass: '1012,683 1254,727 1297,738 1297,898 1012,915', glow: '1060,630 1500,720 1310,750 980,690' },
  { id: 'entry', at: [400, 800], glass: '152,742 393,738 625,716 625,905 152,905', glow: '130,730 660,660 660,730 150,760' },
  { id: 'garden', at: [1440, 900], glass: '1300,790 1600,790 1600,985 1235,1000 1030,1024 1030,934 1240,922 1300,896', glow: '' },
].map(room => {
  const p = `${room.glass} ${room.glow}`.trim().split(' ').map(pair => pair.split(',').map(Number)), xs = p.map(q => q[0]), ys = p.map(q => q[1]), edge = 70;
  const x = Math.min(...xs) - edge, y = Math.min(...ys) - edge;
  return { ...room, box: [x, y, Math.max(...xs) + edge - x, Math.max(...ys) + edge - y] };
});
