// The invitation designs. Each one has colours, fonts, sample details and an original SVG scene (360 x 640).
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const grad = (id, a, b, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/>${c ? `<stop offset=".55" stop-color="${b}"/>` : ''}<stop offset="1" stop-color="${c || b}"/></linearGradient>`;
const sky = (u, a, b, c) => `<defs>${grad(u, a, b, c)}</defs><path fill="url(#${u})" d="M0 0h360v640H0z"/>`;
const leaf = (x, y, r, s, c, v) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path fill="${c}" d="M0 0C22-22 26-68 0-104-26-68-22-22 0 0"/><path stroke="${v}" stroke-width="1.5" fill="none" d="M0 0V-92M0-26l12-14M0-26l-12-14M0-50l11-13M0-50l-11-13"/></g>`;
const araliya = (x, y, s, r = 0, e = '#fff', m = '#f7b733') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${many(5, i => `<g transform="rotate(${i * 72})"><path fill="${e}" d="M0 0C-24-14-25-50 0-58 20-52 21-20 0 0"/><path fill="${m}" opacity=".85" d="M0 0C-11-9-10-26 0-32 7-26 8-10 0 0"/><path fill="none" stroke="#c98a95" stroke-opacity=".45" d="M0 0C20-20 20-50 0-58"/></g>`)}</g>`;
const lotus = (x, y, s, a, b, c) => `<g transform="translate(${x} ${y}) scale(${s})">${[-78, 78, -56, 56].map(r => `<path transform="rotate(${r})" fill="${a}" d="M0 0C-24-24-20-70 0-96 20-70 24-24 0 0"/>`).join('')}${[-34, 34].map(r => `<path transform="rotate(${r})" fill="${b}" d="M0 0C-28-28-22-80 0-108 22-80 28-28 0 0"/>`).join('')}<path fill="${c}" d="M0 0C-30-30-24-86 0-116 24-86 30-30 0 0"/>${[-34, 0, 34].map(r => `<path transform="rotate(${r})" stroke="#b9872f" stroke-opacity=".5" fill="none" d="M0-10V-88"/>`).join('')}</g>`;
const lamp = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="#ffdf7e" d="M0-128c9 12 9 20 0 26-9-6-9-14 0-26"/><path fill="${c}" d="M-22-102h44c-2 14-12 18-22 18s-20-4-22-18M-4-84h8v18h-8zM-10-66h20v7h-20zM-4-59h8v36h-8zM-9-34H9v6H-9zM-26-8C-16-22 16-22 26-8v8h-52z"/><path fill="${d}" d="M4-84h-3v61h3zM8-18c8 2 14 5 18 10v8H8z"/></g>`;

const DESIGNS = [
  { id: 'magul', name: 'Magul', kind: 'poruwa', a: 'Sanduni', b: 'Ashan', venue: 'Lake House Ballroom, Kandy',
    text: 'A gold poruwa on deep maroon, with lamps and coconut flowers.', font: "'Great Vibes'", size: 15, top: 32,
    pal: { bg: '#4a0a16', ink: '#ffeccb', acc: '#e7b04b', soft: '#641322', on: '#3a0710', cover: '#ffeccb' },
    scene: u => sky(u, '#7c1426', '#3a0710') + `<g fill="#e7b04b">
      <circle cx="180" cy="250" r="190" opacity=".07"/><circle cx="180" cy="250" r="150" opacity=".07"/>
      <path d="M180 22c5 10 9 14 9 21s-4 11-9 11-9-4-9-11 4-11 9-21M160 60c10-8 30-8 40 0 12 26 62 34 122 42l22 24H16l22-24c60-8 110-16 122-42"/>
      <path fill="#a86f1f" d="M16 126h328l-8 13H24z"/><path d="M40 139h14v401H40zM306 139h14v401h-14z"/><path fill="#a86f1f" d="M50 139h4v401h-4zM316 139h4v401h-4z"/>
      ${[170, 330, 490].map(y => `<path d="M34 ${y}h26v9H34zM300 ${y}h26v9h-26z"/>`).join('')}
      <path d="M22 540h316v22H22z"/><path fill="#a86f1f" d="M22 562h316v8H22z"/><path fill="#c98f33" d="M8 570h344v26H8z"/><path fill="#8a5916" d="M0 596h360v44H0z"/>
      ${many(11, i => `<path fill="#8a5916" d="M${30 + i * 28} 546l10 6-10 6-10-6z"/>`)}</g>
      ${many(5, i => `<path fill="none" stroke="#fff3da" stroke-width="5" stroke-dasharray="1 7" stroke-linecap="round" d="M${54 + i * 50.4} 141q25.2 ${34} 50.4 0"/>`)}
      ${[84, 276].map(x => `<g transform="translate(${x} 540)">${[-44, -22, 0, 22, 44].map(r => `<path transform="translate(0 -40) rotate(${r})" fill="none" stroke="#fff0bd" stroke-width="5" stroke-dasharray="2 5" stroke-linecap="round" d="M0 0q4-34 0-58"/>`).join('')}<path fill="#b9502c" d="M-13-44h26l-4 8c14 6 16 26 2 36h-22c-14-10-12-30 2-36z"/><path fill="#8a3418" d="M9-36c14 6 16 26 2 36H3c8-10 8-26 0-36z"/></g>`).join('')}
      ${lamp(140, 540, .62, '#f0c263', '#b57a22')}${lamp(220, 540, .62, '#f0c263', '#b57a22')}` },
  { id: 'hantana', name: 'Hantana', kind: 'modern', a: 'Dilki', b: 'Ravindu', venue: 'Misty Ridge Hotel, Nuwara Eliya',
    text: 'Tea country at sunrise, with mist between the hills.', font: "'Cormorant Garamond'", size: 14, top: 13,
    pal: { bg: '#f3f8f5', ink: '#17413f', acc: '#d9653b', soft: '#dcebe5', on: '#fff', cover: '#17413f' },
    scene: u => sky(u, '#fbd9b8', '#fdeedd', '#e4f1ec') + `<circle cx="256" cy="318" r="46" fill="#fff6dc"/><circle cx="256" cy="318" r="70" fill="#fff6dc" opacity=".4"/>
      <path fill="#b9d6d0" d="M0 372c40-34 70-50 104-24 30-50 70-76 112-22 40-26 90-24 144 26v288H0z"/><path fill="#8fbab3" d="M0 420c60-44 104-34 150-2 54-44 116-62 210 6v216H0z"/>
      <path fill="#fff" opacity=".45" d="M0 452c70-22 130 10 190-4s110-18 170 0v36H0z"/>
      <path fill="#4f8c82" d="M0 480c70-40 150-26 208 10 50-26 100-30 152-12v162H0z"/><path fill="#2a6660" d="M0 536c96-50 210-26 360 34v70H0z"/>
      ${many(6, i => `<path fill="none" stroke="#5fa08f" stroke-width="5" stroke-linecap="round" stroke-dasharray="11 6" d="M0 ${556 + i * 17}c96-46 210-24 360 32"/>`)}
      ${[[40, 500, 1], [60, 504, .8], [322, 520, 1.1]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="#17413f" d="M-1.500-50h3V22h-3z"/><path fill="#1f544f" d="M0-74c16 14 20 34 12 58h-24c-8-24-4-44 12-58"/><path fill="#17413f" d="M0-74c16 14 20 34 12 58H2c6-22 4-40-2-58"/></g>`).join('')}
      <path fill="none" stroke="#17413f" stroke-width="2" stroke-linecap="round" d="M70 300q7-8 13 0 6-8 13 0M112 282q5-6 10 0 5-6 10 0"/>` },
  { id: 'nelum', name: 'Nelum', kind: 'poruwa', a: 'Ishara', b: 'Malith', venue: 'Water Garden Hall, Anuradhapura',
    text: 'White lotus on still water under a fine gold arch.', font: "'Pinyon Script'", size: 15, top: 20,
    pal: { bg: '#ffffff', ink: '#4a3712', acc: '#a87719', soft: '#f5efdf', on: '#fff', cover: '#4a3712' },
    scene: u => sky(u, '#ffffff', '#fbf6e8', '#d5e6e2') + `<path fill="none" stroke="#c79a3e" stroke-width="2" d="M36 640V190C36 90 110 70 180 24c70 46 144 66 144 166v450"/><path fill="none" stroke="#c79a3e" stroke-opacity=".5" d="M46 640V194C46 100 116 80 180 37c64 43 134 63 134 157v446"/>
      <circle cx="180" cy="24" r="5" fill="#c79a3e"/><path fill="#a9ccc7" d="M0 520h360v120H0z"/><path fill="#8dbab4" d="M0 566c80-12 240 12 360 0v74H0z"/>
      ${[[60, 560, 70], [300, 552, 66], [180, 606, 110], [20, 622, 60], [344, 618, 60]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y + 4}" rx="${r}" ry="${r * .24}" fill="#4f857a"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .23}" fill="#6fa595"/><path stroke="#a5cdbd" d="M${x} ${y}h${r * .8}M${x} ${y}h${-r * .8}M${x} ${y}l${r * .5} ${r * .14}M${x} ${y}l${-r * .5} ${r * .14}"/>`).join('')}
      ${lotus(66, 552, .62, '#f3dfd6', '#fbeee8', '#fff')}${lotus(302, 546, .56, '#f3dfd6', '#fbeee8', '#fff')}${lotus(180, 600, 1.15, '#efcfc6', '#f9e6df', '#fff')}` },
  { id: 'araliya', name: 'Araliya', kind: 'modern', a: 'Hiruni', b: 'Tharindu', venue: 'Garden Terrace, Colombo 07',
    text: 'Temple flowers and leaves on soft blush.', font: "'Parisienne'", size: 14, top: 36,
    pal: { bg: '#fff1f3', ink: '#6b1f38', acc: '#c23a62', soft: '#fcdbe2', on: '#fff', cover: '#6b1f38' },
    scene: u => sky(u, '#fcd5dd', '#fff1f3', '#fbd0d9') + `<circle cx="180" cy="315" r="148" fill="#fff" opacity=".6"/><circle cx="180" cy="315" r="138" fill="none" stroke="#c23a62" stroke-opacity=".4"/>
      ${[[262, 110, -140, 1], [330, 170, -190, 1.3], [230, 60, -100, 1.3], [180, 40, -80, 1], [320, 210, -170, 1.1], [110, 530, 30, 1.05], [40, 470, -10, 1.3], [140, 590, 80, 1.4], [40, 440, 14, 1.1], [200, 610, 85, 1.1]].map((l, i) => leaf(...l, i % 2 ? '#4d8567' : '#6da283', '#a9cdb2')).join('')}
      ${araliya(300, 74, 1.25, 10)}${araliya(228, 54, .85, 40)}${araliya(336, 158, .95, 60, '#ffe3e8')}${araliya(278, 142, .7, 20)}${araliya(58, 566, 1.35, 30)}${araliya(136, 596, .95, 0, '#ffe3e8')}${araliya(34, 480, .85, 50)}${araliya(104, 512, .65, 10)}${araliya(206, 616, .6, 30)}${araliya(300, 500, .32, 20)}${araliya(70, 150, .3, 50)}` },
  { id: 'kolam', name: 'Kolam', kind: 'hindu', a: 'Kavya', b: 'Arjun', venue: 'Lotus Mahal, Jaffna',
    text: 'Marigold garlands, mango leaves and a white rice-flour kolam.', font: "'Playfair Display'", size: 12.5, top: 27,
    pal: { bg: '#0c5560', ink: '#fff6e0', acc: '#ffb52e', soft: '#146a76', on: '#063a42', cover: '#fff6e0' },
    scene: u => sky(u, '#0f6b77', '#084550') + `${many(13, i => leaf(i * 30, 24, 180, .62, i % 2 ? '#4f9a4a' : '#77b858', '#d2e8a0'))}<path fill="#c9471f" d="M0 0h360v26H0z"/><path stroke="#ffb52e" stroke-width="3" stroke-dasharray="6 6" d="M0 13h360"/>
      ${many(4, i => many(9, j => { const t = j / 8, x = i * 90 + t * 90, y = 34 + Math.sin(t * Math.PI) * 52; return `<circle cx="${x}" cy="${y}" r="10" fill="${j % 2 ? '#ff9a1f' : '#ffc53a'}"/><circle cx="${x}" cy="${y}" r="4.500" fill="${j % 2 ? '#d96f0c' : '#ee9a1a'}"/>`; }))}
      <g transform="translate(180 520)" fill="none" stroke="#fff" stroke-width="3">${many(8, i => `<g transform="rotate(${i * 45})"><path d="M0 0C-26-30-26-66 0-92 26-66 26-30 0 0"/><path stroke="#ffb52e" d="M0-14c-12-20-12-38 0-54 12 16 12 34 0 54"/><path d="M0-92c-34-2-46 14-65 27M0-92c-10-14-8-26 0-34 8 8 10 20 0 34"/><circle cy="-108" r="3" fill="#fff" stroke="none"/></g>`)}${many(16, i => `<circle transform="rotate(${i * 22.5 + 11.25})" cy="-138" r="3.500" fill="#ffb52e" stroke="none"/>`)}<circle r="8" fill="#c9471f" stroke="none"/></g>` },
  { id: 'chapel', name: 'Chapel', kind: 'church', a: 'Amanda', b: 'Dinesh', venue: 'St. Anne’s Church, Negombo',
    text: 'Light through a stained glass window, for a church wedding.', font: "'Tangerine'", size: 19, top: 38,
    pal: { bg: '#f7f9ff', ink: '#22326b', acc: '#b52b4a', soft: '#e2e8fb', on: '#fff', cover: '#22326b' },
    scene: u => `<defs>${grad(u, '#ffffff', '#e8eeff')}<clipPath id="${u}c"><path d="M28 640V250C28 140 100 60 180 18c80 42 152 122 152 232v390z"/></clipPath></defs><path fill="#cfd6ea" d="M0 0h360v640H0z"/><path fill="#b5bfda" d="M14 640V250C14 130 92 46 180 2c88 44 166 128 166 248v390z"/>
      <g clip-path="url(#${u}c)" stroke="#22326b" stroke-width="3">${many(16, i => { const a = (180 + i * 11.25) * Math.PI / 180, b = (191.25 + i * 11.25) * Math.PI / 180, p = r => `${180 + Math.cos(a) * r} ${250 + Math.sin(a) * r}`, q = r => `${180 + Math.cos(b) * r} ${250 + Math.sin(b) * r}`, c = ['#d8405f', '#f2b134', '#3f7fd0', '#6d4bb0', '#2fa39a']; return `<path fill="${c[i % 5]}" d="M${p(100)}L${p(178)} ${q(178)} ${q(100)}z"/><path fill="${c[(i + 2) % 5]}" d="M${p(178)}L${p(300)} ${q(300)} ${q(178)}z"/>`; })}
      ${many(7, i => `<path fill="${['#3f7fd0', '#f2b134', '#d8405f', '#2fa39a', '#6d4bb0'][i % 5]}" d="M20 ${250 + i * 58}h60v58H20z"/><path fill="${['#d8405f', '#2fa39a', '#f2b134', '#6d4bb0', '#3f7fd0'][i % 5]}" d="M280 ${250 + i * 58}h60v58h-60z"/>`)}
      <path fill="url(#${u})" d="M66 640V262c0-84 60-130 114-158 54 28 114 74 114 158v378z"/></g>
      <path fill="none" stroke="#22326b" stroke-width="6" d="M28 640V250C28 140 100 60 180 18c80 42 152 122 152 232v390"/><path fill="#b98a2c" d="M176 146h8v18h15v8h-15v36h-8v-36h-15v-8h15z"/>
      ${[[120, 640, -14, 1.2], [180, 640, 0, 1.3], [240, 640, 14, 1.2], [90, 640, -34, 1], [270, 640, 34, 1]].map((l, i) => leaf(...l, i % 2 ? '#7fa58a' : '#9cbda4', '#dcebdf')).join('')}${araliya(140, 590, .6, 0, '#fff', '#f3d27a')}${araliya(222, 588, .62, 30, '#fff', '#f3d27a')}${araliya(180, 612, .85, 14, '#fff', '#f3d27a')}` },
  { id: 'noor', name: 'Noor', kind: 'nikah', a: 'Zainab', b: 'Imran', venue: 'Crescent Hall, Beruwala',
    text: 'Lanterns, a crescent and a night sky for a Nikah.', font: "'Aref Ruqaa'", size: 12, top: 35,
    pal: { bg: '#171c4a', ink: '#f7ecd2', acc: '#eac26a', soft: '#232a66', on: '#171c4a', cover: '#f7ecd2' },
    scene: u => `<defs>${grad(u, '#141a4d', '#33388a', '#8a5a9c')}<clipPath id="${u}c"><path d="M40 640V236c0-60 40-70 52-104 18-54 60-54 88-92 28 38 70 38 88 92 12 34 52 44 52 104v404z"/></clipPath></defs><path fill="#0f1338" d="M0 0h360v640H0z"/>
      ${many(48, i => `<path fill="none" stroke="#eac26a" stroke-opacity=".28" d="M${(i % 6) * 72} ${Math.floor(i / 6) * 84 - 6}l18 24 24 18-24 18-18 24-18-24-24-18 24-18z"/>`)}
      <g clip-path="url(#${u}c)"><path fill="url(#${u})" d="M0 0h360v640H0z"/>${many(34, i => `<circle cx="${(i * 97) % 280 + 40}" cy="${(i * 61) % 400 + 60}" r="${i % 4 ? 1 : 2}" fill="#fff" opacity=".8"/>`)}
      <path fill="#eac26a" d="M196 112a38 38 0 1 0 28 60 31 31 0 1 1-28-60"/>
      <path fill="#4d3b86" d="M40 520h30v-60c0-20 12-24 20-40 8 16 20 20 20 40v60h30c0-60 34-66 60-104 26 38 60 44 60 104h60v120H40z"/><path fill="#241f5c" d="M40 560h50c0-34 22-40 34-62 12 22 34 28 34 62h50v-76c0-10 8-14 12-26 4 12 12 16 12 26v76h88v80H40z"/>${[70, 104, 140, 176, 262, 290].map(x => `<path fill="#ffd98a" d="M${x} 620v-18c0-6 4-8 6-12 2 4 6 6 6 12v18z"/>`).join('')}</g>
      <path fill="none" stroke="#eac26a" stroke-width="4" d="M40 640V236c0-60 40-70 52-104 18-54 60-54 88-92 28 38 70 38 88 92 12 34 52 44 52 104v404"/>
      ${[[70, 214, 1], [290, 214, 1], [112, 128, .6], [250, 128, .6]].map(([x, y, s]) => `<path stroke="#eac26a" d="M${x} 0v${y - 40 * s}"/><g transform="translate(${x} ${y}) scale(${s})"><circle r="44" cy="4" fill="#ffd98a" opacity=".16"/><path fill="#eac26a" d="M0-42l5 8c10 4 14 10 15 16h-40c1-6 5-12 15-16zM-20-16h40v5h-40zM-16 26h32l-6 12h-20z"/><path fill="#ffe7ad" d="M-17-11h34l-4 37h-26z"/><path fill="none" stroke="#a87a2a" stroke-width="2" d="M-17-11l4 37M17-11l-4 37M0-11v37M-15 7h30"/></g>`).join('')}` },
  { id: 'galle', name: 'Galle', kind: 'modern', a: 'Maya', b: 'Shehan', venue: 'Fort View Villa, Galle',
    text: 'The lighthouse, a palm and the southern sea at sunset.', font: "'Sacramento'", size: 17, top: 12,
    pal: { bg: '#fff5ee', ink: '#5a1f3a', acc: '#d94f3d', soft: '#ffe0cf', on: '#fff', cover: '#5a1f3a' },
    scene: u => sky(u, '#ffb59a', '#ffd7a8', '#fff0c9') + `<circle cx="150" cy="430" r="56" fill="#fff4cf"/><path fill="#fff" opacity=".5" d="M0 330c30-14 60-6 80 2 20-10 50-6 64 6H0zM230 296c24-12 40-6 56 2 20-8 50-4 74 8H230z"/>
      <path fill="#3b8f9c" d="M0 440h360v200H0z"/><path fill="#fff4cf" opacity=".7" d="M110 446h84v5h-84zM122 460h58v5h-58zM134 474h38v5h-38zM126 490h46v5h-46z"/><path fill="#2b7585" d="M0 520c40-14 80 12 130 0s90 10 130 0 70 2 100 0v120H0z"/>
      <path fill="none" stroke="#d9f0ec" stroke-width="3" stroke-linecap="round" d="M20 540c20-8 36 6 60 0M90 566c24-8 40 6 70 0M10 594c20-8 40 6 64 0"/>
      <path fill="#a5694f" d="M190 508l24-14 146-8v154H176z"/><path fill="#87503c" d="M190 508l170-12v144H176z"/>${many(5, i => `<path stroke="#6d3e2f" d="M186 ${526 + i * 22}h174"/>`)}
      <path fill="#fff" d="M262 326h36l10 170h-56z"/><path fill="#ead2cc" d="M284 326h14l10 170h-20z"/><path fill="#d94f3d" d="M256 318h48v9h-48zM262 284h36l-18-20z"/><path fill="#5a1f3a" d="M266 286h28v32h-28z"/><path fill="#ffe28a" d="M271 291h18v22h-18z"/><path fill="#5a1f3a" d="M274 470h13v26h-13zM275 370h9v14h-9zM274 420h9v14h-9z"/>
      <path fill="none" stroke="#5a2f2a" stroke-width="9" stroke-linecap="round" d="M46 640c-6-90 4-170 34-246"/>
      ${[-100, -66, -30, 12, 48, 84, 118].map((r, i) => `<path transform="translate(80 394) rotate(${r})" fill="${i % 2 ? '#1f5a55' : '#2d766c'}" d="M0 0C-12-34 6-78 30-92 24-60 26-28 0 0"/>`).join('')}<circle cx="76" cy="400" r="7" fill="#8a4a2c"/><circle cx="88" cy="402" r="7" fill="#a35c37"/>` }
];
const design = id => DESIGNS.find(d => d.id === id) || DESIGNS[0];
