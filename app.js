// Renders the site from window.PORTFOLIO (data.js). You shouldn't need to edit this to change content.
{
  const D = window.PORTFOLIO;
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const stars = n => '★'.repeat(n);
  const initials = D.name.split(/\s+/).map(w => w[0]).join('').slice(0, 2);
  const host = u => u.replace(/^https?:\/\/(www\.)?/, '');

  // ---- seeded random for stable card art / stars ----
  const rng = seed => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; };

  // starfield
  { const r = rng('sky'); let s = ''; for (let i = 0; i < 140; i++) s += `<circle cx="${(r()*1200).toFixed(0)}" cy="${(r()*700).toFixed(0)}" r="${(r()*1.6+.3).toFixed(2)}" fill="#e8f1f4" opacity="${(r()*.7+.2).toFixed(2)}"/>`; $('#stars').innerHTML = s; }

  // Card art: a constellation unique to each project.
  const art = (id, rarity) => {
    const r = rng(id), pts = Array.from({length: 7}, () => [20 + r()*360, 20 + r()*130]);
    const col = rarity >= 5 ? 'var(--r5)' : rarity == 3 ? 'var(--r3)' : 'var(--r4)';
    const lines = pts.slice(1).map((p, i) => `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${p[0]}" y2="${p[1]}"/>`).join('');
    const dots = pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${(2+r()*3).toFixed(1)}"/>`).join('');
    const bg = Array.from({length: 30}, () => `<circle cx="${(r()*400)|0}" cy="${(r()*170)|0}" r="${(r()*1.2+.3).toFixed(1)}" opacity="${(r()*.6+.2).toFixed(2)}"/>`).join('');
    return `<svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <circle cx="${330 - r()*60}" cy="${40 + r()*40}" r="${50 + r()*30}" fill="${col}" opacity=".12"/>
      <g fill="#e8f1f4">${bg}</g>
      <g stroke="${col}" stroke-width="1.5" opacity=".75">${lines}</g>
      <g fill="${col}">${dots}</g></svg>`;
  };

  const card = p => `
    <article class="card" data-r="${Number(p.rarity) || 4}" id="card-${esc(p.id)}">
      <div class="art">${art(p.id, p.rarity)}
        <span class="role">${esc(p.role)}</span>
        <span class="rar" aria-label="${Number(p.rarity)} star">${stars(Number(p.rarity) || 4)}</span>
      </div>
      <div class="body">
        <h3>${esc(p.name)}</h3>
        ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}
        <p class="sum">${esc(p.summary)}</p>
        <ul class="chips" aria-label="Tech stack">${p.stack.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        ${linkRow(p.links, p.caseStudy)}
        <details><summary>What I Built <span class="cnt">${p.details.length} highlights</span></summary><ul>${p.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul></details>
      </div>
    </article>`;
  const linkRow = (l, cs) => { const a = []; if (cs?.page) a.push(`<a class="cs" href="${esc(cs.page)}">Case Study</a>`); if (l?.devpost) a.push(`<a href="${esc(l.devpost)}" target="_blank" rel="noopener">Devpost</a>`); if (l?.repo) a.push(`<a href="${esc(l.repo)}" target="_blank" rel="noopener">GitHub</a>`); if (l?.demo) a.push(`<a href="${esc(l.demo)}" target="_blank" rel="noopener">Live demo</a>`); return a.length ? `<p class="plinks">${a.join('')}</p>` : ''; };

  // ---- hero ----
  document.title = `${D.name} portfolio`;
  $('#brand').textContent = D.name;
  $('#name').textContent = D.name;
  $('#title').textContent = D.title;
  $('#tagline').textContent = D.tagline;
  $('#pcName').textContent = D.name;
  $('#pcPath').textContent = `Path: ${D.profile.path}`;
  $('#status').textContent = D.profile.status || '';
  $('#lv').textContent = `UCI '${String(D.profile.graduation).slice(-2)}`;
  if (D.avatar) { const img = new Image(); img.src = D.avatar; img.alt = ''; $('#avatar').append(img); } else $('#avatar').textContent = initials;
  const P = D.profile;
  $('#stats').innerHTML = [
    ['School', P.school, 1], ['Degree', P.degree], ['Graduating', P.graduation], ['GPA', P.gpa],
    ['Projects', D.projects.length], ['Coursework', P.coursework.join(', '), 1]
  ].filter(x => x[1] !== '' && x[1] != null).map(([k, v, w]) => `<div${w ? ' class="wide"' : ''}><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

  const S = D.story;
  if (S) {
    if (S.photo) { $('#storyImg').src = S.photo; $('#storyImg').alt = S.photoAlt || ''; } else $('.story-photo').hidden = true;
    $('#storyBody').innerHTML = (S.paragraphs || []).map(x => `<p>${esc(x)}</p>`).join('') +
      (D.currently && (D.currently.items || []).length ? `<div class="now"><div class="now-head"><h3><span class="now-dot" aria-hidden="true"></span>Currently</h3>${D.currently.updated ? `<span class="now-date">Updated ${esc(D.currently.updated)}</span>` : ''}</div><dl>${D.currently.items.map(i => `<div><dt>${esc(i.label)}</dt><dd>${esc(i.text)}</dd></div>`).join('')}</dl></div>` : '') +
      (S.next ? `<div class="next"><h3>${esc(S.next.title)}</h3><p>${esc(S.next.text)}</p></div>` : '');
  } else $('#story').hidden = true;
  if (D.journey?.length) $('#jt').style.setProperty('--n', D.journey.length);
  if (D.journey?.length) $('#jt').innerHTML = D.journey.map((j, i) => `
    <li class="${j.future ? 'future' : ''}"><span class="dot" aria-hidden="true">${j.future ? '' : '★'}</span>
      <p class="jw">${esc(j.when)}${j.future ? ' <span class="soon">Upcoming</span>' : ''}</p>
      <h3>${esc(j.title)}</h3><p class="jx">${esc(j.text)}</p></li>`).join('');
  else $('#journey').hidden = true;
  const A = D.about || {};
  $('#aboutBody').innerHTML = (A.intro ? `<p class="about-intro">${esc(A.intro)}</p>` : '') +
    `<ul class="quests">${(A.interests || []).map(q => `<li${q.img ? ' class="has-img"' : ''}>${q.img ? `<img src="${esc(q.img)}" alt="${esc(q.alt || '')}" loading="lazy" decoding="async">` : ''}<div class="q-txt"><h3>${esc(q.title)}</h3><p>${esc(q.text)}</p></div></li>`).join('')}</ul>`;
  // ---- Game Shelf ----
  const SH = D.shelf || [];
  if (SH.length) {
    const hts = [212, 188, 224, 200, 180, 216, 194];
    $('#aboutBody').insertAdjacentHTML('beforeend', `<div class="shelf-wrap">
      <div class="gal-head"><h3 id="shelfH">Game Shelf</h3><p class="shelf-hint">Pick a game off the shelf.</p></div>
      <div class="shelf" role="group" aria-labelledby="shelfH">
        <div class="shelf-row">${SH.map((g, i) => `<button class="spine" type="button" data-i="${i}" aria-expanded="false" aria-controls="gameOpen" style="--sc:${esc(g.color)};--si:${esc(g.ink)};--sh:${hts[i % hts.length]}px"><span class="sp-band" aria-hidden="true"></span><span class="sp-t">${esc(g.short || g.title)}</span><span class="sr"> (open)</span><span class="sp-star" aria-hidden="true">★</span></button>`).join('')}
          <span class="bookend" aria-hidden="true"></span><span class="shelf-plant" aria-hidden="true"></span></div>
        <div class="plank" aria-hidden="true"></div>
      </div>
      <div class="game-open" id="gameOpen" hidden></div></div>`);
    const box = $('#gameOpen'), spines = [...document.querySelectorAll('.spine')], seen = new Set();
    const show = i => {
      const g = SH[i], was = box.dataset.i === String(i) && !box.hidden;
      spines.forEach((s, k) => { const on = k === i && !was; s.classList.toggle('out', on); s.setAttribute('aria-expanded', on); });
      if (was) { box.hidden = true; box.dataset.i = ''; return; }
      box.dataset.i = i; box.style.setProperty('--sc', g.color); box.style.setProperty('--si', g.ink);
      box.innerHTML = `<div class="go-cover" aria-hidden="true"><span class="go-stars">★★★★★</span><b>${esc(g.title)}</b><span>${esc(g.genre)}</span></div>
        <div class="go-body"><p class="go-k">${esc(g.genre)}${g.status ? ` · <span class="go-st">${esc(g.status)}</span>` : ''}</p><h4>${esc(g.title)}</h4>
        <h5>Why It Stuck With Me</h5><p>${esc(g.why)}</p><h5>What I'd Borrow as a Game Dev</h5><p>${esc(g.borrow)}</p>
        <button class="go-close btn ghost" type="button">Put It Back</button></div>`;
      box.hidden = false; box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
      box.querySelector('.go-close').addEventListener('click', () => { show(i); spines[i].focus(); });
      seen.add(i); if (seen.size >= 3) unlock('shelf');
    };
    spines.forEach((s, i) => s.addEventListener('click', () => show(i)));
  }
  const G = D.gallery || [];
  if (G.length) $('#aboutBody').insertAdjacentHTML('beforeend',
    `<div class="gal-head"><h3 id="galH">Snapshots</h3><div class="gal-nav"><button class="btn ghost sm" type="button" data-g="-1" aria-label="Previous photos">‹</button><button class="btn ghost sm" type="button" data-g="1" aria-label="Next photos">›</button></div></div>` +
    `<ul class="gallery" aria-labelledby="galH" tabindex="0">${G.map(g => `<li><figure><img src="${esc(g.src)}" alt="${esc(g.alt || '')}" loading="lazy" decoding="async">${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ''}</figure></li>`).join('')}</ul>`);
  const strip = $('.gallery');
  const step = dir => {
    if (!strip) return;
    const li = strip.querySelector('li'); const w = li ? li.getBoundingClientRect().width + 14 : strip.clientWidth * 0.8;
    const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4;
    if (dir > 0 && atEnd) strip.scrollTo({ left: 0, behavior: 'smooth' });
    else if (dir < 0 && strip.scrollLeft <= 4) strip.scrollTo({ left: strip.scrollWidth, behavior: 'smooth' });
    else strip.scrollBy({ left: dir * w, behavior: 'smooth' });
  };
  document.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { step(+b.dataset.g); hold(8000); }));
  // Auto-slide: one photo every 3.5s, right to left. Pauses on hover, focus, touch, when off screen,
  // or when the visitor prefers reduced motion.
  let paused = false, visible = false, resumeAt = 0;
  const hold = ms => { resumeAt = Date.now() + ms; };
  if (strip && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    ['mouseenter', 'focusin', 'touchstart'].forEach(e => strip.addEventListener(e, () => { paused = true; }, { passive: true }));
    ['mouseleave', 'focusout'].forEach(e => strip.addEventListener(e, () => { paused = false; }));
    strip.addEventListener('touchend', () => { paused = false; hold(6000); }, { passive: true });
    new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0.4 }).observe(strip);
    setInterval(() => { if (visible && !paused && !document.hidden && Date.now() > resumeAt) step(1); }, 3500);
  }
  if (!A.intro && !(A.interests || []).length) $('#about').hidden = true;

  // ---- collection ----
  const sorted = [...D.projects].sort((a, b) => b.rarity - a.rarity);
  $('#cards').innerHTML = sorted.map(card).join('');
  const n5 = D.projects.filter(p => p.rarity >= 5).length;
  $('#colCount').textContent = `${D.projects.length} collected, ${n5} five-star`;

  // ---- experience ----
  $('#timeline').innerHTML = D.experience.map(e => `
    <li><p class="when">${esc(e.dates)}</p>
      <div><h3>${esc(e.org)}</h3><p class="role">${esc(e.role)}</p>
      <ul>${e.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></li>`).join('');

  // ---- skills ----
  $('#groups').innerHTML = D.skills.map(g => `
    <div class="group"><h3>${esc(g.group)} <span>${g.items.length}</span></h3>
      <ul class="chips">${g.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('');

  // ---- contact ----
  const C = D.contact;
  const IC = {
    email: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.2V17h16V7.2l-8 5.3-8-5.3zM5.6 7l6.4 4.2L18.4 7H5.6z"/>',
    linkedin: '<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 4.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
    github: '<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>',
    resume: '<path d="M6 2h8l6 6v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm7 1.5V9h5.5L13 3.5zM8 12v1.6h8V12H8zm0 3.4V17h8v-1.6H8zm0 3.4v1.6h5v-1.6H8z"/>'
  };
  const row = (k, label, href, text, extra = '') => `<li class="ct-${k}"${extra}><span class="ct-name"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg><b>${label}</b></span><a href="${esc(href)}" target="_blank" rel="noopener">${esc(text)}</a></li>`;
  const rows = [];
  if (C.email) rows.push(row('email', 'Email', `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(C.email)}`, C.email));
  if (C.linkedin) rows.push(row('linkedin', 'LinkedIn', C.linkedin, host(C.linkedin)));
  if (C.github) rows.push(row('github', 'GitHub', C.github, host(C.github)));
  rows.push(row('resume', 'Resume', C.resume, 'View PDF', ' id="resumeRow" hidden'));
  $('#ctList').innerHTML = rows.join('');
  if ($('#mailBtn')) {
    const mb = $('#mailBtn'), mm = $('#mailMenu');
    const setMail = open => { mm.hidden = !open; mb.setAttribute('aria-expanded', open); };
    mb.addEventListener('click', e => { e.stopPropagation(); setMail(mm.hidden); });
    mm.addEventListener('click', () => setMail(false));
    document.addEventListener('click', e => { if (!e.target.closest('.mail-row')) setMail(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !mm.hidden) { setMail(false); mb.focus(); } });
  }
  $('#foot').textContent = `© ${new Date().getFullYear()} ${D.name}`;

  // Show resume links only if the PDF is actually there.
  $('#resumeNav').href = C.resume;
  const showResume = () => { $('#resumeRow').hidden = false; document.querySelectorAll('.plain-resume').forEach(x => x.hidden = false); };
  if (C.resume) {
    if (location.protocol === 'file:') showResume();
    else fetch(C.resume, {method: 'HEAD'}).then(r => { if (r.ok && !/text\/html/.test(r.headers.get('content-type') || '')) showResume(); }).catch(() => {});
  }


  // ---- storage helpers (optional; the site works without them) ----
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }

  // ---- achievements ----
  const ACH = [
    ['hi', 'Said Hi', 'Talked to chibi Reise'],
    ['pip', 'Made a Friend', 'Asked Pip for a tip'],
    ['first', 'First Warp', 'Pulled your first project'],
    ['five', 'Lucky Star', 'Pulled a 5-star project'],
    ['all', 'Full Collection', 'Pulled every project'],
    ['read', 'Researcher', 'Opened a project\'s details'],
    ['shelf', 'Game Night', 'Pulled 3 games off the shelf'],
    ['explore', 'Explorer', 'Made it to Contact & Socials']
  ];
  const got = new Set(load('ry-ach', []));
  const drawAch = () => {
    $('#achCount').textContent = `${got.size}/${ACH.length}`;
    $('#achList').innerHTML = ACH.map(([id, t, d]) => `<li class="${got.has(id) ? 'on' : ''}"><span class="medal" aria-hidden="true">★</span><span><b>${got.has(id) ? esc(t) : '???'}</b><br>${got.has(id) ? esc(d) : 'Keep exploring'}</span></li>`).join('');
  };
  function unlock(id) {
    if (got.has(id)) return; got.add(id); save('ry-ach', [...got]); drawAch();
    const a = ACH.find(x => x[0] === id); const t = document.createElement('div');
    t.className = 'toast'; t.innerHTML = `<span class="medal" aria-hidden="true">★</span><span>Achievement Unlocked<br><b>${esc(a[1])}</b></span>`;
    $('#toasts').append(t); setTimeout(() => t.classList.add('out'), 3200); setTimeout(() => t.remove(), 3700);
  }
  drawAch();
  $('#achBtn').addEventListener('click', e => { e.stopPropagation(); const p = $('#achPanel'); p.hidden = !p.hidden; $('#achBtn').setAttribute('aria-expanded', !p.hidden); });
  document.addEventListener('click', e => { if (!e.target.closest('#achPanel')) { $('#achPanel').hidden = true; $('#achBtn').setAttribute('aria-expanded', false); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#achPanel').hidden) { $('#achPanel').hidden = true; $('#achBtn').focus(); } });
  document.addEventListener('toggle', e => { if (e.target.matches?.('details') && e.target.open) unlock('read'); }, true);
  { const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { unlock('explore'); io.disconnect(); } }, {threshold: .4}); io.observe($('#contact')); }

  // ---- chibi Reise ----
  const K = window.CHIBI;
  if (K) {
    $('#chibiBtn').innerHTML = K.reise();
    let li = 0, bt;
    $('#chibiBtn').addEventListener('click', () => {
      const b = $('#bubble'); b.textContent = D.chibiLines[li++ % D.chibiLines.length]; b.classList.add('show');
      clearTimeout(bt); bt = setTimeout(() => b.classList.remove('show'), 4500); unlock('hi');
    });
    // Pip
    $('#pipBtn').innerHTML = K.pip();
    let ti = 0, pt;
    const say = txt => { const s2 = $('#pipSay'); s2.textContent = txt; s2.hidden = false; clearTimeout(pt); pt = setTimeout(() => s2.hidden = true, 6000); };
    $('#pipBtn').addEventListener('click', () => { say(D.pipTips[ti++ % D.pipTips.length]); unlock('pip'); });
    if (!load('ry-pip', false)) setTimeout(() => { say(D.pipTips[ti++]); save('ry-pip', true); }, 2500);
  }

  // ---- plain resume view ----
  const plainHTML = () => `<div>
    <h1>${esc(D.name)}</h1>
    <p>${esc(D.title)} · ${[C.email && `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`, C.github && `<a href="${esc(C.github)}">${esc(host(C.github))}</a>`, C.linkedin && `<a href="${esc(C.linkedin)}">${esc(host(C.linkedin))}</a>`].filter(Boolean).join(' · ')}</p>
    <p class="plain-resume" ${$('#resumeRow')?.hidden === false ? '' : 'hidden'}><a href="${esc(C.resume)}">Download Resume (PDF)</a></p>
    <h2>Education</h2>
    <h3>${esc(P.school)} <span>Expected ${esc(P.graduation)}</span></h3>
    <p>${esc(P.degree)} · GPA ${esc(P.gpa)}</p><p>Coursework: ${esc(P.coursework.join(', '))}</p>
    <h2>Experience</h2>
    ${D.experience.map(e => `<h3>${esc(e.org)}, ${esc(e.role)} <span>${esc(e.dates)}</span></h3><ul>${e.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}
    <h2>Projects</h2>
    ${D.projects.map(p => `<h3>${esc(p.name)}${p.badge ? `, ${esc(p.badge)}` : ''} <span>${esc(p.stack.join(', '))}</span></h3><ul>${p.details.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${p.links?.devpost ? `<p><a href="${esc(p.links.devpost)}">Devpost</a></p>` : ''}`).join('')}
    <h2>Skills</h2>
    ${D.skills.map(g => `<p><b>${esc(g.group)}:</b> ${esc(g.items.join(', '))}</p>`).join('')}
  </div>`;
  const setPlain = on => {
    $('#game').hidden = on; $('#plain').hidden = !on;
    if (on) $('#plain').innerHTML = plainHTML();
    document.body.classList.toggle('is-plain', on);
        $('.links').hidden = on; $('#pipWrap').hidden = on;
    if (location.hash !== (on ? '#plain' : '') && (on || location.hash === '#plain')) history.replaceState(null, '', on ? '#plain' : location.pathname);
    window.scrollTo(0, 0);
  };
  if (location.hash === '#plain') setPlain(true);

  // ---- warp ----
  const ov = $('#ov'); let lastFocus, bag = [], pulls = 0;
  const seen = new Set(load('ry-seen', []));
  const pull = () => {
    if (!bag.length) bag = [...D.projects].sort(() => Math.random() - .5);
    const p = bag.pop();
    const c = p.rarity >= 5 ? '#f2d27a' : p.rarity == 3 ? '#7fd3e6' : '#8fb8ff';
    const st = ov.querySelector('.streaks');
    st.innerHTML = Array.from({length: 36}, (_, i) => `<i style="--a:${i*10 + Math.random()*8}deg;--c:${c};animation-delay:${(Math.random()*.25).toFixed(2)}s"></i>`).join('') + `<div class="flash" style="--c:${c}"></div>`;
    pulls++; const isNew = !seen.has(p.id); seen.add(p.id); save('ry-seen', [...seen]);
    $('#ovMeta').innerHTML = `Pull #${pulls}${isNew ? ' <b class="new">NEW!</b>' : ''}`;
    unlock('first'); if (p.rarity >= 5) unlock('five'); if (D.projects.every(x => seen.has(x.id))) unlock('all');
    const box = $('#ovCard'); box.innerHTML = card(p).replace(/ id="card-[^"]*"/, '');
    $('#ovTitle').textContent = `Warp result: ${p.name}, ${p.rarity} star`;
    box.querySelector('.card').addEventListener('click', () => { close(); setPlain(false); const t = document.getElementById('card-' + p.id); t.scrollIntoView({block: 'center'}); t.querySelector('details').open = true; t.querySelector('summary').focus({preventScroll: true}); });
    box.querySelector('.card').style.cursor = 'pointer';
    box.querySelector('.card').title = 'Open in collection';
  };
  const open = () => { lastFocus = document.activeElement; ov.hidden = false; document.body.style.overflow = 'hidden'; pull(); $('#closeBtn').focus(); };
  const close = () => { ov.hidden = true; document.body.style.overflow = ''; lastFocus?.focus(); };
  $('#warpBtn').addEventListener('click', open);
  $('#againBtn').addEventListener('click', pull);
  $('#closeBtn').addEventListener('click', close);
  ov.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { const f = [...ov.querySelectorAll('button')]; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  });
}
