// Game Shelf: renders window.PORTFOLIO.shelf into #shelfMount. Click a game case to open it.
{
  const D = window.PORTFOLIO || {};
  const SH = D.shelf || [];
  const mount = document.getElementById('shelfMount');
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  if (mount && SH.length) {
    const hts = [212, 188, 224, 200, 180, 216, 194];
    mount.innerHTML = `<div class="shelf-wrap">
      <div class="gal-head"><h2 id="shelfH">Game Shelf</h2><p class="shelf-hint">Pick a game off the shelf.</p></div>
      <div class="shelf" role="group" aria-labelledby="shelfH">
        <div class="shelf-row">${SH.map((g, i) => `<button class="spine" type="button" data-i="${i}" aria-expanded="false" aria-controls="gameOpen" style="--sc:${esc(g.color)};--si:${esc(g.ink)};--sh:${hts[i % hts.length]}px"><span class="sp-band" aria-hidden="true"></span><span class="sp-t">${esc(g.short || g.title)}</span><span class="sr"> (open)</span><span class="sp-star" aria-hidden="true">★</span></button>`).join('')}
          <span class="bookend" aria-hidden="true"></span><span class="shelf-plant" aria-hidden="true"></span></div>
        <div class="plank" aria-hidden="true"></div>
      </div>
      <div class="game-open" id="gameOpen" hidden></div></div>`;
    const box = document.getElementById('gameOpen'), spines = [...mount.querySelectorAll('.spine')], seen = new Set();
    const unlock = () => { try { const s = new Set(JSON.parse(localStorage.getItem('ry-ach')) || []); s.add('shelf'); localStorage.setItem('ry-ach', JSON.stringify([...s])); } catch {} };
    const show = i => {
      const g = SH[i], was = box.dataset.i === String(i) && !box.hidden;
      spines.forEach((s, k) => { const on = k === i && !was; s.classList.toggle('out', on); s.setAttribute('aria-expanded', on); });
      if (was) { box.hidden = true; box.dataset.i = ''; return; }
      box.dataset.i = i; box.style.setProperty('--sc', g.color); box.style.setProperty('--si', g.ink);
      box.innerHTML = `<div class="go-cover" aria-hidden="true"><span class="go-stars">★★★★★</span><b>${esc(g.title)}</b><span>${esc(g.genre)}</span></div>
        <div class="go-body"><p class="go-k">${esc(g.genre)}${g.status ? ` · <span class="go-st">${esc(g.status)}</span>` : ''}</p><h3 class="go-h">${esc(g.title)}</h3>
        <h4>Why It Stuck With Me</h4><p>${esc(g.why)}</p><h4>What I'd Borrow as a Game Dev</h4><p>${esc(g.borrow)}</p>
        <button class="go-close btn ghost" type="button">Put It Back</button></div>`;
      box.hidden = false; box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
      box.querySelector('.go-close').addEventListener('click', () => { show(i); spines[i].focus(); });
      seen.add(i); if (seen.size >= 3) unlock();
    };
    spines.forEach((s, i) => s.addEventListener('click', () => show(i)));
  }
}
