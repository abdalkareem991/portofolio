# Abdalkareem's Portfolio

Bilingual portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. English is the default language; visitors can switch to Arabic and choose light or dark mode. Project cards show a short description on hover and open a detailed project view when selected.

## Folder layout

- `src/` — application, reusable UI, styles, and project content.
- `public/assets/` — images, CV, favicon, and social preview copied into the production site.
- `scripts/` — helper scripts for preparing site assets.
- `legacy/static-site/` — the previous HTML version kept as a reference; it is not used by the current site.
- `dist/` — generated production output (created by the build and excluded from Git).

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`. Vite writes the deployable site to `dist/`.

## Add or edit a project

Edit `src/data/projects.ts`. Each entry includes English and Arabic titles, summaries, detailed sections, category (`mobile`, `web`, or `automation`), technologies, and optional links and image. Put public images under `public/assets/` and refer to them with a path such as `/assets/my-project.png`.

## Contact and profile assets

The portfolio content and contact links are in `src/App.tsx`. The CV, favicon, social preview image, and project screenshots are under `public/assets/`. To regenerate the social preview, run `python scripts/create_og_preview.py` (requires Pillow). If the site is published at a public domain, set the Open Graph image in `index.html` to its full public URL so social platforms can fetch it.
