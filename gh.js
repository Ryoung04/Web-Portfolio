// "Live from GitHub" panel. Reads public data from the GitHub REST API (no token needed)
// and caches it for 30 minutes so visitors don't use up the 60-requests-an-hour limit.
// The section stays hidden if GitHub can't be reached.
{
  const D = window.PORTFOLIO || {};
  const url = (D.contact && D.contact.github) || '';
  const user = (url.match(/github\.com\/([^/?#]+)/) || [])[1];
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const KEY = 'ry-gh', TTL = 30 * 60 * 1000;
  const LANG = { JavaScript:'#f1e05a', TypeScript:'#3178c6', Python:'#3572A5', Java:'#b07219', 'C++':'#f34b7d', C:'#555555', HTML:'#e34c26', CSS:'#563d7c', Lua:'#000080', Luau:'#00A2FF', Go:'#00ADD8', Rust:'#dea584', Jupyter:'#DA5B0B', 'Jupyter Notebook':'#DA5B0B', Shell:'#89e051' };

  const ago = iso => {
    const s = (Date.now() - new Date(iso)) / 1000;
    for (const [n, u] of [[31536000,'y'],[2592000,'mo'],[604800,'w'],[86400,'d'],[3600,'h'],[60,'m']]) if (s >= n) return `${Math.floor(s / n)}${u} ago`;
    return 'just now';
  };
  const short = r => r.split('/').pop();

  function describe(e) {
    const repo = esc(short(e.repo.name)), p = e.payload || {};
    switch (e.type) {
      case 'PushEvent': {
        const n = p.size ?? (p.commits || []).length;
        const msg = (p.commits || []).at(-1)?.message?.split('\n')[0];
        const times = e._n > 1 ? ` (${e._n} pushes)` : '';
        return { icon: '⬆', text: `Pushed ${n ? `${n} commit${n === 1 ? '' : 's'} ` : ''}to <b>${repo}</b>${times}`, sub: msg ? esc(msg) : '' };
      }
      case 'CreateEvent': return p.ref_type === 'repository' ? { icon: '✦', text: `Created a new repo, <b>${repo}</b>` } : null;
      case 'PullRequestEvent': return { icon: '⇄', text: `${p.action === 'closed' && p.pull_request?.merged ? 'Merged' : esc(p.action[0].toUpperCase() + p.action.slice(1))} a pull request in <b>${repo}</b>`, sub: esc(p.pull_request?.title || '') };
      case 'IssuesEvent': return { icon: '!', text: `${esc(p.action[0].toUpperCase() + p.action.slice(1))} an issue in <b>${repo}</b>`, sub: esc(p.issue?.title || '') };
      case 'WatchEvent': return { icon: '★', text: `Starred <b>${esc(e.repo.name)}</b>` };
      case 'ForkEvent': return { icon: '⑂', text: `Forked <b>${esc(e.repo.name)}</b>` };
      case 'ReleaseEvent': return { icon: '◆', text: `Released ${esc(p.release?.tag_name || '')} of <b>${repo}</b>` };
      default: return null;
    }
  }

  function render({ profile, repos, events }) {
    const month = Date.now() - 30 * 86400000;
    const recent = events.filter(e => new Date(e.created_at) > month);
    const commits = recent.filter(e => e.type === 'PushEvent').reduce((t, e) => t + (e.payload?.size ?? (e.payload?.commits || []).length ?? 0), 0);
    const pushes = recent.filter(e => e.type === 'PushEvent').length;
    const last = [events[0]?.created_at, repos[0]?.pushed_at].filter(Boolean).sort().at(-1);
    const active = new Set(recent.map(e => e.created_at.slice(0, 10))).size;
    const stats = [
      ['Public Repos', profile.public_repos],
      commits ? ['Commits (30 Days)', commits] : ['Pushes (30 Days)', pushes],
      ['Active Days (30)', active],
      ['Last Activity', last ? ago(last) : '—']
    ];
    $('#ghStats').innerHTML = stats.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

    // Merge back-to-back pushes to the same repo so the feed isn't repetitive.
    const merged = [];
    const shown = events.filter(e => e.type !== 'CreateEvent' || e.payload?.ref_type === 'repository');
    for (const e of shown) {
      const last = merged.at(-1);
      if (e.type === 'PushEvent' && last && last.type === 'PushEvent' && last.repo.name === e.repo.name) { last._n = (last._n || 1) + 1; continue; }
      merged.push({ ...e });
    }
    const feed = merged.map(e => ({ e, d: describe(e) })).filter(x => x.d).slice(0, 6);
    $('#ghFeed').innerHTML = feed.length
      ? feed.map(({ e, d }) => `<li><span class="gh-ic" aria-hidden="true">${d.icon}</span><div><p>${d.text}</p>${d.sub ? `<p class="gh-msg">${d.sub}</p>` : ''}</div><time datetime="${esc(e.created_at)}">${ago(e.created_at)}</time></li>`).join('')
      : `<li class="gh-empty">No public activity in the last few weeks. Most of my recent work is in private repos.</li>`;

    const list = repos.filter(r => !r.fork && !r.archived).slice(0, 4);
    $('#ghRepos').innerHTML = list.map(r => `<li><a href="${esc(r.html_url)}" target="_blank" rel="noopener">
        <span class="gh-name">${esc(r.name)}</span>
        ${r.description ? `<span class="gh-desc">${esc(r.description)}</span>` : ''}
        <span class="gh-meta">${r.language ? `<span><i style="background:${LANG[r.language] || 'var(--acc)'}"></i>${esc(r.language)}</span>` : ''}${r.stargazers_count ? `<span>★ ${r.stargazers_count}</span>` : ''}<span>Updated ${ago(r.pushed_at)}</span></span>
      </a></li>`).join('') || `<li class="gh-empty">No public repos yet.</li>`;

    $('#ghProfile').href = profile.html_url || url;
    $('#github').hidden = false;
  }

  async function get(path) {
    const r = await fetch(`https://api.github.com/${path}`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }

  async function run() {
    if (!user) return;
    let cache = null;
    try { cache = JSON.parse(localStorage.getItem(KEY)); } catch {}
    if (cache && cache.user === user && Date.now() - cache.t < TTL) return render(cache.data);
    try {
      const [profile, repos, events] = await Promise.all([
        get(`users/${user}`),
        get(`users/${user}/repos?sort=pushed&per_page=10`),
        get(`users/${user}/events/public?per_page=50`)
      ]);
      const data = { profile, repos, events };
      try { localStorage.setItem(KEY, JSON.stringify({ user, t: Date.now(), data })); } catch {}
      render(data);
    } catch {
      if (cache && cache.user === user) { render(cache.data); $('#ghNote').textContent = 'Showing saved data. GitHub is busy right now.'; }
    }
  }
  // Load when the section is near the viewport, so the first paint stays fast.
  const sec = $('#github');
  if (sec && 'IntersectionObserver' in window) {
    const anchor = document.getElementById('collection') || sec;
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); run(); } }, { rootMargin: '600px' });
    io.observe(anchor);
  } else run();
}
