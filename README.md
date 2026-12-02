# Zethu Sanelisiwe Msomi — portfolio

Plain HTML, CSS and JavaScript. No build step.

## Open locally
Unzip, then double-click `index.html`. Or run `python -m http.server` in this folder and visit http://localhost:8000.

## Publish with GitHub Pages (GitHub Actions)
`.github/workflows/deploy.yml` publishes the site on every push to `main`.

1. Create an empty public repository on GitHub, for example `portfolio`.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. From inside this folder (so `index.html` is at the repository root):

       git init
       git add .
       git commit -m "Add portfolio"
       git branch -M main
       git remote add origin https://github.com/ZethuMsomi/portfolio.git
       git push -u origin main

4. Open the **Actions** tab. When the run shows a green tick, the site address is shown on the `deploy` job
   (for this example, https://zethumsomi.github.io/portfolio/).

If the run started before Pages was enabled and failed, re-run it from the Actions tab.
Use git rather than drag-and-drop upload, which can miss the hidden `.github` folder.
Your phone number, email and photo will be public once published.

The workflow publishes `index.html`, `assets/`, `css/`, `data/` and `js/`.
If you add another top-level file or folder to the site, add it to the "Collect website files" step.

## To replace
- Photo cut-out: `assets/images/zethu-cutout.webp`
- CV: see the CV comment in `index.html`
- Project descriptions, screenshots, stacks, status, links: `data/projects.js`
- Dates and culinary institution: `data/journey.js`
- Skills: `data/skills.js`
- Biography and the "Open to opportunities" line: `index.html`
