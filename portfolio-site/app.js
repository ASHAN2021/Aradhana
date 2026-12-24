{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const KEY = 'invite-site-1';
const store = { get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* photo too large or storage off */ } } };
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

const S = Object.assign({ lang: 'en', plang: 'en', ds: 'ranmini', d: {}, plan: 'two', step: 0, langs: ['si', 'en'], note: '', guests: GUESTS(), ticks: [] }, store.get());
let filter = 'all', dlg = { ds: S.ds, l: 'en', r: null, guest: null };
const save = () => store.set(S);
const t = (k, en) => (SITE[S.lang]?.[k] ?? en);
const rs = n => n.toLocaleString('en-US');
// The couple's own details, with sample details of the chosen design where they have typed nothing
const D = id => { const ds = design(id), d = S.d; return { a: d.a || ds.a, b: d.b || ds.b, date: d.date || nextSat(), time: d.time || DAY[ds.kind][0][0], venue: d.venue || ds.venue, p1: d.p1 ?? (PARENTS[id]?.[0] || 'Mr. & Mrs. Fernando'), p2: d.p2 ?? (PARENTS[id]?.[1] || 'Mr. & Mrs. Silva'), photo: d.photo, events: d.events || DAY[ds.kind].map(([t, x]) => ({ t, x })) }; };
// Sample parents that suit the design, until the couple types their own
const PARENTS = { malar: ['Mr. & Mrs. Sivakumar', 'Mr. & Mrs. Rajan'], firdaus: ['Mr. & Mrs. Farook', 'Mr. & Mrs. Hameed'], kolam: ['Mr. & Mrs. Sivakumar', 'Mr. & Mrs. Rajan'], noor: ['Mr. & Mrs. Farook', 'Mr. & Mrs. Hameed'] };
const waLink = msg => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
function toast(x) { $('.toast')?.remove(); const e = document.createElement('div'); e.className = 'toast'; e.role = 'status'; e.textContent = x; ($('dialog[open]') || document.body).append(e); setTimeout(() => e.remove(), 2600); }
const copy = async x => { try { await navigator.clipboard.writeText(x); toast('Copied'); } catch { toast('Copying is blocked here. Select the text instead.'); } };

/* ---------- home ---------- */
const PLAN_F = {
  one: [['f_any', 'Any of the nineteen designs'], ['f_unl', 'Unlimited guests, each with their own link'], ['f_lang', 'Sinhala, Tamil and English'], ['f_dash', 'Guest list with live replies'], ['f_music', 'Music, photos and map']],
  two: [['f_all', 'Everything in “One event”'], ['f_two', 'Two invitations, each with its own design'], ['f_two2', 'A separate guest list for each day']],
  custom: [['f_all', 'Everything in “One event”'], ['f_new', 'A new design drawn only for you'], ['f_story', 'Your colours, flowers and theme']]
};
const texts = $$('[data-t]').map(e => [e, e.dataset.t, e.textContent]);
// The page takes its colours from the chosen design
const lum = c => { const v = c.replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3').match(/\w\w/g).map(x => parseInt(x, 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const WEAR = { oonjal: '#b3124d' }; // a stronger accent for the site than the one inside the invitation
function wear(p, id) {
  let acc = WEAR[id] || p.acc; const light = lum(acc) > .28, on = light ? '#1b0710' : '#ffffff';
  while (!light && contrast(acc, on) < 4.6) acc = '#' + acc.match(/\w\w/g).map(x => Math.round(parseInt(x, 16) * .95).toString(16).padStart(2, '0')).join('');
  for (const [k, v] of Object.entries({ ds: lum(p.soft) < .2 ? `color-mix(in srgb,${p.soft} 26%,var(--bg))` : p.soft, db: p.bg, di: p.ink, da: acc, do: on })) document.documentElement.style.setProperty('--' + k, v);
}
function heroDraw() {
  const ds = design(S.ds), d = D(S.ds), l = S.lang, v = vars(ds), T = INV[l]; wear(ds.pal, S.ds);
  $('#h-inv').innerHTML = inviteHTML(ds, d, l, { guest: 'Nimal & family', seats: 4, r: { ans: 'yes', n: 4, meal: 0, wish: '' } });
  const i = DESIGNS.indexOf(ds), N = DESIGNS[(i + 1) % DESIGNS.length];
  $('#e-duo').innerHTML = [N, ds].map(x => `<div class="phone"><div class="scr">${cover(x, D(x.id), l)}</div></div>`).join('');
  // Feature tiles are drawn from the real invitation
  const one = (b, c = '') => `<div class="inv ${c}" lang="${l}" style="${v}">${b}</div>`;
  $('#t-env').innerHTML = ds.r3d ? sealed(ds, d) : envelopeHTML(ds, d, l, 'Nimal & family');
  $$('.flo').forEach(e => { e.hidden = !ds.r3d; if (ds.r3d) e.src = ds.r3d + 'bloom.webp'; });
  $('#t-lang').innerHTML = `<div class="tri" style="${v}">${['si', 'en', 'ta'].map(k => `<div lang="${k}"><p>${INV[k].inv}</p><b>${esc(fmtDate(d, k))}</b></div>`).join('')}</div>`;
  $('#t-rsvp').innerHTML = one(`<section><h3>${T.rsvp}</h3><div class="rs">${rsvpHTML(l, { ans: 'yes', n: 4, meal: 0, wish: '' }, 4)}</div></section>`);
  $('#t-map').innerHTML = one(`<section><h3>${T.where}</h3><p class="par">${esc(d.venue)}</p><p class="dt">${esc(fmtDate(d, l))}</p><span class="ib go">${T.dir}</span><span class="ib">${T.cal}</span></section>`);
  const ev = byTime(d.events).slice(0, 4);
  $('#t-edit').innerHTML = one(`<section><h3>${T.day}</h3><ol>${ev.map((e, i) => `<li class="${i === 1 ? 'mv' : ''}"><time>${i === 1 ? `<s>${esc(fmtTime(e.t, l))}</s> ${esc(fmtTime(later15(e.t), l))}` : esc(fmtTime(e.t, l))}</time><span>${esc(evName(e.x, l))}</span></li>`).join('')}</ol></section>`);
  lapDraw(ds, d); frame();
}
const later15 = x => { const [a, b] = x.split(':').map(Number), m = a * 60 + b + 15; return String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
// The three steps, shown on a laptop
function lapDraw(ds, d) {
  const l = S.lang, bar = `<div class="lb-top"><b>${esc(CONFIG.brand)}</b><i>${esc(d.a)} &amp; ${esc(d.b)}</i></div>`;
  const screens = [
    `<div class="l1"><div>${[['Names', d.a + ' & ' + d.b], ['Date', fmtDate(d, 'en')], ['Venue', d.venue], ['Design', ds.name]].map(([k, x]) => `<p><small>${k}</small>${esc(x)}</p>`).join('')}<em>Send on WhatsApp</em></div><div class="l-c">${cover(ds, d, l)}</div></div>`,
    `<div class="l2"><div>${S.guests.slice(0, 6).map(g => `<p><span>${esc(g.name)}</span><em>WhatsApp</em></p>`).join('')}</div><div class="bub"><div class="bc">${cover(ds, d, l)}</div><p>Dear Nimal &amp; family, please open your invitation</p><u>your-link/nimal</u></div></div>`,
    `<div class="l3">${statHTML()}<div class="l-r">${S.guests.slice(1, 6).map(g => `<p><span>${esc(g.name)}</span><b class="${g.ans}">${ANS[g.ans]}</b></p>`).join('')}</div></div>`
  ].map(x => `<div class="lscr" inert>${bar}${x}</div>`);
  $('#lap').innerHTML = screens.join(''); $$('.st .ph').forEach((e, i) => e.innerHTML = `<div class="lap"><div class="ls">${screens[i].replace('lscr', 'lscr on')}</div></div>`); stepShow(step);
}
let step = 0;
function stepShow(i) { step = i; [...$('#lap').children].forEach((e, k) => e.classList.toggle('on', k === i)); $$('.st li').forEach((e, k) => e.classList.toggle('on', k === i)); }
// Scrolling moves the phone to the middle, then plays the whole invitation inside it
const calm = matchMedia('(prefers-reduced-motion: reduce)'), clamp = x => Math.min(1, Math.max(0, x));
let due = 0, capWas = '';
function frame() {
  due = 0; $('#dock').hidden = view() !== 'home' || scrollY < $('.hero').offsetHeight - innerHeight * .5; if (view() !== 'home') return;
  const hero = $('.hero'), ph = $('#h-phone'), text = $('#h-text'), inv = $('#h-inv'), H = innerHeight, room = hero.offsetHeight - H;
  if (scrollY > hero.offsetHeight + H) return;
  const p = calm.matches || room <= 0 ? 0 : clamp(scrollY / room); $('.pin').style.setProperty('--p', p.toFixed(3));
  const a = 1 - (1 - clamp(p / .16)) ** 3, q = clamp((p - .18) / .76), small = innerWidth <= 820;
  const x = small ? 0 : Math.min(innerWidth * .25, 350) * (1 - a), y0 = small ? text.offsetTop + text.offsetHeight + 26 + ph.offsetHeight * .45 - ph.offsetTop : 0;
  ph.style.transform = `translate(-50%,-50%) translate(${x}px,${y0 * (1 - a)}px) scale(${.9 + .1 * a})`;
  text.style.opacity = 1 - clamp(p / .09); text.inert = p > .07;
  const view_ = inv.parentElement.clientHeight, off = (inv.offsetHeight - view_) * q; inv.style.transform = `translateY(${-off}px)`;
  let key = '';
  if (p > .17 && p < .97) for (const [sel, k] of [['.cover', 'g1'], ['.who', 'g1'], ['.cd', 'g2'], ['.body ol', 'g6'], ['.body [href*=maps]', 'g4'], ['.rs', 'g5']]) { const e = inv.querySelector(sel); if (e && (e.closest('section') || e).offsetTop < off + view_ * .6) key = k; }
  if (key !== capWas) { capWas = key; const c = $('#h-cap'); c.classList.toggle('on', !!key); if (key) { c.children[0].textContent = $(`.bento [data-t=${key}]`)?.textContent || t('g1', 'A link with their name'); c.children[1].textContent = $(`.bento [data-t=${key}p]`)?.textContent || t('g1p', 'One invitation, shown to each guest with their own name and seats.'); } }
}
const tick = () => { due ||= requestAnimationFrame(frame); };
addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); calm.addEventListener('change', tick);
const swatches = el => el.innerHTML = DESIGNS.map(d => `<button type="button" data-ds="${d.id}" aria-label="${d.name}" title="${d.name}" aria-pressed="${d.id === S.ds}">${cover(d, D(d.id))}</button>`).join('');
const OWN = [[300, 70, -150, 1.5], [340, 170, -190, 1.3], [50, 590, 30, 1.6], [140, 640, 70, 1.4]].map((l, i) => leaf(...l, i % 2 ? '#8c0b3a' : '#9d0f43', '#d8447a')).join('') + araliya(292, 88, 1.5, 10, '#fff3d6') + araliya(200, 44, .9, 40, '#fff3d6') + araliya(70, 560, 1.6, 30, '#fff3d6') + araliya(166, 606, 1, 0, '#fff3d6');
function galDraw() {
  $('#filters').innerHTML = [['all', 'All'], ['poruwa', 'Poruwa'], ['hindu', 'Hindu'], ['church', 'Church'], ['nikah', 'Nikah'], ['modern', 'Modern'], ['reception', 'Reception']].map(([k, e]) => `<button data-filter="${k}" aria-pressed="${filter === k}">${t(k, e)}</button>`).join('');
  const shown = DESIGNS.filter(d => filter === 'all' || d.kind === filter), links = d => `<div class="lk"><button data-open="${d.id}">${t('sample', 'Open sample')}</button><a href="#create" data-ds="${d.id}">${t('use', 'Use this design')}</a></div>`;
  const real = shown.filter(d => d.r3d); $('#three').hidden = !real.length;
  $('#gal3').innerHTML = real.map(d => `<article><button class="pair" data-open="${d.id}" aria-label="Open ${d.name}" style="--t:${d.pal.soft};--u:${d.pal.bg}"><span class="phone"><span class="scr">${sealed(d, D(d.id))}</span></span><span class="cardp">${cover(d, D(d.id), S.lang)}</span></button><h3>${d.name}</h3><p>${S.lang === 'en' ? d.text : t(d.kind)}</p>${links(d)}</article>`).join('');
  $('#gal').innerHTML = shown.filter(d => !d.r3d).map(d => `<article><button class="cv phone" data-open="${d.id}" aria-label="Open ${d.name}"><span class="scr">${cover(d, D(d.id), S.lang)}</span></button><h3>${d.name}</h3>${S.lang === 'en' ? `<p>${d.text}</p>` : `<p>${t(d.kind)}</p>`}<div class="lk"><button data-open="${d.id}">${t('sample', 'Open sample')}</button><a href="#create" data-ds="${d.id}">${t('use', 'Use this design')}</a></div></article>`).join('') + `<article class="own"><a class="phone" href="#create" data-plan="custom"><span class="scr"><svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${OWN}</svg><span><b>${t('plan_custom', 'Custom design')}</b>${t('f_new', 'A new design drawn only for you')}</span></span></a></article>`;
  $('#r-all').textContent = $('#gal').classList.contains('all') ? t('less', 'Show less') : t('browse', 'Browse all designs');
}
function siteLang() {
  document.documentElement.lang = S.lang;
  const fill = x => x.replace('{m}', CONFIG.onlineMonths).replace('{p}', rs(Math.min(...CONFIG.plans.map(p => p.price))));
  texts.forEach(([e, k, en]) => e.textContent = fill(t(k, en)));
  $('#h-note').textContent = fill(t('heroNote', 'Designing is free. Prices start at Rs. {p}.'));
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === S.lang));
  $('#plans').innerHTML = CONFIG.plans.map(p => `<article class="${p.best ? 'b' : ''}"><div class="top"><h3>${esc(t('plan_' + p.id, p.name))}</h3>${p.best ? `<span class="tag">${t('best', 'Best value')}</span>` : ''}</div><p class="pr">Rs. ${rs(p.price)}</p><p>${t('once', 'one payment')}</p><ul>${(PLAN_F[p.id] || []).map(([k, e]) => `<li>${t(k, e)}</li>`).join('')}</ul><a class="btn ${p.best ? '' : 'q'}" href="#create" data-plan="${p.id}">${t('choose', 'Choose this')}</a></article>`).join('');
  galDraw(); heroDraw();
}

/* ---------- order steps ---------- */
const STEPS = ['Design', 'The day', 'Programme', 'Package', 'Send'];
const val = (k, f) => esc(S.d[k] ?? f ?? '');
function orderText() {
  const d = S.d, p = CONFIG.plans.find(x => x.id === S.plan) || CONFIG.plans[0], L = { si: 'Sinhala', ta: 'Tamil', en: 'English' };
  return [`Hello ${CONFIG.brand}, we would like to order a wedding invitation.`, '', `Names: ${d.a || 'not set'} & ${d.b || 'not set'}`, `Design: ${design(S.ds).name}`, `Package: ${p.name} (Rs. ${rs(p.price)})`,
    `Date: ${d.date ? fmtDate(d, 'en') : 'not decided yet'}${d.date && d.time ? ', ' + fmtTime(d.time, 'en') : ''}`, `Venue: ${d.venue || 'not decided yet'}`, d.p1 && `Parents: ${d.p1}`, d.p2 && `Parents: ${d.p2}`,
    d.events?.length && 'Programme:\n' + byTime(d.events).map(e => `  ${fmtTime(e.t, 'en')} ${e.x}`).join('\n'), `Languages: ${S.langs.map(l => L[l]).join(', ') || 'not decided yet'}`, d.photo && 'We will send our photo in this chat.', S.note && `Note: ${S.note}`].filter(x => x || x === '').join('\n');
}
function makerDraw() {
  const f = $('#c-form'), s = S.step;
  $('#c-steps').innerHTML = STEPS.map((x, i) => `<button type="button" data-step="${i}" class="${i < s ? 'dn' : ''}" ${i === s ? 'aria-current="step"' : ''}>${x}</button>`).join('');
  const d = S.d;
  f.innerHTML = [
    () => `<div class="two"><label>First name<input id="c-a" data-d="a" maxlength="24" value="${val('a')}" placeholder="${design(S.ds).a}"></label><label>Second name<input id="c-b" data-d="b" maxlength="24" value="${val('b')}" placeholder="${design(S.ds).b}"></label></div><p class="lb">Tap a design. You can change it later.</p><div class="pick">${DESIGNS.map(x => `<button type="button" data-ds="${x.id}" aria-pressed="${x.id === S.ds}"><span class="t">${cover(x, D(x.id))}</span>${x.name}</button>`).join('')}</div>`,
    () => `<div class="two"><label>Date<input id="c-date" data-d="date" type="date" value="${val('date')}"></label><label>Start time<input id="c-time" data-d="time" type="time" value="${val('time')}"></label></div><label>Venue and town<input id="c-venue" data-d="venue" maxlength="90" value="${val('venue')}" placeholder="${design(S.ds).venue}"></label><div class="two"><label>First parents<input id="c-p1" data-d="p1" maxlength="60" value="${val('p1')}" placeholder="Mr. &amp; Mrs. Fernando"></label><label>Second parents<input id="c-p2" data-d="p2" maxlength="60" value="${val('p2')}" placeholder="Mr. &amp; Mrs. Silva"></label></div><label>Your photo, to try it in the preview<input id="c-photo" type="file" accept="image/*"></label>${d.photo ? '<button type="button" class="btn t" id="c-nophoto">Remove the photo</button>' : ''}<p class="note">Leave anything blank if it is not decided. The preview shows sample details until you type. The Nil Mal design also puts your photo on the cover.</p>`,
    () => `<p class="lb">What happens, and when</p><div class="evs">${D(S.ds).events.map((e, i) => `<div class="ev"><input type="time" aria-label="Time" id="e-t${i}" data-ev="${i}" data-k="t" value="${esc(e.t)}"><input aria-label="Event" id="e-x${i}" data-ev="${i}" data-k="x" maxlength="50" list="evl" value="${esc(e.x)}"><button type="button" data-evx="${i}" aria-label="Remove ${esc(e.x)}">✕</button></div>`).join('')}</div><datalist id="evl">${Object.keys(EVENTS).map(k => `<option>${k}</option>`).join('')}</datalist><button type="button" class="btn t" id="c-addev">Add another event</button><p class="note">Suggested event names translate to Sinhala and Tamil by themselves. We translate your own wording for you.</p>`,
    () => `<p class="lb">Choose a package</p><div class="pl">${CONFIG.plans.map(p => `<label><input type="radio" name="plan" id="pl-${p.id}" value="${p.id}" ${p.id === S.plan ? 'checked' : ''}>${esc(p.name)}<b>Rs. ${rs(p.price)}</b></label>`).join('')}</div><fieldset><legend>Languages on the invitation</legend>${[['si', 'Sinhala'], ['ta', 'Tamil'], ['en', 'English']].map(([k, n]) => `<label class="ck"><input type="checkbox" data-l="${k}" id="l-${k}" ${S.langs.includes(k) ? 'checked' : ''}>${n}</label>`).join('')}</fieldset><label>Anything we should know<textarea id="c-note" rows="3" maxlength="600">${esc(S.note)}</textarea></label>`,
    () => `<p class="lb">Your message to us</p><pre id="c-msg">${esc(orderText())}</pre><p class="note">WhatsApp opens with this message. Nothing reaches us until you press send there. We reply with a draft, and you pay after you approve it.</p>${!d.a || !d.b ? '<p class="err">Your names are missing. Add them in the first step.</p>' : ''}<div class="row" style="margin:0"><a class="btn" target="_blank" rel="noopener" href="${esc(waLink(orderText()))}">Send on WhatsApp</a><button type="button" class="btn t" id="c-copy">Copy the message</button><button type="button" class="btn t" id="c-over">Start over</button></div>`
  ][s]() + `<div class="row" style="margin-top:6px">${s ? '<button type="button" class="btn t" data-go="-1">Back</button>' : ''}${s < 4 ? '<button type="button" class="btn" data-go="1">Next</button>' : ''}<button type="button" class="btn t" data-open="">Full preview</button></div>`;
}
function prevDraw() {
  const p = $('#c-prev'), y = p.scrollTop;
  p.innerHTML = inviteHTML(design(S.ds), D(S.ds), S.plang, { guest: 'Nimal & family', seats: 4, r: { n: 4 } }); p.scrollTop = y;
  $$('[data-plang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.plang === S.plang));
}

/* ---------- sample invitation ---------- */
function openInvite(id, gid) {
  const g = S.guests.find(x => x.id == (gid || 1));
  dlg = { ds: id || S.ds, l: S.lang === 'en' && view() === 'create' ? S.plang : S.lang, g: gid ? g : null, guest: g ? g.name : 'Nimal & family', seats: g ? g.seats : 4 };
  dlg.r = gid && g.ans !== 'none' ? { ans: g.ans, n: g.n || 1, meal: g.meal, wish: g.wish, done: true } : { n: dlg.seats, meal: 0, wish: '' };
  if (gid && g.inv !== 'opened') { g.inv = 'opened'; save(); }
  dlg.opened = false; $('#d-drift').hidden = true; invDraw(); $('#dlg').showModal(); $('#d-scr').scrollTop = 0;
}
function invDraw() {
  const s = $('#d-scr'), y = s.scrollTop, ds = design(dlg.ds), d = D(dlg.ds);
  s.innerHTML = (dlg.opened ? '' : envelopeHTML(ds, d, dlg.l, dlg.guest)) + inviteHTML(ds, d, dlg.l, dlg);
  s.style.overflowY = dlg.opened ? 'auto' : 'hidden'; s.scrollTop = y;
  s.querySelector('.inv').inert = !dlg.opened; $('#d-drift').classList.toggle('r3', !!ds.r3d); $$('#d-drift i').forEach(i => i.style.backgroundImage = ds.r3d ? `url(${ds.r3d}petal.webp)` : '');
  const env = s.querySelector('.env.r3'); if (env) envReady(env).then(() => { if (env.want && env.isConnected) openSeal(); });
  $$('[data-ilang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ilang === dlg.l)); musicBtn();
}
const musicBtn = () => { $('#d-music').textContent = Music.on ? 'Music on' : 'Music off'; $('#d-music').setAttribute('aria-pressed', Music.on); };
function openSeal() {
  const e = $('#d-scr .env'); if (!e || dlg.opened) return;
  if (e.matches('.r3:not(.rdy)')) { e.want = true; return; } if (e.matches('.r3')) untie(e); dlg.opened = true; e.classList.add('open'); Music.play(); musicBtn();
  $('#d-scr').style.overflowY = 'auto'; $('#d-scr .inv').inert = false; $('#d-scr .inv').classList.add('reveal'); $('#d-drift').hidden = false; setTimeout(() => e.remove(), 3300);
}
function rsvp(k) {
  const r = dlg.r, box = $('#d-scr .rs');
  if (k === 'less') r.n = Math.max(1, r.n - 1); else if (k === 'more') r.n = Math.min(dlg.seats, r.n + 1); else if (k === 'change') r.done = false;
  else if (k === 'send') {
    if (!r.ans) { box.querySelector('.err').textContent = INV[dlg.l].pick; return; }
    r.done = true;
    if (dlg.g) { Object.assign(dlg.g, { ans: r.ans, n: r.ans === 'no' ? 0 : r.n, meal: r.meal, wish: r.wish }); save(); guestDraw(); }
  } else r.ans = k;
  box.innerHTML = rsvpHTML(dlg.l, r, dlg.seats);
}
$('#dlg').addEventListener('close', () => { Music.stop(); $('#d-scr').innerHTML = ''; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { dlg.was = Music.on; Music.stop(); } else if (dlg.was && $('#dlg').open) Music.play(); });

/* ---------- guest list ---------- */
const ANS = { yes: 'Coming', maybe: 'Maybe', no: 'Not coming', none: 'No reply yet' }, COL = { yes: '#1f8a62', maybe: '#f7bd2b', no: '#b3124d', none: '#b9a2ab' };
function statHTML(full) {
  const g = S.guests, c = k => g.filter(x => x.ans === k).length, coming = g.filter(x => x.ans === 'yes'), m = INV.en.meals.map((n, i) => [n, coming.filter(x => +x.meal === i).reduce((s, x) => s + x.n, 0)]).filter(x => x[1]);
  return `<div class="big"><div><b>${coming.reduce((s, x) => s + x.n, 0)}</b>people coming</div><div><b>${g.length - c('none')}/${g.length}</b>invitations answered</div>${full ? m.map(([n, k]) => `<div><b>${k}</b>${n.toLowerCase()}</div>`).join('') : ''}</div><div class="seg">${Object.keys(ANS).map(k => `<i style="width:${c(k) / g.length * 100}%;background:${COL[k]}"></i>`).join('')}</div><div class="key">${Object.keys(ANS).map(k => `<span><i style="background:${COL[k]}"></i>${ANS[k]} ${c(k)}</span>`).join('')}</div>`;
}
function phone(x) { let p = x.replace(/\D/g, ''); if (!p) return ''; if (/^0\d{9}$/.test(p)) p = '94' + p.slice(1); else if (/^7\d{8}$/.test(p)) p = '94' + p; return p.length >= 10 && p.length <= 15 ? p : null; }
function guestDraw() {
  $('#mini').innerHTML = statHTML() + '<p class="note">Sample guests</p>'; $('#stats').innerHTML = statHTML(1);
  const q = $('#g-q').value.toLowerCase(), f = $('#g-f').value, d = D(S.ds), IV = { new: 'Not sent', sent: 'Sent', opened: 'Opened' };
  const rows = S.guests.filter(g => g.name.toLowerCase().includes(q) && (!f || g.ans === f));
  $('#g-rows').innerHTML = rows.map(g => `<tr>${[esc(g.name), g.seats, IV[g.inv], ANS[g.ans] + (g.ans === 'yes' || g.ans === 'maybe' ? `, ${g.n}` : ''), g.ans === 'yes' ? INV.en.meals[g.meal] : '', esc(g.wish), `<a target="_blank" rel="noopener" data-sent="${g.id}" href="https://wa.me/${g.ph}?text=${encodeURIComponent(`Dear ${g.name}, with great joy we invite you to the wedding of ${d.a} & ${d.b} on ${fmtDate(d, 'en')} at ${d.venue}. (This is a demo message.)`)}">WhatsApp</a><button data-open="" data-guest="${g.id}">Open</button><button data-del="${g.id}" aria-label="Remove ${esc(g.name)}">Remove</button>`].map((c, i) => `<td data-l="${['Guest', 'Seats', 'Invitation', 'Reply', 'Meal', 'Wish', 'Actions'][i]}">${c}</td>`).join('')}</tr>`).join('') || '<tr><td colspan="7">No guests match.</td></tr>';
}
$('#g-add').addEventListener('submit', e => {
  e.preventDefault(); const ph = phone($('#g-ph').value), name = $('#g-name').value.trim(); if (!name) return;
  if (ph === null) return toast('That number does not look right. Try 077 123 4567.');
  S.guests.push({ id: Math.max(0, ...S.guests.map(g => g.id)) + 1, name, seats: Math.min(20, Math.max(1, +$('#g-seats').value || 1)), inv: 'new', ans: 'none', n: 0, meal: 0, wish: '', ph });
  e.target.reset(); save(); guestDraw(); toast(`${name} added`);
});

/* ---------- save the date ---------- */
let cardN = 0;
async function cardDraw() {
  const my = ++cardN, ds = design(S.ds), d = D(S.ds), c = document.createElement('canvas'), W = 1080, H = 1920; c.width = W; c.height = H;
  const x = c.getContext('2d'), im = new Image();
  const pic = ds.r3d && location.protocol !== 'file:'; // a page opened from disk may not export pictures
  im.src = pic ? ds.r3d + 'frame.webp' : 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 640" width="1080" height="1920">${ds.scene('k', d)}</svg>`);
  const fam = ds.font + ",'Abhaya Libre','Noto Sans Tamil',serif";
  try { await Promise.all([im.decode(), document.fonts.load(`100px ${fam}`, d.a + d.b), document.fonts.load('600 50px Figtree')]); } catch { /* fall back to system fonts */ }
  if (my !== cardN) return;
  let down = 0; // how far the picture sits below centre, so tall roofs are not trimmed
  if (pic) { const h = im.naturalHeight * W / im.naturalWidth; down = (h - H) * (ds.lift || 0); x.drawImage(im, 0, (H - h) / 2 + down, W, h); } else x.drawImage(im, 0, 0, W, H); x.fillStyle = ds.pal.cover; x.textAlign = 'center';
  let z = ds.size * W / 100; x.font = `${z}px ${fam}`; const w = Math.max(x.measureText(d.a).width, x.measureText(d.b).width), room = ds.room || (ds.id === 'magul' || ds.id === 'chapel' ? 640 : 820); if (w > room) z *= room / w;
  const [ly, lz] = ds.line || [ds.top * 6.4 - 5, 46]; x.font = `600 ${lz}px Figtree, sans-serif`; x.fillText('Save the date', W / 2, ly * 3 + down);
  let y = H * ds.top / 100 + z * .85 + down; x.font = `${z}px ${fam}`; x.fillText(d.a, W / 2, y); x.font = `${z * .55}px ${fam}`; x.fillText('&', W / 2, y += z * .66); x.font = `${z}px ${fam}`; x.fillText(d.b, W / 2, y += z * .85);
  x.font = '600 50px Figtree, sans-serif'; x.fillText(fmtDate(d, 'en', true), W / 2, y + 90);
  const u = c.toDataURL('image/png'); $('#s-img').src = u; $('#s-dl').href = u;
  $('#s-wa').href = `https://wa.me/?text=${encodeURIComponent(`Save the date! ${d.a} & ${d.b} are getting married on ${fmtDate(d, 'en')}. Invitation to follow.`)}`;
}

/* ---------- checklist ---------- */
const TASKS = [[270, 'Agree the budget and a rough guest count'], [260, 'Get the auspicious times, if you follow them'], [240, 'Book the hall and caterer'], [210, 'Book the photographer'], [180, 'Order the dress, sarees and suits'], [150, 'Send a save the date card'], [120, 'Choose the invitation design'], [90, 'Finish the guest list with phone numbers'], [75, 'Arrange the marriage registrar'], [60, 'Send the invitations on WhatsApp'], [30, 'Remind guests who have not replied'], [14, 'Give the hotel the final head count and meals'], [7, 'Confirm times with everyone you hired'], [1, 'Rest, and hand your phone to someone you trust']];
function checkDraw() {
  const base = new Date(D(S.ds).date + 'T12:00:00');
  $('#k-list').innerHTML = TASKS.map(([n, x], i) => { const d = new Date(base); d.setDate(d.getDate() - n); return `<label class="kr"><input type="checkbox" id="k-${i}" data-tick="${i}" ${S.ticks.includes(i) ? 'checked' : ''}><span>${x}</span><span>${d < new Date() ? 'do this now' : 'by ' + d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span></label>`; }).join('');
}

/* ---------- made for you ---------- */
const madeText = () => { const v = i => $('#m-' + i).value.trim(); return [`Hello ${CONFIG.brand}, please make an invitation for us.`, '', `Names: ${v('names')}`, `Ceremony: ${v('kind')}`, `Date: ${v('date') ? fmtDate({ date: v('date') }, 'en') : 'not decided yet'}`, `Place: ${v('place') || 'not decided yet'}`, `Languages: ${[['si', 'Sinhala'], ['ta', 'Tamil'], ['en', 'English']].filter(([k]) => $('#m-' + k).checked).map(x => x[1]).join(', ')}`, v('note') && `Note: ${v('note')}`].filter(x => x || x === '').join('\n'); };
const madeOk = () => { const ok = !!$('#m-names').value.trim(); $('#m-err').textContent = ok ? '' : 'Please add your names first.'; if (!ok) $('#m-names').focus(); return ok; };
const madeSync = () => { $('#m-send').href = waLink(madeText()); S.made = Object.fromEntries($$('#m-form [id]').filter(e => 'value' in e && e.matches('input,select,textarea')).map(e => [e.id, e.type === 'checkbox' ? e.checked : e.value])); };
$('#m-send').addEventListener('click', e => { if (!madeOk()) e.preventDefault(); });
$('#m-form').addEventListener('submit', e => e.preventDefault());
$('#c-form').addEventListener('submit', e => { e.preventDefault(); if (S.step < 4) { S.step++; save(); makerDraw(); } });

/* ---------- shared events ---------- */
const view = () => { const h = location.hash.slice(1); return $(`[data-view="${h}"]`) ? h : 'home'; };
function route(first) {
  const v = view(), h = location.hash.slice(1); $$('[data-view]').forEach(e => e.hidden = e.dataset.view !== v);
  $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', false); refresh(); tick(); const el = v === 'home' && h && document.getElementById(h);
  if (el && h !== 'home') el.scrollIntoView(); else if (!first || h) scrollTo({ top: 0, behavior: 'instant' });
}
function refresh() {
  const v = view(); $$('[data-d]').forEach(e => { if (e !== document.activeElement) e.value = S.d[e.dataset.d] ?? (e.id.startsWith('c-') ? '' : e.type === 'date' ? D(S.ds).date : D(S.ds)[e.dataset.d]); });
  if (v === 'home') { heroDraw(); galDraw(); $('#tool-c').innerHTML = cover(design('galle'), D('galle')); }
  if (v === 'create') { makerDraw(); prevDraw(); } if (v === 'save-the-date') { swatches($('#s-sw')); cardDraw(); } if (v === 'checklist') checkDraw(); guestDraw();
}
document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const x = b.dataset;
  if (x.lang) { S.lang = x.lang; S.plang = x.lang; save(); siteLang(); refresh(); }
  if (x.ds) { S.ds = x.ds; save(); if (b.tagName === 'BUTTON') { refresh(); $(`[data-view="${view()}"] [data-ds="${x.ds}"]`)?.focus({ preventScroll: true }); } }
  if (x.plan) { S.plan = x.plan; save(); }
  if (x.filter) { filter = x.filter; galDraw(); $(`[data-filter="${filter}"]`).focus(); }
  if (x.open !== undefined) openInvite(x.open, x.guest);
  if (x.step) { S.step = +x.step; save(); makerDraw(); } if (x.go) { S.step += +x.go; save(); makerDraw(); $('#c-h').scrollIntoView(); }
  if (x.plang) { S.plang = x.plang; save(); prevDraw(); } if (x.ilang) { dlg.l = x.ilang; invDraw(); }
  if (x.evx) { const ev = D(S.ds).events; ev.splice(+x.evx, 1); S.d.events = ev; save(); makerDraw(); prevDraw(); }
  if (x.r && b.closest('#dlg')) rsvp(x.r);
  if (x.sent) { const g = S.guests.find(g => g.id == x.sent); if (g.inv === 'new') g.inv = 'sent'; save(); setTimeout(guestDraw); }
  if (x.del) { S.guests = S.guests.filter(g => g.id != x.del); save(); guestDraw(); }
  if (b.classList.contains('seal')) openSeal();
  switch (b.id) {
    case 'menu': b.setAttribute('aria-expanded', $('#nav').classList.toggle('open')); break;
    case 'r-prev': slide(-1); break; case 'r-next': slide(1); break;
    case 'r-all': b.setAttribute('aria-expanded', $('#gal').classList.toggle('all')); galDraw(); if (!$('#gal').classList.contains('all')) $('#designs').scrollIntoView(); break;
    case 'c-addev': { const ev = D(S.ds).events; ev.push({ t: '18:00', x: 'Dinner' }); S.d.events = ev; save(); makerDraw(); prevDraw(); break; }
    case 'c-copy': copy(orderText()); break; case 'c-nophoto': delete S.d.photo; save(); makerDraw(); prevDraw(); break;
    case 'c-over': S.d = {}; S.note = ''; S.step = 0; save(); refresh(); break;
    case 'm-copy': if (madeOk()) copy(madeText()); break;
    case 'g-reset': S.guests = GUESTS(); save(); guestDraw(); break;
    case 'g-copy': copy(S.guests.filter(g => g.ans === 'yes').map(g => `${g.name}: ${g.n}, ${INV.en.meals[g.meal]}`).join('\n') + `\nTotal: ${S.guests.filter(g => g.ans === 'yes').reduce((s, g) => s + g.n, 0)}`); break;
    case 'd-x': $('#dlg').close(); break; case 'd-music': Music.on ? Music.stop() : Music.play(); musicBtn(); break;
    case 'd-use': S.ds = dlg.ds; save(); $('#dlg').close(); if (view() === 'create') refresh(); else location.hash = 'create'; break;
  }
});
let tm; const later = f => { clearTimeout(tm); tm = setTimeout(f, 120); };
document.addEventListener('input', e => {
  const el = e.target, x = el.dataset;
  if (x.d) { S.d[x.d] = el.value; if (!el.value && !/^p/.test(x.d)) delete S.d[x.d]; save(); later(() => { const v = view(); if (v === 'home') { heroDraw(); galDraw(); } if (v === 'create') prevDraw(); if (v === 'save-the-date') cardDraw(); if (v === 'checklist') checkDraw(); }); }
  if (x.ev) { const ev = D(S.ds).events; ev[+x.ev][x.k] = el.value; S.d.events = ev; save(); later(prevDraw); }
  if (x.f && el.closest('#dlg')) dlg.r[x.f] = el.value;
  if (el.name === 'plan') { S.plan = el.value; save(); } if (el.id === 'c-note') { S.note = el.value; save(); }
  if (x.l) { S.langs = ['si', 'ta', 'en'].filter(k => $('#l-' + k).checked); save(); }
  if (x.tick) { S.ticks = $$('[data-tick]:checked').map(k => +k.dataset.tick); save(); }
  if (el.closest('#m-form')) { madeSync(); save(); $('#m-err').textContent = ''; }
  if (el.id === 'g-q' || el.id === 'g-f') guestDraw();
});
document.addEventListener('change', async e => {
  if (e.target.id !== 'c-photo' || !e.target.files[0]) return;
  try { const im = await createImageBitmap(e.target.files[0]), k = Math.min(1, 800 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); S.d.photo = c.toDataURL('image/jpeg', .8); save(); makerDraw(); prevDraw(); }
  catch { toast('That picture could not be opened. Try a JPG or PNG.'); }
});

/* ---------- moving parts ---------- */
const stepIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) stepShow($$('.st li').indexOf(e.target)); }), { rootMargin: '-50% 0px -50% 0px' });
$$('.st li').forEach(e => stepIO.observe(e));
const slide = n => $('#gal').scrollBy({ left: n * $('#gal').clientWidth * .7, behavior: calm.matches ? 'auto' : 'smooth' });

$('#d-drift').innerHTML = many(12, i => `<i style="left:${(i * 41 + 7) % 100}%;width:${9 + i % 4 * 3}px;animation-duration:${8 + i % 5 * 1.7}s;animation-delay:${(2 + i * .8).toFixed(1)}s"></i>`);

/* ---------- start ---------- */
if (self !== top) $('#s-dl').hidden = true; // downloads are blocked when the page is shown inside another one
$$('[data-brand]').forEach(e => e.textContent = CONFIG.brand); $('#draft').hidden = !CONFIG.draft;
$$('[data-wa]').forEach(e => { e.href = waLink(e.dataset.wa); e.target = '_blank'; e.rel = 'noopener'; }); $('#m-send').target = '_blank';
if (CONFIG.appUrl) { $('#signin').hidden = false; $('#signin').href = CONFIG.appUrl; }
$('#f-contact').innerHTML = [CONFIG.whatsapp && `<a href="https://wa.me/${CONFIG.whatsapp}">WhatsApp +${CONFIG.whatsapp}</a>`, CONFIG.email && `<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`, CONFIG.facebook && `<a href="${esc(CONFIG.facebook)}">Facebook</a>`, CONFIG.instagram && `<a href="${esc(CONFIG.instagram)}">Instagram</a>`].filter(Boolean).join('<br>');
$('#f-c').textContent = `© ${new Date().getFullYear()} ${CONFIG.brand}`;
if (CONFIG.weddings.length) { $('#weddings').hidden = false; $('#works').innerHTML = CONFIG.weddings.map(w => `<article><h3>${esc(w.names)}</h3><p>${esc(w.place)}</p>${w.quote ? `<p>${esc(w.quote)}</p>` : ''}${w.url ? `<a href="${esc(w.url)}" target="_blank" rel="noopener">Open</a>` : ''}</article>`).join(''); }
for (const [id, v] of Object.entries(S.made || {})) { const e = document.getElementById(id); if (e) typeof v === 'boolean' ? e.checked = v : e.value = v; }
madeSync(); addEventListener('hashchange', () => route()); siteLang(); route(true);
}
