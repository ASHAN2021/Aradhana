// Draws the invitation. The same code makes the gallery covers, the live preview and the full sample.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Month and day names are written out because many browsers have no Sinhala or Tamil dates
const CAL = {
  en: { m: 'January February March April May June July August September October November December'.split(' '), d: 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ') },
  si: { m: 'ජනවාරි පෙබරවාරි මාර්තු අප්‍රේල් මැයි ජූනි ජූලි අගෝස්තු සැප්තැම්බර් ඔක්තෝබර් නොවැම්බර් දෙසැම්බර්'.split(' '), d: 'ඉරිදා සඳුදා අඟහරුවාදා බදාදා බ්‍රහස්පතින්දා සිකුරාදා සෙනසුරාදා'.split(' ') },
  ta: { m: 'ஜனவரி பிப்ரவரி மார்ச் ஏப்ரல் மே ஜூன் ஜூலை ஆகஸ்ட் செப்டம்பர் அக்டோபர் நவம்பர் டிசம்பர்'.split(' '), d: 'ஞாயிறு திங்கள் செவ்வாய் புதன் வியாழன் வெள்ளி சனி'.split(' ') }
};
const when = d => new Date(`${d.date}T${d.time || '09:00'}:00+05:30`);
const fmtDate = (d, l, short) => { if (!d.date) return ''; const x = new Date(d.date + 'T12:00:00'), C = CAL[l], m = C.m[x.getMonth()], s = l === 'si' ? `${x.getFullYear()} ${m} ${x.getDate()}` : `${x.getDate()} ${m} ${x.getFullYear()}`; return short ? s : `${C.d[x.getDay()]}, ${s}`; };
const fmtTime = (t, l) => { if (!t) return ''; const [h, m] = t.split(':'), pm = h >= 12, x = `${h % 12 || 12}.${m}`; return l === 'si' ? `${pm ? 'ප.ව.' : 'පෙ.ව.'} ${x}` : l === 'ta' ? `${pm ? 'பி.ப.' : 'மு.ப.'} ${x}` : `${x} ${pm ? 'pm' : 'am'}`; };
const byTime = ev => [...ev].sort((a, b) => (a.day + a.t).localeCompare(b.day + b.t));
const evName = (x, l) => l === 'en' || !EVENTS[x] ? x : EVENTS[x][l === 'si' ? 0 : 1];
const vars = d => { const p = d.pal; return `--bg:${p.bg};--ink:${p.ink};--acc:${p.acc};--soft:${p.soft};--on:${p.on};--cv:${p.cover};--deep:${p.deep};--ff:${d.font};--fs:${d.size}`; };
const url = src => `background-image:url('${esc(src)}')`;
const initials = d => `${esc([...d.a][0] || '')}<i>&amp;</i>${esc([...d.b][0] || '')}`;
// The thin gold arch. Torana has a carved outline, Pustaka a plain round one.
const ARCH = { torana: 'M1 60V47Q1 36 11 35Q11 24 22 23Q25 13 36 13Q43 9 50 1Q57 9 64 13Q75 13 78 23Q89 24 89 35Q99 36 99 47V60', pustaka: 'M1 60V50A49 49 0 0 1 99 50V60' };
const arch = ds => `<div class="arch" aria-hidden="true"><svg viewBox="0 0 100 60"><path d="${ARCH[ds.id]}"/></svg><svg class="sd" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M1 0V10M99 0V10"/></svg><i></i></div>`;
const fit = d => Math.min(1, 9 / Math.max([...d.a].length, [...d.b].length)).toFixed(2);

// The first page: photo 1 behind the names, soft and slowly growing. full = with the families, as a guest sees it
function cover(ds, d, l = 'en', full, guest) {
  const T = INV[l], fam = (p, k) => full && p ? `<small>${T[k](esc(p))}</small>` : '';
  return `<div class="cover ${ds.id} ${full ? 'full' : ''}" style="${vars(ds)}"><div class="zoom"><div class="bgp" style="${url(d.photos[0].src)}"></div></div>${arch(ds)}
    <div class="ct">${full && guest ? `<em>${T.for}</em><strong>${esc(guest)}</strong>` : ''}<b style="--fit:${fit(d)}">${esc(d.a)}</b>${fam(d.p1, 'son')}<b class="amp">&amp;</b><b style="--fit:${fit(d)}">${esc(d.b)}</b>${fam(d.p2, 'dau')}${full ? `<em class="iv-l">${T.inv}</em>` : `<span>${esc(fmtDate(d, l, true))}</span>`}</div></div>`;
}
// What a guest sees before opening: a pair of doors, or a closed book
const shut = (ds, d) => ds.id === 'torana'
  ? `<div class="door l"><div class="panel"></div></div><div class="door r"><div class="panel"></div></div><div class="toran">${many(9, i => `<i style="--n:${[5, 3, 4, 2, 3, 2, 4, 3, 5][i]}">${many([5, 3, 4, 2, 3, 2, 4, 3, 5][i], () => `<img src="${ds.dir}bloom.webp" alt="">`)}</i>`)}</div><div class="knob"><span>${initials(d)}</span></div>`
  : `<div class="book"><div class="cloth">${arch(ds)}<div class="foil"><span>${initials(d)}</span></div></div><div class="endp"></div></div>`;
const sealed = (ds, d) => `<span class="sealed ${ds.id}" style="${vars(ds)}">${shut(ds, d)}</span>`;

const okUrl = u => /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : '';
const mapUrl = d => okUrl(d.map) || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(d.venue);
const colour = c => COLOURS[c] || COLOURS.beige;
const tint = e => { const [a, b, i] = colour(e.c); return `--c1:${a};--c2:${b};--ci:${i}`; };
const dot = e => `<i class="dot" style="background:linear-gradient(135deg,${colour(e.c)[0]} 50%,${colour(e.c)[1]} 50%)"></i>`;
const fnBody = (e, l) => { const T = INV[l], row = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : ''; return `<h3>${esc(evName(e.x, l))}</h3><p class="when">${esc(fmtDate({ date: e.day }, l))}</p><dl>${row(T.time, esc(fmtTime(e.t, l)))}${row(T.place, esc(e.p))}${row(T.wear, esc(evName(e.w, l)))}${row(T.colour, dot(e) + esc(evName(e.c, l)))}</dl>`; };
const arrows = l => `<button type="button" class="ar" data-by="-1" aria-label="${INV[l].prev}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="ar" data-by="1" aria-label="${INV[l].next}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`;

// The whole opened invitation. o = { guest, seats, r (their reply), mp3 (they sent a song file) }
function inviteHTML(ds, d, l, o) {
  const T = INV[l], book = ds.id === 'pustaka', ev = byTime(d.events), sec = (c, k, x) => `<section class="${c}" data-k="${k}">${x}</section>`, dt = new Date(d.date + 'T12:00:00');
  const day = `<p class="wd">${CAL[l].d[dt.getDay()]}</p><p class="dn">${dt.getDate()}</p><p class="my">${CAL[l].m[dt.getMonth()]} ${dt.getFullYear()}</p><p class="at">${T.rite(esc(evName(d.rite, l)), esc(fmtTime(d.time, l)))}</p>`;
  const after = `<div class="cd" data-cd="${+when(d) || 0}" data-today="${T.today}">${[T.days, T.hrs, T.min, T.sec].map(x => `<div><b>0</b><span>${x}</span></div>`).join('')}</div><div class="cal"><button type="button" class="ib go" data-ics>${T.ics}</button><a class="tl" target="_blank" rel="noopener" href="${esc(calLink(d))}">${T.cal}</a></div>`;
  const tassel = '<svg viewBox="0 0 60 150" aria-hidden="true"><path class="cord" d="M30 0V44"/><circle cx="30" cy="50" r="11"/><path d="M20 60h20l3 14H17z"/><path class="fr" d="M17 74h26l5 70q-18 8-36 0z"/><path class="ln" d="M21 76l-4 68M26 76l-2 71M30 76v72M34 76l2 71M39 76l4 68M17 74h26"/></svg>';
  return `<div class="iv ${ds.id}" lang="${l}" style="${vars(ds)}" tabindex="-1">
    ${sec('first', 'g1', cover(ds, d, l, 1, o.guest) + `<p class="down" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg></p>`)}
    ${sec('date', 'g4', book ? `<h2>${T.save}</h2><div class="tas"><div class="rod"></div><div class="roll"><div class="rin">${day}</div></div><button type="button" class="pull" aria-label="${T.pull}">${tassel}</button></div><p class="ht">${T.pull}</p><div class="aft">${after}</div>` : `<h2>${T.save}</h2><div class="day">${day}</div>${after}`)}
    ${ev.length ? sec('fns', 'g6', `<h2>${T.fns}</h2>` + (book ? `<div class="swipe"><div class="tabs">${ev.map((e, i) => `<button type="button" data-to="${i}" aria-pressed="${!i}">${esc(evName(e.x, l))}</button>`).join('')}</div><div class="car" tabindex="0" aria-label="${T.fns}">${ev.map(e => `<article style="${tint(e)}">${fnBody(e, l)}</article>`).join('')}</div><div class="nav">${arrows(l)}</div></div>` : `<div class="fstack">${ev.map((e, i) => `<article style="${tint(e)};--n:${i};--step:${Math.min(9, 40 / ev.length).toFixed(1)}">${fnBody(e, l)}</article>`).join('')}</div>`)) : ''}
    ${sec('story', 'g7', `<h2>${T.story}</h2><div class="swipe"><div class="car" tabindex="0" aria-label="${T.story}">${d.photos.map(p => `<figure><img src="${esc(p.src)}" alt="${esc(evName(p.cap || '', l))}" loading="lazy" draggable="false"><figcaption>${esc(evName(p.cap || '', l))}</figcaption></figure>`).join('')}</div><div class="nav">${arrows(l)}</div><div class="dots" aria-hidden="true">${d.photos.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`)}
    ${sec('venue', 'g4', `<h2>${T.where}</h2><svg class="mk" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21c-4-5-6.500-8-6.500-11.500a6.500 6.500 0 0 1 13 0C18.500 13 16 16 12 21z"/><circle cx="12" cy="9.500" r="2.300"/></svg><p class="vn">${esc(d.venue)}</p><a class="ib go" target="_blank" rel="noopener" href="${esc(mapUrl(d))}">${T.dir}</a>`)}
    ${sec('reply', 'g5', `<h2>${T.rsvp}</h2><div class="rs">${rsvpHTML(l, o.r, o.seats)}</div>`)}
    ${sec('fin', 'g1', `<div class="zoom"><div class="bgp" style="${url(d.photos[0].src)}"></div></div><p class="ini">${initials(d)}</p><p class="cl">${esc(d.own || l === 'en' ? d.close : T.close)}</p>${!o.mp3 && okUrl(d.song) ? `<a class="ib" target="_blank" rel="noopener" href="${esc(d.song)}">♫ ${T.song}</a>` : ''}`)}
  </div>`;
}
// The closed doors or book, on top of the invitation
const gateHTML = (ds, d, l, guest) => `<div class="gate ${ds.id}" lang="${l}" style="${vars(ds)}">${shut(ds, d)}<p class="gt"><small>${INV[l].for}</small>${esc(guest)}</p><button type="button" class="tap">${INV[l].tap}</button></div>`;

// Makes an invitation work: sections appear on scrolling, cards swipe, the tassel pulls, the calendar file downloads
function bring(iv, d, auto) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, q = s => [...iv.querySelectorAll(s)];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); if (auto) e.target.querySelector('.tas')?.pull(1); io.unobserve(e.target); } }), { root: iv, rootMargin: '0px 0px -22% 0px' });
  iv.classList.add('anim'); q('section').forEach(s => io.observe(s));
  q('.swipe').forEach(w => {
    const car = w.querySelector('.car'), items = [...car.children], tabs = [...w.querySelectorAll('.tabs button')], dots = [...w.querySelectorAll('.dots i')], [p, n] = w.querySelectorAll('.ar'), sec = w.closest('section'); let at = -1;
    const mid = e => e.offsetLeft + e.offsetWidth / 2 - car.clientWidth / 2;
    const to = i => car.scrollTo({ left: mid(items[Math.max(0, Math.min(items.length - 1, i))]), behavior: calm ? 'auto' : 'smooth' });
    const see = () => {
      const i = items.reduce((b, e, k) => Math.abs(mid(e) - car.scrollLeft) < Math.abs(mid(items[b]) - car.scrollLeft) ? k : b, 0); if (i === at) return; at = i;
      items.forEach((e, k) => e.classList.toggle('on', k === i)); dots.forEach((e, k) => e.classList.toggle('on', k === i)); p.disabled = !i; n.disabled = i === items.length - 1;
      tabs.forEach((e, k) => e.setAttribute('aria-pressed', k === i)); const t = tabs[i], row = t?.parentElement; if (t) { row.scrollTo({ left: t.offsetLeft + t.offsetWidth / 2 - row.clientWidth / 2, behavior: calm ? 'auto' : 'smooth' }); sec.style.setProperty('--fc', items[i].style.getPropertyValue('--c1')); }
    };
    car.addEventListener('scroll', see, { passive: true }); w.addEventListener('click', e => { const b = e.target.closest('[data-to],[data-by]'); if (b) to(b.dataset.to ? +b.dataset.to : at + +b.dataset.by); }); see();
  });
  q('.tas').forEach(t => {
    const b = t.querySelector('.pull'), sec = t.closest('section'); let y0 = 0, p = 0, held = false, moved = false;
    const set = v => { p = Math.max(0, Math.min(1, v)); t.style.setProperty('--p', p.toFixed(3)); };
    t.pull = v => { t.classList.add('ease'); set(v); if (v) { sec.classList.add('done'); b.disabled = true; } };
    b.addEventListener('pointerdown', e => { held = true; moved = false; y0 = e.clientY; b.setPointerCapture(e.pointerId); t.classList.remove('ease'); });
    b.addEventListener('pointermove', e => { if (!held) return; const y = e.clientY - y0; if (Math.abs(y) > 6) moved = true; set(y / t.querySelector('.rin').offsetHeight); if (p >= 1) { held = false; t.pull(1); } });
    const drop = () => { if (!held) return; held = false; t.pull(p > .35 || !moved ? 1 : 0); };
    b.addEventListener('pointerup', drop); b.addEventListener('pointercancel', () => { held = false; t.pull(0); }); b.addEventListener('click', () => { if (!moved && !b.disabled) t.pull(1); moved = false; });
  });
  iv.addEventListener('click', e => { if (e.target.closest('[data-ics]')) icsSave(d); });
}
// One calendar file for the wedding, which phones offer to add to their own calendar
function icsText(d) {
  const f = x => x.toISOString().replace(/[-:]|\.\d{3}/g, ''), s = when(d), t = x => String(x).replace(/[\\;,]/g, '\\$&').replace(/\s*\n\s*/g, '\\n');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Aradhana//Invitation//EN', 'BEGIN:VEVENT', `UID:${+s}-${[...d.a + d.b].reduce((h, c) => (h * 31 + c.codePointAt()) >>> 0, 7)}@invitation`, 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(s), 'DTEND:' + f(new Date(+s + 6 * 36e5)), 'SUMMARY:' + t(`Wedding of ${d.a} & ${d.b}`), 'LOCATION:' + t(d.venue), 'URL:' + mapUrl(d), 'END:VEVENT', 'END:VCALENDAR', ''].map(x => x.match(/.{1,60}/gu)?.join('\r\n ') ?? '').join('\r\n');
}
function icsSave(d) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([icsText(d)], { type: 'text/calendar;charset=utf-8' })); a.download = 'wedding.ics'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000); }
function calLink(d) {
  const f = x => x.toISOString().replace(/[-:]|\.\d{3}/g, ''), s = when(d);
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&' + new URLSearchParams({ text: `Wedding of ${d.a} & ${d.b}`, dates: `${f(s)}/${f(new Date(+s + 6 * 36e5))}`, location: d.venue, ctz: 'Asia/Colombo' });
}
function rsvpHTML(l, r, seats) {
  const T = INV[l];
  if (r.done) return `<div class="ty"><h3>${T.thanks}</h3><p>${r.ans === 'yes' ? T.tyes(r.n) : r.ans === 'no' ? T.tno : T.tmaybe}</p><button type="button" class="ib" data-r="change">${T.change}</button></div>`;
  return `<p>${T.seats(seats)}</p><div class="opts">${['yes', 'maybe', 'no'].map(k => `<button type="button" class="ib ${r.ans === k ? 'on' : ''}" aria-pressed="${r.ans === k}" data-r="${k}">${T[k]}</button>`).join('')}</div>
    ${r.ans && r.ans !== 'no' ? `<div class="cnt"><span>${T.how}</span><button type="button" data-r="less" aria-label="−1">−</button><output>${r.n}</output><button type="button" data-r="more" aria-label="+1">+</button></div>
    <label>${T.meal}<select data-f="meal">${T.meals.map((m, i) => `<option value="${i}" ${r.meal == i ? 'selected' : ''}>${m}</option>`).join('')}</select></label>` : ''}
    <label>${T.wish}<textarea data-f="wish" rows="2" maxlength="500">${esc(r.wish)}</textarea></label>
    <button type="button" class="ib go" data-r="send">${T.send}</button><p class="err" role="alert"></p>`;
}
setInterval(() => document.querySelectorAll('[data-cd]').forEach(el => {
  if (!el.offsetParent) return;
  let s = Math.floor((el.dataset.cd - Date.now()) / 1000);
  if (s <= 0) { if (+el.dataset.cd) el.textContent = el.dataset.today; return; }
  const v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  el.querySelectorAll('b').forEach((b, i) => b.textContent = v[i]);
}), 500);

// The couple's own song if they gave one, or a soft original tune made in the browser, so there is no licence to worry about. Both fade in.
const Music = {
  ctx: null, gain: null, el: null, timer: 0, fade: 0, i: 0, on: false,
  notes: [60, 67, 72, 76, 74, 72, 67, 64, 57, 64, 69, 72, 71, 69, 64, 60, 53, 60, 65, 69, 72, 69, 65, 60, 55, 62, 67, 71, 74, 71, 67, 62],
  use(blob) { this.el = new Audio(URL.createObjectURL(blob)); this.el.loop = true; },
  play() {
    clearInterval(this.timer); clearInterval(this.fade);
    if (this.el) { const a = this.el; a.volume = 0; a.play().catch(() => 0); this.fade = setInterval(() => { a.volume = Math.min(.6, a.volume + .02); if (a.volume >= .6) clearInterval(this.fade); }, 100); this.on = true; return; }
    try { this.ctx ??= new (window.AudioContext || window.webkitAudioContext)(); this.ctx.resume(); } catch { return; }
    const c = this.ctx, g = this.gain ??= c.createGain(); g.connect(c.destination); g.gain.cancelScheduledValues(c.currentTime); g.gain.setValueAtTime(.0001, c.currentTime); g.gain.linearRampToValueAtTime(1, c.currentTime + 4); this.on = true;
    this.timer = setInterval(() => {
      const n = this.notes[this.i++ % this.notes.length];
      for (const [m, v] of [[1, .07], [2, .02]]) { const o = c.createOscillator(), a = c.createGain(); o.type = 'sine'; o.frequency.value = 440 * 2 ** ((n - 69) / 12) * m; a.gain.setValueAtTime(0, c.currentTime); a.gain.linearRampToValueAtTime(v, c.currentTime + .02); a.gain.exponentialRampToValueAtTime(.0001, c.currentTime + 1.8); o.connect(a).connect(g); o.start(); o.stop(c.currentTime + 1.9); }
    }, 380);
  },
  stop() { clearInterval(this.timer); clearInterval(this.fade); this.el?.pause(); this.on = false; }
};
