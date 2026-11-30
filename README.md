# Personal portfolio (Astro)

A clean, single-page portfolio to showcase your projects. Plain static HTML/CSS
output — fast, no client JS, deploys anywhere.

## Run it

```bash
cd ~/portfolio
npm install          # first time only
npm run dev          # http://localhost:4321
npm run build        # outputs static site to ./dist
npm run preview      # preview the production build
```

## Edit your content

- **Projects** → `src/data/projects.ts` (the four case studies live here).
  Replace the `[bracketed]` placeholders with your real numbers/descriptions,
  and set each `link` to the repo.
- **Hero / About / Contact** → `src/pages/index.astro`.
- **Colours / spacing / fonts** → `src/styles/global.css` (tokens at the top).

## Add images

1. Drop files into `public/images/` (e.g. `public/images/screen.gif`).
2. In `src/data/projects.ts`, set `image: '/images/screen.gif'` for that project.
   A short GIF or a screenshot of the thing working is the strongest proof.

## Deploy (free)

- **Vercel / Netlify** — connect the repo; build command `npm run build`,
  output dir `dist`. Both do this automatically for Astro.
- **GitHub Pages** — build, then publish the `dist/` folder.

Set the real domain in `astro.config.mjs` (`site:`).

## Notes

- Dark mode is automatic via `prefers-color-scheme`.
- No trackers, no external fonts — fully self-contained.
