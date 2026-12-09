# invenx.vercel.app

My personal site. Plain HTML, CSS and JavaScript, no build step, no framework.

Live: https://invenx.vercel.app (mirror: https://peduro.github.io)

## Layout

```
index.html      page skeleton and meta tags
content.js      everything the page says: intro, numbers, work, experience, projects, skills
main.js         renders content.js, plus the terminal, the agent graph and the Ctrl+K menu
styles.css      all styling (mobile first)
assets/         fonts (self-hosted woff2), resume PDF, favicon, social preview image
404.html        not-found page
vercel.json     cache headers for the fonts
```

## Adding a project

Open `content.js`, find `projects: [`, copy one block from `{` to `},` and edit it:

```js
{
  title: "My New Project",
  year: "2027",
  featured: false,            // true = big card at the top of the section
  blurb: "One or two sentences on what it does.",
  points: ["A detail worth knowing", "Another one"],
  metrics: [["92%", "accuracy"]],   // optional, shown as big numbers
  tags: ["Python", "FastAPI"],
  links: { code: "https://github.com/Peduro/my-new-project", live: "" },
},
```

The terminal's `projects` command and the Ctrl+K menu pick it up automatically.

## Updating the resume

Replace `assets/M_S_Balaji_Resume.pdf` with the new file (keep the same name).

## Running it locally

```
python -m http.server 8000
```

then open http://localhost:8000.

## Deploying

Push to `main`. Vercel redeploys on every push, and GitHub Pages serves the same branch.
