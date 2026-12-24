// What the visitor has typed and chosen. Shared by the main page and the sample page, and kept only in their browser.
const store = {
  key: 'invite-site-1',
  get() { try { return JSON.parse(localStorage.getItem(this.key)) || {}; } catch { return {}; } },
  set(v) { try { localStorage.setItem(this.key, JSON.stringify(v)); return true; } catch { return false; /* photos too large or storage off */ } }
};
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nextSat = () => { const d = new Date(); d.setDate(d.getDate() + 240); d.setDate(d.getDate() + (6 - d.getDay())); return iso(d); };
const GUESTS = () => [
  [1, 'Nimal & family', 4, 'opened', 'none'], [2, 'Mr. & Mrs. Perera', 2, 'opened', 'yes', 2, 0, 'Wishing you a lifetime of happiness.'], [3, 'Aunty Kumari', 3, 'opened', 'yes', 3, 1, 'So happy for you both!'],
  [4, 'Fathima & Rizwan', 2, 'opened', 'maybe', 2, 0], [5, 'Office friends', 8, 'opened', 'yes', 7, 0], [6, 'Selvam family', 5, 'sent', 'none'], [7, 'Uncle Bandula', 2, 'opened', 'no', 0, 0, 'We are abroad that week. Blessings!'], [8, 'Chamari', 1, 'new', 'none']
].map(([id, name, seats, inv, ans, n = 0, meal = 0, wish = '']) => ({ id, name, seats, inv, ans, n, meal, wish, ph: '' }));
const S = Object.assign({ lang: 'en', plang: 'en', ds: DESIGNS[0].id, d: {}, plan: 'two', step: 0, langs: ['si', 'en'], note: '', guests: GUESTS(), ticks: [] }, store.get());
S.ds = design(S.ds).id; // a design that is no longer offered becomes the first one
if (S.d.photo) { S.d.photos ??= [{ src: S.d.photo, cap: '' }]; delete S.d.photo; } // older saved details had one photo
const save = () => store.set(S);
// The couple's own details, with sample details of the chosen design where they have typed nothing
const shift = (date, n) => { const x = new Date(date + 'T12:00:00'); x.setDate(x.getDate() + n); return iso(x); };
const D = id => {
  const ds = design(id), d = S.d, date = d.date || nextSat(), v = {};
  for (const k of ['a', 'b', 'time', 'venue', 'close']) v[k] = d[k] || ds[k];
  for (const k of ['p1', 'p2', 'rite']) v[k] = d[k] ?? ds[k];
  return { ...v, own: !!d.close, date, map: d.map || '', song: d.song || '',
    photos: d.photos?.length ? d.photos : ds.photos.map((cap, i) => ({ src: `${ds.dir}p${i + 1}.webp`, cap })),
    events: d.events ? d.events.map(e => ({ p: '', w: '', c: 'beige', ...e, day: e.day || date })) : ds.events.map(({ o, ...e }) => ({ ...e, day: shift(date, o) })) };
};
// The couple's own MP3 is too big for localStorage, so it is kept in the browser's database
const Song = {
  db: () => new Promise((ok, no) => { const r = indexedDB.open('invite-song', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }),
  async run(mode, f) { const db = await this.db(); return new Promise((ok, no) => { const t = db.transaction('f', mode), r = f(t.objectStore('f')); t.oncomplete = () => { db.close(); ok(r.result); }; t.onerror = t.onabort = () => { db.close(); no(t.error); }; }); },
  get() { return this.run('readonly', s => s.get('mp3')).catch(() => null); }, put(b) { return this.run('readwrite', s => s.put(b, 'mp3')); }, del() { return this.run('readwrite', s => s.delete('mp3')).catch(() => 0); }
};
