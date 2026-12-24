// What the visitor has typed and chosen. Shared by the main page and the sample page, and kept only in their browser.
const store = {
  key: 'invite-site-1',
  get() { try { return JSON.parse(localStorage.getItem(this.key)) || {}; } catch { return {}; } },
  set(v) { try { localStorage.setItem(this.key, JSON.stringify(v)); } catch { /* photo too large or storage off */ } }
};
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nextSat = () => { const d = new Date(); d.setDate(d.getDate() + 240); d.setDate(d.getDate() + (6 - d.getDay())); return iso(d); };
const DAY = {
  poruwa: [['09:00', 'Guests arrive'], ['09:42', 'Poruwa ceremony'], ['10:30', 'Lighting of the oil lamp'], ['12:30', 'Lunch'], ['16:00', 'Going away']],
  hindu: [['08:30', 'Guests arrive'], ['09:36', 'Muhurtham'], ['12:00', 'Lunch']],
  church: [['15:00', 'Church service'], ['18:00', 'Reception'], ['18:45', 'Cutting the cake'], ['20:00', 'Dinner']],
  nikah: [['16:30', 'Guests arrive'], ['17:00', 'Nikah'], ['19:30', 'Walima dinner']],
  reception: [['18:30', 'Guests arrive'], ['19:00', 'Reception'], ['19:45', 'Cutting the cake'], ['20:30', 'Dinner']],
  modern: [['16:00', 'Guests arrive'], ['16:30', 'Registration'], ['18:00', 'Cutting the cake'], ['19:30', 'Dinner']]
};
const GUESTS = () => [
  [1, 'Nimal & family', 4, 'opened', 'none'], [2, 'Mr. & Mrs. Perera', 2, 'opened', 'yes', 2, 0, 'Wishing you a lifetime of happiness.'], [3, 'Aunty Kumari', 3, 'opened', 'yes', 3, 1, 'So happy for you both!'],
  [4, 'Fathima & Rizwan', 2, 'opened', 'maybe', 2, 0], [5, 'Office friends', 8, 'opened', 'yes', 7, 0], [6, 'Selvam family', 5, 'sent', 'none'], [7, 'Uncle Bandula', 2, 'opened', 'no', 0, 0, 'We are abroad that week. Blessings!'], [8, 'Chamari', 1, 'new', 'none']
].map(([id, name, seats, inv, ans, n = 0, meal = 0, wish = '']) => ({ id, name, seats, inv, ans, n, meal, wish, ph: '' }));
const S = Object.assign({ lang: 'en', plang: 'en', ds: DESIGNS[0].id, d: {}, plan: 'two', step: 0, langs: ['si', 'en'], note: '', guests: GUESTS(), ticks: [] }, store.get());
S.ds = design(S.ds).id; // a design that is no longer offered becomes the first one
const save = () => store.set(S);
// The couple's own details, with sample details of the chosen design where they have typed nothing
const D = id => { const ds = design(id), d = S.d, P = ds.parents || ['Mr. & Mrs. Fernando', 'Mr. & Mrs. Silva']; return { a: d.a || ds.a, b: d.b || ds.b, date: d.date || nextSat(), time: d.time || DAY[ds.kind][0][0], venue: d.venue || ds.venue, p1: d.p1 ?? P[0], p2: d.p2 ?? P[1], photo: d.photo, events: d.events || DAY[ds.kind].map(([t, x]) => ({ t, x })) }; };
