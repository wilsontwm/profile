# profile

Personal résumé site styled as a macOS desktop. Static — Vite + React + TypeScript.

## Edit content

Everything (bio, roles, projects, skills, contact links, accent colour, wallpaper) is in
[`src/content.ts`](src/content.ts). Placeholders are marked with `[SQUARE BRACKETS]`.

- **Résumé PDF**: drop the file in `public/` and set `resume.url` to its file name.
- **Project screenshots**: put images in `public/screenshots/` and set each shot's `src`.

## Develop

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.
One-time setup: repo **Settings → Pages → Source → GitHub Actions**.

The build uses relative asset paths, so `dist/` also works as-is on Netlify, Cloudflare Pages or Vercel.
