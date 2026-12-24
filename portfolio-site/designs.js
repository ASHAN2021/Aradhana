// The two invitation designs: colours, fonts and the sample details shown until a couple types their own.
// Pictures are in assets/<id>/: p1 to p5 are sample photos (p1 sits behind the names), bloom and petal are flowers.
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
// Colours a couple can give each function: two background colours, then the text colour on them
const COLOURS = {
  beige: ['#f0e2c8', '#dcc49a', '#43301b'], yellow: ['#ffdc5e', '#f6b02c', '#452800'], green: ['#23764a', '#12502f', '#ffffff'], 'purple & pink': ['#6a34a0', '#c02d78', '#ffffff'],
  'red & gold': ['#8e0f24', '#a3560f', '#fff3d4'], ivory: ['#fdf8ec', '#efe2c4', '#3c3222'], blue: ['#2b5590', '#173560', '#ffffff'], peach: ['#ffd9c2', '#f5b394', '#4d2414'], maroon: ['#7a1428', '#4c0a18', '#fff0d8'], white: ['#ffffff', '#f0eeea', '#33302b']
};
const DESIGNS = [
  { id: 'torana', name: 'Torana', text: 'Carved doors swing open onto a thin gold arch. Every function has its own colour.', font: "'Rozha One'", size: 11.5,
    a: 'Arjun', b: 'Meera', p1: 'Suresh & Latha Kumar', p2: 'Ravi & Anjali Nair', rite: 'Pheras', time: '19:30', venue: 'Lotus Garden Hall, 24 Lake Road, Colombo 07', close: 'With love, the Kumar & Nair families',
    photos: ['The lamps are lit', 'The day we said yes', 'At our family home', 'Perahera night in Kandy', 'Marigolds, her favourite'],
    // o = days from the wedding, t = time, p = place, w = what to wear, c = colour
    events: [{ x: 'Mata Pujan', o: -3, t: '09:00', p: 'Family home, Colombo 06', w: 'Traditional', c: 'beige' }, { x: 'Haldi', o: -2, t: '10:00', p: 'Family home, Colombo 06', w: 'Wear yellow', c: 'yellow' }, { x: 'Mehendi', o: -2, t: '16:00', p: 'Garden Terrace, Colombo 07', w: 'Wear green', c: 'green' }, { x: 'Sangeet', o: -1, t: '19:00', p: 'Garden Terrace, Colombo 07', w: 'Indo-western', c: 'purple & pink' }, { x: 'Baraat & Pheras', o: 0, t: '18:00', p: 'Lotus Garden Hall', w: 'Festive', c: 'red & gold' }, { x: 'Reception', o: 1, t: '19:30', p: 'Lotus Garden Hall', w: 'Formal', c: 'maroon' }],
    pal: { bg: '#fff7e8', ink: '#4a0d18', acc: '#981730', soft: '#fbe4b8', on: '#ffffff', cover: '#fff0cf', deep: '#5d0b1b' } },
  { id: 'pustaka', name: 'Pustaka', text: 'A cloth-bound book opens to your names. Guests pull a tassel to unroll the date.', font: "'Fraunces'", size: 11.5,
    a: 'Zayan', b: 'Amina', p1: 'Imran & Nadia Farook', p2: 'Yusuf & Sara Hameed', rite: 'Nikah', time: '17:00', venue: 'Rose Garden Hall, 8 Flower Road, Colombo 03', close: 'With love, the Farook & Hameed families',
    photos: ['Roses from the first morning', 'Where he asked', 'Our quiet place by the lake', 'Lanterns at her window', 'Every weekend, the sea'],
    events: [{ x: 'Dholki', o: -3, t: '19:00', p: 'Family home, Colombo 05', w: 'Traditional', c: 'peach' }, { x: 'Mehndi', o: -1, t: '18:30', p: 'Garden Terrace, Colombo 07', w: 'Wear green', c: 'green' }, { x: 'Barat', o: 0, t: '17:00', p: 'Rose Garden Hall', w: 'Festive', c: 'red & gold' }, { x: 'Walima', o: 1, t: '19:30', p: 'Palm Cove Hotel', w: 'Formal', c: 'ivory' }],
    pal: { bg: '#f7f0e2', ink: '#22362c', acc: '#2c5a45', soft: '#e7dcc4', on: '#ffffff', cover: '#fff6e2', deep: '#1c3a2d' } }
];
DESIGNS.forEach(d => d.dir = `assets/${d.id}/`);
const design = id => DESIGNS.find(d => d.id === id) || DESIGNS[0];
