// 3D designs. They use our own rendered 3D pictures in assets/; the SVG scene is the fallback.
{
  const more = [{
    id: 'seraphina', name: 'Seraphina', kind: 'church', a: 'Rebecca', b: 'Shane', venue: 'St. Anne’s Church, Negombo',
    text: 'White roses, candles and a rose window in ivory and blue.', font: "'Pinyon Script'", size: 14, top: 39, room: 600,
    r3d: 'assets/seraphina/', lift: .3, sash: '#7f98ba', seal: '#fbe9bd',
    pal: { bg: '#fbf9f4', ink: '#2c3c58', acc: '#4d6993', soft: '#e6ecf5', on: '#fff', cover: '#2c3c58' },
    scene: (u, d) => design('chapel').scene(u, d)
  }, {
    id: 'muthu', name: 'Muthu', kind: 'modern', a: 'Senali', b: 'Ruwan', venue: 'Palm Cove Hotel, Bentota',
    text: 'A gold hoop of flowers over the sea, with shells and pearls.', font: "'Parisienne'", size: 11, top: 30.5, room: 520, pad: 22, line: [181, 42],
    r3d: 'assets/muthu/', sash: '#1f8a90', seal: '#ffeec4',
    pal: { bg: '#fff8f0', ink: '#1d4c52', acc: '#1c7b82', soft: '#fbe8db', on: '#fff', cover: '#1d4c52' },
    scene: (u, d) => design('galle').scene(u, d)
  }];
  const PET = 'M0 4C-30-2-40-40-20-58-8-68 8-68 20-58 40-40 30-2 0 4';
  const rose = (u, x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse cx="3" cy="9" rx="60" ry="56" fill="#46563f" opacity=".2"/>
    ${many(7, i => `<path transform="rotate(${i * 360 / 7})" fill="url(#${u}p)" stroke="#d3bd91" stroke-width=".8" d="${PET}"/>`)}
    ${many(6, i => `<path transform="rotate(${i * 60 + 24}) scale(.72)" fill="url(#${u}p)" stroke="#cfb585" stroke-width="1" d="${PET}"/>`)}
    ${many(5, i => `<path transform="rotate(${i * 72 + 8}) scale(.48)" fill="url(#${u}q)" stroke="#c3a56f" stroke-width="1.500" d="${PET}"/>`)}
    <circle r="12" fill="#e2c897"/><path fill="none" stroke="#a9864c" stroke-width="2" stroke-linecap="round" d="M-7 3C-9-7 5-11 8-2 9 6-2 8-3 1-3-3 3-4 3 0"/></g>`;
  const bud = (u, x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${[-34, 34, 0].map(a => `<path transform="rotate(${a})" fill="url(#${u}p)" stroke="#d3bd91" stroke-width="1" d="M0 0C-14-10-14-32 0-42 14-32 14-10 0 0"/>`).join('')}<path fill="#6f8763" d="M-9-4C-4 6 4 6 9-4 5-1-5-1-9-4"/></g>`;
  const fern = (x, y, r, s, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path fill="none" stroke="${c}" stroke-width="1.500" d="M0 0Q12-60 0-120"/>${many(8, i => `<path fill="${c}" d="M${4 - i * .3} ${-14 - i * 13}c12-1 20-9 22-19-13 0-21 7-22 19M${4 - i * .3} ${-18 - i * 13}c-11-2-18-10-19-20 12 1 19 9 19 20"/>`)}</g>`;
  const lantern = (u, x, y, s) => `<path stroke="#a98338" d="M${x} 0V${y - 46 * s}"/><g transform="translate(${x} ${y}) scale(${s})"><circle r="50" fill="#ffe7a8" opacity=".35"/><circle cy="-46" r="5" fill="none" stroke="#a98338" stroke-width="2"/><path fill="url(#${u}g)" d="M0-42c4 10 20 12 22 24h-44c2-12 18-14 22-24M-24-18h48v6h-48zM-24 26h48v6h-48zM-16 32h32L6 46h-12z"/><path fill="#fff1c4" d="M-20-12h40v38h-40z"/><path fill="#ffc95c" d="M0-6c8 10 9 20 0 26-9-6-8-16 0-26"/><path fill="none" stroke="#a98338" stroke-width="2.500" d="M-20-12h40v38h-40zM-7-12v38M7-12v38"/><circle cy="51" r="4" fill="#a98338"/></g>`;
  const pearls = (x0, x1, y, dip, n) => many(n, i => { const t = i / (n - 1); return `<circle cx="${(x0 + (x1 - x0) * t).toFixed(1)}" cy="${(y + Math.sin(t * Math.PI) * dip).toFixed(1)}" r="${i % 4 ? 2.6 : 4}" fill="#fffaf0" stroke="#c9ad76" stroke-width=".7"/>`; });
  const ARCH = 'M44 640V232c0-34 16-48 34-58 20-12 22-32 44-42 26-10 44-22 58-50 14 28 32 40 58 50 22 10 24 30 44 42 18 10 34 24 34 58v408z';

  DESIGNS.unshift({
    id: 'ranmini', name: 'Ranmini', kind: 'poruwa', a: 'Nethmi', b: 'Kasun', venue: 'Royal Garden Ballroom, Kandy',
    text: 'A carved gold poruwa, a lit brass lamp and araliya on maroon.', font: "'Great Vibes'", size: 15, top: 37.5, room: 600,
    r3d: 'assets/ranmini/', lift: .36, sash: '#c9912f', seal: '#ffe2a0', foil: 'linear-gradient(170deg,#d39a36,#ffe9ae 45%,#c78f2f 78%)',
    pal: { bg: '#4a0a16', ink: '#ffeccb', acc: '#e7b04b', soft: '#5d101f', on: '#3a0710', cover: '#ffeccb' },
    scene: (u, d) => design('magul').scene(u, d)
  }, {
    id: 'malar', name: 'Malar', kind: 'hindu', a: 'Abirami', b: 'Karthik', venue: 'Temple Road Hall, Jaffna',
    text: 'A temple tower, marigold strings and lamps on teal.', font: "'Great Vibes'", size: 14.5, top: 38, room: 600,
    r3d: 'assets/malar/', lift: .36, sash: '#a01650', seal: '#ffe2a0', foil: 'linear-gradient(170deg,#d39a36,#ffe9ae 45%,#c78f2f 78%)',
    pal: { bg: '#06323a', ink: '#fff3d6', acc: '#f0b03c', soft: '#0b4a54', on: '#06323a', cover: '#fff3d6' },
    scene: (u, d) => design('kolam').scene(u, d)
  }, {
    id: 'firdaus', name: 'Firdaus', kind: 'nikah', a: 'Amina', b: 'Rashid', venue: 'Rose Garden Hall, Colombo 03',
    text: 'Cream roses, lanterns and an emerald ribbon.', font: "'Great Vibes'", size: 15.5, top: 39, room: 640,
    r3d: 'assets/firdaus/', sash: '#14573f', verse: ['وَخَلَقْنَاكُمْ أَزْوَاجًا', 'And We created you in pairs', 'Qur’an 78:8'],
    pal: { bg: '#fbf6e8', ink: '#2d4034', acc: '#80601f', soft: '#e2e7d3', on: '#fff', cover: '#2d4034' },
    scene: u => `<defs><radialGradient id="${u}b" cy=".45" r=".75"><stop stop-color="#fffbef"/><stop offset=".55" stop-color="#e9ecd8"/><stop offset="1" stop-color="#9fb291"/></radialGradient>
      <radialGradient id="${u}p" cx=".5" cy="1" r="1"><stop stop-color="#d9bd86"/><stop offset=".45" stop-color="#f6e8ca"/><stop offset="1" stop-color="#fffdf6"/></radialGradient><radialGradient id="${u}q" cx=".5" cy="1" r="1"><stop stop-color="#bf9a5c"/><stop offset=".6" stop-color="#f0dcb2"/><stop offset="1" stop-color="#fff6e0"/></radialGradient>
      <linearGradient id="${u}g" x2="1" y2="1"><stop stop-color="#f3dc9d"/><stop offset=".5" stop-color="#b88e3f"/><stop offset="1" stop-color="#ecd28d"/></linearGradient></defs>
      <path fill="#7f9874" d="M0 0h360v640H0z"/>${many(60, i => `<path fill="none" stroke="#a9bc98" stroke-opacity=".6" d="M${(i % 6) * 72 + (Math.floor(i / 6) % 2) * 36 - 18} ${Math.floor(i / 6) * 68 - 8}c14 14 14 28 0 42-14-14-14-28 0-42m-21 21c14-14 28-14 42 0-14 14-28 14-42 0"/>`)}
      <path fill="#33463a" opacity=".25" transform="translate(4 7)" d="${ARCH}"/><path fill="url(#${u}b)" d="${ARCH}"/><path fill="none" stroke="url(#${u}g)" stroke-width="7" d="${ARCH}"/><path fill="none" stroke="#b88e3f" stroke-width="1.200" transform="translate(10.800 16) scale(.94 .975)" d="${ARCH}"/>
      ${pearls(78, 180, 178, 30, 19)}${pearls(180, 282, 178, 30, 19)}<path fill="url(#${u}g)" d="M180 92c7 10 12 16 12 24s-5 13-12 13-12-5-12-13 5-14 12-24"/>
      ${lantern(u, 62, 262, .62)}${lantern(u, 298, 262, .62)}
      ${[[20, 90, 150, 1], [84, 30, 100, .9], [276, 30, -100, .9], [340, 90, -150, 1], [30, 520, 10, 1.1], [330, 520, -10, 1.1], [120, 612, 62, 1], [240, 612, -62, 1], [70, 560, 32, 1], [290, 560, -32, 1]].map((l, i) => fern(...l, i % 2 ? '#5d7a56' : '#456447')).join('')}
      ${[[112, 34, 1, 110], [248, 34, 1, -110], [22, 176, 1, 170], [338, 176, 1, -170], [150, 606, 1, 50], [210, 606, 1, -50], [24, 446, 1, 10], [336, 446, 1, -10], [92, 536, .9, 30], [268, 536, .9, -30]].map(l => bud(u, ...l)).join('')}
      ${rose(u, 34, 38, .92, 10)}${rose(u, 326, 38, .92, 40)}${rose(u, 84, 22, .5, 70)}${rose(u, 276, 22, .5, 20)}${rose(u, 18, 112, .52, 30)}${rose(u, 342, 112, .52, 60)}
      ${rose(u, 46, 588, 1.12, 0)}${rose(u, 314, 588, 1.12, 30)}${rose(u, 112, 624, .72, 50)}${rose(u, 248, 624, .72, 10)}${rose(u, 26, 502, .6, 80)}${rose(u, 334, 502, .6, 25)}${rose(u, 180, 634, .56, 15)}`
  }, ...more);
}
