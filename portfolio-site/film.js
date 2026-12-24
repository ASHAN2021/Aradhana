// The opened invitation, shown as a film: one full-screen page after another, each written in line by line.
const ICON = {
  date: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/></svg>',
  time: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/></svg>',
  pin: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21c-4-5-6.500-8-6.500-11.500a6.500 6.500 0 0 1 13 0C18.500 13 16 16 12 21z"/><circle cx="12" cy="9.500" r="2.300"/></svg>'
};
// how: blur = comes into focus, write = written from the side, words = one word after another
function filmHTML(ds, d, l, o, flat) {
  const T = INV[l], art = k => `<img src="${ds.r3d}${k}.webp" alt="" ${flat ? 'loading="lazy"' : ''}>`; let n = 0, page = 0;
  const A = (how, tag, c, x, more = '') => `<${tag} class="${c}" data-a="${how}" style="--i:${n++}" ${more}>${x}</${tag}>`;
  const words = (c, x, more = '') => { const s = x.split(' ').map((w, i) => `<span style="--w:${i}">${w}</span>`).join(' '); return A('words', 'p', c, s, more); };
  const names = c => A('write', 'p', 'nm ' + c, `${esc(d.a)} <i>&amp;</i> ${esc(d.b)}`);
  const pg = (key, c, f) => { n = 0; const head = page++ % 2 ? 'headb' : 'heada'; return `<section class="pg ${c}" data-k="${key}"><div class="wl" style="background-image:url(${ds.r3d}wall.webp)"></div><div class="hd ${head}">${art(head)}</div><div class="ft">${art('foot')}</div><div class="tw" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="pc">${f()}</div></section>`; };
  return `<div class="film ${flat ? 'flat' : ''}" lang="${l}" style="${vars(ds)};--lift:${ds.lift || 0}">
    <section class="pg cov" data-k="g1"><div class="fill" style="background-image:url(${ds.r3d}frame-s.webp)"></div>${cover(ds, d, l, 1)}</section>
    ${ds.verse ? pg('g1', '', () => A('rtl', 'p', 'ayah', ds.verse[0], 'lang="ar" dir="rtl"') + words('vb', ds.verse[1], 'lang="en"') + A('blur', 'p', 'sm', ds.verse[2], 'lang="en"') + names('')) : ''}
    ${pg('g1', '', () => A('blur', 'p', '', T.for) + A('blur', 'p', 'who', esc(o.guest)) + (d.p1 || d.p2 ? A('blur', 'p', 'sm', T.bless) + A('blur', 'p', 'par', [d.p1, d.p2].filter(Boolean).map(esc).join(`<br><small>${T.and}</small><br>`)) : '') + names('') + A('blur', 'p', '', T.inv))}
    ${d.photo ? pg('g1', '', () => A('blur', 'div', 'pho', `<img src="${d.photo}" alt="${esc(d.a)} &amp; ${esc(d.b)}">`) + names('side')) : ''}
    ${pg('g2', '', () => names('side') + (d.date ? A('pop', 'div', '', ICON.date) + A('write', 'p', 'dt', esc(fmtDate(d, l))) : '') + (d.time ? A('pop', 'div', '', ICON.time) + A('blur', 'p', 'dt', esc(fmtTime(d.time, l))) : '')
      + A('blur', 'div', 'cd', [T.days, T.hrs, T.min, T.sec].map(x => `<div><b>0</b><span>${x}</span></div>`).join(''), `data-cd="${+when(d) || 0}" data-today="${T.today}"`))}
    ${d.events.length ? pg('g6', '', () => A('write', 'h3', '', T.day) + `<ol>${byTime(d.events).map(e => A('blur', 'li', '', `<time>${esc(fmtTime(e.t, l))}</time><span>${esc(evName(e.x, l))}</span>`)).join('')}</ol>`) : ''}
    ${d.venue ? pg('g4', '', () => A('write', 'h3', '', T.where) + A('pop', 'div', '', ICON.pin) + A('blur', 'p', 'who', esc(d.venue)) + A('blur', 'div', 'go2', `<a class="ib go" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(d.venue)}">${T.dir}</a>${d.date ? `<a class="ib" target="_blank" rel="noopener" href="${esc(calLink(d))}">${T.cal}</a>` : ''}`)) : ''}
    ${pg('g5', 'last', () => A('write', 'h3', '', T.rsvp) + A('blur', 'div', 'rs', rsvpHTML(l, o.r, o.seats)) + words('sm', T.end))}
  </div>`;
}
// Makes the text of a page smaller, a little at a time, until it fits between the flowers
function fitFilm(film) {
  film.querySelectorAll('.pc').forEach(c => {
    if (!c.clientHeight) return; let k = 1;
    c.style.setProperty('--k', 1);
    // a long name gets smaller by itself, so that it is never split in the middle
    c.querySelectorAll('.nm').forEach(e => { let n = 1; e.classList.remove('cut'); e.style.setProperty('--n', 1); while (n > .5 && e.scrollWidth > e.clientWidth + 1) e.style.setProperty('--n', (n -= .05).toFixed(2)); e.classList.toggle('cut', e.scrollWidth > e.clientWidth + 1); });
    const min = c.closest('.last') ? .8 : .6;
    const over = () => c.scrollHeight > c.clientHeight + 1 || c.scrollWidth > c.clientWidth + 1;
    while (k > min && over()) c.style.setProperty('--k', (k -= .04).toFixed(2));
  });
}
// Shows one page. still = without the writing
function showPage(film, i, still) {
  const P = [...film.children]; i = Math.max(0, Math.min(P.length - 1, i));
  P.forEach((e, k) => { e.classList.toggle('on', k === i); e.classList.toggle('still', k === i && !!still); e.inert = k !== i; });
  return i;
}
// How long a page stays: until everything is written, then time to read it
function pageTime(pg) {
  const e = [...pg.querySelectorAll('[data-a]')], last = Math.max(0, ...e.map(x => +x.style.getPropertyValue('--i')));
  return pg.matches('.cov') ? 5400 : Math.min(12000, 3600 + last * 480 + pg.querySelector('.pc').textContent.trim().length * 22);
}
