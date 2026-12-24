// The nine 3D invitation designs: colours, fonts, sample details and where the names sit.
// top = how far down the names start (%), size = name size, pad = side margin (%), room = widest name on the save the date card (card, line = other heights there).
// eink = text colour on the envelope, when the envelope is dark and the card is light.
// Pictures are in assets/<id>/ and are made by tools/firdaus-3d.
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const GOLD = 'linear-gradient(170deg,#d39a36,#ffe9ae 45%,#c78f2f 78%)', WINE = 'linear-gradient(170deg,#5a0a1a,#a3213a 45%,#5a0a1a 78%)';
const DESIGNS = [
  { id: 'ranmini', name: 'Ranmini', kind: 'poruwa', a: 'Nethmi', b: 'Kasun', venue: 'Royal Garden Ballroom, Kandy',
    text: 'A carved gold poruwa, a lit brass lamp and araliya on maroon.', font: "'Great Vibes'", size: 15, top: 37.5, room: 600, lift: .36, sash: '#c9912f', seal: '#ffe2a0', foil: GOLD,
    pal: { bg: '#4a0a16', ink: '#ffeccb', acc: '#e7b04b', soft: '#5d101f', on: '#3a0710', cover: '#ffeccb' } },
  { id: 'swarna', name: 'Swarnamali', kind: 'poruwa', a: 'Sanduni', b: 'Ashan', venue: 'Hilltop Hall, Peradeniya',
    text: 'A Kandyan couple with hands together, framed in gold and araliya.', font: "'Great Vibes'", size: 14, top: 54.5, room: 620, sash: '#7a1022', seal: '#ffe2a0', foil: WINE,
    pal: { bg: '#fff8e6', ink: '#4a2412', acc: '#8a1f30', soft: '#f6e3b4', on: '#fff', cover: '#6b1020' } },
  { id: 'kirula', name: 'Kirula', kind: 'poruwa', a: 'Dilini', b: 'Isuru', venue: 'Lakeside Pavilion, Kandy',
    text: 'Velvet curtains open on a lake, with a pavilion and pink lotus.', font: "'Pinyon Script'", size: 13.5, top: 25, room: 520, pad: 21, sash: '#d9bd84', seal: '#fff0c4', eink: '#ffeccb', foil: WINE,
    pal: { bg: '#fdf5e6', ink: '#45161a', acc: '#8d1024', soft: '#f3dfc0', on: '#fff', cover: '#6f0d1f' } },
  { id: 'esala', name: 'Esala', kind: 'poruwa', a: 'Hiruni', b: 'Tharindu', venue: 'Royal Garden Ballroom, Kandy',
    text: 'A perahera with elephants and drummers passes below the couple.', font: "'Great Vibes'", size: 11, top: 55.2, room: 540, pad: 16, card: 56.8, line: [363, 36], sash: '#c2551a', seal: '#ffe2a0', foil: 'linear-gradient(170deg,#7c2410,#c65a24 45%,#7c2410 78%)',
    pal: { bg: '#fff9ee', ink: '#46200f', acc: '#a1411b', soft: '#f9e6c6', on: '#fff', cover: '#7c2410' } },
  { id: 'sithumina', name: 'Sithumina', kind: 'reception', a: 'Shehani', b: 'Dinuka', venue: 'Araliya Hall, Kurunegala',
    text: 'A couple hand in hand under an arch of white roses.', font: "'Pinyon Script'", size: 13.5, top: 58.5, room: 560, card: 62, line: [394, 40], sash: '#c98f7c', seal: '#ffe6d0',
    pal: { bg: '#fffaf0', ink: '#4d3620', acc: '#8a6420', soft: '#f7e8cb', on: '#fff', cover: '#5f431a' } },
  { id: 'malar', name: 'Malar', kind: 'hindu', a: 'Abirami', b: 'Karthik', venue: 'Temple Road Hall, Jaffna', parents: ['Mr. & Mrs. Sivakumar', 'Mr. & Mrs. Rajan'],
    text: 'A temple tower, marigold strings and lamps on teal.', font: "'Great Vibes'", size: 14.5, top: 38, room: 600, lift: .36, sash: '#a01650', seal: '#ffe2a0', foil: GOLD,
    pal: { bg: '#06323a', ink: '#fff3d6', acc: '#f0b03c', soft: '#0b4a54', on: '#06323a', cover: '#fff3d6' } },
  { id: 'firdaus', name: 'Firdaus', kind: 'nikah', a: 'Amina', b: 'Rashid', venue: 'Rose Garden Hall, Colombo 03', parents: ['Mr. & Mrs. Farook', 'Mr. & Mrs. Hameed'],
    text: 'Cream roses, lanterns and an emerald ribbon.', font: "'Great Vibes'", size: 15.5, top: 39, room: 640, sash: '#14573f', verse: ['وَخَلَقْنَاكُمْ أَزْوَاجًا', 'And We created you in pairs', 'Qur’an 78:8'],
    pal: { bg: '#fbf6e8', ink: '#2d4034', acc: '#80601f', soft: '#e2e7d3', on: '#fff', cover: '#2d4034' } },
  { id: 'seraphina', name: 'Seraphina', kind: 'church', a: 'Rebecca', b: 'Shane', venue: 'St. Anne’s Church, Negombo',
    text: 'White roses, candles and a rose window in ivory and blue.', font: "'Pinyon Script'", size: 14, top: 39, room: 600, lift: .3, sash: '#7f98ba', seal: '#fbe9bd',
    pal: { bg: '#fbf9f4', ink: '#2c3c58', acc: '#4d6993', soft: '#e6ecf5', on: '#fff', cover: '#2c3c58' } },
  { id: 'muthu', name: 'Muthu', kind: 'modern', a: 'Senali', b: 'Ruwan', venue: 'Palm Cove Hotel, Bentota',
    text: 'A gold hoop of flowers over the sea, with shells and pearls.', font: "'Parisienne'", size: 11, top: 30.5, room: 520, pad: 22, line: [181, 42], sash: '#1f8a90', seal: '#ffeec4',
    pal: { bg: '#fff8f0', ink: '#1d4c52', acc: '#1c7b82', soft: '#fbe8db', on: '#fff', cover: '#1d4c52' } }
];
DESIGNS.forEach(d => d.r3d = `assets/${d.id}/`);
const design = id => DESIGNS.find(d => d.id === id) || DESIGNS[0];
