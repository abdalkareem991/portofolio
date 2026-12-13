# Portfolio

Personal portfolio for Abdalkareem Yousef Alarjan. The site is static HTML, CSS, and JavaScript; it does not need a database or build step.

Project cards reveal a short description on hover and open the shared `project.html` detail page. Each project's bilingual long-form content lives with its entry in `assets/projects.js`.

## Add a project

Open `assets/projects.js` and add an object to `window.portfolioProjects`. Available categories are `mobile`, `web`, and `automation`.

```js
{
  id: "my-project",
  category: "web",
  title: "Project name",
  titleAr: "اسم المشروع",
  description: "Short description in English.",
  descriptionAr: "وصف مختصر بالعربية.",
  status: "Personal project",
  statusAr: "مشروع شخصي",
  technologies: ["JavaScript", "HTML", "CSS"],
  demo: "https://example.com",
  repo: "https://github.com/username/project",
  media: "assets/my-project.png",
  cover: ""
}
```

- Set `demo`, `repo`, and `media` to an empty string when you do not have a public link or image.
- Put image files in `assets/` and use a relative path such as `assets/my-project.png`. The `media` field can also point to an `.mp4` or `.webm` video.
- Keep the Arabic and English title and description so the project card follows the language toggle.
- Built-in illustrative covers are `finance`, `shop`, `rag`, `study`, `sheets`, and `news`. Add a real screenshot in `media` to replace a cover.

## Publish the site

Upload `index.html` and the complete `assets/` folder to any static website host. Keep the directory structure intact so the styles, scripts, and project media load correctly.

The language and theme preferences are saved in the visitor's browser. Project cards and filters run in the browser; there is no admin dashboard or server-side project storage.
