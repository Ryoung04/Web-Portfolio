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
        ${linkRow(p.links)}
        <details><summary>What I built</summary><ul>${p.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul></details>
      </div>
    </article>`;
  const linkRow = l => { const a = []; if (l?.devpost) a.push(`<a href="${esc(l.devpost)}" target="_blank" rel="noopener">Devpost</a>`); if (l?.repo) a.push(`<a href="${esc(l.repo)}" target="_blank" rel="noopener">Code</a>`); if (l?.demo) a.push(`<a href="${esc(l.demo)}" target="_blank" rel="noopener">Live demo</a>`); return a.length ? `<p class="plinks">${a.join('')}</p>` : ''; };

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

  const A = D.about || {};
  $('#aboutBody').innerHTML = (A.intro ? `<p class="about-intro">${esc(A.intro)}</p>` : '') +
    `<ul class="quests">${(A.interests || []).map(q => `<li><h3>${esc(q.title)}</h3><p>${esc(q.text)}</p></li>`).join('')}</ul>`;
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
  const rows = [];
  if (C.email) rows.push(`<li><b>Email</b><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></li>`);
  if (C.linkedin) rows.push(`<li><b>LinkedIn</b><a href="${esc(C.linkedin)}" target="_blank" rel="noopener">${esc(host(C.linkedin))}</a></li>`);
  if (C.github) rows.push(`<li><b>GitHub</b><a href="${esc(C.github)}" target="_blank" rel="noopener">${esc(host(C.github))}</a></li>`);
  rows.push(`<li id="resumeRow" hidden><b>Resume</b><a href="${esc(C.resume)}" target="_blank" rel="noopener">Download PDF</a></li>`);
  $('#ctList').innerHTML = rows.join('');
  $('#foot').textContent = `© ${new Date().getFullYear()} ${D.name}`;

  // Show resume links only if the PDF is actually there.
  $('#resumeNav').href = C.resume;
  const showResume = () => { $('#resumeTop').hidden = false; $('#resumeTop').href = C.resume; $('#resumeRow').hidden = false; document.querySelectorAll('.plain-resume').forEach(x => x.hidden = false); };
  if (C.resume) {
    if (location.protocol === 'file:') showResume();
    else fetch(C.resume, {method: 'HEAD'}).then(r => { if (r.ok && !/text\/html/.test(r.headers.get('content-type') || '')) showResume(); }).catch(() => {});
  }


  // ---- storage helpers (optional; the site works without them) ----
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }

  // ---- achievements ----
  const ACH = [
    ['hi', 'Said hi', 'Talked to chibi Reise'],
    ['pip', 'Made a friend', 'Asked Pip for a tip'],
    ['first', 'First warp', 'Pulled your first project'],
    ['five', 'Lucky star', 'Pulled a 5-star project'],
    ['all', 'Full collection', 'Pulled every project'],
    ['read', 'Researcher', 'Opened a project\'s details'],
    ['explore', 'Explorer', 'Made it to Contact & socials']
  ];
  const got = new Set(load('ry-ach', []));
  const drawAch = () => {
    $('#achCount').textContent = `${got.size}/${ACH.length}`;
    $('#achList').innerHTML = ACH.map(([id, t, d]) => `<li class="${got.has(id) ? 'on' : ''}"><span class="medal" aria-hidden="true">★</span><span><b>${got.has(id) ? esc(t) : '???'}</b><br>${got.has(id) ? esc(d) : 'Keep exploring'}</span></li>`).join('');
  };
  function unlock(id) {
    if (got.has(id)) return; got.add(id); save('ry-ach', [...got]); drawAch();
    const a = ACH.find(x => x[0] === id); const t = document.createElement('div');
    t.className = 'toast'; t.innerHTML = `<span class="medal" aria-hidden="true">★</span><span>Achievement unlocked<br><b>${esc(a[1])}</b></span>`;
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
    $('#chibiBtn').innerHTML = K.reise('peace');
    $('#ctChibi').innerHTML = K.reise('wave');
    let li = 0, bt;
    $('#chibiBtn').addEventListener('click', () => {
      const b = $('#bubble'); b.textContent = D.chibiLines[li++ % D.chibiLines.length]; b.classList.add('show');
      const c = $('#chibiBtn'); c.classList.remove('jump'); void c.offsetWidth; c.classList.add('jump');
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
    <p class="plain-resume" ${$('#resumeRow')?.hidden === false ? '' : 'hidden'}><a href="${esc(C.resume)}">Download resume (PDF)</a></p>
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
