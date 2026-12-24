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
const byTime = ev => [...ev].sort((a, b) => a.t.localeCompare(b.t));
const evName = (x, l) => l === 'en' || !EVENTS[x] ? x : EVENTS[x][l === 'si' ? 0 : 1];
const vars = d => { const p = d.pal; return `--bg:${p.bg};--ink:${p.ink};--acc:${p.acc};--soft:${p.soft};--on:${p.on};--cv:${p.cover};--ff:${d.font};--fs:${d.size}cqw;--top:${d.top}%;--sash:${d.sash || `color-mix(in srgb,${p.acc} 72%,#000)`};--foil:${d.foil || 'linear-gradient(170deg,#5f430f,#b98a2e 45%,#6b4c12 75%)'};--wax:${d.seal || '#f1cf82'};--pad:${d.pad || 17}%;--ei:${d.eink || p.ink}`; };

function cover(ds, d, l = 'en', big) {
  const long = Math.max(d.a.length, d.b.length), fit = Math.min(1, 9 / long);
  return `<div class="cover r3" style="${vars(ds)}"><img class="ci" src="${ds.r3d}frame${big ? '' : '-s'}.webp" alt="" ${big ? '' : 'loading="lazy"'}>
    <div class="ct"><b style="font-size:calc(var(--fs)*${fit.toFixed(2)})">${esc(d.a)}<i>&amp;</i>${esc(d.b)}</b><span>${esc(fmtDate(d, l, true))}</span></div></div>`;
}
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
function inviteHTML(ds, d, l, o) {
  const T = INV[l], S = (h, b, c = '') => `<section class="${c}">${h ? `<h3>${h}</h3>` : ''}${b}</section>`;
  return `<div class="inv r3" lang="${l}" style="${vars(ds)}">${cover(ds, d, l, 1)}<div class="body"><img class="gar" src="${ds.r3d}garland.webp" alt="">
    ${ds.verse ? `<section class="verse"><p class="ayah" lang="ar" dir="rtl">${ds.verse[0]}</p><p lang="en">${ds.verse[1]}<br><small>${ds.verse[2]}</small></p></section>` : ''}
    ${S('', `<p>${T.for}</p><p class="who">${esc(o.guest)}</p>`)}
    ${S('', `${d.p1 || d.p2 ? `<p>${T.bless}</p><p class="par">${[d.p1, d.p2].filter(Boolean).map(esc).join(`<br>${T.and}<br>`)}</p>` : ''}<p class="nm">${esc(d.a)} &amp; ${esc(d.b)}</p><p>${T.inv}</p><p class="dt">${esc(fmtDate(d, l))}<br>${esc(fmtTime(d.time, l))}</p>`, 'soft')}
    ${d.photo ? `<section><img src="${d.photo}" alt="${esc(d.a)} &amp; ${esc(d.b)}"></section>` : ''}
    <section><div class="cd" data-cd="${+when(d) || 0}" data-today="${T.today}">${[T.days, T.hrs, T.min, T.sec].map(x => `<div><b>0</b><span>${x}</span></div>`).join('')}</div></section>
    ${d.events.length ? S(T.day, `<ol>${byTime(d.events).map(e => `<li><time>${esc(fmtTime(e.t, l))}</time><span>${esc(evName(e.x, l))}</span></li>`).join('')}</ol>`, 'soft') : ''}
    ${d.venue ? S(T.where, `<p class="par">${esc(d.venue)}</p><a class="ib" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(d.venue)}">${T.dir}</a>${d.date ? `<a class="ib" target="_blank" rel="noopener" href="${esc(calLink(d))}">${T.cal}</a>` : ''}`) : ''}
    <section class="soft"><h3>${T.rsvp}</h3><div class="rs">${rsvpHTML(l, o.r, o.seats)}</div></section>
    <img class="gar" src="${ds.r3d}garland.webp" alt="">
    ${S('', `<p>${T.end}</p><p class="nm">${esc(d.a)} &amp; ${esc(d.b)}</p>`)}
  </div></div>`;
}
function envelopeHTML(ds, d, l, guest) {
  const ini = `<span>${esc([...d.a][0] || '')}<i>&amp;</i>${esc([...d.b][0] || '')}</span>`, txt = `<div class="e-txt"><p>${INV[l].for}</p><p class="who">${esc(guest)}</p></div>`;
  return `<div class="env r3" lang="${l}" style="${vars(ds)}">${['l', 'r', 'b', 't'].map(k => `<div class="fl ${k}"><img src="${ds.r3d}flap-${k}.webp" alt=""></div>`).join('')}${txt}
    <div class="sash a" style="background-image:url(${ds.r3d}band.webp)"></div><div class="sash z" style="background-image:url(${ds.r3d}band.webp)"></div><canvas class="bow3" width="600" height="522" data-src="${ds.r3d}bow.webp" aria-hidden="true"></canvas>
    <button type="button" class="seal" aria-label="${INV[l].tap}"><img src="${ds.r3d}seal.webp" alt="">${ini}</button><p class="tap">${INV[l].tap}</p></div>`;
}
setInterval(() => document.querySelectorAll('[data-cd]').forEach(el => {
  if (!el.offsetParent) return;
  let s = Math.floor((el.dataset.cd - Date.now()) / 1000);
  if (s <= 0) { if (+el.dataset.cd) el.textContent = el.dataset.today; return; }
  const v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  el.querySelectorAll('b').forEach((b, i) => b.textContent = v[i]);
}), 500);

// A soft original tune made in the browser, so there is no music licence to worry about
const Music = {
  ctx: null, timer: 0, i: 0, on: false,
  notes: [60, 67, 72, 76, 74, 72, 67, 64, 57, 64, 69, 72, 71, 69, 64, 60, 53, 60, 65, 69, 72, 69, 65, 60, 55, 62, 67, 71, 74, 71, 67, 62],
  play() {
    try { this.ctx ??= new (window.AudioContext || window.webkitAudioContext)(); this.ctx.resume(); } catch { return; }
    clearInterval(this.timer); this.on = true;
    this.timer = setInterval(() => {
      const c = this.ctx, n = this.notes[this.i++ % this.notes.length];
      for (const [m, g] of [[1, .07], [2, .02]]) { const o = c.createOscillator(), a = c.createGain(); o.type = 'sine'; o.frequency.value = 440 * 2 ** ((n - 69) / 12) * m; a.gain.setValueAtTime(0, c.currentTime); a.gain.linearRampToValueAtTime(g, c.currentTime + .02); a.gain.exponentialRampToValueAtTime(.0001, c.currentTime + 1.8); o.connect(a).connect(c.destination); o.start(); o.stop(c.currentTime + 1.9); }
    }, 380);
  },
  stop() { clearInterval(this.timer); this.on = false; }
};

// The closed envelope as one picture, for tiles
const sealed = (ds, d) => `<span class="sealed" style="--wax:${ds.seal || '#f1cf82'}"><img src="${ds.r3d}envelope.webp" alt="" loading="lazy"><span>${esc([...d.a][0] || '')}<i>&amp;</i>${esc([...d.b][0] || '')}</span></span>`;
// The rendered bow is a sheet of 12 pictures, from tied to undone
const bowFrame = (cv, im, n) => { const x = cv.getContext('2d'), w = im.naturalWidth / 4, h = im.naturalHeight / 3; x.clearRect(0, 0, cv.width, cv.height); x.drawImage(im, n % 4 * w, (n >> 2) * h, w, h, 0, 0, cv.width, cv.height); };
// Shows a rendered envelope once every picture has loaded, so it never appears in pieces
function envReady(env) {
  const cv = env.querySelector('.bow3'), bow = new Image(); bow.src = cv.dataset.src; env.bow = bow;
  const band = new Image(); band.src = cv.dataset.src.replace('bow.', 'band.');
  return Promise.all([bow, band, ...env.querySelectorAll('img')].map(i => i.decode().catch(() => 0))).then(() => { if (bow.naturalWidth) bowFrame(cv, bow, 0); env.classList.add('rdy'); });
}
function untie(env, ms = 850) {
  const cv = env.querySelector('.bow3'), t0 = performance.now(); if (!env.bow?.naturalWidth) return;
  const go = t => { const p = Math.min(1, Math.max(0, (t - t0 - 380) / ms)); bowFrame(cv, env.bow, Math.round(p * p * (3 - 2 * p) * 11)); if (p < 1 && cv.isConnected) requestAnimationFrame(go); };
  requestAnimationFrame(go);
}
