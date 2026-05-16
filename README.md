# atharva.dev — portfolio & blog

A hand-built portfolio and blog. Static, fast, no database, no tracking.
Built with [Astro](https://astro.build).

---

## Running it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install      # once, to get dependencies
npm run dev      # start the local server
```

Then open `http://localhost:4321`. The site reloads as you edit.

```bash
npm run build    # build the final site into dist/
npm run preview  # preview the built site
```

---

## Writing a blog post

This is the whole workflow. There is no admin panel, no login, no WordPress.

1. Create a new file in `src/content/blog/`, ending in `.md`.
   Name it like the URL you want, e.g. `my-new-post.md` becomes `/writing/my-new-post/`.

2. Start the file with this block (called frontmatter):

   ```markdown
   ---
   title: "Your post title"
   description: "One sentence shown on the homepage and in previews."
   pubDate: 2026-05-20
   tags: ["linux", "c"]
   draft: false
   ---

   Your post content starts here. Write in plain Markdown.

   ## A heading

   A paragraph. **Bold** and `code` and [links](https://example.com) all work.
   ```

3. Save it. That's it.

   - `draft: true` keeps a post hidden — it won't appear anywhere until you set it to `false`.
   - The post automatically appears on the homepage (latest 3) and the `/writing` page (all of them), sorted by date.
   - The RSS feed updates itself.

4. `git push`. The site rebuilds and goes live in under a minute (see Deployment).

---

## Deployment

Deployment is automatic via GitHub Actions (`.github/workflows/deploy.yml`).

Every time you `git push` to the `main` branch:
1. GitHub builds the site.
2. GitHub publishes it to GitHub Pages.

You never run a build or upload anything by hand.

**One-time setup** when you create the GitHub repo:
1. Push this project to a new GitHub repository.
2. In the repo: **Settings → Pages → Source → GitHub Actions**.
3. Update the `site` URL in `astro.config.mjs` to your real Pages URL.

---

## Editing the site itself

| What you want to change        | File to edit                          |
|--------------------------------|----------------------------------------|
| Hero text, about, projects     | `src/pages/index.astro`                 |
| The "Now" section              | `src/pages/index.astro` (search "Now")  |
| Colors, fonts, spacing         | `src/styles/global.css`                 |
| Topbar / footer                | `src/components/`                       |
| Your resume PDF                | replace `public/resume.pdf`             |

---

## What's where

```
src/
  pages/         — each file is a page (or route)
  content/blog/  — your blog posts live here, as markdown
  layouts/       — shared page shells
  components/    — topbar, footer
  styles/        — all the CSS, one file
public/          — files served as-is (favicon, resume)
```

Built by hand in Hyderabad.
