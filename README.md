# Reise Young · Portfolio

**Live site: [web-portfolio-ochre-beta.vercel.app](https://web-portfolio-ochre-beta.vercel.app)**

My personal portfolio, built with a gacha-game theme. I'm a Computer Science student at UC Irvine (graduating June 2028) and a full-stack software engineer intern.

![Portfolio preview](docs/preview.jpg)

## What's Inside

- **Warp for a Project.** Pull a random project like a gacha banner, rated 3★ to 5★. Every project is also listed in full below.
- **About Me and Currently.** Who I am, what got me into CS, and what I'm learning, playing and building right now.
- **Story So Far.** A timeline from my first AP Computer Science class in 2021 to graduation.
- **Off the Clock and Snapshots.** Travel, friends, gaming and certifications, each with its own page, plus an auto-sliding photo strip.
- **Game Shelf** (on the Gaming page). Pull a game off the shelf to see why it stuck with me and what I would borrow from it as a game developer.
- **Live from GitHub.** Recent pushes and active repos, pulled straight from the GitHub API.
- **Project Cards and Case Studies.** The BeaconSD case study (2nd Place, SanD Hacks 2026) has its own page.
- **Little Extras.** A 2D chibi of me at my desk, a helper drone named Pip, and 8 hidden achievements to unlock.

## Built With

Plain HTML, CSS and JavaScript, with no framework and no build step. The site is hosted on Vercel and deploys automatically from `main`.

The site is designed to stay fast and accessible. It works with a keyboard and screen readers, respects reduced-motion settings, and has a plain view for quick reading.

## Project Structure

| File | What It Does |
| --- | --- |
| `data.js` | All the content: bio, projects, experience, skills, timeline, photos and contact links. **Edit this to update the site.** |
| `app.js` | Renders the page from `data.js`, along with the warp animation, achievements and photo strip. |
| `chibi.js` | Hand-written SVG drawings of the desk scene and Pip. |
| `side.js`, `shelf.js` and `side/` | The Off the Clock pages (Travel, Friends, Gaming, Certifications) and the Game Shelf. |
| `gh.js` | The "Live from GitHub" panel. Pulls public activity from the GitHub API and caches it for 30 minutes. |
| `case.js` and `projects/` | Case-study pages, built from each project's `caseStudy` data. |
| `styles.css` | Colors and layout. The palette variables are at the top. |
| `img/` | Photos. Location data is stripped before upload. |
| `resume.pdf` | My resume, linked from the nav and contact section. |

## Run It Locally

```bash
git clone https://github.com/Ryoung04/Web-Portfolio.git
cd Web-Portfolio
python3 -m http.server 8000   # then open http://localhost:8000
```

## Contact

- LinkedIn: [linkedin.com/in/reise-young](https://linkedin.com/in/reise-young)
- GitHub: [Ryoung04](https://github.com/Ryoung04)
- Or use the contact section on the [live site](https://web-portfolio-ochre-beta.vercel.app).

The gacha theme is inspired by the genre and isn't affiliated with any game.
