// Game Library: renders window.PORTFOLIO.shelf as a gaming PC desktop in #shelfMount. Click a game icon to launch it.
{
  const D = window.PORTFOLIO || {};
  const SH = D.shelf || [];
  const mount = document.getElementById('shelfMount');
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // Original cover drawings (no game art is used). Each gets the spine colors: c = base, k = ink.
  const ART = {
    rail: k => `<g fill="${k}">${[[30,40,2],[150,30,1.6],[170,80,2.4],[60,90,1.4],[110,55,1.8],[20,130,1.6],[180,140,1.4]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      <path d="M-10 200 C60 120 140 120 210 60" stroke="${k}" stroke-width="3" fill="none" opacity=".9"/><path d="M-10 214 C60 134 140 134 210 74" stroke="${k}" stroke-width="3" fill="none" opacity=".9"/>
      ${[0,1,2,3,4,5,6,7].map(i => `<line x1="${10+i*26}" y1="${196-i*16}" x2="${14+i*26}" y2="${210-i*16}" stroke="${k}" stroke-width="2" opacity=".6"/>`).join('')}
      <g transform="translate(118 96) rotate(-28)"><rect width="46" height="20" rx="6" fill="${k}"/><rect x="6" y="5" width="9" height="7" rx="2" fill="#0b1a3a"/><rect x="19" y="5" width="9" height="7" rx="2" fill="#0b1a3a"/><rect x="32" y="5" width="9" height="7" rx="2" fill="#0b1a3a"/></g>`,
    wind: k => `<g fill="none" stroke="${k}" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M20 60 h90 a18 18 0 1 0 -18 -18"/><path d="M40 90 h120 a14 14 0 1 1 -14 14"/><path d="M10 120 h70"/></g>
      <path d="M60 170 q40 -30 80 0 l-10 18 q-30 14 -60 0z" fill="${k}" opacity=".9"/><path d="M100 140 l6 -26 6 26z" fill="${k}"/><path d="M84 160 q16 -18 32 0" fill="#2f6f8f"/>`,
    wave: k => `<g fill="none" stroke="${k}" stroke-width="2.5">${[0,1,2,3,4].map(i => `<circle cx="100" cy="110" r="${18+i*18}" opacity="${1-i*.17}"/>`).join('')}</g>
      <path d="M10 180 ${Array.from({length:19},(_, i) => `L${10+i*10} ${180 + (i%2 ? -1 : 1) * [6,14,24,10,30,16,8,22,12][i%9]}`).join(' ')}" stroke="${k}" stroke-width="3" fill="none"/>`,
    bulb: k => `<g stroke="${k}" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M100 30 v40"/><path d="M80 110 a24 24 0 1 1 40 0 q-8 10 -8 22 h-24 q0 -12 -8 -22z"/><path d="M90 140 h20 M92 148 h16"/>
      <path d="M40 200 q20 -10 40 0 t40 0 t40 0" opacity=".5"/><path d="M30 62 l-8 -6 M170 62 l8 -6 M60 40 l-4 -8 M140 40 l4 -8" opacity=".6"/></g>`,
    neon: k => `<g fill="${k}">${[[10,120,22,90],[36,90,18,120],[58,140,26,70],[88,70,20,140],[112,110,24,100],[140,60,18,150],[162,120,30,90]].map(([x,y,w,h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>
      <g stroke="${k}" stroke-width="1.5" opacity=".5">${[0,1,2,3,4,5].map(i => `<line x1="0" y1="${214+i*6}" x2="200" y2="${214+i*6}"/>`).join('')}</g><rect x="0" y="40" width="200" height="4" fill="#ff2a6d" opacity=".9"/>`,
    gear: k => `<g transform="translate(100 112)"><g fill="${k}">${Array.from({length:12},(_, i) => `<rect x="-8" y="-74" width="16" height="22" rx="3" transform="rotate(${i*30})"/>`).join('')}</g>
      <circle r="58" fill="${k}"/><circle r="40" fill="none" stroke="#2b5aa8" stroke-width="6"/><circle r="14" fill="#2b5aa8"/></g>`,
    aim: k => `<g stroke="${k}" stroke-width="4" fill="none"><circle cx="100" cy="112" r="46"/><path d="M100 46 v28 M100 150 v28 M34 112 h28 M138 112 h28"/></g><circle cx="100" cy="112" r="4" fill="${k}"/>
      <path d="M0 230 L60 170 L90 200 L140 150 L200 210 V240 H0z" fill="${k}" opacity=".25"/>`,
    palm: k => `${[0,1,2,3].map(i => `<rect x="40" y="${120+i*10}" width="120" height="4" fill="${k}" opacity="${.9-i*.2}"/>`).join('')}<circle cx="100" cy="118" r="44" fill="${k}" opacity=".85"/>
      <rect x="0" y="160" width="200" height="80" fill="#3a1f5c"/><g fill="#1e1030"><path d="M146 210 q4 -60 -6 -110 l6 0 q12 50 6 110z"/><path d="M142 100 q-30 -10 -50 10 q24 -4 50 -6z M144 100 q30 -14 52 4 q-26 -2 -52 0z M143 98 q-10 -26 -34 -32 q20 16 32 34z M145 98 q14 -24 38 -26 q-22 12 -36 28z"/></g>`,
    pixel: k => `<g fill="${k}">${[[90,60],[80,70],[90,70],[100,70],[70,80],[80,80],[90,80],[100,80],[110,80],[80,90],[90,90],[100,90]].map(([x,y]) => `<rect x="${x}" y="${y}" width="10" height="10"/>`).join('')}</g><rect x="90" y="100" width="10" height="70" fill="#8a5a33"/>
      ${Array.from({length:20},(_, i) => `<rect x="${i*10}" y="170" width="10" height="10" fill="#5cbf4a"/><rect x="${i*10}" y="180" width="10" height="60" fill="#7a4a2a" opacity="${.7 + (i%3)*.1}"/>`).join('')}
      <g transform="translate(150 120) rotate(45)"><rect x="-3" y="-30" width="6" height="40" fill="${k}"/><rect x="-10" y="10" width="20" height="5" fill="${k}"/><rect x="-2" y="15" width="4" height="10" fill="#8a5a33"/></g>`,
    handheld: k => `<rect x="50" y="60" width="100" height="130" rx="14" fill="${k}"/><rect x="62" y="74" width="76" height="56" rx="4" fill="#1c2430"/>
      <path d="M72 156 h14 v-14 h10 v14 h14 v10 h-14 v14 h-10 v-14 h-14z" fill="#9aa3ad" transform="translate(-6 -4) scale(.9)"/><circle cx="124" cy="152" r="7" fill="#d63a3a"/><circle cx="136" cy="166" r="7" fill="#d63a3a"/>
      <g transform="translate(100 102)"><path d="M-22 6 q-8 -14 2 -22 q6 12 -2 22z" fill="#5cbf4a"/><path d="M0 8 q-10 -12 0 -26 q10 14 0 26z" fill="#ff8a3d"/><path d="M22 8 q-10 -4 -6 -16 q4 -6 8 -10 q8 16 -2 26z" fill="#4aa3ff"/></g>`,
    blocks: k => `<g transform="translate(100 120) rotate(-12)"><rect x="-34" y="-34" width="68" height="68" rx="6" fill="${k}"/><rect x="-14" y="-14" width="28" height="28" rx="3" fill="#2c2f36"/></g>
      <rect x="20" y="180" width="40" height="40" rx="4" fill="${k}" opacity=".4"/><rect x="140" y="40" width="34" height="34" rx="4" fill="${k}" opacity=".35"/><rect x="150" y="170" width="24" height="24" rx="3" fill="${k}" opacity=".25"/>`
  };
  if (mount && SH.length) {
    const PC = D.about?.pages?.gaming?.pc || {}, DEV = PC.devlog, BIN = PC.bin || [];
    const others = (D.about?.interests || []).filter(x => x.slug && x.slug !== 'gaming' && D.about?.pages?.[x.slug]);
    const svg = (g, cls) => ART[g.art] ? `<svg class="${cls}" viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[g.art](g.ink)}</svg>` : '';
    const isPlay = g => /^playing/i.test(g.status || '');
    const playing = SH.filter(isPlay);
    const finished = SH.filter(g => /finished/i.test(g.status || '')).length;
    const bucket = g => /RPG/.test(g.genre) ? 'RPG' : /Shooter/.test(g.genre) ? 'Shooter' : /Sandbox/.test(g.genre) ? 'Sandbox' : /Open.World/.test(g.genre) ? 'Open World' : (g.genre || 'Other');
    const gc = {}; SH.forEach(g => { const w = bucket(g); gc[w] = (gc[w] || 0) + 1; });
    const ranked = Object.keys(gc).sort((a, b) => gc[b] - gc[a]), top = ranked[0] || '';
    const SYS = [
      DEV && { id: 'devlog', name: 'Roblox Devlog.txt', icon: '<span class="si si-note"><i></i><i></i><i></i></span>' },
      { id: 'stats', name: 'Genre Stats', icon: '<span class="si si-chart"><i style="--h:80%"></i><i style="--h:45%"></i><i style="--h:60%"></i><i style="--h:30%"></i></span>' },
      BIN.length && { id: 'bin', name: 'Recycle Bin', icon: '<span class="si si-bin"><i></i></span>' }
    ].filter(Boolean);
    mount.innerHTML = `<div class="rig">
      <div class="gal-head"><h2 id="rigH">Game Library</h2><p class="shelf-hint">The PC's on. Click a game on the screen to launch it, or open the apps on the right.</p></div>
      <ul class="rig-stats">
        <li><b>${SH.length}</b><span>Games in Library</span></li>
        <li><b>${playing.length}</b><span>Playing Now</span></li>
        <li><b>${finished}</b><span>Finished</span></li>
        <li><b>${esc(top)}</b><span>Top Genre</span></li>
      </ul>
      <div class="rig-stage">
        <div class="monitor">
          <div class="screen" id="rigScreen">
            <div class="desk-area">
              <div class="desk-main">
                <div class="lib-tabs" role="tablist" aria-label="Filter games">
                  <button role="tab" aria-selected="true" data-f="all">All Games <span>${SH.length}</span></button>
                  <button role="tab" aria-selected="false" data-f="playing">Playing Now <span>${playing.length}</span></button>
                </div>
                <ul class="gicons" aria-labelledby="rigH">${SH.map((g, i) => `
                  <li data-play="${isPlay(g) ? 1 : 0}" data-name="${esc((g.title + ' ' + (g.short || '') + ' ' + g.genre).toLowerCase())}"><button class="gicon" type="button" data-i="${i}" style="--sc:${esc(g.color)};--si:${esc(g.ink)}">
                    <span class="gi-tile">${svg(g, 'gi-art')}${isPlay(g) ? '<i class="gi-live" title="Playing now"></i>' : ''}</span>
                    <span class="gi-name">${esc(g.short || g.title)}</span></button></li>`).join('')}
                </ul>
                <p class="gi-none" id="giNone" hidden>No games match that search.</p>
              </div>
              <div class="desk-side">
                ${playing.length ? `<div class="np-widget" aria-live="off"><p class="np-k"><i></i>Now Playing</p><div class="np-slot" id="npSlot"></div></div>` : ''}
                <ul class="sys-icons">${SYS.map(a => `<li><button class="gicon sys" type="button" data-app="${a.id}">${a.icon}<span class="gi-name">${esc(a.name)}</span></button></li>`).join('')}</ul>
              </div>
              <div class="launch" id="rigLaunch" hidden aria-hidden="true"></div>
              <div class="gwin" id="gameOpen" role="dialog" aria-modal="false" aria-labelledby="gwinT" hidden></div>
              <div class="start-menu" id="startMenu" hidden>
                <div class="sm-user"><span class="sm-av">R</span><div><b>Reise Young</b><span>Player · Software Engineer</span></div></div>
                <p class="sm-k">Other Side Quests</p>
                <ul>${others.map(o => `<li><a href="${esc(o.slug)}.html">${esc(o.title || o.slug)}</a></li>`).join('')}</ul>
                <p class="sm-k">Leave the PC</p>
                <ul><li><a href="../index.html">Back to Portfolio</a></li><li><a href="../index.html#contact">Contact Me</a></li></ul>
              </div>
            </div>
            <div class="taskbar">
              <button class="tb-start" id="tbStart" type="button" aria-expanded="false" aria-controls="startMenu" aria-label="Start menu">R</button>
              <label class="tb-search"><span class="sr">Search games</span><input id="tbSearch" type="search" placeholder="Search games" autocomplete="off"></label>
              <span class="tb-open" id="tbOpen"></span>
              <span class="tb-tray" aria-hidden="true"><i class="tb-wifi"></i><span id="tbClock"></span></span>
            </div>
          </div>
          <div class="m-chin" aria-hidden="true"><i></i></div>
          <div class="m-stand" aria-hidden="true"></div>
        </div>
        <div class="tower" aria-hidden="true"><i class="fan"></i><i class="fan"></i><i class="fan"></i><span class="t-strip"></span></div>
        <div class="kb" aria-hidden="true"></div><div class="mouse" aria-hidden="true"></div>
      </div></div>
      ${(PC.moods || []).length ? `<div class="g-sec rec" aria-labelledby="recH"><div class="gal-head"><h2 id="recH">Ask Me for a Rec</h2><p class="shelf-hint">What are you in the mood for? I'll pick something from my library.</p></div>
        <div class="rec-moods" role="group" aria-label="Pick a mood">${PC.moods.map((m, i) => `<button class="rec-m" type="button" data-m="${i}">${esc(m.label)}</button>`).join('')}</div>
        <div class="rec-out" id="recOut" aria-live="polite"></div></div>` : ''}
      ${(PC.lessons || []).length ? `<div class="g-sec" aria-labelledby="lsH"><div class="gal-head"><h2 id="lsH">What Gaming Taught Me as an Engineer</h2></div>
        <ul class="lessons">${PC.lessons.map(l => `<li><p class="ls-from">${esc(l.from)}</p><p class="ls-arrow" aria-hidden="true">▼</p><h3>${esc(l.to)}</h3><p>${esc(l.text)}</p></li>`).join('')}</ul></div>` : ''}
      ${(PC.roadmap || []).length ? `<div class="g-sec" aria-labelledby="rmH"><div class="gal-head"><h2 id="rmH">Quest Line: My First Game</h2><p class="shelf-hint">The road from player to game developer.</p></div>
        <ol class="roadmap">${PC.roadmap.map((r, i) => `<li class="rm-${esc(r.state)}"><span class="rm-node" aria-hidden="true">${r.state === 'done' ? '✓' : i + 1}</span><div><p class="rm-k">${r.state === 'done' ? 'Cleared' : r.state === 'now' ? 'In Progress' : 'Locked'}</p><h3>${esc(r.step)}</h3><p>${esc(r.text)}</p></div></li>`).join('')}</ol></div>` : ''}`;
    const $m = sel => mount.querySelector(sel);
    const box = $m('#gameOpen'), launch = $m('#rigLaunch'), tbOpen = $m('#tbOpen'), menu = $m('#startMenu'), startBtn = $m('#tbStart');
    const icons = [...mount.querySelectorAll('.gicons .gicon')], seen = new Set();
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = $m('#tbClock'), tick = () => { clock.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); };
    tick(); setInterval(tick, 30000);
    const unlock = () => { try { const s = new Set(JSON.parse(localStorage.getItem('ry-ach')) || []); s.add('shelf'); localStorage.setItem('ry-ach', JSON.stringify([...s])); } catch {} };
    let lastIcon = null, timer;
    const allIcons = () => [...mount.querySelectorAll('.gicon')];
    const close = () => { box.hidden = true; launch.hidden = true; clearTimeout(timer); tbOpen.innerHTML = ''; allIcons().forEach(b => b.classList.remove('on')); lastIcon?.focus(); };
    const toggleMenu = open => { menu.hidden = !open; startBtn.setAttribute('aria-expanded', open); };
    const win = (title, color, ink, body, wide) => {
      toggleMenu(false);
      box.style.setProperty('--sc', color); box.style.setProperty('--si', ink);
      box.classList.toggle('app-win', !!wide);
      box.innerHTML = `<div class="gw-bar"><span class="gw-ic" style="background:${esc(color)}"></span><b id="gwinT">${esc(title)}</b><span class="gw-dots" aria-hidden="true"><i>—</i><i>▢</i></span><button class="gw-x" type="button" aria-label="Close ${esc(title)}">✕</button></div>${body}`;
      launch.hidden = true; box.hidden = false; box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
      tbOpen.innerHTML = `<span class="tb-app" style="--sc:${esc(color)}">${esc(title)}</span>`;
      box.querySelector('.gw-x').addEventListener('click', close);
      box.querySelector('.gw-x').focus({ preventScroll: true });
    };
    const openGame = i => {
      const g = SH[i];
      win(g.title, g.color, g.ink, `<div class="gw-body"><div class="go-cover" aria-hidden="true">${svg(g, 'go-art')}<span class="go-stars">★★★★★</span><b>${esc(g.title)}</b><span>${esc(g.genre)}</span></div>
        <div class="go-body"><p class="go-k">${esc(g.genre)}${g.status ? ` · <span class="go-st">${esc(g.status)}</span>` : ''}</p><h3 class="go-h">${esc(g.title)}</h3>
        <h4>Why It Stuck With Me</h4><p>${esc(g.why)}</p><h4>What I'd Borrow as a Game Dev</h4><p>${esc(g.borrow)}</p></div></div>`);
      seen.add(i); if (seen.size >= 3) unlock();
    };
    const show = i => {
      const g = SH[i]; lastIcon = icons[i]; clearTimeout(timer); toggleMenu(false);
      allIcons().forEach(b => b.classList.toggle('on', b === icons[i]));
      box.hidden = true;
      if (calm) return openGame(i);
      launch.style.setProperty('--sc', g.color); launch.style.setProperty('--si', g.ink);
      launch.innerHTML = `${svg(g, 'ln-art')}<div class="ln-in"><b>${esc(g.title)}</b><span>Launching…</span><i class="ln-bar"><i></i></i></div>`;
      launch.hidden = false; launch.classList.remove('go'); void launch.offsetWidth; launch.classList.add('go');
      timer = setTimeout(() => openGame(i), 1100);
    };
    const APPS = {
      devlog: () => win('Roblox Devlog.txt', '#e8f1f4', '#0b2347', `<div class="gw-note"><p class="nt-h"># ${esc(DEV.title)}</p>
        <p><b>Status:</b> ${esc(DEV.status)} &nbsp; <b>Engine:</b> ${esc(DEV.engine)}</p><p>${esc(DEV.pitch)}</p>
        <p class="nt-h">## Goals</p><ul>${(DEV.goals || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <p class="nt-h">## Log</p><ul class="nt-log">${(DEV.log || []).map(x => `<li><b>${esc(x.when)}</b> ${esc(x.text)}</li>`).join('')}</ul><span class="nt-caret" aria-hidden="true"></span></div>`, true),
      stats: () => { const max = Math.max(...ranked.map(k => gc[k]));
        win('Genre Stats', '#6fb2ff', '#06203f', `<div class="gw-stats"><p class="go-k">What my library looks like, by genre.</p><ul class="bars">${ranked.map(k => `<li><span>${esc(k)}</span><i style="--w:${(gc[k] / max * 100).toFixed(0)}%"><b>${gc[k]}</b></i></li>`).join('')}</ul>
          <p class="go-k">Status</p><ul class="bars">${[['Playing Now', playing.length], ['Finished', finished], ['In the Library', SH.length]].map(([k, n]) => `<li><span>${k}</span><i style="--w:${(n / SH.length * 100).toFixed(0)}%"><b>${n}</b></i></li>`).join('')}</ul></div>`, true); },
      bin: () => win('Recycle Bin', '#8fa6b4', '#0b2347', `<div class="gw-bin"><p class="go-k">${BIN.length} items deleted. None of them are coming back.</p><ul>${BIN.map(f => `<li><span class="bf-ic" aria-hidden="true"></span><b>${esc(f.name)}</b><span>${esc(f.note)}</span></li>`).join('')}</ul></div>`, true)
    };
    icons.forEach((b, i) => b.addEventListener('click', () => show(i)));
    mount.querySelectorAll('.gicon.sys').forEach(b => b.addEventListener('click', () => { lastIcon = b; clearTimeout(timer); allIcons().forEach(x => x.classList.toggle('on', x === b)); APPS[b.dataset.app]?.(); }));
    startBtn.addEventListener('click', () => toggleMenu(menu.hidden));
    $m('#rigScreen').addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!menu.hidden) { toggleMenu(false); startBtn.focus(); } else if (!box.hidden || !launch.hidden) close(); });
    document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target) && e.target !== startBtn) toggleMenu(false); });
    // filters + search
    let filt = 'all';
    const apply = () => { const q = $m('#tbSearch').value.trim().toLowerCase(); let n = 0;
      mount.querySelectorAll('.gicons li').forEach(li => { const ok = (filt === 'all' || li.dataset.play === '1') && (!q || li.dataset.name.includes(q)); li.hidden = !ok; n += ok; });
      $m('#giNone').hidden = n > 0; };
    mount.querySelectorAll('.lib-tabs button').forEach(t => t.addEventListener('click', () => {
      mount.querySelectorAll('.lib-tabs button').forEach(x => x.setAttribute('aria-selected', x === t)); filt = t.dataset.f; apply(); }));
    $m('#tbSearch').addEventListener('input', apply);
    // now playing widget
    const slot = $m('#npSlot');
    if (slot) { let k = 0; const np = () => { const g = playing[k++ % playing.length];
        slot.innerHTML = `<button class="np-g" type="button" data-i="${SH.indexOf(g)}" style="--sc:${esc(g.color)};--si:${esc(g.ink)}"><span class="gi-tile">${svg(g, 'gi-art')}</span><span><b>${esc(g.short || g.title)}</b><span>${esc(g.status)}</span></span></button>`;
        slot.firstChild.addEventListener('click', () => show(+slot.firstChild.dataset.i)); };
      np(); if (!calm && playing.length > 1) setInterval(() => { if (!slot.contains(document.activeElement)) np(); }, 4000); }
    // mood-based rec
    const out = $m('#recOut'); let lastRec = -1;
    mount.querySelectorAll('.rec-m').forEach(b => b.addEventListener('click', () => {
      mount.querySelectorAll('.rec-m').forEach(x => x.classList.toggle('on', x === b));
      const m = PC.moods[+b.dataset.m], pool = SH.map((g, i) => i).filter(i => m.match.some(t => (SH[i].genre || '').includes(t)));
      if (!pool.length) return;
      let i = pool[Math.floor(Math.random() * pool.length)]; if (pool.length > 1 && i === lastRec) i = pool[(pool.indexOf(i) + 1) % pool.length]; lastRec = i;
      const g = SH[i];
      out.innerHTML = `<div class="rec-card" style="--sc:${esc(g.color)};--si:${esc(g.ink)}"><span class="gi-tile">${svg(g, 'gi-art')}</span><div><p class="go-k">${esc(g.genre)}</p><h3>${esc(g.title)}</h3><p>${esc(g.why)}</p>
        <button class="btn ghost rec-open" type="button">Launch It on the PC</button> <button class="btn ghost rec-again" type="button">Pick Another</button></div></div>`;
      out.querySelector('.rec-open').addEventListener('click', () => { $m('.monitor').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); show(i); });
      out.querySelector('.rec-again').addEventListener('click', () => b.click());
    }));
  }
}
