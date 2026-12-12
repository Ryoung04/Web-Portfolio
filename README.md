# Reise Young portfolio (baseline)

A static site with no build step. Open `index.html` in a browser, or host the folder on GitHub Pages, Netlify or Vercel.

- `data.js`: all content (bio, profile card, projects, experience, skills, contact). Edit this to update the site.
- `styles.css`: colors and layout. The palette is at the top (`--bg`, `--acc`, rarity colors `--r5`, `--r4`, `--r3`).
- `app.js`: renders the page from `data.js`, the warp animation and the plain resume view.
- `resume.pdf`: linked from the site; the Resume buttons hide automatically if this file is missing.

Ideas for later: add `links.repo`/`links.demo` per project, a photo via `avatar`, more `about` lines, more projects (rarity 3, 4 or 5).
