// Renders a project case-study page from data.js (project.caseStudy). Pages set <body data-project="id">.
{
  const D = window.PORTFOLIO;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const p = D.projects.find(x => x.id === document.body.dataset.project);
  const c = p?.caseStudy;
  const main = document.getElementById('main');
  document.getElementById('foot').textContent = `© ${new Date().getFullYear()} ${D.name}`;
  if (!c) { main.innerHTML = '<section class="band"><div class="wrap"><h1>Case study not found</h1><p><a href="../index.html">Back to the portfolio</a></p></div></section>'; }
  else {
    document.title = `${p.name} case study`;
    const L = p.links || {};
    const links = [L.devpost && ['Devpost', L.devpost], L.repo && ['GitHub', L.repo], L.demo && ['Live demo', L.demo]].filter(Boolean)
      .map(([t, u]) => `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('');
    const sec = (id, title, body) => body ? `<section class="band cs-sec" id="${id}" aria-labelledby="${id}H"><div class="wrap"><h2 id="${id}H">${esc(title)}</h2>${body}</div></section>` : '';
    const list = a => a?.length ? `<ul class="cs-list">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
    main.innerHTML = `
      <section class="band cs-hero card" data-r="${Number(p.rarity) || 4}">
        <div class="wrap">
          <p class="cs-back"><a href="../index.html#collection">← Back to projects</a></p>
          <p class="cs-rar" aria-label="${p.rarity} star">${'★'.repeat(p.rarity)} <span>${esc(p.role)}</span></p>
          <h1>${esc(p.name)}</h1>
          ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}
          <p class="cs-lead">${esc(c.headline)}</p>
          <div class="ctas">${links}</div>
          <dl class="cs-facts">${c.facts.map(([n, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(n)}</dd></div>`).join('')}</dl>
          <p class="cs-role"><b>My role:</b> ${esc(c.myRole)}</p>
        </div>
      </section>
      ${sec('problem', 'The problem', c.problem.map(x => `<p class="cs-p">${esc(x)}</p>`).join(''))}
      ${sec('built', 'What we built', list(c.built))}
      ${sec('pipeline', 'How the data flows', `<ol class="cs-steps">${c.pipeline.map(([t, d], i) => `<li><span class="n" aria-hidden="true">${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>`)}
      ${sec('highlights', 'Technical highlights', `<div class="cs-hl">${c.highlights.map(([t, d]) => `<article><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('')}</div>`)}
      ${sec('sources', 'Being honest about the data', `<div class="scroll"><table class="cs-table stack"><thead><tr><th>Source</th><th>A record proves</th><th>It does not prove</th></tr></thead><tbody>${c.sources.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)}
      ${sec('stack', 'Tech stack', `<ul class="chips">${c.stack.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`)}
      ${sec('learned', 'What I learned', list(c.learned))}
      <section class="band cs-next"><div class="wrap"><a class="btn warp" href="../index.html#collection">See more projects</a></div></section>`;
    // label table cells for the phone layout
    for (const t of main.querySelectorAll('.stack')) { const h = [...t.querySelectorAll('th')].map(x => x.textContent); t.querySelectorAll('tbody tr').forEach(r => [...r.cells].forEach((td, i) => td.dataset.l = h[i] || '')); }
  }
}
