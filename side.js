// Renders an "Off the Clock" side page from data.js (about.pages[slug]). Pages set <body data-side="slug">.
{
  const D = window.PORTFOLIO;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const A = D.about || {}, slug = document.body.dataset.side;
  const q = (A.interests || []).find(x => x.slug === slug), pg = A.pages?.[slug];
  const main = document.getElementById('main');
  const up = s => s && !/^https?:/.test(s) ? '../' + s : s;
  const altFor = src => (D.gallery || []).find(g => g.src === src)?.alt || (A.interests || []).find(x => x.img === src)?.alt || '';
  document.getElementById('foot').textContent = `© ${new Date().getFullYear()} ${D.name}`;

  if (!q || !pg) {
    main.innerHTML = '<section class="band"><div class="wrap"><h1>Page Not Found</h1><p><a href="../index.html#about">Back to Off the Clock</a></p></div></section>';
  } else {
    document.title = `${q.title} · ${D.name}`;
    const others = (A.interests || []).filter(x => x.slug && x.slug !== slug && A.pages?.[x.slug]);
    const photos = (pg.photos || []).filter(s => s !== q.img);
    main.innerHTML = `
      <section class="band side-hero">
        <div class="wrap side-hero-in${q.img ? '' : ' no-img'}">
          <div>
            <p class="cs-back"><a href="../index.html#about">← Back to Off the Clock</a></p>
            <p class="eyebrow" aria-hidden="true">Side Quest</p>
            <h1>${esc(q.title)}</h1>
            <p class="cs-lead">${esc(pg.headline)}</p>
            ${(pg.chips || []).length ? `<ul class="chips side-chips">${pg.chips.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
          </div>
          ${q.img ? `<figure class="side-cover"><img src="${esc(up(q.img))}" alt="${esc(q.alt || '')}"></figure>` : ''}
        </div>
      </section>
      <section class="band side-sec"><div class="wrap side-text">${(pg.paragraphs || []).map(p => `<p>${esc(p)}</p>`).join('')}</div></section>
      ${pg.certs ? `<section class="band side-sec" aria-labelledby="certH"><div class="wrap"><h2 id="certH">In Progress</h2>
        <div class="certs">${pg.certs.map(c => `<article class="cert"><div class="cert-badge" aria-hidden="true"><span>?</span></div><div>
          <p class="cert-st">${esc(c.status)}</p><h3>${esc(c.name)}</h3><p class="cert-k">What It Covers</p>
          <ul>${c.covers.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></article>`).join('')}</div>
        ${pg.note ? `<p class="side-note">${esc(pg.note)}</p>` : ''}</div></section>` : ''}
      ${pg.shelf ? `<section class="band side-sec"><div class="wrap" id="shelfMount"></div></section>` : ''}
      ${photos.length ? `<section class="band side-sec" aria-labelledby="phH"><div class="wrap"><h2 id="phH">Photos</h2>
        <ul class="side-photos">${photos.map((s, i) => `<li><button type="button" class="ph" data-i="${i}" aria-label="View larger: ${esc(altFor(s))}"><img src="${esc(up(s))}" alt="${esc(altFor(s))}" loading="lazy" decoding="async"></button></li>`).join('')}</ul></div></section>` : ''}
      ${others.length ? `<section class="band side-sec"><div class="wrap"><h2>Other Side Quests</h2>
        <ul class="side-more">${others.map(o => `<li><a href="${esc(o.slug)}.html">${o.img ? `<img src="${esc(up(o.img))}" alt="" loading="lazy">` : '<span class="sm-ph" aria-hidden="true">✦</span>'}<span>${esc(o.title)}</span><span aria-hidden="true">→</span></a></li>`).join('')}</ul></div></section>` : ''}
      <dialog class="lightbox" id="lb"><img alt=""><button class="btn ghost lb-x" type="button">Close</button></dialog>`;

    const lb = document.getElementById('lb');
    document.querySelectorAll('.ph').forEach(b => b.addEventListener('click', () => {
      const img = b.querySelector('img'); lb.querySelector('img').src = img.src; lb.querySelector('img').alt = img.alt; lb.showModal();
    }));
    lb.querySelector('.lb-x').addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  }
}
