// The sample invitation on its own page: preview.html#d=<design>&l=<language>&g=<demo guest>. Names in the link (a, b, date) win over saved ones, so a shared link shows the same names.
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const q = new URLSearchParams(location.hash.slice(1)) /* after #, so names are never sent to a server */, g = S.guests.find(x => x.id == q.get('g'));
const TXT = {
  en: { back: 'All designs', use: 'Use this design', hint: 'This is exactly what a guest sees. Tap the seal to open it.', again: 'Play again', share: 'Send this sample on WhatsApp', copy: 'Copy the link', copied: 'Link copied', more: 'See another design', music: 'Music', msg: 'Have a look at this wedding invitation design:' },
  si: { back: 'සියලු මෝස්තර', use: 'මෙය තෝරන්න', hint: 'අමුත්තෙකු දකින්නේ මෙලෙසමයි. විවෘත කිරීමට මුද්‍රාව තට්ටු කරන්න.', again: 'නැවත බලන්න', share: 'මෙය WhatsApp එකෙන් යවන්න', copy: 'ලින්ක් එක පිටපත් කරන්න', copied: 'පිටපත් කළා', more: 'තවත් මෝස්තරයක් බලන්න', music: 'සංගීතය', msg: 'මේ මංගල ආරාධනා මෝස්තරය බලන්න:' },
  ta: { back: 'அனைத்து வடிவமைப்புகள்', use: 'இதைத் தேர்ந்தெடு', hint: 'விருந்தினர் பார்ப்பது இதுவே. திறக்க முத்திரையைத் தட்டுங்கள்.', again: 'மீண்டும் பார்க்க', share: 'இதை WhatsApp இல் அனுப்புக', copy: 'இணைப்பை நகலெடு', copied: 'நகலெடுக்கப்பட்டது', more: 'வேறு வடிவமைப்பைப் பார்க்க', music: 'இசை', msg: 'இந்தத் திருமண அழைப்பிதழ் வடிவமைப்பைப் பாருங்கள்:' }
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
function musicBtn() { const b = $('#p-music'); b.setAttribute('aria-pressed', Music.on); b.setAttribute('aria-label', TXT[l].music); b.title = TXT[l].music; }
function draw() {
  const s = $('#d-scr'), y = s.scrollTop, d = D(ds.id);
  s.innerHTML = (opened ? '' : envelopeHTML(ds, d, l, who)) + inviteHTML(ds, d, l, { guest: who, seats, r });
  s.style.overflowY = opened ? 'auto' : 'hidden'; s.scrollTop = opened ? y : 0; s.querySelector('.inv').inert = !opened; $('#d-drift').hidden = !opened;
  $$('#d-drift i').forEach(i => i.style.backgroundImage = `url(${ds.r3d}petal.webp)`);
  const env = s.querySelector('.env'); if (env) envReady(env).then(() => { if (env.want && env.isConnected) openSeal(); });
  musicBtn();
}
function page() {
  document.documentElement.lang = l; document.title = `${ds.name}, ${CONFIG.brand}`;
  $('#bk').style.backgroundImage = `url(${ds.r3d}frame-s.webp)`; document.body.style.setProperty('--sa', ds.eink ? ds.pal.acc : ds.sash);
  $('#p-name').textContent = ds.name; $('#p-text').textContent = l === 'en' ? ds.text : SITE[l][ds.kind];
  $$('[data-p]').forEach(e => e.textContent = TXT[l][e.dataset.p]); $$('[data-ilang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ilang === l));
  $('#p-list').innerHTML = DESIGNS.map(x => `<button data-go="${x.id}" aria-label="${x.name}" aria-pressed="${x === ds}"><span>${cover(x, D(x.id), l)}</span>${x.name}</button>`).join('');
  $('#p-wa').href = `https://wa.me/?text=${encodeURIComponent(TXT[l].msg + ' ' + link())}`; here();
}
function openSeal() {
  const e = $('#d-scr .env'); if (!e || opened) return;
  if (!e.matches('.rdy')) { e.want = true; return; }
  untie(e); opened = true; e.classList.add('open'); Music.play(); musicBtn();
  const s = $('#d-scr'), inv = s.querySelector('.inv'); s.style.overflowY = 'auto'; inv.inert = false; inv.classList.add('reveal'); $('#d-drift').hidden = false; setTimeout(() => e.remove(), 3300);
}
const close = () => { opened = false; Music.stop(); draw(); };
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
  const b = e.target.closest('button,a'); if (!b) return; const x = b.dataset;
  if (b.classList.contains('seal')) openSeal();
  if (x.ilang) { l = x.ilang; page(); draw(); }
  if (x.go) { ds = design(x.go); page(); close(); $(`[data-go="${ds.id}"]`).focus({ preventScroll: true }); }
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
$('#d-drift').innerHTML = many(12, i => `<i style="left:${(i * 41 + 7) % 100}%;width:${9 + i % 4 * 3}px;animation-duration:${8 + i % 5 * 1.7}s;animation-delay:${(2 + i * .8).toFixed(1)}s"></i>`);
page(); draw();
}
