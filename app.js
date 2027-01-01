/* Den & Denim: draws the find cards and looks from items.js. No need to edit this file. */
{
  const D = window.DEN_DENIM || {};
  const S = D.site || {};
  const items = (D.items || []).filter(i => i && i.id && i.name);
  const looks = (D.looks || []).filter(l => l && l.id && l.title);
  const itemById = Object.fromEntries(items.map(i => [i.id, i]));
  const lookById = Object.fromEntries(looks.map(l => [l.id, l]));

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ok = u => /^https:\/\/\S+$/i.test(String(u || '').trim());
  const newest = list => [...list].sort((a, b) => String(b.added || '').localeCompare(String(a.added || '')));
  const mark = '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><path class="pk" d="M14 12 H86 V63 L50 90 L14 63 Z" stroke-width="6" stroke-linejoin="round"/><path class="st" d="M24 22 H76 V58 L50 78 L24 58 Z" stroke-width="3" stroke-dasharray="5 4" stroke-linejoin="round"/><path class="rf" d="M33 57 L50 40 L67 57" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle class="rv" cx="14" cy="12" r="6"/><circle class="rv" cx="86" cy="12" r="6"/></svg>';

  const buy = (u, name, label) => ok(u)
    ? `<a class="btn red buy" href="${esc(u.trim())}" target="_blank" rel="sponsored nofollow noopener">View ${label ? esc(label) + ' ' : ''}on Amazon<span class="vh">: ${esc(name)} (opens Amazon)</span></a>`
    : '<span class="btn buy off">Link coming soon</span>';

  const photo = (src, alt, chip, href) => {
    const inner = (src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">` : `<span class="none">${mark}<span>Photo coming</span></span>`)
      + (chip ? `<span class="chip">${esc(chip)}</span>` : '');
    return href ? `<a class="ph" href="${esc(href)}">${inner}</a>` : `<div class="ph">${inner}</div>`;
  };

  const lookHref = id => 'look.html#' + encodeURIComponent(id);

  const card = i => {
    const lk = i.look && lookById[i.look];
    return `<article class="card">${photo(i.photo, i.alt, i.piece, lk ? lookHref(i.look) : '')}
      <div class="bd"><h3>${esc(i.name)}</h3><p>${esc(i.note)}</p>
      ${lk ? `<a class="fit" href="${lookHref(i.look)}">See the full fit</a>` : ''}
      ${buy(i.link, i.name, i.label)}${i.link2 ? buy(i.link2, i.name, i.label2) : ''}${i.link3 ? buy(i.link3, i.name, i.label3) : ''}${i.link4 ? buy(i.link4, i.name, i.label4) : ''}</div></article>`;
  };

  const piece = p => {
    const it = p.item && itemById[p.item];
    return { label: p.piece || (it && it.piece) || '', name: p.name || (it ? it.name : ''), link: it ? it.link : p.link, sold: !!(it || ok(p.link)) };
  };

  const lookCard = l => `<article class="look">${photo(l.photo, l.alt, '', lookHref(l.id))}
    <div class="bd"><h3>${esc(l.title)}</h3><p>${esc(l.intro)}</p>
    <ul class="pieces">${(l.pieces || []).map(piece).map(p => `<li><b>${esc(p.label)}</b><span>${esc(p.name)}</span></li>`).join('')}</ul>
    <a class="btn red" href="${lookHref(l.id)}">Shop the look</a></div></article>`;

  // find grids: <div data-list="new|fits|room" data-max="8" data-empty="...">
  for (const el of document.querySelectorAll('[data-list]')) {
    const k = el.dataset.list;
    let list = newest(k === 'new' ? items : items.filter(i => i.cat === k));
    const max = Number(el.dataset.max) || 0;
    if (max) list = list.slice(0, max);
    el.innerHTML = list.length ? list.map(card).join('') : `<p class="empty">${esc(el.dataset.empty || 'New finds land here soon.')}</p>`;
  }

  // look cards: <div data-looks data-max="2">
  for (const el of document.querySelectorAll('[data-looks]')) {
    const max = Number(el.dataset.max) || 0;
    const list = max ? looks.slice(0, max) : looks;
    el.innerHTML = list.length ? list.map(lookCard).join('') : '<p class="empty">The first full looks land here soon.</p>';
  }

  // popular looks from Pinterest: <div data-picks="look-id,look-id">  (small photos live in img/picks)
  for (const el of document.querySelectorAll('[data-picks]')) {
    const list = el.dataset.picks.split(',').map(id => lookById[id.trim()]).filter(l => l && l.photo);
    el.innerHTML = list.map(l => `<a class="pick" href="${lookHref(l.id)}"><span class="pp"><img src="${esc(l.photo.replace('img/', 'img/picks/'))}" alt="${esc(l.alt)}" loading="lazy" width="560" height="700"></span><b>${esc(l.title)}</b><span class="go">See every piece</span></a>`).join('');
    const sec = el.closest('section');
    if (sec) sec.hidden = !list.length;
  }

  // hero photo follows the first look
  const hero = document.getElementById('heroshot');
  if (hero && looks[0] && looks[0].photo) {
    hero.innerHTML = `<a href="${lookHref(looks[0].id)}"><img src="${esc(looks[0].photo)}" alt="${esc(looks[0].alt)}"></a><span class="chip">Fit check</span>`;
  }

  // small hero photo: the newest room find once there is one, until then the second look
  const side = document.getElementById('sideshot');
  if (side) {
    const r = newest(items.filter(i => i.cat === 'room' && i.photo))[0];
    const l = looks[1] && looks[1].photo ? looks[1] : null;
    if (r) {
      side.href = 'room.html';
      side.innerHTML = `<img src="${esc(r.photo)}" alt="${esc(r.alt)}"><span class="chip">Room</span>`;
    } else if (l) {
      side.href = lookHref(l.id);
      side.innerHTML = `<img src="${esc(l.photo)}" alt="${esc(l.alt)}"><span class="chip">Shop the look</span>`;
    } else side.hidden = true;
  }

  // room sections and buttons stay hidden until there is a room find
  const hasRoom = items.some(i => i.cat === 'room');
  for (const el of document.querySelectorAll('[data-ifroom]')) el.hidden = !hasRoom;

  // one look page: look.html#look-id
  const page = document.getElementById('lookpage');
  if (page) {
    const base = document.title;
    const all = document.getElementById('alllooks');
    const more = document.getElementById('more');
    const show = () => {
      const l = lookById[decodeURIComponent(location.hash.slice(1))];
      if (!l) {
        page.hidden = true;
        more.hidden = true;
        all.hidden = false;
        document.title = base;
        return;
      }
      page.hidden = false;
      all.hidden = true;
      document.title = l.title + ' | Den & Denim';
      page.innerHTML = `<div class="wrap"><div class="lp">
        <div class="lpimg">${l.photo ? `<img src="${esc(l.photo)}" alt="${esc(l.alt)}">` : `<span class="none">${mark}<span>Photo coming</span></span>`}</div>
        <div class="lpbd"><a class="more" href="look.html">All looks</a>
          <h1>${esc(l.title)}</h1><p class="lede">${esc(l.intro)}</p>
          <div class="rows">${(l.pieces || []).map(piece).map(p => `<div class="row"><b>${esc(p.label)}</b><span>${esc(p.name)}</span>${p.sold ? buy(p.link, p.name) : ''}</div>`).join('')}</div>
          <p class="small">As an Amazon Associate I earn from qualifying purchases. Price, sizes and reviews are on each Amazon page and can change.</p>
        </div></div></div>`;
      const others = looks.filter(x => x.id !== l.id);
      document.getElementById('otherlooks').innerHTML = others.map(lookCard).join('');
      more.hidden = !others.length;
      window.scrollTo(0, 0);
    };
    show();
    window.addEventListener('hashchange', show);
  }

  // social links and contact email from items.js
  for (const a of document.querySelectorAll('[data-social]')) {
    const u = S[a.dataset.social];
    if (ok(u)) a.href = u.trim(); else a.hidden = true;
  }
  for (const el of document.querySelectorAll('[data-email]')) {
    if (S.email) el.innerHTML = `Email <a href="mailto:${esc(S.email)}">${esc(S.email)}</a> or send a message on Pinterest or TikTok.`;
  }
}
