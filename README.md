# Ben Yuskewich — Personal Website

Personal portfolio site modeled after [aashnadoshi.com](https://www.aashnadoshi.com/).
Built with React, Vite, TypeScript, and Tailwind CSS v4.

## Running locally

```
npm install
npm run dev
```

Then open http://localhost:5173.

## Editing your info

Almost all personal content lives in one file: **`src/data/profile.ts`** —
name, tagline, links, experience, stats, and the "little things" cards.
Edit it and the whole site updates.

Things still on placeholder (marked with TODO / `#` links):

- YouTube channel URL (`profile.links.youtube`)
- TikTok URL (`profile.links.tiktok`)
- The "little things" values (currently reading, on repeat, etc.)

Page layouts live in `src/pages/` (Home, Projects, Content, Contact).
The Projects page pulls your public repos live from the GitHub API
(username configured in `profile.ts`), sortable by stars or recency,
with a toggle to include forks.

Your headshot is `public/headshot.png` — replace that file to update it
everywhere.

## Deploying

```
npm run build
```

This produces a static `dist/` folder you can host anywhere. Easiest options:

- **Netlify / Vercel** — drag-and-drop the `dist` folder, or connect a Git
  repo for automatic deploys. Both have free tiers and support custom
  domains (e.g. benyuskewich.com).
- **GitHub Pages** — works too, but since this is a single-page app you'd
  need a 404.html redirect workaround for client-side routing.

## Notes

- Light/dark theme follows the visitor's system preference, with a manual
  toggle in the navbar (persisted to localStorage).
- `dev.cmd` is a Windows helper that adds Node.js to PATH before starting
  the dev server; used by `.claude/launch.json` for in-editor previews.
