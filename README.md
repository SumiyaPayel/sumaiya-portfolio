# Sumaiya Payel: Portfolio Website

Personal portfolio built with plain HTML, CSS and JavaScript (no frameworks, no build step).

## Run locally
Open `index.html` in a browser. Optional local server: `python3 -m http.server 8000`, then visit http://localhost:8000.

## Structure
- `index.html`: the whole page (About, Skills, Experience, Education, Certifications, Activities, Contact; Projects is hidden for now)
- `assets/css/`: `tokens.css` (colors, fonts, spacing: change the look here), `themes.css` (dark theme), `base.css`, `layout.css`, `components.css` (header, buttons, cards), `sections.css` (page sections)
- `assets/js/theme.js`: light/dark toggle; `assets/js/nav.js`: header menu and current-section highlight
- `sitemap.xml`: for search engines
- `assets/images/`: empty, ready for a profile photo or project screenshots

## Projects section (currently hidden)
It is stored as an HTML comment in `index.html` (search for "PROJECTS SECTION"). When you have a project you can describe truthfully, follow the steps in that comment to show it and restore the nav link.

## Updating content
All text lives directly in `index.html`. Look for the HTML comments marked "PROJECTS SECTION" and "To add a role" (experience): copy a block, paste it, edit the text.

## Deploy to GitHub Pages
1. Create an EMPTY repository named `sumaiya-portfolio` on GitHub (no README, no .gitignore, no license).
2. In this folder run:
   `git init`, `git add .`, `git commit -m "Publish portfolio"`, `git branch -M main`,
   `git remote add origin https://github.com/SumiyaPayel/sumaiya-portfolio.git`, `git push -u origin main`
3. On GitHub: Settings, then Pages, then "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
4. After a minute or two the site is live at https://sumiyapayel.github.io/sumaiya-portfolio/

If your repository name or username differs, update the two URLs in `index.html` (canonical, og:url, JSON-LD) and `sitemap.xml`.

## Rights
All rights reserved. Content and design are not licensed for reuse.
