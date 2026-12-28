# Abdalkareem's Portfolio

Static bilingual portfolio built with plain HTML, CSS, and JavaScript. It defaults to English, supports Arabic with right-to-left layout, and includes light and dark themes, project filtering, hover descriptions, project detail pages, CV download, and contact links.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. No npm install or build step is required.

## Folder layout

- `index.html` — portfolio home page.
- `project.html` — project detail page; project data is selected with the `?id=` query parameter.
- `assets/site.css` — styles and responsive layout.
- `assets/site.js` — language, theme, filters, and project rendering.
- `assets/projects.js` — project descriptions, screenshots, technologies, and links.
- `assets/images/` — project screenshots.
- `assets/` — CV, favicon, and social preview image.
- `scripts/create_og_preview.py` — optional social preview generator (requires Pillow).

## Add a project

Add an object to `window.portfolioProjects` in `assets/projects.js`. Use `mobile`, `web`, or `automation` as the category, include Arabic and English titles and descriptions, and use paths such as `assets/images/my-project.png` for images. Project details can be added to `detailsAr` and `detailsEn`. Add an optional `gallery` array of `{ src, alt }` items to show a screenshot gallery on the project's detail page.

The site can be published by uploading the root HTML files and the complete `assets/` folder to a static host.
