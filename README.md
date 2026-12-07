# Résumé and portfolio

My personal resume, built with [resumed](https://github.com/rbardini/resumed) and my own [jsonresume-theme-neon](https://github.com/dougmaitelli/jsonresume-theme-neon) theme.

The résumé lives at `/`. The portfolio at `/portfolio/` is rendered to static HTML by [Eleventy](https://www.11ty.dev/); its only client-side script drives the project tour.

## Working on the portfolio

From the repository root, run `yarn install --frozen-lockfile`, then `yarn dev:portfolio`. Open `/portfolio/` on the local URL Eleventy prints. Changes to templates, project data, styles, and scripts reload the preview.

- **Content and order:** `portfolio/src/_data/projects.json`. The featured list drives both the chapter links and the project panels. Each featured project uses `portfolio/src/screenshots/<id>.png`; set `imageSize` to the PNG’s intrinsic dimensions so its space is reserved during loading.
- **Markup:** `portfolio/src/index.njk` and `portfolio/src/_includes/`.
- **Appearance and motion:** `portfolio/src/assets/portfolio.css` and `tour.js` in the same folder.

`yarn build:portfolio` renders just the portfolio into `out/portfolio/`. `yarn build` builds both the résumé and portfolio for GitHub Pages. To inspect the production result, run `python3 -m http.server 8000 --directory out` and visit `http://localhost:8000/portfolio/` or `/` for the résumé. Edit source files, not `out/`.

## Stack

- **[JSON Resume](https://jsonresume.org/)** — open standard for resume data (`resume.json`)
- **[resumed](https://github.com/rbardini/resumed)** — renders the resume to HTML
- **[jsonresume-theme-neon](https://github.com/dougmaitelli/jsonresume-theme-neon)** — custom visual theme
- **GitHub Actions** — builds and deploys on every push to `master`
