// The sample invitation on its own page: preview.html#d=<design>&l=<language>&g=<demo guest>. Names in the link (a, b, date) win over saved ones, so a shared link shows the same names.
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const q = new URLSearchParams(location.hash.slice(1)) /* after #, so names are never sent to a server */, g = S.guests.find(x => x.id == q.get('g'));
const TXT = {
  en: { back: 'All designs', use: 'Use this design', hint: 'This is exactly what a guest sees. Tap to open it, then scroll.', again: 'Play again', share: 'Send this sample on WhatsApp', copy: 'Copy the link', copied: 'Link copied', turn: 'Turn your phone upright to see it full size', more: 'See another design', msg: 'Have a look at this wedding invitation design:' },
  si: { back: 'සියලු මෝස්තර', use: 'මෙය තෝරන්න', hint: 'අමුත්තෙකු දකින්නේ මෙලෙසමයි. විවෘත කිරීමට තට්ටු කර පහළට යන්න.', again: 'නැවත බලන්න', share: 'මෙය WhatsApp එකෙන් යවන්න', copy: 'ලින්ක් එක පිටපත් කරන්න', copied: 'පිටපත් කළා', turn: 'සම්පූර්ණ ප්‍රමාණයෙන් බැලීමට දුරකථනය කෙළින් කරන්න', more: 'තවත් මෝස්තරයක් බලන්න', msg: 'මේ මංගල ආරාධනා මෝස්තරය බලන්න:' },
  ta: { back: 'அனைத்து வடிவமைப்புகள்', use: 'இதைத் தேர்ந்தெடு', hint: 'விருந்தினர் பார்ப்பது இதுவே. தட்டித் திறந்து, கீழே நகர்த்துங்கள்.', again: 'மீண்டும் பார்க்க', share: 'இதை WhatsApp இல் அனுப்புக', copy: 'இணைப்பை நகலெடு', copied: 'நகலெடுக்கப்பட்டது', turn: 'முழு அளவில் பார்க்க தொலைபேசியை நேராகத் திருப்புங்கள்', more: 'வேறு வடிவமைப்பைப் பார்க்க', msg: 'இந்தத் திருமண அழைப்பிதழ் வடிவமைப்பைப் பாருங்கள்:' }
};
let ds = design(q.get('d') || S.ds), l = TXT[q.get('l')] ? q.get('l') : TXT[S.lang] ? S.lang : 'en', opened = false, wasOn = false;
for (const k of ['a', 'b']) if (q.get(k)) S.d[k] = q.get(k).slice(0, 24);
if (/^\d{4}-\d\d-\d\d$/.test(q.get('date') || '') && !isNaN(new Date(q.get('date')))) S.d.date = q.get('date');
const who = g ? g.name : 'Nimal & family', seats = g ? g.seats : 4;
let r = g && g.ans !== 'none' ? { ans: g.ans, n: g.n || 1, meal: g.meal, wish: g.wish, done: true } : { n: seats, meal: 0, wish: '' };
// Another tab may have changed the saved details, so read them again before writing
const put = f => { const s = Object.assign({ guests: GUESTS() }, store.get()); f(s); store.set(s); };
const putGuest = v => put(s => { const x = s.guests.find(k => k.id === g.id); if (x) Object.assign(x, v); });
if (g && g.inv !== 'opened') putGuest({ inv: 'opened' });

const link = () => { const p = new URLSearchParams(); p.set('d', ds.id); p.set('l', l); for (const k of ['a', 'b', 'date']) if (S.d[k]) p.set(k, S.d[k]); return new URL('preview.html', location.href).href + '#' + p; };
const here = () => { const p = new URLSearchParams(q); p.set('d', ds.id); p.set('l', l); history.replaceState(null, '', '#' + p); };
function musicBtn() { const b = $('#p-music'), x = INV[l][Music.on ? 'mute' : 'play']; b.hidden = !opened || !S.mp3 && !!okUrl(D(ds.id).song); b.setAttribute('aria-pressed', Music.on); b.setAttribute('aria-label', x); b.title = x; }
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function draw() {
  const s = $('#d-scr'), d = D(ds.id), y = s.querySelector('.iv')?.scrollTop || 0, pulled = !!s.querySelector('.date.done');
  s.innerHTML = inviteHTML(ds, d, l, { guest: who, seats, r, mp3: S.mp3 }) + (opened ? '' : gateHTML(ds, d, l, who)); s.classList.toggle('shut', !opened);
  const gate = s.querySelector('.gate'); if (gate) Promise.race([Promise.all([...gate.querySelectorAll('img')].map(i => i.decode().catch(() => 0))), new Promise(r => setTimeout(r, 5000))]).then(() => gate.classList.add('rdy')); // shown only when every part has loaded
  const iv = s.querySelector('.iv'); iv.inert = !opened; bring(iv, d); $('#d-drift').hidden = !opened;
  if (opened) { iv.querySelectorAll('section').forEach(e => e.classList.add('in')); if (pulled) iv.querySelector('.tas')?.pull(1); iv.scrollTop = y; }
  $$('#d-drift i').forEach(i => i.style.backgroundImage = `url(${ds.dir}petal.webp)`); musicBtn();
}
function page() {
  document.documentElement.lang = l; document.title = `${ds.name}, ${CONFIG.brand}`;
  $('#bk').style.backgroundImage = `url(${ds.dir}p1.webp)`; document.body.style.setProperty('--sa', ds.pal.deep);
  $('#p-name').textContent = ds.name; $('#p-text').textContent = l === 'en' ? ds.text : SITE[l]['d_' + ds.id];
  $$('[data-p]').forEach(e => e.textContent = TXT[l][e.dataset.p]); $$('[data-ilang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ilang === l));
  $('#p-list').innerHTML = DESIGNS.map(x => `<button data-go="${x.id}" aria-label="${x.name}" aria-pressed="${x === ds}"><span>${cover(x, D(x.id), l)}</span>${x.name}</button>`).join('');
  $('#p-wa').href = `https://wa.me/?text=${encodeURIComponent(TXT[l].msg + ' ' + link())}`; here();
}
function openUp() {
  const g = $('#d-scr .gate'), iv = $('#d-scr .iv'); if (!g || opened) return;
  opened = true; g.classList.add('open'); $('#d-scr').classList.remove('shut'); iv.inert = false; iv.focus({ preventScroll: true }); $('#d-drift').hidden = false;
  if (S.mp3 || !okUrl(D(ds.id).song)) Music.play(); musicBtn(); setTimeout(() => g.remove(), calm.matches ? 50 : 3400);
}
const close = () => { opened = false; Music.stop(); $('#d-scr').innerHTML = ''; draw(); };
function rsvp(k) {
  const box = $('#d-scr .rs');
  if (k === 'less') r.n = Math.max(1, r.n - 1); else if (k === 'more') r.n = Math.min(seats, r.n + 1); else if (k === 'change') r.done = false;
  else if (k === 'send') {
    if (!r.ans) { box.querySelector('.err').textContent = INV[l].pick; return; }
    r.done = true; if (g) putGuest({ ans: r.ans, n: r.ans === 'no' ? 0 : r.n, meal: r.meal, wish: r.wish });
  } else r.ans = k;
  box.innerHTML = rsvpHTML(l, r, seats);
}
document.addEventListener('click', e => {
  if (e.target.closest('.gate')) return openUp();
  const b = e.target.closest('button,a'); if (!b) return; const x = b.dataset;
  if (x.ilang) { l = x.ilang; page(); draw(); }
  if (x.go) { if (ds.id === x.go && !opened) return; ds = design(x.go); page(); close(); $(`[data-go="${ds.id}"]`).focus({ preventScroll: true }); }
  if (x.r) rsvp(x.r);
  if (x.use !== undefined) put(s => { s.ds = ds.id; });
  if (b.id === 'p-again') close();
  if (b.id === 'p-music') { Music.on ? Music.stop() : Music.play(); musicBtn(); }
  if (b.id === 'p-copy') navigator.clipboard?.writeText(link()).then(() => { b.textContent = TXT[l].copied; setTimeout(() => b.textContent = TXT[l].copy, 2000); }, () => prompt(TXT[l].copy, link()));
});
document.addEventListener('input', e => { if (e.target.dataset.f) r[e.target.dataset.f] = e.target.value; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { wasOn = Music.on; Music.stop(); } else if (wasOn) Music.play(); musicBtn(); });
addEventListener('hashchange', () => location.reload());
if (g) $('#p-back').href = 'index.html#dashboard';
$$('[data-brand]').forEach(e => e.textContent = CONFIG.brand);
$('#d-drift').innerHTML = many(8, i => `<i style="left:${(i * 41 + 7) % 100}%;width:${9 + i % 4 * 3}px;animation-duration:${8 + i % 5 * 1.7}s;animation-delay:${(2 + i * 1.3).toFixed(1)}s"></i>`);
page(); draw();
if (S.mp3) Song.get().then(b => { if (b) { Music.use(b); if (Music.on) { Music.stop(); Music.play(); } } else { delete S.mp3; musicBtn(); } });
}
